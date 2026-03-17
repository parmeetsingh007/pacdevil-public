"""
Convolutional feature extractor with residual blocks and attention.
"""
import torch
import torch.nn as nn
import torch.nn.functional as F
from typing import Tuple

from ..config import NetworkConfig


class SpatialAttention(nn.Module):
    def __init__(self, channels: int):
        super().__init__()
        self.gate = nn.Sequential(nn.Conv2d(channels, 1, kernel_size=1), nn.Sigmoid())

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        attention_weights = self.gate(x)
        return x * attention_weights


class ResidualBlock(nn.Module):
    def __init__(self, channels: int, use_attention: bool = True):
        super().__init__()
        self.conv1 = nn.Conv2d(channels, channels, 3, padding=1)
        self.bn1 = nn.BatchNorm2d(channels)
        self.conv2 = nn.Conv2d(channels, channels, 3, padding=1)
        self.bn2 = nn.BatchNorm2d(channels)
        self.attention = SpatialAttention(channels) if use_attention else nn.Identity()

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        residual = x
        out = F.relu(self.bn1(self.conv1(x)))
        out = self.bn2(self.conv2(out))
        out = self.attention(out)
        return F.relu(out + residual)


class FeatureExtractor(nn.Module):
    def __init__(self, obs_shape: Tuple[int, int, int], config: NetworkConfig):
        super().__init__()
        in_channels = obs_shape[0]
        c1, c2 = config.conv_channels

        layers = [
            nn.Conv2d(in_channels, c1, 3, padding=1),
            nn.BatchNorm2d(c1) if config.use_batch_norm else nn.Identity(),
            nn.ReLU(),
            nn.Conv2d(c1, c2, 3, stride=2, padding=1),
            nn.BatchNorm2d(c2) if config.use_batch_norm else nn.Identity(),
            nn.ReLU(),
            nn.Dropout2d(config.dropout_conv),
        ]
        self.conv_init = nn.Sequential(*layers)

        self.res_blocks = nn.Sequential(*[ResidualBlock(c2, use_attention=config.use_attention) for _ in range(config.num_residual_blocks)])
        self.global_attention = SpatialAttention(c2) if config.use_attention else nn.Identity()

        self.conv_final = nn.Sequential(
            nn.Conv2d(c2, config.final_conv_channels, 3, padding=1),
            nn.BatchNorm2d(config.final_conv_channels) if config.use_batch_norm else nn.Identity(),
            nn.ReLU(),
            nn.AdaptiveAvgPool2d((config.adaptive_pool_size, config.adaptive_pool_size)),
            nn.Dropout2d(config.dropout_conv),
        )

        with torch.no_grad():
            dummy = torch.zeros(1, *obs_shape)
            out = self.conv_final(self.global_attention(self.res_blocks(self.conv_init(dummy))))
            self.output_dim = out.view(1, -1).size(1)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        x = self.conv_init(x)
        x = self.res_blocks(x)
        x = self.global_attention(x)
        x = self.conv_final(x)
        return x.flatten(start_dim=1)
