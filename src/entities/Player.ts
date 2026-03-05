import Phaser from 'phaser';
import { GRID, GAME } from '../utils/Constants';
import { FXManager } from '../utils/FXManager';
import GameScene from '../scenes/GameScene';

export default class Player extends Phaser.Physics.Arcade.Sprite {
  private currentDirection = new Phaser.Math.Vector2(0, 0);
  private nextDirection = new Phaser.Math.Vector2(0, 0);
  private fxManager: FXManager;
  private pacman!: Phaser.GameObjects.Graphics;
  private gameScene: GameScene;
  private mouthOpenValue = 0;
  private mouthAnimTween: Phaser.Tweens.Tween | null = null;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    fxManager: FXManager
  ) {
    super(scene, x, y, 'player');
    this.gameScene = scene as GameScene;
    this.fxManager = fxManager;
    this.init();
    this.createGraphics();
    this.setupAnimations();
  }

  private init() {
    this.scene.add.existing(this);
    this.scene.physics.world.enable(this);

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setSize(GRID.TILE_SIZE * 0.8, GRID.TILE_SIZE * 0.8); // Smaller hitbox forgiveness
    body.setCollideWorldBounds(true);
    this.setOrigin(0.5);
    this.setDepth(10);
    // Hide the base sprite texture since we are using graphics
    this.setVisible(false);
  }

  private createGraphics() {
    this.pacman = this.scene.add.graphics();
    this.pacman.setPosition(this.x, this.y);
    this.pacman.setDepth(10);
  }

  private setupAnimations() {
    // Mouth animation tween
    this.mouthAnimTween = this.scene.tweens.addCounter({
      from: 0,
      to: 45,
      duration: 150,
      yoyo: true,
      repeat: -1,
      paused: true,
      onUpdate: (tween) => {
        const value = tween.getValue();
        this.mouthOpenValue = typeof value === 'number' ? value : 0;
        this.updateGraphics();
      }
    });
  }

  update(cursors: Phaser.Types.Input.Keyboard.CursorKeys) {
    if (!cursors) return; // Guard against undefined cursors

    this.handleInput(cursors);
    this.processMovement();

    // Sync graphics position with sprite body
    this.pacman.setPosition(this.x, this.y);

    // Manage animation state
    const body = this.body as Phaser.Physics.Arcade.Body;
    if (body.speed > 10) { // Moving
      if (this.mouthAnimTween && this.mouthAnimTween.isPaused()) {
        this.mouthAnimTween.resume();
      }
    } else { // Stopped
      if (this.mouthAnimTween && !this.mouthAnimTween.isPaused()) {
        this.mouthAnimTween.pause();
        this.mouthOpenValue = 30; // Open mouth slightly when idle looks cute
        this.updateGraphics();
      }
    }

    // If not using the tween update (e.g. idle), we still need to redraw if direction changes
    // but updateGraphics is lightweight enough to call if needed, or we rely on the tween.
    // For smoothness, let's just ensure we draw at least once a frame if moving, 
    // but the tween handles that. If stopped, we might need to force one draw if we just stopped.
    if (body.speed <= 10) {
      this.updateGraphics();
    }
  }

  private handleInput(cursors: Phaser.Types.Input.Keyboard.CursorKeys) {
    const controlsInverted = !!this.getData('controlsInverted') || !!(this.gameScene as any).controlsInverted;

    // Swap left/right when inverted; up/down remain the same
    if (controlsInverted) {
      if (cursors.left.isDown) {
        this.nextDirection.set(1, 0);
      } else if (cursors.right.isDown) {
        this.nextDirection.set(-1, 0);
      } else if (cursors.up.isDown) {
        this.nextDirection.set(0, -1);
      } else if (cursors.down.isDown) {
        this.nextDirection.set(0, 1);
      }
    } else {
      if (cursors.left.isDown) {
        this.nextDirection.set(-1, 0);
      } else if (cursors.right.isDown) {
        this.nextDirection.set(1, 0);
      } else if (cursors.up.isDown) {
        this.nextDirection.set(0, -1);
      } else if (cursors.down.isDown) {
        this.nextDirection.set(0, 1);
      }
    }
  }

  private processMovement() {
    const body = this.body as Phaser.Physics.Arcade.Body;

    // If fully caught by a trap, stop all movement until the flag clears
    if (this.getData('caught')) {
      this.setVelocity(0, 0);
      return;
    }

    // Check for speed modifiers
    let speed = GAME.PLAYER_SPEED;
    if (this.getData('trapEffect')) {
      speed *= GAME.TRAP_SLOWDOWN;
    }
    if (this.getData('poisoned')) {
      speed *= 0.6; // extra slow when poisoned
    }

    // Try to turn if we have a next direction
    if (this.nextDirection.length() > 0) {
      if (this.tryTurn(this.nextDirection)) {
        this.currentDirection.copy(this.nextDirection);
        this.nextDirection.set(0, 0); // Clear queue
      }
    }

    // Move in current direction if valid
    if (this.isValidMove(this.currentDirection)) {
      this.setVelocity(
        this.currentDirection.x * speed,
        this.currentDirection.y * speed
      );
      this.gameScene.soundManager.playWaka();
    } else {
      // Stop if hitting a wall
      this.setVelocity(0, 0);

      // Align to grid when stopped
      if (body.velocity.length() === 0) {
        this.snapToGrid();
      }
    }
  }

  private tryTurn(direction: Phaser.Math.Vector2): boolean {
    // To turn, we must be close to the center of the current tile
    const tile = this.gameScene.worldToTile(this.x, this.y);
    const currentTileX = tile.x;
    const currentTileY = tile.y;

    // Check if the target tile is valid
    const targetTileX = currentTileX + direction.x;
    const targetTileY = currentTileY + direction.y;

    if (!this.gameScene.isValidTile(targetTileX, targetTileY)) {
      return false;
    }

    const centerX = currentTileX * GRID.TILE_SIZE + this.gameScene.mazeX + (GRID.TILE_SIZE / 2);
    const centerY = currentTileY * GRID.TILE_SIZE + this.gameScene.mazeY + (GRID.TILE_SIZE / 2);

    const dist = Phaser.Math.Distance.Between(this.x, this.y, centerX, centerY);

    if (dist < 8) {
      if (direction.x !== 0) {
        this.y = centerY;
      } else {
        this.x = centerX;
      }
      return true;
    }

    return false;
  }

  private isValidMove(direction: Phaser.Math.Vector2): boolean {
    if (direction.length() === 0) return false;

    // Look ahead: check the tile the player will enter
    const lookX = this.x + direction.x * (GRID.TILE_SIZE / 2 + 2);
    const lookY = this.y + direction.y * (GRID.TILE_SIZE / 2 + 2);
    const tile = this.gameScene.worldToTile(lookX, lookY);

    return this.gameScene.isValidTile(tile.x, tile.y);
  }

  private snapToGrid() {
    const tile = this.gameScene.worldToTile(this.x, this.y);
    this.x = tile.x * GRID.TILE_SIZE + this.gameScene.mazeX + GRID.TILE_SIZE / 2;
    this.y = tile.y * GRID.TILE_SIZE + this.gameScene.mazeY + GRID.TILE_SIZE / 2;
  }

  private updateGraphics() {
    this.pacman.clear();

    // Determine rotation based on current direction
    let rotation = 0;
    if (this.currentDirection.x === 1) rotation = 0;
    else if (this.currentDirection.x === -1) rotation = 180;
    else if (this.currentDirection.y === -1) rotation = 270;
    else if (this.currentDirection.y === 1) rotation = 90;
    else {
      // preserve last rotation or default to 0
      // We can just rely on the drawing logic relative to 0 if we assume East is default
    }

    const radius = GRID.TILE_SIZE / 2 - 2;
    const mouthAngle = this.mouthOpenValue;

    // Helper to draw the pie slice
    // Phaser Graphics slice is (x, y, radius, startAngle, endAngle, anticlockwise)
    // Angles are in radians. 0 is Right.

    const startAngle = Phaser.Math.DegToRad(rotation + mouthAngle);
    const endAngle = Phaser.Math.DegToRad(rotation + 360 - mouthAngle);

    this.pacman.fillStyle(0xffff00, 1);
    this.pacman.slice(0, 0, radius, startAngle, endAngle, false);
    this.pacman.fillPath();

    // Draw Eye
    const eyeOffset = radius * 0.5;
    const eyeSize = radius * 0.2;

    // Calculate eye position based on rotation to keep it "up" relative to the screen 
    // or properly placed relative to the head
    let eyeX = 0;
    let eyeY = 0;

    if (this.currentDirection.x === 1) { // Right
      eyeX = 2; // Slight forward
      eyeY = -eyeOffset; // Top
    } else if (this.currentDirection.x === -1) { // Left
      eyeX = -2; // Slight forward (left)
      eyeY = -eyeOffset; // Top - ensures eye is not on bottom
    } else if (this.currentDirection.y === -1) { // Up
      eyeX = -eyeOffset; // Left side
      eyeY = -2;
    } else if (this.currentDirection.y === 1) { // Down
      eyeX = -eyeOffset; // Left side (from screen perspective, keeps it consistent)
      eyeY = 2;
    } else {
      // Default (Right or Idling last known)
      // If we want to rely on rotation we can, but explicit checks above are safer for "up-right" logic
      // If 0,0 direction, default to right view
      eyeX = 2;
      eyeY = -eyeOffset;
    }

    this.pacman.fillStyle(0x000000, 1);
    this.pacman.fillCircle(eyeX, eyeY, eyeSize);

    // Shine
    this.pacman.fillStyle(0xffffff, 1);
    this.pacman.fillCircle(eyeX + 1, eyeY - 1, eyeSize * 0.3);
  }

  collectPellet(pellet: Phaser.GameObjects.GameObject) {
    const pelletObj = pellet as unknown as { x: number; y: number };
    this.fxManager.spawnPelletParticles(pelletObj.x, pelletObj.y);
    pellet.destroy();
  }

  activatePowerMode() {
    // For now, maybe pulse the color? 
    // Classic pacman doesn't change color, ghosts do. 
    // But we can add a subtle glow or effect if we want.
    // Keeping it simple as requested: "just a yellow circle" (but implemented with mouth)
  }

  public isInvincible = false;

  damage() {
    if (this.isInvincible) return;

    this.isInvincible = true;
    this.scene.cameras.main.shake(100, GAME.SCREEN_SHAKE_INTENSITY);
    this.fxManager.spawnDamageParticles(this.x, this.y);

    // Visual feedback
    this.pacman.alpha = 0.5;

    // Reset invincibility after delay
    this.scene.time.delayedCall(1500, () => {
      this.isInvincible = false;
      this.pacman.alpha = 1;
    });
  }
}
