"""
Export trained policy to ONNX or JSON for web integration.
"""
import os
import math

import torch
import torch.nn.functional as F
from typing import Tuple

from ..config import Config
from ..networks.actor_critic import ActorCritic
from ..training.ppo_agent import PPOAgent


def _align_config_with_checkpoint(config: Config, checkpoint: dict) -> Config:
    """Align critical model-shape config values with checkpoint weights.

    This prevents export failures when a stale JSON config is passed in.
    """
    state = checkpoint.get("net_state_dict", checkpoint)

    conv_key = "feature_extractor.conv_init.0.weight"
    fc_key = "fc_shared.0.weight"

    conv_w = state.get(conv_key)
    fc_w = state.get(fc_key)

    if conv_w is not None:
        # Conv shape: [out_channels, in_channels, kH, kW]
        config.env.observation_channels = int(conv_w.shape[1])

    if fc_w is not None:
        # FC shape: [shared_hidden_dim, feature_dim]
        feature_dim = int(fc_w.shape[1])
        final_conv_channels = int(config.network.final_conv_channels)
        if final_conv_channels > 0 and feature_dim % final_conv_channels == 0:
            pool_area = feature_dim // final_conv_channels
            side = int(math.isqrt(pool_area))
            if side * side == pool_area:
                config.network.adaptive_pool_size = side

    return config

class PolicyOnlyWrapper(torch.nn.Module):
    def __init__(self, actor_critic):
        super().__init__()
        self.actor_critic = actor_critic

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        logits, _ = self.actor_critic(x)
        return torch.softmax(logits, dim=-1)


class ExportActorCritic(torch.nn.Module):
    def __init__(self, actor_critic: ActorCritic):
        super().__init__()
        self.actor_critic = actor_critic
        pool_module = self.actor_critic.feature_extractor.conv_final[3]
        self.pool_size = tuple(getattr(pool_module, "output_size", (4, 4)))

    def forward(self, x: torch.Tensor) -> Tuple[torch.Tensor, torch.Tensor]:
        fe = self.actor_critic.feature_extractor
        x = fe.conv_init(x)
        x = fe.res_blocks(x)
        x = fe.global_attention(x)
        x = fe.conv_final[0](x)
        x = fe.conv_final[1](x)
        x = fe.conv_final[2](x)
        x = F.interpolate(x, size=self.pool_size, mode="area")
        x = fe.conv_final[4](x)
        x = x.flatten(start_dim=1)
        shared = self.actor_critic.fc_shared(x)
        logits = self.actor_critic.policy_head(shared)
        values = self.actor_critic.value_head(shared)
        return logits, values


def export_to_onnx(model_path: str, output_path: str, config: Config = None) -> None:
    config = config or Config()
    checkpoint = torch.load(model_path, map_location="cpu", weights_only=True)
    config = _align_config_with_checkpoint(config, checkpoint)
    actor_critic = ActorCritic(obs_shape=config.env.observation_shape, action_dim=config.env.total_actions, config=config.network)
    actor_critic.load_state_dict(checkpoint["net_state_dict"])
    actor_critic.eval()
    export_net = ExportActorCritic(actor_critic)
    wrapper = PolicyOnlyWrapper(export_net)
    wrapper.eval()
    dummy_input = torch.randn(1, *config.env.observation_shape)
    os.makedirs(os.path.dirname(output_path) or ".", exist_ok=True)
    with torch.no_grad():
        torch.onnx.export(
            wrapper,
            dummy_input,
            output_path,
            export_params=True,
            opset_version=11,
            do_constant_folding=True,
            input_names=["observation"],
            output_names=["action_probs"],
            dynamic_axes={"observation": {0: "batch_size"}, "action_probs": {0: "batch_size"}},
        )


def export_to_json_weights(model_path: str, output_path: str, config: Config = None) -> None:
    import json

    config = config or Config()
    agent = PPOAgent(config=config, device="cpu")
    checkpoint = torch.load(model_path, map_location="cpu", weights_only=True)
    agent.net.load_state_dict(checkpoint["net_state_dict"])

    weights = {}
    for name, param in agent.net.named_parameters():
        weights[name] = param.detach().cpu().numpy().tolist()

    os.makedirs(os.path.dirname(output_path) or ".", exist_ok=True)
    with open(output_path, "w") as f:
        json.dump(weights, f)


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description="Export trained policy to ONNX or JSON weights")
    parser.add_argument("model_path", help="Path to checkpoint (.pt)")
    parser.add_argument("output_path", help="Path to write ONNX file")
    parser.add_argument("--config", help="Config JSON path", default=None)
    args = parser.parse_args()

    cfg = Config.from_file_or_default(args.config)
    export_to_onnx(args.model_path, args.output_path, cfg)
