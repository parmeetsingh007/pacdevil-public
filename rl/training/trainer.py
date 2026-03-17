"""
Training loop orchestrator.
"""
import os
from typing import Optional
import time
import numpy as np

from ..config import Config
from ..environment.pac_devil_env import PacDevilEnv
from gymnasium.vector import AsyncVectorEnv
from ..utils.running_stats import RunningMeanStd
from .metrics import TrainingMetrics
from .ppo_agent import PPOAgent
from .rollout_buffer import RolloutBuffer


class Trainer:
    def __init__(self, config: Config):
        self.config = config
        self.tc = config.training

        os.makedirs(self.tc.model_dir, exist_ok=True)
        os.makedirs(self.tc.log_dir, exist_ok=True)

        # Create vectorized environments (AsyncVectorEnv) for parallel collection.
        num_envs = getattr(self.tc, "num_envs", 1)
        if num_envs > 1:
            def make_env_fn(i):
                def _thunk():
                    env = PacDevilEnv(config=config.env)
                    # seed differently per worker for diversity
                    try:
                        env.reset(seed=config.training.seed + i)
                    except TypeError:
                        env.reset()
                    return env
                return _thunk

            self.venv = AsyncVectorEnv([make_env_fn(i) for i in range(num_envs)])
            self.env = None
            self.num_envs = num_envs
        else:
            self.venv = None
            self.env = PacDevilEnv(config=config.env)
            self.num_envs = 1
        self.agent = PPOAgent(config=config)
        self.buffer = RolloutBuffer(gamma=config.ppo.gamma, gae_lambda=config.ppo.gae_lambda)
        self.reward_normalizer = RunningMeanStd(shape=())
        self.metrics = TrainingMetrics()
        self.best_reward = float("-inf")
        self.total_episodes = 0

    @staticmethod
    def _extract_vector_info(infos, idx: int) -> dict:
        if isinstance(infos, (list, tuple)):
            info = infos[idx] if idx < len(infos) else {}
            return info if isinstance(info, dict) else {}

        if isinstance(infos, dict):
            extracted = {}
            for key, value in infos.items():
                if key.startswith("_"):
                    continue
                if isinstance(value, np.ndarray):
                    if value.shape and idx < value.shape[0]:
                        extracted[key] = value[idx]
                elif isinstance(value, (list, tuple)):
                    if idx < len(value):
                        extracted[key] = value[idx]
                else:
                    extracted[key] = value
            return extracted

        return {}

    def collect_rollout(self) -> tuple:
        t0 = time.time()
        episode_rewards = []
        episode_lengths = []
        episode_captures = []
        current_reward = 0.0
        current_length = 0
        # Batched collection using AsyncVectorEnv (if venv present) or single env.
        if self.venv is not None:
            # venv.reset returns (obs, infos)
            obs_batch, _ = self.venv.reset()
            # obs_batch shape: (N, C, H, W)

            # Per-env trackers
            ep_rewards = [0.0] * self.num_envs
            ep_lengths = [0] * self.num_envs
            ep_captures = [0] * self.num_envs
            traj_states = [[] for _ in range(self.num_envs)]
            traj_actions = [[] for _ in range(self.num_envs)]
            traj_logps = [[] for _ in range(self.num_envs)]
            traj_rewards = [[] for _ in range(self.num_envs)]
            traj_dones = [[] for _ in range(self.num_envs)]
            traj_values = [[] for _ in range(self.num_envs)]

            for _ in range(self.tc.rollout_steps):
                actions, logprobs, values = self.agent.act_batch(obs_batch)

                # Step all envs at once
                next_obs_batch, rewards, dones, truncs, infos = self.venv.step(actions.tolist())

                # Store transitions per environment
                for i in range(self.num_envs):
                    action = int(actions[i])
                    logp = float(logprobs[i])
                    val = float(values[i])
                    reward = float(rewards[i])
                    done = bool(dones[i])
                    truncated = bool(truncs[i])
                    info = self._extract_vector_info(infos, i)
                    if info and info.get("capture"):
                        ep_captures[i] += 1

                    self.reward_normalizer.update(np.array([reward]))
                    norm_reward = float(self.reward_normalizer.normalize(np.array([reward]))[0])

                    terminal = done or truncated
                    traj_states[i].append(obs_batch[i])
                    traj_actions[i].append(action)
                    traj_logps[i].append(logp)
                    traj_rewards[i].append(norm_reward)
                    traj_dones[i].append(terminal)
                    traj_values[i].append(val)

                    ep_rewards[i] += reward
                    ep_lengths[i] += 1

                    if terminal:
                        episode_rewards.append(ep_rewards[i])
                        episode_lengths.append(ep_lengths[i])
                        episode_captures.append(ep_captures[i])
                        self.total_episodes += 1
                        ep_rewards[i] = 0.0
                        ep_lengths[i] = 0
                        ep_captures[i] = 0

                obs_batch = next_obs_batch

            # Important: add transitions grouped by env so GAE is not computed across env boundaries.
            for i in range(self.num_envs):
                for j in range(len(traj_states[i])):
                    self.buffer.add(
                        traj_states[i][j],
                        traj_actions[i][j],
                        traj_logps[i][j],
                        traj_rewards[i][j],
                        traj_dones[i][j],
                        traj_values[i][j],
                    )

        else:
            obs, _ = self.env.reset()
            current_captures = 0
            for _ in range(self.tc.rollout_steps):
                action, logprob, value = self.agent.act(obs)
                next_obs, reward, done, truncated, info = self.env.step(action)
                if info.get("capture"):
                    current_captures += 1

                self.reward_normalizer.update(np.array([reward]))
                norm_reward = float(self.reward_normalizer.normalize(np.array([reward]))[0])

                current_reward += reward
                current_length += 1

                self.buffer.add(obs, action, logprob, norm_reward, done or truncated, value)
                obs = next_obs

                if done or truncated:
                    episode_rewards.append(current_reward)
                    episode_lengths.append(current_length)
                    episode_captures.append(current_captures)
                    self.total_episodes += 1
                    current_reward = 0.0
                    current_length = 0
                    current_captures = 0

                    if self.env.episode_count % self.tc.render_interval == 0:
                        self.env.render_mode = "human"
                    else:
                        self.env.render_mode = None

                    obs, _ = self.env.reset()
        
        t1 = time.time()
        total_steps = self.tc.rollout_steps * self.num_envs
        print(f"Rollout steps: {self.tc.rollout_steps} x {self.num_envs} envs = {total_steps} env-steps "
                    f"took {t1-t0:.2f}s ({total_steps/(t1-t0):.1f} env-steps/s)")

        return episode_rewards, episode_lengths, episode_captures


    def train(self) -> None:
        print("=" * 80)
        print("PAC-DEVIL PPO TRAINING")
        print("=" * 80)
        print(f"Updates: {self.tc.num_updates} | Rollout: {self.tc.rollout_steps} steps")
        print(f"Device: {self.agent.device}")
        print("=" * 80)

        for update in range(self.tc.num_updates):
            ep_rewards, ep_lengths, ep_captures = self.collect_rollout()
            segment = self.buffer.build_segment(self.agent.device)
            update_metrics = self.agent.update(segment)

            if ep_rewards:
                avg_reward = float(np.mean(ep_rewards[-20:]))
                avg_length = float(np.mean(ep_lengths[-20:]))

                # Aggregate capture history and formation bonuses across envs if using multiple envs
                if self.env is not None:
                    history = self.env.capture_history
                    recent_captures = sum(history[-20:]) if len(history) >= 20 else sum(history)
                    capture_rate = recent_captures / max(min(len(history), 20), 1)
                    formation_bonuses = float(self.env.formation_bonus_count)
                    ep_count = self.env.episode_count
                else:
                    # Prefer using capture counts collected during rollout if available
                    if ep_captures:
                        recent_captures = sum(ep_captures[-20:]) if len(ep_captures) >= 1 else 0
                        denom = max(min(len(ep_captures), 20), 1)
                        capture_rate = recent_captures / denom
                        formation_bonuses = 0.0
                        ep_count = self.total_episodes
                    else:
                        capture_rate = 0.0
                        formation_bonuses = 0.0
                        ep_count = self.total_episodes

                if avg_reward > self.best_reward:
                    self.best_reward = avg_reward

                self.metrics.record({
                    "episode_rewards": avg_reward,
                    "episode_lengths": avg_length,
                    "capture_rates": capture_rate,
                    "formation_bonuses": formation_bonuses,
                    "policy_losses": update_metrics["policy_loss"],
                    "value_losses": update_metrics["value_loss"],
                    "entropies": update_metrics["entropy"],
                    "kl_divergences": update_metrics["approx_kl"],
                    "learning_rates": update_metrics["learning_rate"],
                })

                if update % 10 == 0:
                    print(f"U:{update:04d} | Ep:{ep_count:4d} | R:{avg_reward:+7.2f} | Best:{self.best_reward:+7.2f} | L:{avg_length:5.1f} | Cap:{capture_rate:.2f} | PL:{update_metrics['policy_loss']:.3f} | VL:{update_metrics['value_loss']:.3f} | Ent:{update_metrics['entropy']:.3f} | KL:{update_metrics['approx_kl']:.4f}")

            if update > 0 and update % self.tc.save_interval == 0:
                self.agent.save(os.path.join(self.tc.model_dir, f"checkpoint_u{update}.pt"))
                self.metrics.save(os.path.join(self.tc.log_dir, f"metrics_u{update}.json"))

            if update > 0 and update % self.tc.plot_interval == 0:
                self.metrics.plot(save_path=os.path.join(self.tc.log_dir, f"progress_u{update}.png"))

        self.agent.save(os.path.join(self.tc.model_dir, "final_model.pt"))
        self.metrics.save(os.path.join(self.tc.log_dir, "final_metrics.json"))
        self.metrics.plot(save_path=os.path.join(self.tc.log_dir, "final_progress.png"))

        print("\n" + "=" * 80)
        print("TRAINING COMPLETE")
        print(f"Best reward: {self.best_reward:.2f}")
        total_eps = self.env.episode_count if self.env is not None else self.total_episodes
        print(f"Total episodes: {total_eps}")
        print("=" * 80)

    def evaluate(self, model_path: Optional[str] = None, num_episodes: Optional[int] = None, render_episodes: int = 5) -> dict:
        if model_path:
            self.agent.load(model_path)

        num_episodes = num_episodes or self.tc.eval_episodes
        rewards = []
        lengths = []
        captures = 0

        # Use a fresh single env for evaluation regardless of training mode.
        eval_env = self.env if self.env is not None else PacDevilEnv(config=self.config.env)

        for ep in range(num_episodes):
            obs, _ = eval_env.reset()
            eval_env.render_mode = "human" if ep < render_episodes else None
            ep_reward = 0.0
            done = False

            while not done:
                action, _, _ = self.agent.act(obs, deterministic=True)
                obs, reward, done, truncated, _ = eval_env.step(action)
                ep_reward += reward
                if done or truncated:
                    break

            rewards.append(ep_reward)
            lengths.append(eval_env.steps)
            if eval_env.pacman_pos in eval_env.ghost_positions:
                captures += 1

        stats = {
            "avg_reward": float(np.mean(rewards)),
            "std_reward": float(np.std(rewards)),
            "avg_length": float(np.mean(lengths)),
            "capture_rate": captures / num_episodes,
            "captures": captures,
            "episodes": num_episodes,
        }

        print("\n" + "=" * 60)
        print("EVALUATION RESULTS")
        print("=" * 60)
        print(f"Avg Reward: {stats['avg_reward']:+.2f} ± {stats['std_reward']:.2f}")
        print(f"Avg Length: {stats['avg_length']:.1f}")
        print(f"Capture Rate: {stats['capture_rate']:.2%} ({captures}/{num_episodes})")
        print("=" * 60)

        return stats
