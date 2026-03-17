import Phaser from 'phaser';
import { GRID, TileType, COLORS } from '../utils/Constants';
import { MazeGenerator } from '../utils/MazeGenerator';
import { FXManager } from '../utils/FXManager';
import GameScene from '../scenes/GameScene';
import Pellet from '../entities/Pellet';
import TrapTile from '../entities/TrapTile';
import { GAME } from '../utils/Constants';

export class LevelManager {
  private scene: GameScene;
  private mazeGenerator: MazeGenerator;
  private fxManager: FXManager;

  constructor(scene: GameScene, fxManager: FXManager) {
    this.scene = scene;
    this.fxManager = fxManager;
    this.mazeGenerator = new MazeGenerator();
  }

  public generateLevel() {
    this.scene.tileMap = this.mazeGenerator.generateMaze();
    this.scene.ghostHousePosition = this.mazeGenerator.getGhostHouseCenter();

    // Place random traps
    const trapPositions = this.mazeGenerator.generateTraps(3);
    for (const trap of trapPositions) {
      this.scene.tileMap[trap.y][trap.x] = TileType.TRAP;
    }

    // Create trap tiles group
    const trapTiles = this.scene.add.group();
    for (const trap of trapPositions) {
      const wx = trap.x * GRID.TILE_SIZE + this.scene.mazeX + GRID.TILE_SIZE / 2;
      const wy = trap.y * GRID.TILE_SIZE + this.scene.mazeY + GRID.TILE_SIZE / 2;
      trapTiles.add(new TrapTile(this.scene, wx, wy, this.fxManager));
    }
    return trapTiles;
  }

  public createWalls(walls: Phaser.Physics.Arcade.StaticGroup) {
    for (let y = 0; y < GRID.ROWS; y++) {
      for (let x = 0; x < GRID.COLUMNS; x++) {
        if (this.scene.tileMap[y][x] === TileType.WALL) {
          const wx = x * GRID.TILE_SIZE + this.scene.mazeX + GRID.TILE_SIZE / 2;
          const wy = y * GRID.TILE_SIZE + this.scene.mazeY + GRID.TILE_SIZE / 2;
          const wall = walls.create(wx, wy, 'wall') as Phaser.Physics.Arcade.Sprite;
          wall.setDisplaySize(GRID.TILE_SIZE, GRID.TILE_SIZE);
          wall.refreshBody();
          wall.setTint(COLORS.WALL_COLOR);
        }
      }
    }
  }

  public createPellets(pellets: Phaser.GameObjects.Group, powerPellets: Phaser.GameObjects.Group) {
    const emptyTiles: {x: number; y: number}[] = [];

    for (let x = 1; x < GRID.COLUMNS - 1; x++) {
      for (let y = 1; y < GRID.ROWS - 1; y++) {
        if (this.scene.tileMap[y][x] !== TileType.EMPTY) continue;

        const houseX = this.scene.ghostHousePosition.x;
        const houseY = this.scene.ghostHousePosition.y;
        if (Math.abs(x - houseX) <= 3 && Math.abs(y - houseY) <= 3) continue;

        emptyTiles.push({ x, y });
      }
    }

    Phaser.Utils.Array.Shuffle(emptyTiles);
    const powerPositions: {x: number; y: number}[] = [];
    
    for (let i = 0; i < emptyTiles.length; i++) {
      if (powerPositions.length >= 5) break;
      const candidate = emptyTiles[i];
      let tooClose = false;
      for (const p of powerPositions) {
        const dist = Phaser.Math.Distance.Between(candidate.x, candidate.y, p.x, p.y);
        if (dist < 10) { tooClose = true; break; }
      }
      if (!tooClose) powerPositions.push(candidate);
    }

    for (const tile of emptyTiles) {
      const worldX = tile.x * GRID.TILE_SIZE + this.scene.mazeX + GRID.TILE_SIZE / 2;
      const worldY = tile.y * GRID.TILE_SIZE + this.scene.mazeY + GRID.TILE_SIZE / 2;
      const isPower = powerPositions.some(p => p.x === tile.x && p.y === tile.y);

      if (isPower) {
        powerPellets.add(new Pellet(this.scene, worldX, worldY, true));
      } else {
        const moving = Math.random() < GAME.MOVING_PELLET_CHANCE;
        pellets.add(new Pellet(this.scene, worldX, worldY, false, moving));
      }
    }
  }
}
