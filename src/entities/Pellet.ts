import Phaser from 'phaser';
import { GRID } from '../utils/Constants';

export default class Pellet extends Phaser.Physics.Arcade.Sprite {
  public isPowerPellet: boolean;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    isPowerPellet: boolean
  ) {
    super(scene, x, y, 'pellet');
    this.isPowerPellet = isPowerPellet;
    scene.add.existing(this);
    scene.physics.world.enable(this);
    this.init();
  }

  private init() {
    const body = this.body as Phaser.Physics.Arcade.Body;

    // Adjust scale and body size based on type
    if (this.isPowerPellet) {
      this.setScale(1); // Full size for power pellet
      body.setCircle(GRID.TILE_SIZE / 2);

      // Pulsing animation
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
    } else {
      this.setScale(0.5); // Smaller for regular pellet
      body.setCircle(GRID.TILE_SIZE / 2);
      this.setTint(0xffffff); // White/Yellow tint
      this.setAlpha(0.8);
    }

    // Offset circle body to center (since sprite is centered)
    // body.setCircle uses top-left relative to sprite size
    // Sprite size is 2*TILE_SIZE from AssetGenerator?
    // AssetGenerator: size = 24/2 = 12. Texture size = 24x24.
    // So defaults are fine?
    // Let's reset body size to be small.

    body.setCircle(GRID.TILE_SIZE / 4);
    body.setOffset(GRID.TILE_SIZE / 4, GRID.TILE_SIZE / 4);
  }
}
