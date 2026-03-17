"""
Training entry point for PPO agent.
"""

import os
# allow duplicate OpenMP runtime (unsafe workaround)
os.environ["KMP_DUPLICATE_LIB_OK"] = "TRUE"

import argparse
import random

import numpy as np
import torch

from .config import Config
from .training.trainer import Trainer
from .export.onnx_export import export_to_onnx


def set_seeds(seed: int) -> None:
    random.seed(seed)
    np.random.seed(seed)
    torch.manual_seed(seed)
    if torch.cuda.is_available():
        torch.cuda.manual_seed(seed)


def main():
    parser = argparse.ArgumentParser(description="Train PPO agent for Pac-Devil")
    parser.add_argument("--config", type=str, default=None)
    parser.add_argument("--export", action="store_true")
    parser.add_argument("--eval-only", type=str, default=None)
    args = parser.parse_args()

    config = Config.from_file_or_default(args.config)
    set_seeds(config.training.seed)

    trainer = Trainer(config)

    if args.eval_only:
        trainer.evaluate(model_path=args.eval_only)
    else:
        trainer.train()
        if args.export:
            import os
            model_path = os.path.join(config.training.model_dir, "final_model.pt")
            onnx_path = os.path.join(config.training.model_dir, "ghost_policy.onnx")
            export_to_onnx(model_path, onnx_path, config)


if __name__ == "__main__":
    main()
