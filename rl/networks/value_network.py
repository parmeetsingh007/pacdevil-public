"""
Value (critic) head mapping features to scalar value.
"""
import torch
import torch.nn as nn

from ..config import NetworkConfig


class ValueNetwork(nn.Module):
    def __init__(self, input_dim: int, config: NetworkConfig):
        super().__init__()
        self.head = nn.Sequential(
            nn.Linear(input_dim, config.head_hidden_dim),
            nn.LayerNorm(config.head_hidden_dim),
            nn.ReLU(),
            nn.Dropout(config.dropout_fc),
            nn.Linear(config.head_hidden_dim, 64),
            nn.LayerNorm(64),
            nn.ReLU(),
            nn.Linear(64, 1),
        )
        self._init_weights()

    def _init_weights(self) -> None:
        for m in self.head:
            if isinstance(m, nn.Linear):
                nn.init.orthogonal_(m.weight, gain=1.0)
                nn.init.constant_(m.bias, 0.0)

    def forward(self, features: torch.Tensor) -> torch.Tensor:
        return self.head(features).squeeze(-1)
