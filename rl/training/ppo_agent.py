"""
PPO agent implementation with clipped surrogate loss.
"""
from typing import Dict, Optional, Tuple

import numpy as np
import torch
import torch.nn.functional as F
import torch.optim as optim
from torch.distributions import Categorical

from ..config import Config
from ..networks.actor_critic import ActorCritic
from .rollout_buffer import TrajectorySegment, RolloutBuffer


class PPOAgent:
    def __init__(self, config: Config, device: Optional[str] = None):
        self.config = config
        self.ppo = config.ppo
        self.device = torch.device(device or ("cuda" if torch.cuda.is_available() else "cpu"))

        self.net = ActorCritic(obs_shape=config.env.observation_shape, action_dim=config.env.total_actions, config=config.network).to(self.device)

        self.optimizer = optim.AdamW(self.net.parameters(), lr=self.ppo.learning_rate, eps=1e-5, weight_decay=self.ppo.weight_decay)
        self.scheduler = optim.lr_scheduler.CosineAnnealingWarmRestarts(self.optimizer, T_0=self.ppo.lr_scheduler_T0, T_mult=self.ppo.lr_scheduler_T_mult, eta_min=self.ppo.lr_min)

        self.update_count = 0

    @torch.no_grad()
    def act(self, obs: np.ndarray, deterministic: bool = False) -> Tuple[int, float, float]:
        obs_tensor = torch.tensor(obs, dtype=torch.float32).unsqueeze(0).to(self.device)
        logits, value = self.net(obs_tensor)
        dist = Categorical(logits=logits)

        if deterministic:
            action = dist.probs.argmax(dim=-1)
        else:
            action = dist.sample()

        return action.item(), dist.log_prob(action).item(), value.item()

    @torch.no_grad()
    def act_batch(self, obs_batch: np.ndarray, deterministic: bool = False):
        """Batch action selection. Returns (actions, logprobs, values) as numpy arrays."""
        obs_tensor = torch.tensor(obs_batch, dtype=torch.float32).to(self.device)
        logits, values = self.net(obs_tensor)
        dist = Categorical(logits=logits)

        if deterministic:
            actions = dist.probs.argmax(dim=-1)
        else:
            actions = dist.sample()

        logprobs = dist.log_prob(actions)

        return actions.cpu().numpy(), logprobs.cpu().numpy(), values.squeeze(-1).cpu().numpy()

    def update(self, segment: TrajectorySegment) -> Dict[str, float]:
        returns, advantages = RolloutBuffer.compute_gae(segment, self.ppo.gamma, self.ppo.gae_lambda)

        n = len(segment.states)
        indices = np.arange(n)

        totals = {"policy_loss": 0.0, "value_loss": 0.0, "entropy": 0.0, "approx_kl": 0.0, "clip_fraction": 0.0, "num_updates": 0}

        for _epoch in range(self.ppo.ppo_epochs):
            np.random.shuffle(indices)

            for start in range(0, n, self.ppo.batch_size):
                mb_idx = indices[start: start + self.ppo.batch_size]

                mb_states = segment.states[mb_idx]
                mb_actions = segment.actions[mb_idx]
                mb_old_logprobs = segment.logprobs[mb_idx]
                mb_advantages = advantages[mb_idx]
                mb_returns = returns[mb_idx]
                mb_old_values = segment.values[mb_idx]

                logits, values = self.net(mb_states)
                dist = Categorical(logits=logits)
                new_logprobs = dist.log_prob(mb_actions)
                entropy = dist.entropy().mean()

                ratio = torch.exp(new_logprobs - mb_old_logprobs)
                surr1 = ratio * mb_advantages
                surr2 = torch.clamp(ratio, 1.0 - self.ppo.clip_epsilon, 1.0 + self.ppo.clip_epsilon) * mb_advantages
                policy_loss = -torch.min(surr1, surr2).mean()

                value_pred = values.squeeze()
                value_clipped = mb_old_values + torch.clamp(value_pred - mb_old_values, -self.ppo.value_clip, self.ppo.value_clip)
                v_loss_unclipped = F.mse_loss(value_pred, mb_returns)
                v_loss_clipped = F.mse_loss(value_clipped, mb_returns)
                value_loss = torch.max(v_loss_unclipped, v_loss_clipped)

                loss = policy_loss + self.ppo.value_loss_coef * value_loss - self.ppo.entropy_coef * entropy

                with torch.no_grad():
                    approx_kl = ((ratio - 1.0) - torch.log(ratio)).mean()
                    clip_frac = ((ratio - 1.0).abs() > self.ppo.clip_epsilon).float().mean()

                if approx_kl.item() > self.ppo.target_kl:
                    continue

                self.optimizer.zero_grad()
                loss.backward()
                torch.nn.utils.clip_grad_norm_(self.net.parameters(), self.ppo.max_grad_norm)

                for param in self.net.parameters():
                    if param.grad is not None:
                        param.grad = torch.nan_to_num(param.grad, nan=0.0, posinf=1.0, neginf=-1.0)

                self.optimizer.step()

                totals["policy_loss"] += policy_loss.item()
                totals["value_loss"] += value_loss.item()
                totals["entropy"] += entropy.item()
                totals["approx_kl"] += approx_kl.item()
                totals["clip_fraction"] += clip_frac.item()
                totals["num_updates"] += 1

        self.scheduler.step()
        self.update_count += 1

        n_updates = max(totals["num_updates"], 1)
        metrics = {
            "policy_loss": totals["policy_loss"] / n_updates,
            "value_loss": totals["value_loss"] / n_updates,
            "entropy": totals["entropy"] / n_updates,
            "approx_kl": totals["approx_kl"] / n_updates,
            "clip_fraction": totals["clip_fraction"] / n_updates,
            "learning_rate": self.optimizer.param_groups[0]["lr"],
            "avg_return": returns.mean().item(),
        }

        return metrics

    def save(self, filepath: str) -> None:
        torch.save({
            "net_state_dict": self.net.state_dict(),
            "optimizer_state_dict": self.optimizer.state_dict(),
            "update_count": self.update_count,
        }, filepath)

    def load(self, filepath: str) -> None:
        checkpoint = torch.load(filepath, map_location=self.device, weights_only=True)
        self.net.load_state_dict(checkpoint["net_state_dict"])
        self.optimizer.load_state_dict(checkpoint["optimizer_state_dict"])
        self.update_count = checkpoint.get("update_count", 0)
