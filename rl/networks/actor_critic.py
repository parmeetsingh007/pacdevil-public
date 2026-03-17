"""
Combined actor-critic network with shared backbone.
"""
import numpy as np
import torch
import torch.nn as nn
from typing import Tuple

from ..config import NetworkConfig
from .feature_extractor import FeatureExtractor
from .policy_network import PolicyNetwork
from .value_network import ValueNetwork


class ActorCritic(nn.Module):
    def __init__(self, obs_shape: Tuple[int, int, int], action_dim: int, config: NetworkConfig):
        super().__init__()
        self.obs_shape = obs_shape
        self.feature_extractor = FeatureExtractor(obs_shape, config)
        feat_dim = self.feature_extractor.output_dim

        self.fc_shared = nn.Sequential(
            nn.Linear(feat_dim, config.shared_hidden_dim),
            nn.LayerNorm(config.shared_hidden_dim),
            nn.ReLU(),
            nn.Dropout(config.dropout_fc),
            nn.Linear(config.shared_hidden_dim, config.shared_output_dim),
            nn.LayerNorm(config.shared_output_dim),
            nn.ReLU(),
        )
        self._init_shared_weights()

        self.policy_head = PolicyNetwork(config.shared_output_dim, action_dim, config)
        self.value_head = ValueNetwork(config.shared_output_dim, config)

    def _init_shared_weights(self) -> None:
        for m in self.fc_shared:
            if isinstance(m, nn.Linear):
                nn.init.orthogonal_(m.weight, np.sqrt(2))
                nn.init.constant_(m.bias, 0.0)
            elif isinstance(m, (nn.BatchNorm2d, nn.LayerNorm)):
                try:
                    nn.init.constant_(m.weight, 1.0)
                    nn.init.constant_(m.bias, 0.0)
                except Exception:
                    pass

    def forward(self, x: torch.Tensor) -> Tuple[torch.Tensor, torch.Tensor]:
        if x.dim() == 2:
            x = x.view(-1, *self.obs_shape)

        features = self.feature_extractor(x)
        shared = self.fc_shared(features)
        logits = self.policy_head(shared)
        values = self.value_head(shared)
        return logits, values
