export class GridHelper {
  private grid: number[][] = [];

  constructor(
    private columns: number,
    private rows: number
  ) {
    this.initGrid();
  }

  private initGrid() {
    this.grid = Array(this.rows).fill(0).map(() => Array(this.columns).fill(0));

    for (let x = 0; x < this.columns; x++) {
      this.grid[0][x] = 1;
      this.grid[this.rows - 1][x] = 1;
    }

    for (let y = 0; y < this.rows; y++) {
      this.grid[y][0] = 1;
      this.grid[y][this.columns - 1] = 1;
    }
  }

  findPath(start: { x: number, y: number }, target: { x: number, y: number }): { x: number, y: number }[] | null {
    // A* pathfinding algorithm
    const startNode = { ...start, g: 0, h: 0, f: 0, parent: null as any };
    const openList: any[] = [startNode];
    const closedList: any[] = [];
    const visited = new Set<string>();

    // Helper function to calculate Manhattan distance (heuristic)
    const heuristic = (a: { x: number, y: number }, b: { x: number, y: number }): number => {
      return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
    };

    // Helper to get neighbors
    const getNeighbors = (node: { x: number, y: number }) => {
      const neighbors = [];
      const directions = [
        { x: 0, y: -1 }, // Up
        { x: 1, y: 0 },  // Right
        { x: 0, y: 1 },  // Down
        { x: -1, y: 0 }  // Left
      ];

      for (const dir of directions) {
        const newX = node.x + dir.x;
        const newY = node.y + dir.y;

        // Check bounds and walkability
        if (newY >= 0 && newY < this.rows &&
          newX >= 0 && newX < this.columns &&
          this.grid[newY][newX] === 0) {
          neighbors.push({ x: newX, y: newY });
        }
      }

      return neighbors;
    };

    // Main A* loop
    while (openList.length > 0) {
      // Find node with lowest f score
      let currentIndex = 0;
      for (let i = 1; i < openList.length; i++) {
        if (openList[i].f < openList[currentIndex].f) {
          currentIndex = i;
        }
      }

      const current = openList[currentIndex];

      // Check if we reached the target
      if (current.x === target.x && current.y === target.y) {
        // Reconstruct path
        const path = [];
        let temp = current;
        while (temp) {
          path.unshift({ x: temp.x, y: temp.y });
          temp = temp.parent;
        }
        return path;
      }

      // Move current from open to closed
      openList.splice(currentIndex, 1);
      closedList.push(current);
      visited.add(`${current.x},${current.y}`);

      // Check all neighbors
      const neighbors = getNeighbors(current);
      for (const neighborPos of neighbors) {
        const key = `${neighborPos.x},${neighborPos.y}`;

        // Skip if already visited
        if (visited.has(key)) continue;

        // Calculate scores
        const g = current.g + 1;
        const h = heuristic(neighborPos, target);
        const f = g + h;

        // Check if this neighbor is already in open list
        const existingIndex = openList.findIndex(n => n.x === neighborPos.x && n.y === neighborPos.y);

        if (existingIndex === -1) {
          // Add new node to open list
          openList.push({
            x: neighborPos.x,
            y: neighborPos.y,
            g,
            h,
            f,
            parent: current
          });
        } else if (g < openList[existingIndex].g) {
          // Update existing node if this path is better
          openList[existingIndex].g = g;
          openList[existingIndex].f = f;
          openList[existingIndex].parent = current;
        }
      }
    }

    // No path found
    return null;
  }

  // Public method to update grid walls
  setWall(x: number, y: number, isWall: boolean) {
    if (y >= 0 && y < this.rows && x >= 0 && x < this.columns) {
      this.grid[y][x] = isWall ? 1 : 0;
    }
  }

  // Public method to check if a tile is walkable
  isWalkable(x: number, y: number): boolean {
    if (y < 0 || y >= this.rows || x < 0 || x >= this.columns) {
      return false;
    }
    return this.grid[y][x] === 0;
  }

  // Get the grid state (useful for debugging)
  getGrid(): number[][] {
    return this.grid;
  }
}
