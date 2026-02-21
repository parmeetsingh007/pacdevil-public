import Phaser from 'phaser';

export default class InputSystem {
  public cursors!: Phaser.Types.Input.Keyboard.CursorKeys;

  constructor(private scene: Phaser.Scene) {
    if (this.scene.input.keyboard) {
      this.cursors = this.scene.input.keyboard.createCursorKeys();
    } else {
      // Fallback if keyboard is not available
      this.cursors = {
        up: { isDown: false } as Phaser.Input.Keyboard.Key,
        down: { isDown: false } as Phaser.Input.Keyboard.Key,
        left: { isDown: false } as Phaser.Input.Keyboard.Key,
        right: { isDown: false } as Phaser.Input.Keyboard.Key,
        space: { isDown: false } as Phaser.Input.Keyboard.Key,
        shift: { isDown: false } as Phaser.Input.Keyboard.Key
      };
    }
  }

  update() {
    // Input processing happens in entities
  }
}
