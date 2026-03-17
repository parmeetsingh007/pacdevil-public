"""
Policy (actor) head mapping features to action logits.
"""
import torch
import torch.nn as nn

from ..config import NetworkConfig


class PolicyNetwork(nn.Module):
    def __init__(self, input_dim: int, action_dim: int, config: NetworkConfig):
        super().__init__()
        self.head = nn.Sequential(
            nn.Linear(input_dim, config.head_hidden_dim),
            nn.LayerNorm(config.head_hidden_dim),
            nn.ReLU(),
            nn.Dropout(config.dropout_fc),
            nn.Linear(config.head_hidden_dim, action_dim),
        )
        self._init_weights()

    def _init_weights(self) -> None:
        for m in self.head:
            if isinstance(m, nn.Linear):
                nn.init.orthogonal_(m.weight, gain=1.0)
                nn.init.constant_(m.bias, 0.0)
        final_linear = self.head[-1]
        nn.init.orthogonal_(final_linear.weight, gain=0.01) # we are using a small gain for the final layer to prevent large initial action probabilities initially

    def forward(self, features: torch.Tensor) -> torch.Tensor:
        return self.head(features)
