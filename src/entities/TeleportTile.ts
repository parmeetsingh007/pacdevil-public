import Phaser from 'phaser';
import { GRID, COLORS, GAME } from '../utils/Constants';
import { FXManager } from '../utils/FXManager';

export default class TeleportTile extends Phaser.GameObjects.Graphics {
  private isActive = true;
  private cooldown = false;
  private pairedTile: TeleportTile | null = null;
  private fxManager: FXManager;
  private portalEffect!: Phaser.GameObjects.Sprite;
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

    // Teleport tile design - swirly portal
    this.fillStyle(COLORS.TELEPORT_COLOR, 0.2);
    this.fillCircle(0, 0, GRID.TILE_SIZE / 2);
  }

  private createVisuals() {
    // Create portal sprite
    const portal = this.scene.add.sprite(this.x, this.y, 'pixel');
    portal.setOrigin(0.5);
    portal.setTint(COLORS.TELEPORT_COLOR);
    portal.setScale(GRID.TILE_SIZE / 4);

    // Rotation animation removed for simpler visuals
    // this.scene.tweens.add({
    //   targets: portal,
    //   rotation: Math.PI * 2,
    //   duration: 3000,
    //   repeat: -1
    // });

    // Add glow effect
    if (portal.preFX) {
      portal.preFX.addGlow(COLORS.TELEPORT_COLOR, 8);
    }

    this.portalEffect = portal;
  }

  pairWith(tile: TeleportTile) {
    this.pairedTile = tile;
    tile.pairedTile = this;
  }

  teleport(player: Phaser.Physics.Arcade.Sprite) {
    if (!this.isActive || this.cooldown || !this.pairedTile) return;

    // Visual feedback
    this.fxManager.spawnTeleportParticles(this.x, this.y);

    // Teleport player
    const newPosition = new Phaser.Math.Vector2(
      this.pairedTile.x + Phaser.Math.Between(-5, 5),
      this.pairedTile.y + Phaser.Math.Between(-5, 5)
    );

    player.setPosition(newPosition.x, newPosition.y);

    // Screen shake for effect
    this.scene.cameras.main.shake(150, 0.005);

    // Cooldown
    this.cooldown = true;
    this.pairedTile.cooldown = true;

    this.scene.time.delayedCall(GAME.TELEPORT_COOLDOWN, () => {
      this.cooldown = false;
      if (this.pairedTile) {
        this.pairedTile.cooldown = false;
      }
    });
  }

  setIsActive(active: boolean) {
    this.isActive = active;
    this.alpha = active ? 1 : 0.3;
    this.portalEffect.alpha = active ? 1 : 0.3;
  }
}
