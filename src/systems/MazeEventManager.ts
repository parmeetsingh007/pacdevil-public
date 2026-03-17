import Phaser from 'phaser';
import GameScene from '../scenes/GameScene';
import { GRID, TileType, COLORS, GAME } from '../utils/Constants';
import { PathFinder } from '../utils/PathFinder';

export class MazeEventManager {
  private scene: GameScene;
  private nextMazeChangeTime = 0;
  private changeIdCounter = 1;
  // Scale factor to make local maze changes occur less/more frequently.
  // Increase to reduce frequency (e.g., 2 = twice as long between changes).
  private changeIntervalScale = 1.5;
  private appliedMazeChanges: Array<{
    id: number;
    center: { x: number; y: number };
    tiles: Array<{ x: number; y: number; from: number; to: number }>;
    appliedAt: number;
  }> = [];

  constructor(scene: GameScene) {
    this.scene = scene;
    this.scheduleNextChange();
  }

  public update() {
    this.makeLocalMazeChanges();
    this.checkRevertLocalChanges();
  }

  private scheduleNextChange() {
    const min = Math.floor(GAME.MAZE_CHANGE_MIN_INTERVAL * this.changeIntervalScale);
    const max = Math.floor(GAME.MAZE_CHANGE_MAX_INTERVAL * this.changeIntervalScale);
    this.nextMazeChangeTime = this.scene.time.now + Phaser.Math.Between(min, max);
  }

  private checkRevertLocalChanges(): void {
    if (this.appliedMazeChanges.length === 0) return;
    const playerTile = this.scene.worldToTile(this.scene.player.x, this.scene.player.y);
    const REVERT_DISTANCE_TILES = 4;

    for (const change of [...this.appliedMazeChanges]) {
      const dx = Math.abs(playerTile.x - change.center.x);
      const dy = Math.abs(playerTile.y - change.center.y);
      if (dx > REVERT_DISTANCE_TILES || dy > REVERT_DISTANCE_TILES) {
        for (const t of change.tiles) {
          try {
            const cur = this.scene.tileMap[t.y][t.x];
            if (cur === t.to) {
              const pos = this.scene.tileToWorld(t.x, t.y);
              if (t.from === TileType.WALL) {
                const wall = this.scene.walls.create(pos.x, pos.y, 'wall') as Phaser.Physics.Arcade.Sprite;
                wall.setDisplaySize(GRID.TILE_SIZE, GRID.TILE_SIZE);
                wall.refreshBody();
                wall.setTint(COLORS.WALL_COLOR);
                this.scene.tileMap[t.y][t.x] = TileType.WALL;
              } else {
                const wallToRemove = this.scene.walls.getChildren().find(w => {
                  const s = w as Phaser.Physics.Arcade.Sprite;
                  return Math.abs(s.x - pos.x) < 6 && Math.abs(s.y - pos.y) < 6;
                });
                if (wallToRemove) wallToRemove.destroy();
                this.scene.tileMap[t.y][t.x] = TileType.EMPTY;
              }
            }
          } catch (e) {}
        }
        this.appliedMazeChanges = this.appliedMazeChanges.filter(c => c.id !== change.id);
      }
    }
  }

  private makeLocalMazeChanges(): void {
    const now = this.scene.time.now;
    if (now < this.nextMazeChangeTime) return;

    const playerTile = this.scene.worldToTile(this.scene.player.x, this.scene.player.y);
    const changeRadius = 3;
    const candidates: any[] = [];

    for (let dy = -changeRadius; dy <= changeRadius; dy++) {
      for (let dx = -changeRadius; dx <= changeRadius; dx++) {
        const x = playerTile.x + dx;
        const y = playerTile.y + dy;
        if (x < 1 || x >= GRID.COLUMNS - 1 || y < 1 || y >= GRID.ROWS - 1) continue;
        if (x === playerTile.x && y === playerTile.y) continue;
        
        // Ensure distance from ghost house
        if (Math.abs(x - this.scene.ghostHousePosition.x) <= 5 && 
            Math.abs(y - this.scene.ghostHousePosition.y) <= 5) continue;

        const tile = this.scene.tileMap[y][x];
        if (tile === TileType.WALL) {
          candidates.push({ x, y, type: 'wall' });
        } else if (tile === TileType.EMPTY) {
          candidates.push({ x, y, type: 'empty' });
        }
      }
    }

    if (candidates.length === 0) return;

    // Bias candidates toward player's movement direction
    if (this.scene.playerDirection && (this.scene.playerDirection.x !== 0 || this.scene.playerDirection.y !== 0)) {
      candidates.forEach(c => {
        const vx = c.x - playerTile.x;
        const vy = c.y - playerTile.y;
        const len = Math.sqrt(vx * vx + vy * vy) || 1;
        const nx = vx / len;
        const ny = vy / len;
        const dot = nx * this.scene.playerDirection.x + ny * this.scene.playerDirection.y;
        c.__score = dot + (Math.random() * 0.4 - 0.2);
      });
      candidates.sort((a, b) => (b.__score || 0) - (a.__score || 0));
    } else {
      Phaser.Utils.Array.Shuffle(candidates);
    }

    let changesMade = 0;
    const maxChanges = 2;

    for (const candidate of candidates) {
      if (changesMade >= maxChanges) break;

      if (this.canMakeChange(candidate.x, candidate.y, candidate.type)) {
        const oldType = this.scene.tileMap[candidate.y][candidate.x];
        const newType = oldType === TileType.WALL ? TileType.EMPTY : TileType.WALL;
        
        this.applyMazeChange(candidate.x, candidate.y, candidate.type);
        
        this.appliedMazeChanges.push({
          id: this.changeIdCounter++,
          center: { x: candidate.x, y: candidate.y },
          tiles: [{ x: candidate.x, y: candidate.y, from: oldType, to: newType }],
          appliedAt: now
        });
        
        changesMade++;
      }
    }

    if (changesMade > 0) {
      this.scheduleNextChange();
    }
  }

  private canMakeChange(x: number, y: number, currentType: string): boolean {
    const playerTile = this.scene.worldToTile(this.scene.player.x, this.scene.player.y);
    const house = this.scene.ghostHousePosition;

    // If adding a wall, check if an entity is on the tile
    if (currentType === 'empty') {
      const pos = this.scene.tileToWorld(x, y);
      const threshold = GRID.TILE_SIZE * 0.4;
      
      // Player check
      if (Phaser.Math.Distance.Between(this.scene.player.x, this.scene.player.y, pos.x, pos.y) < threshold) {
        return false;
      }
      
      // Ghost check
      for (const g of this.scene.ghosts.getChildren()) {
        const ghost = g as Phaser.Physics.Arcade.Sprite;
        if (Phaser.Math.Distance.Between(ghost.x, ghost.y, pos.x, pos.y) < threshold) {
          return false;
        }
      }
    }

    const tempMap = this.scene.tileMap.map(row => [...row]);
    tempMap[y][x] = currentType === 'wall' ? TileType.EMPTY : TileType.WALL;

    // Path safety checks
    const hasPathToHouse = PathFinder.hasPath(tempMap, playerTile.x, playerTile.y, house.x, house.y, true);
    if (!hasPathToHouse) return false;

    // Ensure all pellets are still reachable
    for (let py = 0; py < GRID.ROWS; py++) {
      for (let px = 0; px < GRID.COLUMNS; px++) {
        if (tempMap[py][px] === TileType.PELLET || tempMap[py][px] === TileType.POWER_PELLET) {
          if (!PathFinder.hasPath(tempMap, playerTile.x, playerTile.y, px, py)) {
            return false;
          }
        }
      }
    }

    return true;
  }

  private applyMazeChange(x: number, y: number, currentType: string): void {
    const pos = this.scene.tileToWorld(x, y);

    // Removing a wall
    if (currentType === 'wall') {
      const wallToRemove = this.scene.walls.getChildren().find(w => {
        const s = w as Phaser.Physics.Arcade.Sprite;
        return Math.abs(s.x - pos.x) < 5 && Math.abs(s.y - pos.y) < 5;
      });
      if (wallToRemove) wallToRemove.destroy();
      this.scene.tileMap[y][x] = TileType.EMPTY;
      return;
    }

    // Adding a wall -> ensure no pellet sits where the wall will appear.
    // If a pellet exists there, relocate it to the nearest safe empty tile.
    const threshold = GRID.TILE_SIZE * 0.45;
    const centerX = pos.x;
    const centerY = pos.y;

    const findPelletInGroup = (group?: Phaser.GameObjects.Group) => {
      if (!group) return null;
      for (const p of group.getChildren()) {
        const pel = p as any;
        const d = Phaser.Math.Distance.Between(pel.x, pel.y, centerX, centerY);
        if (d <= threshold) return pel;
      }
      return null;
    };

    const relocatePellet = (pellet: any) => {
      if (!pellet) return;
      // Find candidate tiles (empty & safe), prefer closest by Manhattan distance
      const candidates: { x: number; y: number; d: number }[] = [];
      for (let ty = 0; ty < GRID.ROWS; ty++) {
        for (let tx = 0; tx < GRID.COLUMNS; tx++) {
          if (this.scene.tileMap[ty][tx] !== TileType.EMPTY) continue;
          if (!PathFinder.isSafeTile(this.scene.tileMap, tx, ty)) continue;
          const dist = Math.abs(tx - x) + Math.abs(ty - y);
          candidates.push({ x: tx, y: ty, d: dist });
        }
      }

      if (candidates.length === 0) {
        // No safe place — remove pellet to avoid it getting stuck
        try { pellet.destroy(); } catch (e) {}
        // ensure original tile cleared (it will become a wall below)
        this.scene.tileMap[y][x] = TileType.EMPTY;
        return;
      }

      candidates.sort((a, b) => a.d - b.d);
      const target = candidates[0];
      const wpos = this.scene.tileToWorld(target.x, target.y);

      // Clear original tile marker (if it was a pellet)
      try {
        if (this.scene.tileMap[y] && (this.scene.tileMap[y][x] === TileType.PELLET || this.scene.tileMap[y][x] === TileType.POWER_PELLET)) {
          this.scene.tileMap[y][x] = TileType.EMPTY;
        }
      } catch (e) {}

      // Move sprite and update physics body
      try {
        pellet.setPosition(wpos.x, wpos.y);
        const body = pellet.body as Phaser.Physics.Arcade.Body;
        if (body) body.reset(wpos.x, wpos.y);
      } catch (e) {}

      // Mark new tile in tileMap
      this.scene.tileMap[target.y][target.x] = pellet.isPowerPellet ? TileType.POWER_PELLET : TileType.PELLET;
    };

    // Check regular pellets first, then power pellets
    const p = findPelletInGroup(this.scene.pellets);
    if (p) relocatePellet(p);
    const pp = findPelletInGroup(this.scene.powerPellets);
    if (pp) relocatePellet(pp);

    // Finally add the wall
    const wall = this.scene.walls.create(pos.x, pos.y, 'wall') as Phaser.Physics.Arcade.Sprite;
    wall.setDisplaySize(GRID.TILE_SIZE, GRID.TILE_SIZE).refreshBody().setTint(COLORS.WALL_COLOR);
    this.scene.tileMap[y][x] = TileType.WALL;

    // Post-check: ensure no pellets (moving or static) now sit inside a wall tile.
    const relocateIfInsideWall = (pellet: any) => {
      if (!pellet || !pellet.active) return;
      const mazeX = this.scene.mazeX;
      const mazeY = this.scene.mazeY;
      const tx = Math.floor((pellet.x - mazeX) / GRID.TILE_SIZE);
      const ty = Math.floor((pellet.y - mazeY) / GRID.TILE_SIZE);
      if (tx < 0 || tx >= GRID.COLUMNS || ty < 0 || ty >= GRID.ROWS) return;
      if (this.scene.tileMap[ty][tx] === TileType.WALL) {
        relocatePellet(pellet);
      }
    };

    if (this.scene.pellets) {
      for (const pr of this.scene.pellets.getChildren()) relocateIfInsideWall(pr as any);
    }
    if (this.scene.powerPellets) {
      for (const pr of this.scene.powerPellets.getChildren()) relocateIfInsideWall(pr as any);
    }
  }
}
