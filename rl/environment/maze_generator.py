"""
Maze generation utilities for Pac-Devil env.
"""
import random
from typing import Set, Tuple

import numpy as np


def generate_pacman_maze(grid_size: int, seed: int = 42, braid_probability: float = 0.08) -> Set[Tuple[int, int]]:
    if grid_size % 2 == 0:
        grid_size += 1

    H = W = grid_size
    maze = np.ones((H, W), dtype=np.int8)

    rng = random.Random(seed)

    def _carve(cx: int, cy: int) -> None:
        maze[cy, cx] = 0
        directions = [(0, -2), (0, 2), (-2, 0), (2, 0)]
        rng.shuffle(directions)
        for dx, dy in directions:
            nx, ny = cx + dx, cy + dy
            if 0 < nx < W // 2 and 0 < ny < H - 1 and maze[ny, nx] == 1:
                maze[cy + dy // 2, cx + dx // 2] = 0
                _carve(nx, ny)

    _carve(1, 1)

    for y in range(H):
        for x in range(W // 2):
            maze[y, W - 1 - x] = maze[y, x]

    np_rng = np.random.RandomState(seed)
    for y in range(1, H - 1):
        for x in range(1, W - 1):
            if maze[y, x] == 1:
                vertical_passage = maze[y - 1, x] == 0 and maze[y + 1, x] == 0
                horizontal_passage = maze[y, x - 1] == 0 and maze[y, x + 1] == 0
                if (vertical_passage or horizontal_passage) and np_rng.random() < braid_probability:
                    maze[y, x] = 0

    # Build a Pacman-style ghost house near the top-center, similar to runtime map layout.
    house_left = W // 2 - 3
    house_right = W // 2 + 3
    house_top = 2
    house_bot = min(H - 2, 8)
    house_door_x = W // 2

    for r in range(house_top, house_bot + 1):
        for c in range(house_left, house_right + 1):
            is_border = r in (house_top, house_bot) or c in (house_left, house_right)
            if is_border:
                if r == house_top and c == house_door_x:
                    maze[r, c] = 0
                else:
                    maze[r, c] = 1
            else:
                maze[r, c] = 0

    if house_top - 1 >= 1:
        maze[house_top - 1, house_door_x] = 0

    walls: Set[Tuple[int, int]] = set()
    for y in range(H):
        for x in range(W):
            if maze[y, x] == 1:
                walls.add((x, y))

    return walls


def generate_strategic_traps(grid_size: int, walls: Set[Tuple[int, int]], num_traps: int, seed: int = 0):
    candidates = []
    for y in range(3, grid_size - 3):
        for x in range(3, grid_size - 3):
            if (x, y) not in walls:
                open_neighbors = sum(
                    1
                    for dx, dy in [(0, -1), (0, 1), (-1, 0), (1, 0)]
                    if (x + dx, y + dy) not in walls
                )
                if open_neighbors >= 3:
                    candidates.append((x, y))

    if len(candidates) < num_traps:
        return set(candidates)

    rng = np.random.RandomState(seed)
    indices = rng.choice(len(candidates), num_traps, replace=False)
    return {candidates[i] for i in indices}
