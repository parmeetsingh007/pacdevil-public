import Phaser from 'phaser';
import { GRID, TileType } from './Constants';

// Ghost-house location constants (computed from GRID so they stay consistent)
const HOUSE_LEFT   = Math.floor(GRID.COLUMNS / 2) - 3;
const HOUSE_RIGHT  = Math.floor(GRID.COLUMNS / 2) + 3;
const HOUSE_TOP    = 2;
const HOUSE_BOT    = 8;
const HOUSE_DOOR_X = Math.floor(GRID.COLUMNS / 2);

export class MazeGenerator {
  private tileMap: number[][] = [];
  private ghostHouseCenter: { x: number; y: number } = {
    x: Math.floor(GRID.COLUMNS / 2),
    y: Math.floor((HOUSE_TOP + HOUSE_BOT) / 2)
  };

  constructor() {
    this.initTileMap();
  }

  private initTileMap(): void {
    this.tileMap = Array(GRID.ROWS)
      .fill(0)
      .map(() => Array(GRID.COLUMNS).fill(TileType.WALL));
  }

  private inHouseRegion(x: number, y: number): boolean {
    return x >= HOUSE_LEFT && x <= HOUSE_RIGHT &&
           y >= HOUSE_TOP  && y <= HOUSE_BOT;
  }

  public generateMaze(): number[][] {
    this.initTileMap();

    const startX = Math.floor(GRID.COLUMNS / 2);
    const startY = Math.floor(GRID.ROWS / 2) + 4;
    this.carvePath(startX, startY);

    this.addBorders();
    this.createGhostHouse();
    this.clearPlayerSpawn();
    this.addLoops();
    this.addHorizontalCorridors();
    // Reduce dead-ends to make maze more open and interesting
    this.reduceDeadEnds();

    return this.tileMap;
  }

  public getGhostHouseCenter(): { x: number; y: number } {
    return this.ghostHouseCenter;
  }

  public generateTraps(trapCount = 8): { x: number; y: number }[] {
    const traps: { x: number; y: number }[] = [];
    let attempts = 0;

    while (traps.length < trapCount && attempts < 300) {
      const x = Phaser.Math.Between(1, GRID.COLUMNS - 2);
      const y = Phaser.Math.Between(1, GRID.ROWS - 2);

      if (this.tileMap[y][x] === TileType.EMPTY && this.isValidTrapPosition(x, y)) {
        this.tileMap[y][x] = TileType.TRAP;
        traps.push({ x, y });
      }
      attempts++;
    }
    return traps;
  }

  public getTileMap(): number[][] {
    return this.tileMap.map(row => [...row]);
  }

  private carvePath(x: number, y: number): void {
    const dirs = [
      { dx: 0, dy: -2 },
      { dx: 2, dy:  0 },
      { dx: 0, dy:  2 },
      { dx:-2, dy:  0 }
    ];
    Phaser.Utils.Array.Shuffle(dirs);

    this.tileMap[y][x] = TileType.EMPTY;

    for (const d of dirs) {
      const nx = x + d.dx;
      const ny = y + d.dy;
      if (this.isValidCarvePosition(nx, ny)) {
        this.tileMap[y + d.dy / 2][x + d.dx / 2] = TileType.EMPTY;
        this.carvePath(nx, ny);
      }
    }
  }

  private isValidCarvePosition(x: number, y: number): boolean {
    if (x < 1 || x >= GRID.COLUMNS - 1 || y < 1 || y >= GRID.ROWS - 1) return false;
    if (this.tileMap[y][x] === TileType.EMPTY) return false;
    if (this.inHouseRegion(x, y)) return false;
    return true;
  }

  private addBorders(): void {
    for (let x = 0; x < GRID.COLUMNS; x++) {
      this.tileMap[0][x]             = TileType.WALL;
      this.tileMap[GRID.ROWS - 1][x] = TileType.WALL;
    }
    for (let y = 0; y < GRID.ROWS; y++) {
      this.tileMap[y][0]              = TileType.WALL;
      this.tileMap[y][GRID.COLUMNS-1] = TileType.WALL;
    }
  }

  private createGhostHouse(): void {
    for (let y = HOUSE_TOP; y <= HOUSE_BOT; y++) {
      for (let x = HOUSE_LEFT; x <= HOUSE_RIGHT; x++) {
        const isBorder =
          x === HOUSE_LEFT || x === HOUSE_RIGHT ||
          y === HOUSE_TOP  || y === HOUSE_BOT;

        if (isBorder) {
          if (y === HOUSE_TOP && x === HOUSE_DOOR_X) {
            this.tileMap[y][x] = TileType.GHOST_HOUSE; // passable door
          } else {
            this.tileMap[y][x] = TileType.WALL;
          }
        } else {
          this.tileMap[y][x] = TileType.GHOST_HOUSE;
        }
      }
    }

    // Corridor one tile above door to connect house exit to open maze
    if (HOUSE_TOP - 1 >= 1) {
      this.tileMap[HOUSE_TOP - 1][HOUSE_DOOR_X] = TileType.EMPTY;
    }

    this.ghostHouseCenter = {
      x: HOUSE_DOOR_X,
      y: Math.floor((HOUSE_TOP + HOUSE_BOT) / 2)
    };
  }

  private clearPlayerSpawn(): void {
    const cx = Math.floor(GRID.COLUMNS / 2);
    const cy = GRID.ROWS - 4;

    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const px = cx + dx;
        const py = cy + dy;
        if (px >= 1 && px < GRID.COLUMNS - 1 && py >= 1 && py < GRID.ROWS - 1) {
          this.tileMap[py][px] = TileType.EMPTY;
        }
      }
    }
  }

  private addLoops(): void {
    // Increase loop count to create more open spaces (sparser maze)
    const loopCount = Math.floor((GRID.COLUMNS * GRID.ROWS) / 12);

    for (let i = 0; i < loopCount; i++) {
      const x = Phaser.Math.Between(2, GRID.COLUMNS - 3);
      const y = Phaser.Math.Between(2, GRID.ROWS - 3);

      if (
        this.tileMap[y][x] === TileType.WALL &&
        !this.isBorder(x, y) &&
        !this.inHouseRegion(x, y)
      ) {
        this.tileMap[y][x] = TileType.EMPTY;
      }
    }
  }

  private addHorizontalCorridors(): void {
    const corridorRows = [
      Math.floor(GRID.ROWS * 0.28),
      Math.floor(GRID.ROWS * 0.45),
      Math.floor(GRID.ROWS * 0.62),
      Math.floor(GRID.ROWS * 0.78),
      Math.floor(GRID.ROWS * 0.88)
    ];

    for (const row of corridorRows) {
      if (row < 1 || row >= GRID.ROWS - 1) continue;
      if (row >= HOUSE_TOP - 1 && row <= HOUSE_BOT + 1) continue;

      for (let x = 2; x < GRID.COLUMNS - 2; x++) {
        if (!this.inHouseRegion(x, row) && !this.isBorder(x, row)) {
          this.tileMap[row][x] = TileType.EMPTY;
        }
      }
    }
  }

  private isBorder(x: number, y: number): boolean {
    return x === 0 || x === GRID.COLUMNS - 1 || y === 0 || y === GRID.ROWS - 1;
  }

  /**
   * Reduce obvious dead-ends by carving openings from dead-end cells into
   * nearby walls. This preserves connectivity while making the maze less
   * linear and more loop-filled.
   */
  private reduceDeadEnds() {
    const deadEnds: { x: number; y: number }[] = [];

    for (let y = 1; y < GRID.ROWS - 1; y++) {
      for (let x = 1; x < GRID.COLUMNS - 1; x++) {
        if (this.tileMap[y][x] !== TileType.EMPTY) continue;
        if (this.inHouseRegion(x, y)) continue;

        let emptyNeighbors = 0;
        const neighs = [
          { nx: x, ny: y - 1 },
          { nx: x + 1, ny: y },
          { nx: x, ny: y + 1 },
          { nx: x - 1, ny: y }
        ];

        for (const n of neighs) {
          if (this.tileMap[n.ny][n.nx] === TileType.EMPTY) emptyNeighbors++;
        }

        if (emptyNeighbors === 1) deadEnds.push({ x, y });
      }
    }

    Phaser.Utils.Array.Shuffle(deadEnds);
    // Remove a larger fraction of dead-ends to open up the maze further (~75%)
    const target = Math.floor(deadEnds.length * 0.75);
    let removed = 0;

    for (const d of deadEnds) {
      if (removed >= target) break;
      // Recompute empties (it may have changed)
      if (this.tileMap[d.y][d.x] !== TileType.EMPTY) continue;
      let emptyNeighbors = 0;
      const neighs = [
        { nx: d.x, ny: d.y - 1 },
        { nx: d.x + 1, ny: d.y },
        { nx: d.x, ny: d.y + 1 },
        { nx: d.x - 1, ny: d.y }
      ];
      for (const n of neighs) {
        if (this.tileMap[n.ny][n.nx] === TileType.EMPTY) emptyNeighbors++;
      }
      if (emptyNeighbors !== 1) continue;

      // Find candidate wall neighbors to open into (prefer non-border, non-house)
      const candidates = neighs.filter(n =>
        !this.isBorder(n.nx, n.ny) &&
        !this.inHouseRegion(n.nx, n.ny) &&
        this.tileMap[n.ny][n.nx] === TileType.WALL
      );

      if (candidates.length === 0) continue;

      const pick = Phaser.Utils.Array.GetRandom(candidates);
      this.tileMap[pick.ny][pick.nx] = TileType.EMPTY;
      removed++;
    }
  }

  private isValidTrapPosition(x: number, y: number): boolean {
    if (this.inHouseRegion(x, y)) return false;

    const cx = Math.floor(GRID.COLUMNS / 2);
    const playerY = GRID.ROWS - 4;
    if (Math.abs(x - cx) <= 3 && Math.abs(y - playerY) <= 3) return false;

    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        const nx = x + dx, ny = y + dy;
        if (nx >= 0 && nx < GRID.COLUMNS && ny >= 0 && ny < GRID.ROWS) {
          if (this.tileMap[ny][nx] === TileType.TRAP) return false;
        }
      }
    }
    return true;
  }
}
