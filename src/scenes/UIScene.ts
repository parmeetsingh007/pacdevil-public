import Phaser from 'phaser';
import { COLORS, GRID } from '../utils/Constants';

export default class UIScene extends Phaser.Scene {
  private scoreText!: Phaser.GameObjects.Text;
  private scoreValue!: Phaser.GameObjects.Text;
  private livesText!: Phaser.GameObjects.Text;
  private livesGroup!: Phaser.GameObjects.Group;
  private gameOverText!: Phaser.GameObjects.Text;
  private restartText!: Phaser.GameObjects.Text;
  private highScoreText!: Phaser.GameObjects.Text;
  private highScoreValue!: Phaser.GameObjects.Text;
  private currentScore = 0;
  private highScore = 0;
  private isGameOver = false;

  constructor() {
    super('UIScene');
  }

  init(data: { score?: number, isGameOver?: boolean } = {}) {
    this.currentScore = data.score || 0;
    this.isGameOver = data.isGameOver || false;

    // Load high score
    const savedScore = localStorage.getItem('pac-devil-highscore');
    this.highScore = savedScore ? parseInt(savedScore, 10) : 0;
  }

  create() {
    this.setupUI();
    this.setupEventListeners();

    if (this.isGameOver) {
      this.showGameOver();
    }
  }

  private setupUI() {
    const font = '"Press Start 2P"';
    const mainColor = `#${COLORS.TEXT_MAIN.toString(16).padStart(6, '0')}`;

    // Top HUD Bar background (simple line)
    const bar = this.add.graphics();
    bar.lineStyle(2, COLORS.WALL_COLOR, 1);
    bar.moveTo(0, 60);
    bar.lineTo(800, 60);
    bar.strokePath();

    // Score display
    this.scoreText = this.add.text(20, 20, 'SCORE', {
      fontFamily: font,
      fontSize: '18px',
      color: mainColor
    });

    this.scoreValue = this.add.text(140, 20, '0', {
      fontFamily: font,
      fontSize: '18px',
      color: '#ffffff'
    });

    // High Score display
    this.highScoreText = this.add.text(300, 20, 'HIGH SCORE', {
      fontFamily: font,
      fontSize: '18px',
      color: mainColor
    });

    this.highScoreValue = this.add.text(540, 20, this.highScore.toString(), {
      fontFamily: font,
      fontSize: '18px',
      color: '#ffffff'
    });

    // Lives display
    this.livesText = this.add.text(640, 20, 'LIVES', {
      fontFamily: font,
      fontSize: '18px',
      color: mainColor
    });

    this.livesGroup = this.add.group();
    this.updateLives(3);

    // Make UI always on top
    this.scoreText.setScrollFactor(0);
    this.scoreValue.setScrollFactor(0);
    this.highScoreText.setScrollFactor(0);
    this.highScoreValue.setScrollFactor(0);
    this.livesText.setScrollFactor(0);
  }

  private setupEventListeners() {
    this.game.events.off('score-changed');
    this.game.events.off('lives-changed');

    const gameScene = this.scene.get('GameScene');
    gameScene.events.on('score-changed', (score: number) => {
      this.animateScore(score);
    });

    gameScene.events.on('lives-changed', (lives: number) => {
      this.updateLives(lives);
    });
  }

  private animateScore(targetScore: number) {
    this.currentScore = targetScore;
    this.scoreValue.setText(this.currentScore.toString());

    // Check and update high score
    if (this.currentScore > this.highScore) {
      this.highScore = this.currentScore;
      this.highScoreValue.setText(this.highScore.toString());
      localStorage.setItem('pac-devil-highscore', this.highScore.toString());
    }
  }

  private updateLives(lives: number) {
    // Clear existing lives
    this.livesGroup.clear(true, true);

    // Add new lives using player texture
    for (let i = 0; i < lives; i++) {
      // Simple circle or icon for lives in retro style if sprite not available, 
      // but existing sprite is fine.
      const life = this.add.image(
        740 + i * 20, 28, // Position
        'player'
      );
      life.setDisplaySize(16, 16);
      life.setScrollFactor(0);
      this.livesGroup.add(life);
    }
  }

  private showGameOver() {
    // No blur, just text

    // Game Over Text
    const font = '"Press Start 2P"';
    this.gameOverText = this.add.text(GRID.WIDTH / 2, GRID.HEIGHT / 3, 'GAME OVER', {
      fontFamily: font,
      fontSize: '48px',
      color: `#${COLORS.GHOST_RED.toString(16).padStart(6, '0')}`,
      align: 'center'
    }).setOrigin(0.5);

    this.gameOverText.setScrollFactor(0);

    // Final score
    this.add.text(GRID.WIDTH / 2, GRID.HEIGHT / 2, `FINAL SCORE: ${this.currentScore}`, {
      fontFamily: font,
      fontSize: '24px',
      color: '#ffffff',
      align: 'center'
    }).setOrigin(0.5).setScrollFactor(0);

    // Restart prompt
    this.restartText = this.add.text(GRID.WIDTH / 2, GRID.HEIGHT * 0.7, 'PRESS SPACE TO RESTART', {
      fontFamily: font,
      fontSize: '16px',
      color: `#${COLORS.TEXT_MAIN.toString(16).padStart(6, '0')}`,
      align: 'center'
    }).setOrigin(0.5);
    this.restartText.setScrollFactor(0);

    // Blink animation
    this.tweens.add({
      targets: this.restartText,
      alpha: 0,
      duration: 500,
      yoyo: true,
      repeat: -1,
      ease: 'Step'
    });

    // Setup restart input (Global backup)
    const restartHandler = (e: KeyboardEvent) => {
      console.log('Key pressed in restart handler:', e.code);
      if (e.code === 'Space') {
        window.removeEventListener('keydown', restartHandler);
        console.log('Global Restart Triggered');
        this.scene.stop('UIScene'); // Explicitly kill UI
        this.scene.get('GameScene').scene.restart();
      }
    };

    // Slight delay to prevent immediate trigger if user was mashing space
    this.time.delayedCall(500, () => {
      console.log('Adding global restart listener');
      window.addEventListener('keydown', restartHandler);
    });
  }
}
