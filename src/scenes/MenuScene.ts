import Phaser from 'phaser';
import { COLORS, GRID } from '../utils/Constants';

export default class MenuScene extends Phaser.Scene {
  // private title!: Phaser.GameObjects.Text;
  // private startText!: Phaser.GameObjects.Text;
  // private subtitle!: Phaser.GameObjects.Text;
  // private gridGraphics!: Phaser.GameObjects.Graphics;
  // All these are not strictly needed as properties if not accessed later, 
  // but let's just comment them out or remove them.

  constructor() {
    super('MenuScene');
  }

  create() {
    this.createBackground();
    this.createTitle();
    this.createSubtitle();
    this.createStartText();
    this.createInstructions();
    this.setupInput();
  }

  private createBackground() {
    // Solid dark background
    this.add.rectangle(GRID.WIDTH / 2, GRID.HEIGHT / 2, GRID.WIDTH, GRID.HEIGHT, COLORS.BACKGROUND);
  }

  private createTitle() {
    const font = '"Press Start 2P"';
    this.add.text(this.scale.width / 2, 180, 'PAC-DEVIL', {
      fontFamily: font,
      fontSize: '48px',
      color: `#${COLORS.PACMAN_YELLOW.toString(16).padStart(6, '0')}`,
      align: 'center'
    }).setOrigin(0.5);
  }

  private createSubtitle() {
    const font = '"Press Start 2P"';
    this.add.text(this.scale.width / 2, 260, 'RETRO EDITION', {
      fontFamily: font,
      fontSize: '20px',
      color: `#${COLORS.GHOST_CYAN.toString(16).padStart(6, '0')}`,
      align: 'center'
    }).setOrigin(0.5);
  }

  private createStartText() {
    const font = '"Press Start 2P"';
    const startText = this.add.text(this.scale.width / 2, 450, 'PRESS SPACE TO START', {
      fontFamily: font,
      fontSize: '20px',
      color: '#ffffff',
      align: 'center'
    }).setOrigin(0.5);

    // Blink animation
    this.tweens.add({
      targets: startText,
      alpha: 0,
      duration: 500,
      yoyo: true,
      repeat: -1,
      ease: 'Step'
    });
  }

  private createInstructions() {
    const font = '"Press Start 2P"';
    this.add.text(this.scale.width / 2, 520, 'USE ARROW KEYS TO MOVE', {
      fontFamily: font,
      fontSize: '14px',
      color: `#${COLORS.TEXT_MAIN.toString(16).padStart(6, '0')}`,
      align: 'center'
    }).setOrigin(0.5);
  }

  private setupInput() {
    if (this.input.keyboard) {
      this.input.keyboard.once('keydown-SPACE', () => {
        this.scene.start('GameScene');
        // GameScene launches UIScene
      });
    }
  }
}
