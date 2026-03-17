import Phaser from 'phaser';
import { GRID, COLORS } from '../utils/Constants';
import { FXManager } from '../utils/FXManager';

/**
 * Cherry pickup — gives CHERRY_POINTS when eaten.
 * Some cherries are internally "poisoned" (cause a debuff) but
 * all cherries are rendered identically so players can't tell by look.
 */
export default class Cherry extends Phaser.Physics.Arcade.Sprite {
  public isPoisoned: boolean;
  private fxManager: FXManager;
  private cherryGraphic: Phaser.GameObjects.Graphics;
  private bounceTarget = { y: 0 }; // tweened for the bob animation

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    isPoisoned: boolean,
    fxManager: FXManager
  ) {
    super(scene, x, y, 'pellet');
    this.isPoisoned = isPoisoned;
    this.fxManager = fxManager;

    scene.add.existing(this);
    scene.physics.world.enable(this);

    // Invisible sprite — all rendering handled by cherryGraphic
    this.setVisible(false);
    this.setDepth(8);

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setCircle(GRID.TILE_SIZE / 3, GRID.TILE_SIZE / 6, GRID.TILE_SIZE / 6);
    body.allowGravity = false;

    this.cherryGraphic = scene.add.graphics();
    this.cherryGraphic.setDepth(8);

    // Bobbing tween (offsets rendering only)
    scene.tweens.add({
      targets: this.bounceTarget,
      y: -GRID.TILE_SIZE * 0.35,
      duration: 620,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
    // Note: visual appearance is identical regardless of `isPoisoned`.
  }

  /** Called every game-loop frame from GameScene.update() */
  updateVisuals() {
    this.cherryGraphic.clear();
    const gx = this.x;
    const gy = this.y + this.bounceTarget.y;
    const r = GRID.TILE_SIZE / 2 - 2;
    // Always render cherries using the same color so poisoned cherries are indistinguishable
    const baseColor = COLORS.CHERRY_COLOR;

    // Left berry
    this.cherryGraphic.fillStyle(baseColor, 1);
    this.cherryGraphic.fillCircle(gx - r * 0.38, gy + r * 0.3, r * 0.44);

    // Right berry
    this.cherryGraphic.fillCircle(gx + r * 0.38, gy + r * 0.3, r * 0.44);

    // Stems
    this.cherryGraphic.lineStyle(1.5, 0x44aa22, 1);
    this.cherryGraphic.beginPath();
    this.cherryGraphic.moveTo(gx - r * 0.38, gy - r * 0.1);
    this.cherryGraphic.lineTo(gx, gy - r * 0.55);
    this.cherryGraphic.lineTo(gx + r * 0.38, gy - r * 0.1);
    this.cherryGraphic.strokePath();

    // Shine highlights
    this.cherryGraphic.fillStyle(0xffffff, 0.55);
    this.cherryGraphic.fillCircle(gx - r * 0.53, gy + r * 0.1, r * 0.1);
    this.cherryGraphic.fillCircle(gx + r * 0.23, gy + r * 0.1, r * 0.1);

    // Poisoned: add a skull-like dot
    // No extra visual markers for poisoned cherries
  }

  /**
   * Called when Pacman overlaps this cherry.
   * Returns true if the cherry was poisoned (to signal a debuff).
   */
  collect(): boolean {
    const poisoned = this.isPoisoned;
    this.fxManager.spawnCherryParticles(this.x, this.y, poisoned);
    this.cherryGraphic.destroy();
    this.destroy();
    return poisoned;
  }

  /** Clean up the graphics object when the sprite is destroyed */
  destroy(fromScene?: boolean) {
    if (this.cherryGraphic && this.cherryGraphic.scene) {
      this.cherryGraphic.destroy();
    }
    super.destroy(fromScene);
  }
}
