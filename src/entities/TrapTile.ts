import Phaser from 'phaser';
import { GRID, COLORS } from '../utils/Constants';
import { FXManager } from '../utils/FXManager';

export default class TrapTile extends Phaser.GameObjects.Graphics {
  private isActive = true;
  private fxManager: FXManager;
  public x: number;
  public y: number;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    fxManager: FXManager
  ) {
    super(scene);
    this.x = x;
    this.y = y;
    this.fxManager = fxManager;
    this.init();
    scene.add.existing(this);
    this.createVisuals();
  }

  private init() {
    this.setPosition(this.x, this.y);

    // Trap tile design - spiked pit
    this.fillStyle(COLORS.TRAP_COLOR, 0.3);
    this.fillCircle(0, 0, GRID.TILE_SIZE / 2);

    this.lineStyle(2, COLORS.TRAP_COLOR, 0.8);
    this.beginPath();
    this.moveTo(-GRID.TILE_SIZE / 3, -GRID.TILE_SIZE / 3);
    this.lineTo(GRID.TILE_SIZE / 3, GRID.TILE_SIZE / 3);
    this.strokePath();

    this.beginPath();
    this.moveTo(GRID.TILE_SIZE / 3, -GRID.TILE_SIZE / 3);
    this.lineTo(-GRID.TILE_SIZE / 3, GRID.TILE_SIZE / 3);
    this.strokePath();
  }

  private createVisuals() {
    // Retro style: No glow, maybe just a static marker or simple animation if needed.
    // For now, no extra visuals needed beyond the tile itself.
  }

  activate(player: Phaser.Physics.Arcade.Sprite) {
    if (!this.isActive) return;

    const body = player.body as Phaser.Physics.Arcade.Body;

    // Apply slowdown effect
    if (!player.getData('trapEffect')) {
      player.setData('trapEffect', true);
      player.setData('originalSpeed', body.speed);

      player.setData('trapEffect', true);
      // Speed will be reduced automatically by Player.processMovement in the next frame

      // Visual feedback
      this.fxManager.spawnTrapParticles(this.x, this.y);
      player.setTintFill(0xff66ff);

      // Deactivate temporarily
      this.isActive = false;
      this.scene.time.delayedCall(5000, () => {
        this.isActive = true;
      });

      // Remove effect after duration
      this.scene.time.delayedCall(3000, () => {
        if (player.data && player.data.values.trapEffect) {
          player.clearTint();
          player.setData('trapEffect', false);
          // Velocity will be restored automatically by Player.processMovement in the next frame
        }
      });
    }
  }
}
