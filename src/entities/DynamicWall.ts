import Phaser from 'phaser';
import { GRID, COLORS, GAME } from '../utils/Constants';

export default class DynamicWall extends Phaser.Physics.Arcade.Sprite {
  private isActive = true;
  private changeTimer!: Phaser.Time.TimerEvent;
  private visualEffect!: Phaser.GameObjects.Graphics;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    private changeInterval: number = GAME.WALL_CHANGE_INTERVAL
  ) {
    super(scene, x, y, 'dynamic-wall');
    this.init();
    this.createVisuals();
    this.setupChangeTimer();
  }

  private init() {
    this.scene.add.existing(this);
    this.scene.physics.world.enable(this);

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setSize(GRID.TILE_SIZE * 0.9, GRID.TILE_SIZE * 0.9);
    this.setOrigin(0.5);
    this.setImmovable(true);
    this.setDepth(2);

    // Create texture for wall
    const texture = this.scene.add.graphics();

    // Different style for dynamic walls
    texture.fillStyle(COLORS.DYNAMIC_WALL_COLOR, 1);
    texture.fillRect(0, 0, GRID.TILE_SIZE, GRID.TILE_SIZE);

    // Inner X detail to denote it's special/dynamic
    texture.lineStyle(2, COLORS.WALL_COLOR, 1);
    texture.beginPath();
    texture.moveTo(4, 4);
    texture.lineTo(GRID.TILE_SIZE - 4, GRID.TILE_SIZE - 4);
    texture.moveTo(GRID.TILE_SIZE - 4, 4);
    texture.lineTo(4, GRID.TILE_SIZE - 4);
    texture.strokePath();

    texture.generateTexture('dynamic-wall', GRID.TILE_SIZE, GRID.TILE_SIZE);
    texture.destroy(); // Clean up graphics object
  }

  private createVisuals() {
    this.visualEffect = this.scene.add.graphics();
    // Simple warning square instead of glow
    this.visualEffect.lineStyle(2, COLORS.GHOST_RED, 1);
    this.visualEffect.strokeRect(-GRID.TILE_SIZE / 2 + 2, -GRID.TILE_SIZE / 2 + 2, GRID.TILE_SIZE - 4, GRID.TILE_SIZE - 4);
    this.visualEffect.setPosition(this.x, this.y);
    this.visualEffect.setVisible(false);


    // Pulsing warning effect before changing
    this.scene.tweens.add({
      targets: this.visualEffect,
      alpha: 0.7,
      duration: 1000,
      yoyo: true,
      repeat: -1
    });
  }

  private setupChangeTimer() {
    this.changeTimer = this.scene.time.addEvent({
      delay: this.changeInterval - 3000, // Start warning 3 seconds before change
      callback: this.warnBeforeChange,
      callbackScope: this,
      loop: true,
      startAt: 0 // Default start
    });
  }

  private warnBeforeChange() {
    // Show and intensify warning effect
    this.visualEffect.setVisible(true);
    this.scene.tweens.add({
      targets: this.visualEffect,
      scale: 1.5,
      alpha: 1,
      duration: 300,
      yoyo: true,
      repeat: 5,
      onComplete: () => {
        this.visualEffect.setVisible(false); // Hide after warning
        this.toggleState();
      }
    });
  }

  toggleState() {
    this.isActive = !this.isActive;

    const body = this.body as Phaser.Physics.Arcade.Body;
    if (this.isActive) {
      this.setVisible(true);
      body.enable = true;
      this.clearTint();
    } else {
      this.setVisible(false);
      body.enable = false;
      this.setTint(0x444444);
    }

    // Schedule next warning
    this.scene.time.delayedCall(this.changeInterval - 3000, this.warnBeforeChange, [], this);
  }

  destroy(fromScene?: boolean) {
    if (this.changeTimer) {
      this.changeTimer.remove();
    }
    super.destroy(fromScene);
  }
}
