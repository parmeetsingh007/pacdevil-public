import Phaser from 'phaser';
import Player from '../entities/Player';
import Enemy from '../entities/Enemy';
import Pellet from '../entities/Pellet';
import Cherry from '../entities/Cherry';
import TrapTile from '../entities/TrapTile';
import InputSystem from '../systems/InputSystem';
import CollisionSystem from '../systems/CollisionSystem';
import AISystem, { GhostState } from '../systems/AISystem';
import { GRID, COLORS, GAME, TileType } from '../utils/Constants';
import { PathFinder } from '../utils/PathFinder';
import { FXManager } from '../utils/FXManager';
import { SoundManager } from '../utils/SoundManager';
import { LevelManager } from '../systems/LevelManager';
import { MazeEventManager } from '../systems/MazeEventManager';
import { GhostManager } from '../systems/GhostManager';

export default class GameScene extends Phaser.Scene {
  public player!: Player;
  public ghosts!: Phaser.GameObjects.Group;
  public pellets!: Phaser.GameObjects.Group;
  public powerPellets!: Phaser.GameObjects.Group;
  public cherries!: Phaser.GameObjects.Group;
  private inputSystem!: InputSystem;
  private collisionSystem!: CollisionSystem;
  private aiSystem!: AISystem;
  private fxManager!: FXManager;
  public soundManager!: SoundManager;
  private levelManager!: LevelManager;
  private mazeEventManager!: MazeEventManager;
  private ghostManager!: GhostManager;

  public score = 0;
  private lives = 3;
  public isGameOver = false;
  public playerPosition = new Phaser.Math.Vector2();
  public playerDirection = new Phaser.Math.Vector2(1, 0);
  public walls!: Phaser.Physics.Arcade.StaticGroup;
  public trapTiles!: Phaser.GameObjects.Group;
  public ghostHousePosition = { x: 0, y: 0 };
  public tileMap: number[][] = [];
  private ghostTeleportCooldowns: Map<number, number> = new Map();

  public mazeX = 0;
  public mazeY = GRID.HUD_HEIGHT;

  public get tileColumns() { return GRID.COLUMNS; }
  public get tileRows() { return GRID.ROWS; }

  private nextTrapRelocateScore = 300;
  private lastGhostTeleport = 0;
  private ghostTeleportInterval = Phaser.Math.Between(GAME.GHOST_TELEPORT_INTERVAL_MIN, GAME.GHOST_TELEPORT_INTERVAL_MAX);

  public controlsInverted: boolean = false;
  private controlsInversionTargetScore: number | null = null;

  constructor() {
    super('GameScene');
  }

  init() {
    this.score = 0;
    this.lives = 3;
    this.isGameOver = false;
    this.playerDirection.set(1, 0);
    this.scene.stop('UIScene');
    this.levelManager = new LevelManager(this, this.fxManager);
  }

  protected async create() {
    try {
      this.mazeX = Math.max(0, Math.floor((this.scale.width - GRID.WIDTH) / 2));
      this.mazeY = GRID.HUD_HEIGHT;
      this.physics.world.setBounds(this.mazeX, this.mazeY, GRID.WIDTH, GRID.HEIGHT);

      this.fxManager = new FXManager(this);
      this.soundManager = new SoundManager(this);
      this.soundManager.startSiren();

      if (!this.levelManager) this.levelManager = new LevelManager(this, this.fxManager);
      this.mazeEventManager = new MazeEventManager(this);
      this.ghostManager = new GhostManager(this);

      this.trapTiles = this.levelManager.generateLevel();
      this.setupWorld();
      this.setupPlayer();
      this.setupSystems();
      this.setupGhosts();
      this.setupPellets();
      this.spawnCherries();
      this.setupEvents();

      this.scene.launch('UIScene');
    } catch (error) {
      console.error('Error creating game scene:', error);
    }
  }

  public worldToTile(wx: number, wy: number): { x: number; y: number } {
    return {
      x: Math.floor((wx - this.mazeX) / GRID.TILE_SIZE),
      y: Math.floor((wy - this.mazeY) / GRID.TILE_SIZE)
    };
  }

  public tileToWorld(tx: number, ty: number): { x: number; y: number } {
    return {
      x: tx * GRID.TILE_SIZE + this.mazeX + GRID.TILE_SIZE / 2,
      y: ty * GRID.TILE_SIZE + this.mazeY + GRID.TILE_SIZE / 2
    };
  }

  private setupWorld() {
    this.add.rectangle(this.scale.width / 2, this.scale.height / 2, this.scale.width, this.scale.height, 0x0a0a15).setDepth(-2);
    const bg = this.add.rectangle(this.mazeX + GRID.WIDTH / 2, this.mazeY + GRID.HEIGHT / 2, GRID.WIDTH, GRID.HEIGHT, COLORS.BACKGROUND).setDepth(-1);
    bg.setOrigin(0.5);
    this.walls = this.physics.add.staticGroup();
    this.levelManager.createWalls(this.walls);
    this.createGhostHouseVisual();
  }

  private createGhostHouseVisual() {
    const hx = this.ghostHousePosition.x;
    const hy = this.ghostHousePosition.y;
    const doorTileY = hy - 3;
    const doorPos = this.tileToWorld(hx, doorTileY);
    const g = this.add.graphics();
    g.fillStyle(0x00FFEE, 0.35);
    g.fillRect(doorPos.x - GRID.TILE_SIZE / 2, doorPos.y - GRID.TILE_SIZE / 2, GRID.TILE_SIZE, GRID.TILE_SIZE);
    g.lineStyle(2, 0x00FFEE, 0.9);
    g.strokeRect(doorPos.x - GRID.TILE_SIZE / 2, doorPos.y - GRID.TILE_SIZE / 2, GRID.TILE_SIZE, GRID.TILE_SIZE);
    g.setDepth(1);
  }

  private setupPlayer() {
    const playerTileX = Math.floor(GRID.COLUMNS / 2);
    const playerTileY = GRID.ROWS - 4;
    const pos = this.tileToWorld(playerTileX, playerTileY);
    this.player = new Player(this, pos.x, pos.y, this.fxManager);
    this.add.existing(this.player);
    this.playerPosition.set(this.player.x, this.player.y);
  }

  private setupGhosts() {
    this.ghosts = this.add.group();
    const ghostTypes = ['blinky', 'pinky', 'inky', 'clyde'];
    const colors = [COLORS.GHOST_RED, COLORS.GHOST_PINK, COLORS.GHOST_CYAN, COLORS.GHOST_ORANGE];
    const houseX = this.ghostHousePosition.x;
    const houseY = this.ghostHousePosition.y;
    const spawnTiles = [{ x: houseX - 1, y: houseY }, { x: houseX + 1, y: houseY }, { x: houseX, y: houseY - 1 }, { x: houseX, y: houseY + 1 }];

    ghostTypes.forEach((type, i) => {
      const wp = this.tileToWorld(spawnTiles[i].x, spawnTiles[i].y);
      const ghost = new Enemy(this, wp.x, wp.y, type, this.fxManager, colors[i]);
      this.ghosts.add(ghost);
      this.ghostTeleportCooldowns.set(ghost.id, 0);
      ghost.setVelocity(0, 0);
      this.time.delayedCall(1000 + i * 500, () => {
        if (ghost.active) ghost.stateData = { state: GhostState.CHASE, duration: 20000 };
      });
    });
  }

  private setupPellets() {
    this.pellets = this.add.group();
    this.powerPellets = this.add.group();
    this.levelManager.createPellets(this.pellets, this.powerPellets);
  }

  private setupSystems() {
    this.inputSystem = new InputSystem(this);
    this.collisionSystem = new CollisionSystem(this);
    this.aiSystem = new AISystem(this);
    if (this.player && this.trapTiles) {
      this.physics.add.overlap(this.player, this.trapTiles, (player, trap) => {
        (trap as TrapTile).activate(player as Phaser.Physics.Arcade.Sprite);
      });
    }
  }

  private setupEvents() {
    this.events.on('cherry-collected', (poisoned: boolean) => {
      this.score += poisoned ? 0 : GAME.CHERRY_POINTS;
      if (!poisoned) this.events.emit('score-changed', this.score);
      else {
        this.controlsInverted = true;
        this.controlsInversionTargetScore = this.score + 200;
        if (this.player && this.player.active) this.player.setData('controlsInverted', true);
        this.events.emit('controls-inverted-started', this.controlsInversionTargetScore);
      }
      this.soundManager.playPellet();
      this.respawnCherry();
    });

    this.events.on('pellet-collected', (pellet: Pellet) => {
      this.score += pellet.isPowerPellet ? 50 : 10;
      this.events.emit('score-changed', this.score);
      this.soundManager.playPellet();
      if (pellet.isPowerPellet) this.activatePowerMode();
      if (this.pellets.countActive() === 0 && this.powerPellets.countActive() === 0) this.events.emit('level-complete');
    });

    this.events.on('ghost-captured', () => {
      this.score += 200;
      this.events.emit('score-changed', this.score);
      this.soundManager.playGhostDeath();
    });

    this.events.on('player-damaged', () => {
      this.lives--;
      this.events.emit('lives-changed', this.lives);
      this.soundManager.playPlayerDeath();
      if (this.lives <= 0) this.gameOver();
      else this.resetPositions();
    });

    this.events.on('score-changed', (newScore: number) => {
      if (this.controlsInverted && this.controlsInversionTargetScore !== null && newScore >= this.controlsInversionTargetScore) {
        this.controlsInverted = false;
        this.controlsInversionTargetScore = null;
        if (this.player && this.player.active) this.player.setData('controlsInverted', false);
        this.events.emit('controls-inverted-ended', newScore);
      }
      if (newScore >= this.nextTrapRelocateScore) {
        this.relocateTraps();
        this.nextTrapRelocateScore += 300;
      }
    });
  }

  private relocateTraps(): void {
    if (!this.trapTiles) return;
    const prevCount = Math.max(1, this.trapTiles.getChildren().length || 3);
    for (const t of this.trapTiles.getChildren()) {
      const tr = t as any;
      const tile = this.worldToTile(tr.x, tr.y);
      if (this.tileMap[tile.y]) this.tileMap[tile.y][tile.x] = TileType.EMPTY;
      tr.destroy();
    }
    this.trapTiles.clear(true, true);

    const placed: { x: number; y: number }[] = [];
    let attempts = 0;
    while (placed.length < prevCount && attempts < 600) {
      attempts++;
      const tx = Phaser.Math.Between(2, GRID.COLUMNS - 3);
      const ty = Phaser.Math.Between(2, GRID.ROWS - 3);
      if (this.tileMap[ty][tx] !== TileType.EMPTY) continue;
      if (Math.abs(tx - this.ghostHousePosition.x) <= 3 && Math.abs(ty - this.ghostHousePosition.y) <= 3) continue;
      if (!PathFinder.isSafeTile(this.tileMap, tx, ty)) continue;
      this.tileMap[ty][tx] = TileType.TRAP;
      placed.push({ x: tx, y: ty });
    }
    for (const p of placed) {
      const wp = this.tileToWorld(p.x, p.y);
      this.trapTiles.add(new TrapTile(this, wp.x, wp.y, this.fxManager));
    }
  }

  private teleportGhostNearPlayer(ghost: Enemy): void {
    const now = this.time.now;
    if (now < (this.ghostTeleportCooldowns.get(ghost.id) || 0)) return;
    if (ghost.stateData.state === GhostState.EATEN || ghost.stateData.state === GhostState.FRIGHTENED) return;
    const playerTile = this.getPlayerTile();
    const teleportPos = PathFinder.findTeleportPosition(this.tileMap, playerTile.x, playerTile.y, 3, 6);
    if (teleportPos) {
      const wPos = this.tileToWorld(teleportPos.x, teleportPos.y);
      ghost.setPosition(wPos.x, wPos.y);
      this.fxManager.spawnTeleportParticles(ghost.x, ghost.y);
      this.ghostTeleportCooldowns.set(ghost.id, now + GAME.GHOST_TELEPORT_COOLDOWN);
    }
  }

  private spawnCherries(): void {
    this.cherries = this.add.group();
    const poisonedIndex = Phaser.Math.Between(0, 2);
    for (let i = 0; i < 3; i++) {
        let attempts = 0;
        while (attempts < 100) {
            attempts++;
            const tx = Phaser.Math.Between(2, GRID.COLUMNS - 3);
            const ty = Phaser.Math.Between(2, GRID.ROWS - 3);
            if (this.tileMap[ty][tx] === TileType.EMPTY) {
                const pos = this.tileToWorld(tx, ty);
                this.cherries.add(new Cherry(this, pos.x, pos.y, i === poisonedIndex, this.fxManager));
                break;
            }
        }
    }
  }

  private respawnCherry(): void {
    this.time.delayedCall(8000, () => {
      if (this.isGameOver) return;
      let attempts = 0;
      while (attempts < 100) {
        attempts++;
        const tx = Phaser.Math.Between(2, GRID.COLUMNS - 3);
        const ty = Phaser.Math.Between(2, GRID.ROWS - 3);
        if (this.tileMap[ty][tx] === TileType.EMPTY) {
          const pos = this.tileToWorld(tx, ty);
          this.cherries.add(new Cherry(this, pos.x, pos.y, Math.random() < 0.3, this.fxManager));
          break;
        }
      }
    });
  }

  private activatePowerMode() {
    this.player.activatePowerMode();
    this.ghostManager.activatePowerMode();
  }

  private resetPositions() {
    const pos = this.tileToWorld(Math.floor(GRID.COLUMNS / 2), GRID.ROWS - 4);
    this.player.setPosition(pos.x, pos.y);
    this.player.setData('caught', false);
    this.player.setData('trapEffect', false);
    this.player.clearTint();
    this.player.alpha = 1;
    const houseX = this.ghostHousePosition.x;
    const houseY = this.ghostHousePosition.y;
    const spawnTiles = [{ x: houseX - 1, y: houseY }, { x: houseX + 1, y: houseY }, { x: houseX, y: houseY - 1 }, { x: houseX, y: houseY + 1 }];
    this.ghosts.getChildren().forEach((ghost, i) => {
      const g = ghost as Enemy;
      const wp = this.tileToWorld(spawnTiles[i].x, spawnTiles[i].y);
      g.setPosition(wp.x, wp.y);
      g.respawn();
      g.setVelocity(0, 0);
      this.time.delayedCall(1000 + i * 500, () => { if (g.active) g.stateData = { state: GhostState.CHASE, duration: 20000 }; });
    });
  }

  private gameOver() {
    this.isGameOver = true;
    this.scene.launch('UIScene', { score: this.score, isGameOver: true });
    this.input.keyboard?.once('keydown-SPACE', () => { if (this.isGameOver) { this.scene.stop('UIScene'); this.scene.restart(); } });
  }

  private getPlayerTile(): { x: number; y: number } {
    return this.worldToTile(this.player.x, this.player.y);
  }

  public getGhostTeleportCooldownRemaining(ghostId: number): number {
    const expiresAt = this.ghostTeleportCooldowns.get(ghostId) || 0;
    return Math.max(0, expiresAt - this.time.now);
  }

  update() {
    if (this.isGameOver) return;
    if (this.inputSystem && this.player) {
      this.inputSystem.update();
      this.player.update(this.inputSystem.cursors);
      this.playerPosition.set(this.player.x, this.player.y);
      const playerBody = this.player.body as Phaser.Physics.Arcade.Body;
      if (playerBody.velocity.length() > 0) this.playerDirection.set(playerBody.velocity.x, playerBody.velocity.y).normalize();
    }
    if (this.aiSystem && this.ghosts) this.aiSystem.update(this.ghosts.getChildren() as Enemy[]);
    if (this.ghosts) this.ghosts.getChildren().forEach(g => (g as Enemy).update());
    if (this.collisionSystem) this.collisionSystem.update();
    if (this.cherries) this.cherries.getChildren().forEach(c => (c as any).updateVisuals());
    if (this.pellets && this.player) this.pellets.getChildren().forEach(p => { if ((p as any).active && (p as any).isMoving) (p as any).updateMove(this.player.x, this.player.y); });
    
    if (this.mazeEventManager) this.mazeEventManager.update();
    if (this.ghostManager) this.ghostManager.updateInternal();

    const now = this.time.now;
    if (now - this.lastGhostTeleport > this.ghostTeleportInterval) {
      const alive = this.ghosts.getChildren().filter(g => (g as Enemy).active && (g as Enemy).stateData.state !== GhostState.EATEN && (g as Enemy).stateData.state !== GhostState.FRIGHTENED) as Enemy[];
      if (alive.length > 0) {
        this.teleportGhostNearPlayer(Phaser.Utils.Array.GetRandom(alive) as Enemy);
        this.lastGhostTeleport = now;
        this.ghostTeleportInterval = Phaser.Math.Between(GAME.GHOST_TELEPORT_INTERVAL_MIN, GAME.GHOST_TELEPORT_INTERVAL_MAX);
      }
    }
  }

  getGhostPosition(type: string): Phaser.Math.Vector2 {
    const ghost = this.ghosts.getChildren().find(g => (g as Enemy).ghostType === type) as Enemy;
    return ghost ? new Phaser.Math.Vector2(ghost.x, ghost.y) : new Phaser.Math.Vector2();
  }

  isWall(x: number, y: number): boolean { return this.tileMap[y]?.[x] === TileType.WALL; }

  isValidTile(x: number, y: number): boolean {
    return x >= 0 && x < GRID.COLUMNS && y >= 0 && y < GRID.ROWS && !this.isWall(x, y) && this.tileMap[y][x] !== TileType.GHOST_HOUSE;
  }

  /** Like isValidTile but allows ghost-house interior tiles so ghosts can exit. */
  isGhostWalkable(x: number, y: number): boolean {
    if (x < 0 || x >= GRID.COLUMNS || y < 0 || y >= GRID.ROWS) return false;
    const tile = this.tileMap[y]?.[x];
    return tile !== undefined && tile !== TileType.WALL;
  }

  /** Returns true when the tile at (x,y) is inside the ghost house region. */
  isInsideGhostHouse(x: number, y: number): boolean {
    return this.tileMap[y]?.[x] === TileType.GHOST_HOUSE;
  }
}
