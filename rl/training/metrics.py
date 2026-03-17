"""
Training metrics collector and simple plotting utilities.
"""
import json
import os
from typing import Dict, List

import matplotlib.pyplot as plt


class TrainingMetrics:
    TRACKED_KEYS = [
        "episode_rewards",
        "episode_lengths",
        "capture_rates",
        "formation_bonuses",
        "policy_losses",
        "value_losses",
        "entropies",
        "kl_divergences",
        "learning_rates",
    ]

    def __init__(self):
        self.data: Dict[str, List[float]] = {key: [] for key in self.TRACKED_KEYS}

    def record(self, update_data: Dict[str, float]) -> None:
        for key, value in update_data.items():
            if key in self.data:
                self.data[key].append(value)

    def save(self, filepath: str) -> None:
        os.makedirs(os.path.dirname(filepath) or ".", exist_ok=True)
        with open(filepath, "w") as f:
            json.dump(self.data, f, indent=2)

    def load(self, filepath: str) -> None:
        with open(filepath, "r") as f:
            loaded = json.load(f)
        for key in self.TRACKED_KEYS:
            if key in loaded:
                self.data[key] = loaded[key]

    def plot(self, save_path: str = None) -> None:
        fig, axes = plt.subplots(2, 3, figsize=(18, 12))
        plot_configs = [
            ("episode_rewards", "Episode Rewards", "Reward"),
            ("capture_rates", "Capture Rates", "Rate"),
            ("formation_bonuses", "Formation Bonuses", "Count"),
            ("policy_losses", "Policy Loss", "Loss"),
            ("entropies", "Policy Entropy", "Entropy"),
            ("learning_rates", "Learning Rate", "LR"),
        ]

        for ax, (key, title, ylabel) in zip(axes.flat, plot_configs):
            values = self.data.get(key, [])
            if values:
                ax.plot(values)
                ax.set_title(title)
                ax.set_xlabel("Update")
                ax.set_ylabel(ylabel)
                ax.grid(True)

        plt.tight_layout()
        if save_path:
            os.makedirs(os.path.dirname(save_path) or ".", exist_ok=True)
            plt.savefig(save_path, dpi=300, bbox_inches="tight")
        plt.close(fig)
