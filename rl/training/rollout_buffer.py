"""
Rollout buffer and GAE computation.
"""
from dataclasses import dataclass
from typing import List, Tuple

import numpy as np
import torch


@dataclass
class TrajectorySegment:
    states: torch.Tensor
    actions: torch.Tensor
    logprobs: torch.Tensor
    rewards: torch.Tensor
    dones: torch.Tensor
    values: torch.Tensor


class RolloutBuffer:
    def __init__(self, gamma: float = 0.99, gae_lambda: float = 0.95):
        self.gamma = gamma
        self.gae_lambda = gae_lambda
        self._reset()

    def _reset(self) -> None:
        self.states: List[np.ndarray] = []
        self.actions: List[int] = []
        self.logprobs: List[float] = []
        self.rewards: List[float] = []
        self.dones: List[bool] = []
        self.values: List[float] = []

    def add(self, state: np.ndarray, action: int, logprob: float, reward: float, done: bool, value: float) -> None:
        self.states.append(state)
        self.actions.append(action)
        self.logprobs.append(logprob)
        self.rewards.append(reward)
        self.dones.append(done)
        self.values.append(value)

    def build_segment(self, device: torch.device) -> TrajectorySegment:
        segment = TrajectorySegment(
            states=torch.tensor(np.array(self.states), dtype=torch.float32, device=device),
            actions=torch.tensor(self.actions, dtype=torch.long, device=device),
            logprobs=torch.tensor(self.logprobs, dtype=torch.float32, device=device),
            rewards=torch.tensor(self.rewards, dtype=torch.float32, device=device),
            dones=torch.tensor(self.dones, dtype=torch.float32, device=device),
            values=torch.tensor(self.values, dtype=torch.float32, device=device),
        )
        self._reset()
        return segment

    @staticmethod
    def compute_gae(segment: TrajectorySegment, gamma: float, gae_lambda: float):
        rewards = segment.rewards
        values = torch.cat([segment.values, torch.zeros(1, device=segment.values.device)])
        dones = segment.dones
        n = len(rewards)

        advantages = torch.zeros(n, device=rewards.device)
        gae = 0.0

        for t in reversed(range(n)):
            delta = rewards[t] + gamma * values[t + 1] * (1.0 - dones[t]) - values[t]
            gae = delta + gamma * gae_lambda * (1.0 - dones[t]) * gae
            advantages[t] = gae

        returns = advantages + segment.values
        if n > 1:
            advantages = (advantages - advantages.mean()) / (advantages.std() + 1e-8)

        return returns.detach(), advantages.detach()

    @property
    def size(self) -> int:
        return len(self.states)
