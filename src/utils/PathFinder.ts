import { GRID, TileType } from './Constants';

export class PathFinder {
  /**
   * BFS pathfinding to check if there's a valid path from start to end
   * Used to validate maze changes don't break connectivity
   */
  public static hasPath(
    tileMap: number[][],
    startX: number,
    startY: number,
    endX: number,
    endY: number,
    allowGhostHouse: boolean = false
  ): boolean {
    if (startX === endX && startY === endY) return true;

    const queue: { x: number; y: number }[] = [{ x: startX, y: startY }];
    const visited = new Set<string>();
    visited.add(`${startX},${startY}`);

    const directions = [
      { dx: 0, dy: -1 },
      { dx: 1, dy: 0 },
      { dx: 0, dy: 1 },
      { dx: -1, dy: 0 }
    ];

    while (queue.length > 0) {
      const current = queue.shift()!;

      for (const dir of directions) {
        const nx = current.x + dir.dx;
        const ny = current.y + dir.dy;

        if (nx === endX && ny === endY) {
          return true;
        }

        const key = `${nx},${ny}`;
        if (!visited.has(key) && this.isWalkable(tileMap, nx, ny, allowGhostHouse)) {
          visited.add(key);
          queue.push({ x: nx, y: ny });
        }
      }
    }

    return false;
  }

  /**
   * Check if a tile is walkable (not a wall)
   * GHOST_HOUSE tiles are only walkable for ghosts (allowGhostHouse parameter)
   */
  private static isWalkable(
    tileMap: number[][],
    x: number,
    y: number,
    allowGhostHouse: boolean
  ): boolean {
    if (x < 0 || x >= GRID.COLUMNS || y < 0 || y >= GRID.ROWS) {
      return false;
    }

    const tile = tileMap[y][x];

    if (tile === TileType.WALL) {
      return false;
    }

    if (tile === TileType.GHOST_HOUSE && !allowGhostHouse) {
      return false;
    }

    return true;
  }

  /**
   * Check if all empty tiles are reachable from a given starting position
   * This ensures the maze is fully connected
   */
  public static isFullyConnected(
    tileMap: number[][],
    startX: number,
    startY: number
  ): boolean {
    const reachable = this.getReachableTiles(tileMap, startX, startY);

    // Count all tiles that should be reachable (empty, pellet, power pellet, trap)
    let totalWalkableTiles = 0;
    for (let y = 0; y < GRID.ROWS; y++) {
      for (let x = 0; x < GRID.COLUMNS; x++) {
        const tile = tileMap[y][x];
        if (tile !== TileType.WALL) {
          totalWalkableTiles++;
        }
      }
    }

    return reachable.size === totalWalkableTiles;
  }

  /**
   * Get all reachable tiles from a starting position using BFS
   */
  private static getReachableTiles(
    tileMap: number[][],
    startX: number,
    startY: number
  ): Set<string> {
    const queue: { x: number; y: number }[] = [{ x: startX, y: startY }];
    const visited = new Set<string>();
    visited.add(`${startX},${startY}`);

    const directions = [
      { dx: 0, dy: -1 },
      { dx: 1, dy: 0 },
      { dx: 0, dy: 1 },
      { dx: -1, dy: 0 }
    ];

    while (queue.length > 0) {
      const current = queue.shift()!;

      for (const dir of directions) {
        const nx = current.x + dir.dx;
        const ny = current.y + dir.dy;

        const key = `${nx},${ny}`;
        if (!visited.has(key) && this.isWalkable(tileMap, nx, ny, false)) {
          visited.add(key);
          queue.push({ x: nx, y: ny });
        }
      }
    }

    return visited;
  }

  /**
   * Find nearest valid position for ghost to teleport near player
   * Returns a position that is walkable and not too close to the player
   */
  public static findTeleportPosition(
    tileMap: number[][],
    playerX: number,
    playerY: number,
    minDistance: number = 3,
    maxDistance: number = 6
  ): { x: number; y: number } | null {
    const candidates: { x: number; y: number; distance: number }[] = [];

    for (let y = 0; y < GRID.ROWS; y++) {
      for (let x = 0; x < GRID.COLUMNS; x++) {
        const distance = Math.abs(x - playerX) + Math.abs(y - playerY);

        if (distance >= minDistance && distance <= maxDistance) {
          if (this.isWalkable(tileMap, x, y, true) && this.isSafeTile(tileMap, x, y)) {
            candidates.push({ x, y, distance });
          }
        }
      }
    }

    if (candidates.length === 0) return null;

    // Sort by distance (prefer closer to maxDistance for ambush effect)
    candidates.sort((a, b) => b.distance - a.distance);

    // Return a random candidate from the top half (for some randomness)
    const topHalf = candidates.slice(0, Math.ceil(candidates.length / 2));
    const selected = topHalf[Phaser.Math.Between(0, topHalf.length - 1)];

    return { x: selected.x, y: selected.y };
  }

  /**
   * Find path from start to end using A* algorithm
   * Returns array of positions or null if no path exists
   */
  public static findPath(
    tileMap: number[][],
    startX: number,
    startY: number,
    endX: number,
    endY: number
  ): { x: number; y: number }[] | null {
    if (startX === endX && startY === endY) {
      return [{ x: startX, y: startY }];
    }

    const openSet: { x: number; y: number; g: number; f: number; parent: { x: number; y: number } | null }[] = [];
    const closedSet = new Set<string>();
    const gScores = new Map<string, number>();

    const startKey = `${startX},${startY}`;
    openSet.push({ x: startX, y: startY, g: 0, f: this.heuristic(startX, startY, endX, endY), parent: null });
    gScores.set(startKey, 0);

    const directions = [
      { dx: 0, dy: -1 },
      { dx: 1, dy: 0 },
      { dx: 0, dy: 1 },
      { dx: -1, dy: 0 }
    ];

    while (openSet.length > 0) {
      // Find node with lowest f score
      let currentIdx = 0;
      for (let i = 1; i < openSet.length; i++) {
        if (openSet[i].f < openSet[currentIdx].f) {
          currentIdx = i;
        }
      }

      const current = openSet[currentIdx];
      const currentKey = `${current.x},${current.y}`;

      if (current.x === endX && current.y === endY) {
        // Reconstruct path
        const path: { x: number; y: number }[] = [];
        let node: { x: number; y: number; parent: { x: number; y: number } | null } | null = current;
        while (node) {
          path.unshift({ x: node.x, y: node.y });
          node = node.parent as { x: number; y: number; parent: { x: number; y: number } | null } | null;
        }
        return path;
      }

      openSet.splice(currentIdx, 1);
      closedSet.add(currentKey);

      for (const dir of directions) {
        const nx = current.x + dir.dx;
        const ny = current.y + dir.dy;
        const neighborKey = `${nx},${ny}`;

        if (closedSet.has(neighborKey)) continue;
        if (!this.isWalkable(tileMap, nx, ny, false)) continue;

        const tentativeG = current.g + 1;
        const existingG = gScores.get(neighborKey) ?? Infinity;

        if (tentativeG < existingG) {
          const f = tentativeG + this.heuristic(nx, ny, endX, endY);
          const existingIdx = openSet.findIndex(n => n.x === nx && n.y === ny);

          if (existingIdx >= 0) {
            openSet[existingIdx].g = tentativeG;
            openSet[existingIdx].f = f;
            openSet[existingIdx].parent = { x: current.x, y: current.y };
          } else {
            openSet.push({ x: nx, y: ny, g: tentativeG, f, parent: { x: current.x, y: current.y } });
          }

          gScores.set(neighborKey, tentativeG);
        }
      }
    }

    return null; // No path found
  }

  /**
   * Heuristic check: tile is considered "safe" for spawning/teleporting when
   * it's walkable and has at least `minOpenNeighbors` walkable neighboring tiles.
   * This avoids placing entities in 1-tile pockets or tight dead-ends next to borders.
   */
  public static isSafeTile(tileMap: number[][], x: number, y: number, minOpenNeighbors = 2): boolean {
    if (!this.isWalkable(tileMap, x, y, false)) return false;

    const neighs = [
      { nx: x, ny: y - 1 },
      { nx: x + 1, ny: y },
      { nx: x, ny: y + 1 },
      { nx: x - 1, ny: y }
    ];

    let open = 0;
    for (const n of neighs) {
      if (n.nx < 0 || n.nx >= GRID.COLUMNS || n.ny < 0 || n.ny >= GRID.ROWS) continue;
      if (this.isWalkable(tileMap, n.nx, n.ny, false)) open++;
    }

    return open >= minOpenNeighbors;
  }

  private static heuristic(x1: number, y1: number, x2: number, y2: number): number {
    return Math.abs(x1 - x2) + Math.abs(y1 - y2);
  }
}
