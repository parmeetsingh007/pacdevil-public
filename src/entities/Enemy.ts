import Phaser from 'phaser';
import { GRID } from '../utils/Constants';
import { FXManager } from '../utils/FXManager';
import { GhostState } from '../systems/AISystem';

export default class Enemy extends Phaser.Physics.Arcade.Sprite {
  public ghostType: string;
  public stateData: { state: GhostState, duration: number };
  public direction = new Phaser.Math.Vector2(1, 0);
  private originalColor: number;
  private fxManager: FXManager;
  private eyes!: Phaser.GameObjects.Graphics;
  public id: number;

  // Stuck detection
  public lastX: number = 0;
  public lastY: number = 0;
  public stuckFrames: number = 0;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    ghostType: string,
    fxManager: FXManager,
    color: number = 0xff0000
  ) {
    super(scene, x, y, 'ghost-base');
    this.ghostType = ghostType;
    this.fxManager = fxManager;
    this.originalColor = color;
    this.id = Phaser.Math.Between(1, 1000000);
    this.stateData = { state: GhostState.SCATTER, duration: 0 };

    this.init();
    this.createGraphics();
  }

  private init() {
    this.scene.add.existing(this);
    this.scene.physics.world.enable(this);

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setSize(GRID.TILE_SIZE * 0.7, GRID.TILE_SIZE * 0.7);
    body.setCollideWorldBounds(true);
    body.setImmovable(false); // Allow ghosts to move freely
    this.setOrigin(0.5);
    this.setDepth(5);

    // Apply color to the base white texture
    this.setTint(this.originalColor);
  }

  private createGraphics() {
    // Eyes
    this.eyes = this.scene.add.graphics();
    this.eyes.fillStyle(0xffffff, 1);
    this.eyes.fillCircle(-GRID.TILE_SIZE / 5, -GRID.TILE_SIZE / 8, GRID.TILE_SIZE / 8);
    this.eyes.fillCircle(GRID.TILE_SIZE / 5, -GRID.TILE_SIZE / 8, GRID.TILE_SIZE / 8);

    // Pupils - make them look like glowing voids
    this.eyes.fillStyle(0x000000, 1);
    this.eyes.fillCircle(-GRID.TILE_SIZE / 5, -GRID.TILE_SIZE / 8, GRID.TILE_SIZE / 16);
    this.eyes.fillCircle(GRID.TILE_SIZE / 5, -GRID.TILE_SIZE / 8, GRID.TILE_SIZE / 16);

    this.eyes.setDepth(6);
    this.eyes.setPosition(this.x, this.y);
  }

  setDirection(direction: Phaser.Math.Vector2) {
    this.direction = direction;

    // Update eyes orientation
    if (direction.x > 0) {
      this.eyes.x = this.x + GRID.TILE_SIZE / 5;
    } else if (direction.x < 0) {
      this.eyes.x = this.x - GRID.TILE_SIZE / 5;
    } else if (direction.y < 0) {
      this.eyes.y = this.y - GRID.TILE_SIZE / 4;
    } else if (direction.y > 0) {
      this.eyes.y = this.y + GRID.TILE_SIZE / 4;
    }
  }

  respawn() {
    this.clearTint();
    this.setVelocity(0, 0);
    this.stateData = { state: GhostState.CHASE, duration: 20000 };

    // Reset stuck detection
    this.stuckFrames = 0;
    this.lastX = this.x;
    this.lastY = this.y;
  }

  damage() {
    this.setTint(0x4444ff);
    this.stateData = { state: GhostState.EATEN, duration: 0 };
    this.fxManager.spawnGhostDeathParticles(this.x, this.y, this.originalColor);
  }

  update() {
    // Update eyes position to follow ghost
    this.eyes.setPosition(this.x, this.y);

    // Update ghost appearance based on state
    switch (this.stateData.state) {
      case GhostState.FRIGHTENED:
        this.setTint(0x4444ff);
        break;
      case GhostState.EATEN:
        this.setTint(0x000000);
        break;
      default:
        // Reset to original color instead of clearing tint
        this.setTint(this.originalColor);
    }
  }
}
