import Phaser from 'phaser';
import { GRID, GAME } from '../utils/Constants';
import GameScene from '../scenes/GameScene';

export default class Pellet extends Phaser.Physics.Arcade.Sprite {
  public isPowerPellet: boolean;
  public isMoving: boolean;
  private movingGlow: Phaser.GameObjects.Graphics | null = null;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    isPowerPellet: boolean,
    isMoving: boolean = false
  ) {
    super(scene, x, y, 'pellet');
    this.isPowerPellet = isPowerPellet;
    this.isMoving = isMoving && !isPowerPellet; // power pellets never move
    scene.add.existing(this);
    scene.physics.world.enable(this);
    this.init();
  }

  private init() {
    const body = this.body as Phaser.Physics.Arcade.Body;

    if (this.isPowerPellet) {
      this.setScale(1);
      body.setCircle(GRID.TILE_SIZE / 2);

      this.scene.tweens.add({
        targets: this,
        scaleX: 1.2,
        scaleY: 1.2,
        duration: 500,
        yoyo: true,
        repeat: -1
      });

      if (this.preFX) {
        this.preFX.addGlow(0xffea00, 4, 0, false, 0.1, 10);
      }
    } else if (this.isMoving) {
      this.setScale(0.8);
      this.setTint(0xff99ff); // distinctive pinkish tint for moving pellets

      // Slow wobble tween so the player can identify them
      this.scene.tweens.add({
        targets: this,
        scaleX: 0.85,
        scaleY: 0.85,
        duration: 400,
        yoyo: true,
        repeat: -1
      });
    } else {
      this.setScale(0.8);
      body.setCircle(GRID.TILE_SIZE / 2);
      this.setTint(0xffffff);
      this.setAlpha(1.0);
    }

    body.setCircle(GRID.TILE_SIZE / 4);
    body.setOffset(GRID.TILE_SIZE / 4, GRID.TILE_SIZE / 4);
    body.allowGravity = false;
  }

  /**
   * Called every frame from GameScene for moving pellets.
   * Flees from the player when within MOVING_PELLET_RADIUS tiles.
   */
  updateMove(playerX: number, playerY: number) {
    if (!this.isMoving || !this.active) return;

    const body = this.body as Phaser.Physics.Arcade.Body;
    const gameScene = this.scene as GameScene;
    const fleeRadius = GAME.MOVING_PELLET_RADIUS * GRID.TILE_SIZE;

    const dx = this.x - playerX;
    const dy = this.y - playerY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < fleeRadius && dist > 1) {
      // Flee directly away from player
      const speed = 65;
      body.setVelocity((dx / dist) * speed, (dy / dist) * speed);
    } else {
      // Decelerate and snap to grid center when stopped
      body.setVelocity(
        body.velocity.x * 0.85,
        body.velocity.y * 0.85
      );

      if (body.speed < 5) {
        body.setVelocity(0, 0);
        this.snapToGrid(gameScene);
      }
    }
  }

  private snapToGrid(gameScene: GameScene) {
    const { mazeX, mazeY } = gameScene;
    const tx = Math.floor((this.x - mazeX) / GRID.TILE_SIZE);
    const ty = Math.floor((this.y - mazeY) / GRID.TILE_SIZE);
    const cx = tx * GRID.TILE_SIZE + mazeX + GRID.TILE_SIZE / 2;
    const cy = ty * GRID.TILE_SIZE + mazeY + GRID.TILE_SIZE / 2;

    if (Phaser.Math.Distance.Between(this.x, this.y, cx, cy) < 6) {
      this.setPosition(cx, cy);
    }
  }

  destroy(fromScene?: boolean) {
    if (this.movingGlow && this.movingGlow.scene) {
      this.movingGlow.destroy();
    }
    super.destroy(fromScene);
  }
}
