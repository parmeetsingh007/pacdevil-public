"""
Evaluation entry point for trained PPO agent.
"""
import argparse
import json
import os
from datetime import datetime

import numpy as np
import random
import torch

from .config import Config
from .training.trainer import Trainer


def main():
    parser = argparse.ArgumentParser(description="Evaluate trained Pac-Devil agent")
    parser.add_argument("model_path", type=str)
    parser.add_argument("--config", type=str, default=None)
    parser.add_argument("--episodes", type=int, default=50)
    parser.add_argument("--render", type=int, default=5)
    args = parser.parse_args()

    config = Config.from_file_or_default(args.config)
    config.training.eval_episodes = args.episodes
    config.training.eval_render_episodes = args.render

    random.seed(config.training.seed)
    np.random.seed(config.training.seed)
    torch.manual_seed(config.training.seed)

    trainer = Trainer(config)
    stats = trainer.evaluate(model_path=args.model_path, num_episodes=args.episodes, render_episodes=args.render)

    results = {"model_path": args.model_path, "timestamp": datetime.now().isoformat(), **stats}
    out_path = f"eval_{datetime.now().strftime('%Y%m%d_%H%M%S')}.json"
    with open(out_path, "w") as f:
        json.dump(results, f, indent=2)
    print(f"Results saved to {out_path}")


if __name__ == "__main__":
    main()
