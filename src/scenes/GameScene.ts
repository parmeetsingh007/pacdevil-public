import Phaser from 'phaser';
import Player from '../entities/Player';
import DynamicWall from '../entities/DynamicWall';
import Enemy from '../entities/Enemy';
import Pellet from '../entities/Pellet';
import TrapTile from '../entities/TrapTile';
import InputSystem from '../systems/InputSystem';
import CollisionSystem from '../systems/CollisionSystem';
import AISystem, { GhostState } from '../systems/AISystem';
import { GRID, COLORS, GAME, TileType } from '../utils/Constants';
import { FXManager } from '../utils/FXManager';
import { SoundManager } from '../utils/SoundManager';

export default class GameScene extends Phaser.Scene {
  public player!: Player;
  public ghosts!: Phaser.GameObjects.Group;
  public pellets!: Phaser.GameObjects.Group;
  public powerPellets!: Phaser.GameObjects.Group;
  private inputSystem!: InputSystem;
  private collisionSystem!: CollisionSystem;
  private aiSystem!: AISystem;
  private fxManager!: FXManager;
  public soundManager!: SoundManager;
  private score = 0;
  private lives = 3;
  private isGameOver = false;
  public playerPosition = new Phaser.Math.Vector2();
  public playerDirection = new Phaser.Math.Vector2(1, 0);
  public walls!: Phaser.Physics.Arcade.StaticGroup;
  private dynamicWalls!: Phaser.GameObjects.Group;
  private trapTiles!: Phaser.GameObjects.Group;
  // private teleportTiles!: Phaser.GameObjects.Group; // Removed for simpler gameplay
  private tileMap: number[][] = [];

  constructor() {
    super('GameScene');
  }

  init() {
    this.score = 0;
    this.lives = 3;
    this.isGameOver = false;
    this.playerDirection.set(1, 0);
    // Force UI to shut down and reload fresh
    this.scene.stop('UIScene');
  }

  create() {
    this.fxManager = new FXManager(this);
    this.soundManager = new SoundManager(this);
    this.soundManager.startSiren();

    this.initTileMap();
    this.setupWorld();
    this.setupSpecialTiles();
    this.setupPlayer();
    this.setupSystems();
    this.setupGhosts();
    this.setupPellets();
    this.setupEvents();

    // Launch UI overlay
    this.scene.launch('UIScene');
  }

  private initTileMap() {
    // Initialize empty tile map
    this.tileMap = Array(GRID.ROWS).fill(0).map(() => Array(GRID.COLUMNS).fill(TileType.EMPTY));

    // Set border walls
    for (let x = 0; x < GRID.COLUMNS; x++) {
      this.tileMap[0][x] = TileType.WALL;
      this.tileMap[GRID.ROWS - 1][x] = TileType.WALL;
    }

    for (let y = 0; y < GRID.ROWS; y++) {
      this.tileMap[y][0] = TileType.WALL;
      this.tileMap[y][GRID.COLUMNS - 1] = TileType.WALL;
    }

    // Create a pillar layout for cleaner, arena-like gameplay
    // Create a pillar layout for cleaner, arena-like gameplay
    const PILLAR_SPACING = 4; // Space between potential pillar sites

    for (let x = 2; x < GRID.COLUMNS - 2; x++) {
      for (let y = 2; y < GRID.ROWS - 2; y++) {
        // Place pillars at regular intervals
        if (x % PILLAR_SPACING === 0 && y % PILLAR_SPACING === 0) {
          this.tileMap[y][x] = TileType.WALL;
          // Make it a 2x1 or 1x2 pillar randomly for variety, or keep it single block
          // Let's make it a small cross/plus shape or just a single block for now to keep it open
          // A single block at 48px is quite large (like 2x2 old blocks)
        }
      }
    }

    // Clear spawn area for player
    const centerX = Math.floor(GRID.COLUMNS / 2);
    const centerY = Math.floor(GRID.ROWS / 2) + 2;
    this.clearArea(centerX, centerY, 2);

    // Clear spawn areas for ghosts
    this.clearArea(1, 1, 2);
    this.clearArea(GRID.COLUMNS - 2, 1, 2);
    this.clearArea(1, GRID.ROWS - 2, 2);
    this.clearArea(GRID.COLUMNS - 2, GRID.ROWS - 2, 2);
  }

  private clearArea(centerX: number, centerY: number, radius: number) {
    for (let y = centerY - radius; y <= centerY + radius; y++) {
      for (let x = centerX - radius; x <= centerX + radius; x++) {
        if (this.isValidBounds(x, y) && !this.isBorder(x, y)) {
          this.tileMap[y][x] = TileType.EMPTY;
        }
      }
    }
  }

  private isValidBounds(x: number, y: number): boolean {
    return x >= 0 && x < GRID.COLUMNS && y >= 0 && y < GRID.ROWS;
  }

  private isBorder(x: number, y: number): boolean {
    return x === 0 || x === GRID.COLUMNS - 1 || y === 0 || y === GRID.ROWS - 1;
  }

  private setupWorld() {
    // Classic black background
    const bg = this.add.rectangle(
      GRID.WIDTH / 2,
      GRID.HEIGHT / 2,
      GRID.WIDTH,
      GRID.HEIGHT,
      COLORS.BACKGROUND
    );
    bg.setOrigin(0.5);

    // Create walls using procedural texture
    this.walls = this.physics.add.staticGroup();

    for (let y = 0; y < GRID.ROWS; y++) {
      for (let x = 0; x < GRID.COLUMNS; x++) {
        if (this.tileMap[y][x] === TileType.WALL) {
          const wall = this.walls.create(
            x * GRID.TILE_SIZE + GRID.TILE_SIZE / 2,
            y * GRID.TILE_SIZE + GRID.TILE_SIZE / 2,
            'wall'
          ) as Phaser.Physics.Arcade.Sprite;
          wall.setDisplaySize(GRID.TILE_SIZE, GRID.TILE_SIZE);
          wall.refreshBody();
        }
      }
    }
  }

  private setupSpecialTiles() {
    this.dynamicWalls = this.add.group();
    this.trapTiles = this.add.group();
    // this.teleportTiles = this.add.group(); // Removed for simpler gameplay

    // Generate Dynamic Maze in the center
    const startX = Math.floor(GRID.COLUMNS * 0.25);
    const endX = Math.floor(GRID.COLUMNS * 0.75);
    const startY = Math.floor(GRID.ROWS * 0.25);
    const endY = Math.floor(GRID.ROWS * 0.75);

    this.generateDynamicMaze(startX, endX, startY, endY);
  }

  private generateDynamicMaze(startX: number, endX: number, startY: number, endY: number) {
    // Basic Maze Generation Strategy:
    // Place "Wall Segments" (lines of 2-3 blocks) in a semi-random pattern
    // structured by a larger grid to avoid total chaos.

    const SEGMENT_SIZE = 3;

    for (let x = startX; x <= endX; x += SEGMENT_SIZE) {
      for (let y = startY; y <= endY; y += SEGMENT_SIZE) {

        // Randomly decide to place a vertical or horizontal segment here
        // 50% chance to put something, 50% open space
        if (Math.random() < 0.6) {
          const isVertical = Math.random() < 0.5;
          const length = 2; // Fixed length for stability

          if (isVertical) {
            for (let i = 0; i < length; i++) {
              const targetY = y + i;
              if (targetY < GRID.ROWS - 1 && x < GRID.COLUMNS - 1 && this.isValidTile(x, targetY)) {
                this.createDynamicWall(x, targetY, i * 200); // Stagger timing
              }
            }
          } else {
            for (let i = 0; i < length; i++) {
              const targetX = x + i;
              if (targetX < GRID.COLUMNS - 1 && y < GRID.ROWS - 1 && this.isValidTile(targetX, y)) {
                this.createDynamicWall(targetX, y, i * 200);
              }
            }
          }
        }
      }
    }
  }

  private createDynamicWall(x: number, y: number, delayOffset: number) {
    // Check if a static wall exists and remove it
    const staticWall = this.walls.getChildren().find(w => {
      const s = w as Phaser.Physics.Arcade.Sprite;
      return Math.abs(s.x - (x * GRID.TILE_SIZE + GRID.TILE_SIZE / 2)) < 5 &&
        Math.abs(s.y - (y * GRID.TILE_SIZE + GRID.TILE_SIZE / 2)) < 5;
    });

    if (staticWall) {
      staticWall.destroy();
      this.tileMap[y][x] = TileType.EMPTY;
    }

    this.dynamicWalls.add(new DynamicWall(
      this,
      x * GRID.TILE_SIZE + GRID.TILE_SIZE / 2,
      y * GRID.TILE_SIZE + GRID.TILE_SIZE / 2,
      GAME.WALL_CHANGE_INTERVAL + delayOffset
    ));

    // Add trap tiles
    const trapPositions = [
      { x: 3, y: 3 },
      { x: 15, y: 3 },
      { x: 3, y: 17 },
      { x: 15, y: 17 },
      { x: 9, y: 13 }
    ];

    trapPositions.forEach(pos => {
      this.trapTiles.add(new TrapTile(
        this,
        pos.x * GRID.TILE_SIZE + GRID.TILE_SIZE / 2,
        pos.y * GRID.TILE_SIZE + GRID.TILE_SIZE / 2,
        this.fxManager
      ));
      this.tileMap[pos.y][pos.x] = TileType.TRAP;
    });

    // Teleport tiles removed for simpler gameplay
    // const teleportPositions = [
    //   { x: 2, y: 10 },
    //   { x: 16, y: 10 },
    //   { x: 9, y: 3 },
    //   { x: 9, y: 17 }
    // ];

    // for (let i = 0; i < teleportPositions.length; i += 2) {
    //   const tile1 = new TeleportTile(
    //     this,
    //     teleportPositions[i].x * GRID.TILE_SIZE + GRID.TILE_SIZE / 2,
    //     teleportPositions[i].y * GRID.TILE_SIZE + GRID.TILE_SIZE / 2,
    //     this.fxManager
    //   );

    //   const tile2 = new TeleportTile(
    //     this,
    //     teleportPositions[i + 1].x * GRID.TILE_SIZE + GRID.TILE_SIZE / 2,
    //     teleportPositions[i + 1].y * GRID.TILE_SIZE + GRID.TILE_SIZE / 2,
    //     this.fxManager
    //   );

    //   tile1.pairWith(tile2);
    //   this.teleportTiles.add(tile1);
    //   this.teleportTiles.add(tile2);

    //   this.tileMap[teleportPositions[i].y][teleportPositions[i].x] = TileType.TELEPORT;
    //   this.tileMap[teleportPositions[i + 1].y][teleportPositions[i + 1].x] = TileType.TELEPORT;
    // }
  }

  private setupPlayer() {
    this.player = new Player(
      this,
      GRID.TILE_SIZE * (Math.floor(GRID.COLUMNS / 2) + 0.5),
      GRID.TILE_SIZE * (Math.floor(GRID.ROWS / 2) + 2.5), // Match clearArea
      this.fxManager
    );
    this.add.existing(this.player);
    this.playerPosition.set(this.player.x, this.player.y);
  }

  private setupGhosts() {
    this.ghosts = this.add.group();

    const ghostTypes = ['blinky', 'pinky', 'inky', 'clyde'];
    const positions = [
      { x: 1.5, y: 1.5 },   // Top-left corner
      { x: GRID.COLUMNS - 1.5, y: 1.5 },  // Top-right corner
      { x: 1.5, y: GRID.ROWS - 1.5 },  // Bottom-left corner
      { x: GRID.COLUMNS - 1.5, y: GRID.ROWS - 1.5 }  // Bottom-right corner
    ];

    const colors = [
      COLORS.GHOST_RED,
      COLORS.GHOST_PINK,
      COLORS.GHOST_CYAN,
      COLORS.GHOST_ORANGE
    ];

    ghostTypes.forEach((type, i) => {
      const ghost = new Enemy(
        this,
        positions[i].x * GRID.TILE_SIZE,
        positions[i].y * GRID.TILE_SIZE,
        type,
        this.fxManager,
        colors[i]
      );
      this.ghosts.add(ghost);

      // Give ghosts immediate movement toward the center/player
      const centerX = GRID.WIDTH / 2;
      const centerY = GRID.HEIGHT / 2;
      const dx = centerX - (positions[i].x * GRID.TILE_SIZE);
      const dy = centerY - (positions[i].y * GRID.TILE_SIZE);
      const angle = Math.atan2(dy, dx);

      const velX = Math.cos(angle) * GAME.GHOST_SPEED;
      const velY = Math.sin(angle) * GAME.GHOST_SPEED;

      ghost.setVelocity(velX, velY);
      ghost.direction.set(Math.sign(Math.cos(angle)), Math.sign(Math.sin(angle)));
      ghost.stateData = { state: GhostState.CHASE, duration: 20000 };
    });
  }

  private setupPellets() {
    this.pellets = this.add.group();
    this.powerPellets = this.add.group();

    // Create pellets in valid positions
    for (let x = 1; x < GRID.COLUMNS - 1; x++) {
      for (let y = 1; y < GRID.ROWS - 1; y++) {
        // Skip special tiles and walls
        if (this.isSpecialTilePosition(x, y) || this.isWallPosition(x, y)) continue;

        const worldX = x * GRID.TILE_SIZE + GRID.TILE_SIZE / 2;
        const worldY = y * GRID.TILE_SIZE + GRID.TILE_SIZE / 2;

        // Add power pellets at corners
        if ((x < 3 || x > GRID.COLUMNS - 4) && (y < 3 || y > GRID.ROWS - 4)) {
          this.powerPellets.add(new Pellet(this, worldX, worldY, true));
        } else {
          this.pellets.add(new Pellet(this, worldX, worldY, false));
        }
      }
    }
  }

  public isWall(x: number, y: number): boolean {
    return this.tileMap[y]?.[x] === TileType.WALL;
  }

  public isValidTile(x: number, y: number): boolean {
    return x >= 0 && x < GRID.COLUMNS &&
      y >= 0 && y < GRID.ROWS &&
      !this.isWall(x, y) &&
      this.tileMap[y][x] !== TileType.GHOST_HOUSE;
  }

  private isWallPosition(x: number, y: number): boolean {
    return this.isWall(x, y);
  }

  private isSpecialTilePosition(x: number, y: number): boolean {
    return [
      TileType.TRAP,
      TileType.TELEPORT,
      TileType.GHOST_HOUSE
    ].includes(this.tileMap[y]?.[x]);
  }

  private setupSystems() {
    this.inputSystem = new InputSystem(this);
    this.collisionSystem = new CollisionSystem(this);
    this.aiSystem = new AISystem(this);

    // Add overlap checks for special tiles
    this.physics.add.overlap(this.player, this.trapTiles, (player, trap) => {
      (trap as TrapTile).activate(player as Phaser.Physics.Arcade.Sprite);
    });

    // Teleport tile collision removed (teleports disabled)
    // this.physics.add.overlap(this.player, this.teleportTiles, (player, teleport) => {
    //   (teleport as TeleportTile).teleport(player as Phaser.Physics.Arcade.Sprite);
    // });
  }

  private setupEvents() {
    this.events.on('pellet-collected', (pellet: Pellet) => {
      this.score += pellet.isPowerPellet ? 50 : 10;
      this.events.emit('score-changed', this.score);
      this.soundManager.playPellet();

      if (pellet.isPowerPellet) {
        this.activatePowerMode();
        this.soundManager.playPowerUp();
      }

      if (this.pellets.countActive() === 0 && this.powerPellets.countActive() === 0) {
        this.events.emit('level-complete');
      }
    });

    this.events.on('ghost-captured', (_ghost: Enemy) => {
      this.score += 200;
      this.events.emit('score-changed', this.score);
      this.soundManager.playGhostDeath();
    });

    this.events.on('player-damaged', () => {
      this.lives--;
      this.events.emit('lives-changed', this.lives);
      this.soundManager.playPlayerDeath();

      if (this.lives <= 0) {
        this.gameOver();
      } else {
        this.resetPositions();
      }
    });
  }

  private activatePowerMode() {
    this.player.activatePowerMode();

    this.ghosts.getChildren().forEach((ghost) => {
      const g = ghost as Enemy;
      this.aiSystem.setState(g, GhostState.FRIGHTENED, GAME.POWER_MODE_DURATION);
    });
  }

  private resetPositions() {
    this.player.setPosition(
      GRID.TILE_SIZE * (Math.floor(GRID.COLUMNS / 2) + 0.5),
      GRID.TILE_SIZE * (Math.floor(GRID.ROWS / 2) + 2.5)
    );
    this.ghosts.getChildren().forEach((ghost, i) => {
      const g = ghost as Enemy;
      // Use the same corner positions as in setupGhosts
      const positions = [
        { x: 1.5, y: 1.5 },   // Top-left corner
        { x: GRID.COLUMNS - 1.5, y: 1.5 },  // Top-right corner
        { x: 1.5, y: GRID.ROWS - 1.5 },  // Bottom-left corner
        { x: GRID.COLUMNS - 1.5, y: GRID.ROWS - 1.5 }  // Bottom-right corner
      ];
      g.setPosition(
        positions[i].x * GRID.TILE_SIZE,
        positions[i].y * GRID.TILE_SIZE
      );
      g.respawn();

      // Restore movement toward center
      const centerX = GRID.WIDTH / 2;
      const centerY = GRID.HEIGHT / 2;
      const dx = centerX - (positions[i].x * GRID.TILE_SIZE);
      const dy = centerY - (positions[i].y * GRID.TILE_SIZE);
      const angle = Math.atan2(dy, dx);

      g.setVelocity(
        Math.cos(angle) * GAME.GHOST_SPEED,
        Math.sin(angle) * GAME.GHOST_SPEED
      );
      g.direction.set(Math.sign(Math.cos(angle)), Math.sign(Math.sin(angle)));
      g.stateData = { state: GhostState.CHASE, duration: 20000 };
    });
  }

  private gameOver() {
    console.log('Game Over triggered');
    this.isGameOver = true;
    // this.scene.pause(); // Do not pause, just rely on isGameOver guard
    this.scene.launch('UIScene', {
      score: this.score,
      isGameOver: true
    });

    // Backup restart listener in GameScene
    this.input.keyboard?.once('keydown-SPACE', () => {
      if (this.isGameOver) {
        this.scene.stop('UIScene');
        this.scene.restart(); // Restart directly
      }
    });
  }

  update(_time: number, _delta: number) {
    if (this.isGameOver) return;

    this.inputSystem.update();
    this.player.update(this.inputSystem.cursors);

    // Update player tracking
    this.playerPosition.set(this.player.x, this.player.y);
    const playerBody = this.player.body as Phaser.Physics.Arcade.Body;
    if (playerBody.velocity.length() > 0) {
      this.playerDirection.set(
        playerBody.velocity.x,
        playerBody.velocity.y
      ).normalize();
    }

    this.aiSystem.update(this.ghosts.getChildren() as Enemy[]);

    // Update each ghost
    this.ghosts.getChildren().forEach((ghost) => {
      const g = ghost as Enemy;
      g.update();
    });

    this.collisionSystem.update();

    // Check collisions with dynamic walls
    this.physics.collide(this.player, this.dynamicWalls);
    this.physics.collide(this.ghosts, this.dynamicWalls);

    // Physics is handled automatically by Phaser - manual step was causing ghosts to not move!
    // this.physics.world.step(delta / 1000);
  }

  getGhostPosition(type: string): Phaser.Math.Vector2 {
    const ghost = this.ghosts.getChildren().find(g =>
      (g as Enemy).ghostType === type
    ) as Enemy;

    return ghost ? new Phaser.Math.Vector2(ghost.x, ghost.y) : new Phaser.Math.Vector2();
  }
}
