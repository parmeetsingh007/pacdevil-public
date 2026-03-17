"""
Gymnasium environment for Pac-Devil multi-ghost RL training.
"""
from typing import Any, Dict, List, Optional, Set, Tuple
import heapq
import time

import gymnasium as gym
import numpy as np
from gymnasium import spaces

from ..config import EnvironmentConfig
from ..utils.path_cache import PathCache
from .maze_generator import generate_pacman_maze, generate_strategic_traps

# Optional numba-accelerated BFS distance. If numba is unavailable this
# remains disabled and the code will fall back to the Python A*/BFS logic.
try:
    from numba import njit  # type: ignore[reportMissingImports]

    @njit
    def _bfs_numba(walls_flat, H, W, sx, sy, gx, gy):
        # walls_flat is a 1D uint8 array of shape (H*W,)
        # simple circular queue implemented with preallocated arrays
        max_size = H * W
        qx = np.empty(max_size, np.int32)
        qy = np.empty(max_size, np.int32)
        visited = np.zeros(max_size, np.uint8)
        dist = np.empty(max_size, np.int32)
        for i in range(max_size):
            dist[i] = -1

        head = 0
        tail = 0

        start_idx = sy * W + sx
        goal_idx = gy * W + gx

        if sx == gx and sy == gy:
            return 0

        qx[tail] = sx
        qy[tail] = sy
        visited[start_idx] = 1
        dist[start_idx] = 0
        tail += 1

        while head < tail:
            cx = qx[head]
            cy = qy[head]
            head += 1

            cidx = cy * W + cx
            cd = dist[cidx]

            # neighbors (up, down, left, right)
            for dx, dy in ((0, -1), (0, 1), (-1, 0), (1, 0)):
                nx = cx + dx
                ny = cy + dy

                if nx < 0 or nx >= W or ny < 0 or ny >= H:
                    continue

                nidx = ny * W + nx
                if walls_flat[nidx] != 0:
                    continue
                if visited[nidx] != 0:
                    continue

                visited[nidx] = 1
                dist[nidx] = cd + 1

                if nx == gx and ny == gy:
                    return dist[nidx]

                qx[tail] = nx
                qy[tail] = ny
                tail += 1

        return 2147483647

    _NUMBA_AVAILABLE = True
except Exception:
    _NUMBA_AVAILABLE = False


class PacDevilEnv(gym.Env):
    metadata = {"render_modes": ["human"]}
 
    DIRECTION_DELTAS = [(0, 0), (0, -1), (0, 1), (-1, 0), (1, 0)]

    def __init__(self, config: Optional[EnvironmentConfig] = None, render_mode: Optional[str] = None):
        super().__init__()
        self.config = config or EnvironmentConfig()
        self.render_mode = render_mode

        gs = self.config.grid_size
        if gs % 2 == 0:
            gs += 1
            self.config.grid_size = gs

        self.action_space = spaces.Discrete(self.config.total_actions)
        self.observation_space = spaces.Box(low=0.0, high=1.0, shape=self.config.observation_shape, dtype=np.float32)

        self.walls: Set[Tuple[int, int]] = set()
        self.traps: Set[Tuple[int, int]] = set()
        self.original_walls: Set[Tuple[int, int]] = set()
        self.ghost_positions: List[Tuple[int, int]] = []
        self.pacman_pos: Tuple[int, int] = (0, 0)
        self.visited = np.zeros((gs, gs), dtype=np.float32)

        self.ghost_visited: List[List[Tuple[int, int]]] = [[] for _ in range(self.config.num_ghosts)]
        self.ghost_stuck_counters = [0] * self.config.num_ghosts
        self.pacman_trajectory: List[Tuple[int, int]] = []
        self.capture_history: List[int] = []

        self.path_cache = PathCache(max_size=10000)

        self.steps = 0
        self.trap_timer = 0
        self.episode_count = 0
        self.formation_bonus_count = 0
        self.capture_count = 0
        self.maze_seed = 42
        self._first_reset_called = False

        self.prediction_weights = [0.7, 0.2, 0.1]

        self.ghost_is_phasing: List[bool] = [False] * self.config.num_ghosts
        self.ghost_phase_timers: List[int] = [0] * self.config.num_ghosts
        self.ghost_teleport_cooldowns: List[int] = [0] * self.config.num_ghosts
        self.next_ghost_phase_step = 0
        self.next_ghost_teleport_step = 0

    def get_difficulty(self) -> float:
        ep = self.episode_count
        if ep <= 100:
            return 0.3
        elif ep <= 300:
            return 0.6
        elif ep <= 600:
            return 0.85
        return 1.0

    def reset(self, *, seed: Optional[int] = None, options: Optional[Dict[str, Any]] = None):
        super().reset(seed=seed)
        self.episode_count += 1
        gs = self.config.grid_size

        should_regenerate = not self._first_reset_called
        if self.episode_count > 300 and self.episode_count % 20 == 0:
            should_regenerate = True

        if should_regenerate:
            difficulty = self.get_difficulty()
            braid_prob = 0.05 if difficulty <= 0.5 else (0.08 if difficulty <= 0.8 else 0.12)
            # Keep regeneration stochastic but reproducible under Gym seeds.
            self.maze_seed = int(self.np_random.integers(0, 2**31 - 1))
            self.walls = generate_pacman_maze(gs, seed=self.maze_seed, braid_probability=braid_prob)
            if not self.original_walls:
                self.original_walls = self.walls.copy()

            num_traps = 1 if difficulty <= 0.5 else (2 if difficulty <= 0.8 else 3)
            trap_seed = int(self.np_random.integers(0, 2**31 - 1))
            self.traps = generate_strategic_traps(gs, self.walls, num_traps, seed=trap_seed)
            self._first_reset_called = True
            self.path_cache.clear()

        # Maintain a compact numpy mask of walls for fast numba BFS queries.
        try:
            mask = np.zeros((gs, gs), dtype=np.uint8)
            for (wx, wy) in self.walls:
                if 0 <= wy < gs and 0 <= wx < gs:
                    mask[wy, wx] = 1
            self._walls_mask = mask.ravel()
        except Exception:
            self._walls_mask = None

        self.visited.fill(0)
        self.ghost_visited = [[] for _ in range(self.config.num_ghosts)]
        self.ghost_stuck_counters = [0] * self.config.num_ghosts
        self.pacman_trajectory = []
        self.steps = 0
        self.trap_timer = 0
        self.formation_bonus_count = 0
        self.capture_count = 0
        self.ghost_is_phasing = [False] * self.config.num_ghosts
        self.ghost_phase_timers = [0] * self.config.num_ghosts
        self.ghost_teleport_cooldowns = [0] * self.config.num_ghosts
        self.next_ghost_phase_step = int(self.np_random.integers(
            self.config.ghost_phase_interval_min_steps,
            self.config.ghost_phase_interval_max_steps + 1,
        ))
        self.next_ghost_teleport_step = int(self.np_random.integers(
            self.config.ghost_teleport_interval_min_steps,
            self.config.ghost_teleport_interval_max_steps + 1,
        ))

        used: Set[Tuple[int, int]] = set()
        self.ghost_positions = []
        for _ in range(self.config.num_ghosts):
            pos = self._random_free_position(exclude=used)
            self.ghost_positions.append(pos)
            used.add(pos)

        ghost_center = (
            sum(g[0] for g in self.ghost_positions) // self.config.num_ghosts,
            sum(g[1] for g in self.ghost_positions) // self.config.num_ghosts,
        )
        self.pacman_pos = self._random_free_position()
        for _ in range(50):
            if self._manhattan(ghost_center, self.pacman_pos) >= 10:
                break
            self.pacman_pos = self._random_free_position()

        return self._build_observation(), {}

    def step(self, action: int):
        self.steps += 1
        difficulty = self.get_difficulty()
        self._update_timed_ghost_events()

        action = int(action)
        if action < 0 or action >= self.config.total_actions:
            raise ValueError(f"Invalid action {action}; expected [0, {self.config.total_actions - 1}]")

        ghost_idx = action // self.config.num_actions_per_ghost
        direction = action % self.config.num_actions_per_ghost

        old_pacman_pos = self.pacman_pos
        old_pos = self.ghost_positions[ghost_idx]
        self.ghost_visited[ghost_idx].append(old_pos)
        if len(self.ghost_visited[ghost_idx]) > 8:
            self.ghost_visited[ghost_idx].pop(0)
        new_pos = self._apply_move(old_pos, direction, can_phase=self.ghost_is_phasing[ghost_idx])
        self.ghost_positions[ghost_idx] = new_pos

        self.pacman_trajectory.append(self.pacman_pos)
        if len(self.pacman_trajectory) > 10:
            self.pacman_trajectory.pop(0)

        for i in range(self.config.num_ghosts):
            if i != ghost_idx:
                ai_action = self._ghost_predictive_action(i)
                self.ghost_positions[i] = self._apply_move(
                    self.ghost_positions[i],
                    ai_action,
                    can_phase=self.ghost_is_phasing[i],
                )

        if self.trap_timer > 0:
            self.trap_timer -= 1
        else:
            pacman_action = self._pacman_heuristic_action()
            self.pacman_pos = self._apply_move(self.pacman_pos, pacman_action)
            if self.pacman_pos in self.traps:
                self.trap_timer = self.config.trap_freeze_duration

        for gx, gy in self.ghost_positions:
            self.visited[gy, gx] = 1.0
        self.visited *= 0.97

        reward = self._compute_reward(ghost_idx, old_pos, new_pos)

        done = False
        info: Dict[str, Any] = {}
        crossed_paths = old_pacman_pos in self.ghost_positions and self.pacman_pos == old_pos
        if self.pacman_pos in self.ghost_positions or crossed_paths:
            reward += 20.0 * difficulty
            done = True
            self.capture_count += 1
            self.capture_history.append(1)
            info["capture"] = True
            return self._build_observation(), reward, done, False, info

        self.capture_history.append(0)
        info["capture"] = False

        truncated = self.steps >= self.config.max_steps
        if truncated:
            min_dist = min(self._bfs_distance(g, self.pacman_pos) for g in self.ghost_positions)
            if min_dist <= 2:
                reward += 2.0
            elif min_dist <= 5:
                reward += 1.0

        reward = float(np.clip(reward, -2.0, 25.0))
        return self._build_observation(), reward, done, truncated, info

    def _build_observation(self) -> np.ndarray:
        gs = self.config.grid_size
        obs = np.zeros((self.config.observation_channels, gs, gs), dtype=np.float32)

        for x, y in self.walls:
            obs[0, y, x] = 1.0

        obs[1, self.pacman_pos[1], self.pacman_pos[0]] = 1.0

        for x, y in self.traps:
            obs[2, y, x] = 1.0

        for i, (gx, gy) in enumerate(self.ghost_positions):
            if i < 4:
                obs[3 + i, gy, gx] = 1.0

        for gx, gy in self.ghost_positions:
            obs[7, gy, gx] += 1.0
        obs[7] = np.clip(obs[7], 0.0, 1.0)

        obs[8] = self.visited.copy()

        if self.config.observation_channels > 9:
            for i, (gx, gy) in enumerate(self.ghost_positions):
                if self.ghost_is_phasing[i]:
                    obs[9, gy, gx] = 1.0

        if self.config.observation_channels > 10:
            max_cd = max(1, self.config.ghost_teleport_cooldown_steps)
            for i, (gx, gy) in enumerate(self.ghost_positions):
                obs[10, gy, gx] = min(1.0, self.ghost_teleport_cooldowns[i] / max_cd)

        return obs

    def _compute_reward(self, ghost_idx: int, old_pos: Tuple[int, int], new_pos: Tuple[int, int]) -> float:
        d = self.get_difficulty()
        reward = 0.0

        old_dist = self._bfs_distance(old_pos, self.pacman_pos)
        new_dist = self._bfs_distance(new_pos, self.pacman_pos)
        if old_dist < float("inf") and new_dist < float("inf"):
            reward += (old_dist - new_dist) * 0.25 * d
            if new_dist <= 2:
                reward += 0.6 * d
            elif new_dist <= 5:
                reward += 0.25 * d
            elif new_dist <= 8:
                reward += 0.1 * d
        elif new_dist == float("inf"):
            reward -= 0.05 * d

        ghost_dists = [self._bfs_distance(g, self.pacman_pos) for g in self.ghost_positions]
        valid_dists = [x for x in ghost_dists if x < float("inf")]
        if len(valid_dists) >= 2 and (sum(valid_dists) / len(valid_dists)) <= 8:
            reward += 0.4 * d
            self.formation_bonus_count += 1

        spacings = [
            self._manhattan(self.ghost_positions[i], self.ghost_positions[j])
            for i in range(self.config.num_ghosts)
            for j in range(i + 1, self.config.num_ghosts)
        ]
        if spacings:
            avg_spacing = sum(spacings) / len(spacings)
            if avg_spacing > 5:
                reward += 0.25 * d
            elif avg_spacing < 3:
                reward -= 0.15 * d

        visited = self.ghost_visited[ghost_idx]
        if len(visited) >= 8 and len(set(visited[-8:])) <= 2:
            self.ghost_stuck_counters[ghost_idx] += 1
            reward -= 0.015 * min(self.ghost_stuck_counters[ghost_idx], 3)
        elif len(visited) >= 8:
            self.ghost_stuck_counters[ghost_idx] = max(0, self.ghost_stuck_counters[ghost_idx] - 1)

        reward -= 0.001
        return reward

    def _apply_move(self, pos: Tuple[int, int], direction: int, can_phase: bool = False) -> Tuple[int, int]:
        x, y = pos
        dx, dy = self.DIRECTION_DELTAS[direction]
        nx, ny = x + dx, y + dy
        gs = self.config.grid_size

        new_pos = (nx, ny)
        if 0 <= nx < gs and 0 <= ny < gs and (can_phase or new_pos not in self.walls):
            return new_pos
        return pos

    def _get_neighbors(self, pos: Tuple[int, int]):
        x, y = pos
        gs = self.config.grid_size
        neighbors = []
        for dx, dy in [(0, -1), (0, 1), (-1, 0), (1, 0)]:
            nx, ny = x + dx, y + dy
            if 0 <= nx < gs and 0 <= ny < gs and (nx, ny) not in self.walls:
                neighbors.append((nx, ny))
        return neighbors

    @staticmethod
    def _manhattan(a: Tuple[int, int], b: Tuple[int, int]) -> int:
        return abs(a[0] - b[0]) + abs(a[1] - b[1])

    def _astar(self, start: Tuple[int, int], goal: Tuple[int, int]):
        if start == goal:
            return []

        cache_key = (start, goal)
        cached = self.path_cache.get(cache_key)
        if cached is not None:
            return cached

        open_set = []
        heapq.heappush(open_set, (0.0, 0, start))
        came_from = {}
        g_score = {start: 0}
        closed = set()

        while open_set:
            _, g, current = heapq.heappop(open_set)
            if current in closed:
                continue
            closed.add(current)

            if current == goal:
                path = []
                while current in came_from:
                    path.append(current)
                    current = came_from[current]
                path.reverse()
                self.path_cache.put(cache_key, path)
                return path

            for neighbor in self._get_neighbors(current):
                tentative_g = g + 1
                if neighbor not in g_score or tentative_g < g_score[neighbor]:
                    came_from[neighbor] = current
                    g_score[neighbor] = tentative_g
                    f = tentative_g + self._manhattan(neighbor, goal)
                    heapq.heappush(open_set, (f, tentative_g, neighbor))

        self.path_cache.put(cache_key, [])
        return []

    def _bfs_distance(self, start: Tuple[int, int], goal: Tuple[int, int]) -> float:
        # Use numba-accelerated BFS when available and a precomputed walls mask exists.
        if start == goal:
            return 0

        if _NUMBA_AVAILABLE and getattr(self, "_walls_mask", None) is not None:
            sx, sy = start
            gx, gy = goal
            # walls_mask is ravelled row-major
            try:
                d = _bfs_numba(self._walls_mask, self.config.grid_size, self.config.grid_size, sx, sy, gx, gy)
                if d >= 2147483647:
                    return float("inf")
                return int(d)
            except Exception:
                # Fall back to Python A* if numba call fails
                pass

        path = self._astar(start, goal)
        return len(path) if path else float("inf")

    def _predict_pacman_positions(self, ghost_idx: int):
        predictions = [self.pacman_pos]

        if len(self.pacman_trajectory) >= 2:
            recent = self.pacman_trajectory[-3:] if len(self.pacman_trajectory) >= 3 else self.pacman_trajectory
            vectors = [
                (recent[i + 1][0] - recent[i][0], recent[i + 1][1] - recent[i][1])
                for i in range(len(recent) - 1)
            ]
            if vectors:
                avg_dx = sum(v[0] for v in vectors) / len(vectors)
                avg_dy = sum(v[1] for v in vectors) / len(vectors)
                if len(vectors) >= 2:
                    avg_dx = vectors[-1][0] * 0.7 + avg_dx * 0.3
                    avg_dy = vectors[-1][1] * 0.7 + avg_dy * 0.3

                near = self._clamp((self.pacman_pos[0] + int(round(avg_dx * 2)), self.pacman_pos[1] + int(round(avg_dy * 2))))
                far = self._clamp((self.pacman_pos[0] + int(round(avg_dx * 4)), self.pacman_pos[1] + int(round(avg_dy * 4))))
                predictions.extend([near, far])
            else:
                predictions.append(self.pacman_pos)
        else:
            if ghost_idx < len(self.ghost_positions):
                gp = self.ghost_positions[ghost_idx]
                dx = self.pacman_pos[0] - gp[0]
                dy = self.pacman_pos[1] - gp[1]
                length = max(abs(dx), abs(dy), 1)
                escape = self._clamp((self.pacman_pos[0] + int(round(dx / length * 3)), self.pacman_pos[1] + int(round(dy / length * 3))))
                predictions.append(escape)

        while len(predictions) < 3:
            predictions.append(predictions[-1])
        return predictions[:3]

    def _clamp(self, pos: Tuple[int, int]) -> Tuple[int, int]:
        gs = self.config.grid_size
        return (max(0, min(pos[0], gs - 1)), max(0, min(pos[1], gs - 1)))

    def _ghost_predictive_action(self, ghost_idx: int) -> int:
        ghost_pos = self.ghost_positions[ghost_idx]
        predictions = self._predict_pacman_positions(ghost_idx)
        best_action = 0
        best_score = float("-inf")

        for action in range(5):
            new_pos = self._apply_move(ghost_pos, action, can_phase=self.ghost_is_phasing[ghost_idx])
            total = 0.0

            for i, (pred, weight) in enumerate(zip(predictions, self.prediction_weights)):
                dist = self._bfs_distance(new_pos, pred)
                score = -1000.0 if dist == float("inf") else 100.0 / (dist + 1)
                total += score * weight

            for j, other in enumerate(self.ghost_positions):
                if j != ghost_idx:
                    d = self._bfs_distance(new_pos, other)
                    if 3 <= d <= 8:
                        total += 5
                    elif d > 12:
                        total -= 2

                    if d <= 5:
                        p2o = self._bfs_distance(self.pacman_pos, other)
                        p2c = self._bfs_distance(self.pacman_pos, new_pos)
                        if p2o <= 8 and p2c <= 8:
                            o2c = self._bfs_distance(other, new_pos)
                            if o2c >= 6:
                                total += 8

            if action == 0:
                total -= 10

            if total > best_score:
                best_score = total
                best_action = action

        return best_action

    def _update_timed_ghost_events(self) -> None:
        # Cooldowns and active phase timers are tracked in environment steps.
        for i in range(self.config.num_ghosts):
            if self.ghost_teleport_cooldowns[i] > 0:
                self.ghost_teleport_cooldowns[i] -= 1
            if self.ghost_phase_timers[i] > 0:
                self.ghost_phase_timers[i] -= 1
                if self.ghost_phase_timers[i] == 0:
                    self.ghost_is_phasing[i] = False

        if self.steps >= self.next_ghost_phase_step:
            self._activate_ghost_phasing()
            self.next_ghost_phase_step = self.steps + int(self.np_random.integers(
                self.config.ghost_phase_interval_min_steps,
                self.config.ghost_phase_interval_max_steps + 1,
            ))

        if self.steps >= self.next_ghost_teleport_step:
            self._auto_teleport_ghost_near_pacman()
            self.next_ghost_teleport_step = self.steps + int(self.np_random.integers(
                self.config.ghost_teleport_interval_min_steps,
                self.config.ghost_teleport_interval_max_steps + 1,
            ))

    def _activate_ghost_phasing(self) -> None:
        alive = [i for i in range(self.config.num_ghosts)]
        if not alive:
            return

        max_count = min(2, len(alive))
        count = int(self.np_random.integers(1, max_count + 1))
        self.np_random.shuffle(alive)
        for idx in alive[:count]:
            self.ghost_is_phasing[idx] = True
            self.ghost_phase_timers[idx] = self.config.ghost_phase_duration_steps

    def _auto_teleport_ghost_near_pacman(self) -> None:
        eligible = [
            i for i in range(self.config.num_ghosts)
            if self.ghost_teleport_cooldowns[i] <= 0
        ]
        if not eligible:
            return

        ghost_idx = int(self.np_random.choice(np.array(eligible)))
        teleport_pos = self._find_teleport_position(self.pacman_pos, min_dist=3, max_dist=6)
        if teleport_pos is None:
            return

        self.ghost_positions[ghost_idx] = teleport_pos
        self.ghost_teleport_cooldowns[ghost_idx] = self.config.ghost_teleport_cooldown_steps

    def _find_teleport_position(
        self,
        center: Tuple[int, int],
        min_dist: int,
        max_dist: int,
    ) -> Optional[Tuple[int, int]]:
        cx, cy = center
        candidates: List[Tuple[int, int]] = []
        occupied = set(self.ghost_positions)

        for y in range(self.config.grid_size):
            for x in range(self.config.grid_size):
                pos = (x, y)
                if pos in self.walls or pos in self.traps:
                    continue
                if pos in occupied:
                    continue

                d = self._manhattan(pos, (cx, cy))
                if min_dist <= d <= max_dist:
                    candidates.append(pos)

        if not candidates:
            return None

        return candidates[int(self.np_random.integers(0, len(candidates)))]

    def _pacman_heuristic_action(self) -> int:
        d = self.get_difficulty()
        epsilon = max(0.05, 0.15 * (1.5 - d))
        if float(self.np_random.random()) < epsilon:
            return int(self.np_random.integers(0, 5))

        best_action = 0
        best_score = float("-inf")

        ghost_center = (
            sum(g[0] for g in self.ghost_positions) / self.config.num_ghosts,
            sum(g[1] for g in self.ghost_positions) / self.config.num_ghosts,
        )

        for action in range(5):
            new_pos = self._apply_move(self.pacman_pos, action)
            score = 0.0
            if action == 0:
                score -= 3
            if new_pos in self.traps:
                score -= 5

            min_ghost_dist = min(self._manhattan(new_pos, g) for g in self.ghost_positions)
            if min_ghost_dist <= 2:
                score -= (2 - min_ghost_dist) * 15

            center_dist = self._manhattan(new_pos, (int(ghost_center[0]), int(ghost_center[1])))
            score += center_dist * 0.3

            if score > best_score:
                best_score = score
                best_action = action

        return best_action

    def _random_free_position(self, exclude: Optional[Set[Tuple[int, int]]] = None) -> Tuple[int, int]:
        exclude = exclude or set()
        gs = self.config.grid_size
        cy, cx = gs // 2, gs // 2

        for _ in range(200):
            pos = (int(self.np_random.integers(0, gs)), int(self.np_random.integers(0, gs)))
            if (
                pos not in self.walls
                and pos not in self.traps
                and pos not in exclude
                and not (abs(pos[1] - cy) <= 2 and abs(pos[0] - cx) <= 2)
            ):
                return pos

        for y in range(gs):
            for x in range(gs):
                if (x, y) not in self.walls and (x, y) not in self.traps and (x, y) not in exclude:
                    return (x, y)
        return (cx, cy)

    def render(self) -> None:
        if self.render_mode != "human":
            return
        gs = self.config.grid_size
        symbols = ["G1", "G2", "G3", "G4"]
        border = "-" * (gs * 2 + 1)
        print(border)
        for y in range(gs):
            row = ""
            for x in range(gs):
                pos = (x, y)
                if pos in self.walls:
                    row += "██"
                elif pos in self.traps:
                    row += " T"
                elif pos == self.pacman_pos:
                    row += " P"
                else:
                    gi = next((i for i, g in enumerate(self.ghost_positions) if g == pos), None)
                    if gi is not None:
                        row += symbols[gi]
                    else:
                        row += "  "
            print(f"|{row}|")
        print(border)
        min_dist = min(self._bfs_distance(g, self.pacman_pos) for g in self.ghost_positions)
        print(f"Step:{self.steps}/{self.config.max_steps} | MinDist:{min_dist} | Ep:{self.episode_count}")
        time.sleep(0.03)

    def close(self) -> None:
        pass
