import Phaser from 'phaser';
import { GRID, GAME } from '../utils/Constants';
import { FXManager } from '../utils/FXManager';

export default class TrapTile extends Phaser.Physics.Arcade.Sprite {
  private isActive = true;
  private fxManager: FXManager;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    fxManager: FXManager
  ) {
    super(scene, x, y, 'trap-tile');
    this.fxManager = fxManager;
    scene.add.existing(this);
    scene.physics.add.existing(this, true); // static body

    this.setDisplaySize(GRID.TILE_SIZE, GRID.TILE_SIZE);
    this.setOrigin(0.5);
    this.setDepth(5);

    const body = this.body as Phaser.Physics.Arcade.StaticBody;
    // Ensure body covers the tile area
    body.setSize(GRID.TILE_SIZE, GRID.TILE_SIZE);
    body.setOffset(-GRID.TILE_SIZE / 2, -GRID.TILE_SIZE / 2);
  }

  activate(player: Phaser.Physics.Arcade.Sprite) {
    if (!this.isActive) return;

    if (player.getData('caught') || player.getData('trapEffect')) return;

    this.fxManager.spawnTrapParticles(this.x, this.y);

    // Caught phase
    player.setData('caught', true);
    player.setVelocity(0, 0);
    player.setTintFill(0xff00ff);

    this.scene.tweens.add({
      targets: player,
      alpha: 0.3,
      duration: 180,
      yoyo: true,
      repeat: Math.floor(GAME.TRAP_CATCH_DURATION / 360),
      onComplete: () => { player.alpha = 1; }
    });

    this.isActive = false;

    // Slow phase after catch
    this.scene.time.delayedCall(GAME.TRAP_CATCH_DURATION, () => {
      if (!player.active) return;
      player.setData('caught', false);
      player.setData('trapEffect', true);
      player.clearTint();
      player.setTintFill(0xff8800);

      // Ensure immediate velocity reduction if moving
      const body = player.body as Phaser.Physics.Arcade.Body;
      body.velocity.x *= GAME.TRAP_SLOWDOWN;
      body.velocity.y *= GAME.TRAP_SLOWDOWN;

      this.scene.time.delayedCall(3000, () => {
        if (player.active) {
          player.clearTint();
          player.setData('trapEffect', false);
        }
      });
    });

    // Re-arm
    this.scene.time.delayedCall(GAME.TRAP_CATCH_DURATION + 4000, () => {
      this.isActive = true;
    });
  }
}
