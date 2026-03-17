"""
Centralized configuration for PPO training.
"""

import json
import os
from dataclasses import dataclass, field, asdict
from typing import Optional, Tuple


@dataclass
class EnvironmentConfig:
    grid_size: int = 21
    max_steps: int = 300
    num_ghosts: int = 4
    prediction_horizon: int = 3
    num_actions_per_ghost: int = 5
    observation_channels: int = 11
    trap_freeze_duration: int = 3
    ghost_teleport_cooldown_steps: int = 20
    ghost_teleport_interval_min_steps: int = 35
    ghost_teleport_interval_max_steps: int = 70
    ghost_phase_duration_steps: int = 16
    ghost_phase_interval_min_steps: int = 70
    ghost_phase_interval_max_steps: int = 120

    @property
    def total_actions(self) -> int:
        return self.num_ghosts * self.num_actions_per_ghost

    @property
    def observation_shape(self) -> Tuple[int, int, int]:
        return (self.observation_channels, self.grid_size, self.grid_size)


@dataclass
class NetworkConfig:
    conv_channels: Tuple[int, ...] = (32, 64)
    num_residual_blocks: int = 4
    residual_channels: int = 64
    final_conv_channels: int = 128
    adaptive_pool_size: int = 1
    shared_hidden_dim: int = 512
    shared_output_dim: int = 256
    head_hidden_dim: int = 128
    use_batch_norm: bool = True
    use_attention: bool = True
    dropout_conv: float = 0.1
    dropout_fc: float = 0.1


@dataclass
class PPOConfig:
    learning_rate: float = 3e-4
    gamma: float = 0.99
    gae_lambda: float = 0.95
    clip_epsilon: float = 0.2
    value_loss_coef: float = 0.5
    entropy_coef: float = 0.01
    max_grad_norm: float = 0.5
    ppo_epochs: int = 8
    batch_size: int = 512
    value_clip: float = 0.2
    target_kl: float = 0.015
    weight_decay: float = 1e-4
    lr_scheduler_T0: int = 100
    lr_scheduler_T_mult: int = 2
    lr_min: float = 1e-6


@dataclass
class TrainingConfig:
    num_updates: int = 600
    rollout_steps: int = 512
    num_envs: int = 8
    save_interval: int = 50
    plot_interval: int = 100
    render_interval: int = 50
    eval_episodes: int = 50
    eval_render_episodes: int = 5
    model_dir: str = "trained_models"
    log_dir: str = "training_logs"
    seed: int = 42


@dataclass
class Config:
    env: EnvironmentConfig = field(default_factory=EnvironmentConfig)
    network: NetworkConfig = field(default_factory=NetworkConfig)
    ppo: PPOConfig = field(default_factory=PPOConfig)
    training: TrainingConfig = field(default_factory=TrainingConfig)

    def save(self, filepath: str) -> None:
        os.makedirs(os.path.dirname(filepath) or ".", exist_ok=True)
        with open(filepath, "w") as f:
            json.dump(asdict(self), f, indent=2)

    @classmethod
    def load(cls, filepath: str) -> "Config":
        with open(filepath, "r") as f:
            data = json.load(f)
        config = cls(
            env=EnvironmentConfig(**data.get("env", {})),
            network=NetworkConfig(**data.get("network", {})),
            ppo=PPOConfig(**data.get("ppo", {})),
            training=TrainingConfig(**data.get("training", {})),
        )
        return config

    @classmethod
    def from_file_or_default(cls, filepath: Optional[str] = None) -> "Config":
        if filepath and os.path.exists(filepath):
            return cls.load(filepath)
        return cls()
