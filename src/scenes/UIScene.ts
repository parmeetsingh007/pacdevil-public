import Phaser from 'phaser';
import { COLORS, GRID } from '../utils/Constants';

export default class UIScene extends Phaser.Scene {
  private scoreValue!: Phaser.GameObjects.Text;
  private livesGroup!: Phaser.GameObjects.Group;
  private restartText!: Phaser.GameObjects.Text;
  private highScoreText!: Phaser.GameObjects.Text;
  private highScoreValue!: Phaser.GameObjects.Text;
  private currentScore = 0;
  private highScore = 0;
  private isGameOver = false;

  constructor() {
    super('UIScene');
  }

  init(data: { score?: number; isGameOver?: boolean } = {}) {
    this.currentScore = data.score || 0;
    this.isGameOver = data.isGameOver || false;
    const savedScore = localStorage.getItem('pac-devil-highscore');
    this.highScore = savedScore ? parseInt(savedScore, 10) : 0;
  }

  create() {
    this.setupUI();
    this.setupEventListeners();
    if (this.isGameOver) this.showGameOver();
  }

  private setupUI() {
    const font = '"Press Start 2P"';
    const hudBg = this.add.graphics();
    hudBg.fillStyle(0x0a0a15, 1);
    hudBg.fillRect(0, 0, 4000, GRID.HUD_HEIGHT - 2);
    hudBg.lineStyle(2, COLORS.WALL_COLOR, 1);
    hudBg.moveTo(0, GRID.HUD_HEIGHT - 2);
    hudBg.lineTo(4000, GRID.HUD_HEIGHT - 2);
    hudBg.strokePath();
    hudBg.setScrollFactor(0).setDepth(20);

    const cw = this.sys.game.canvas.width;
    const labelY = Math.floor(GRID.HUD_HEIGHT / 2) - 15;
    const valueY = labelY + 16;

    this.add.text(16, labelY, 'SCORE', { fontFamily: font, fontSize: '10px', color: '#aaaaaa' })
      .setScrollFactor(0).setDepth(21);
    this.scoreValue = this.add.text(16, valueY, '0', { fontFamily: font, fontSize: '14px', color: '#ffffff' })
      .setScrollFactor(0).setDepth(21);

    this.highScoreText = this.add.text(0, labelY, 'HIGH SCORE', { fontFamily: font, fontSize: '10px', color: '#aaaaaa' })
      .setScrollFactor(0).setDepth(21);
    this.highScoreText.setX(cw / 2 - this.highScoreText.width / 2);

    this.highScoreValue = this.add.text(0, valueY, this.highScore.toString(), { fontFamily: font, fontSize: '14px', color: '#ffff00' })
      .setScrollFactor(0).setDepth(21);
    this.highScoreValue.setX(cw / 2 - this.highScoreValue.width / 2);

    this.add.text(cw - 120, labelY, 'LIVES', { fontFamily: font, fontSize: '10px', color: '#aaaaaa' })
      .setScrollFactor(0).setDepth(21);

    this.livesGroup = this.add.group();
    this.updateLives(3);
  }

  private setupEventListeners() {
    this.game.events.off('score-changed');
    this.game.events.off('lives-changed');
    const gameScene = this.scene.get('GameScene');
    gameScene.events.on('score-changed', (score: number) => this.animateScore(score));
    gameScene.events.on('lives-changed', (lives: number) => this.updateLives(lives));
  }

  private animateScore(targetScore: number) {
    this.currentScore = targetScore;
    this.scoreValue.setText(this.currentScore.toString());
    if (this.currentScore > this.highScore) {
      this.highScore = this.currentScore;
      this.highScoreValue.setText(this.highScore.toString());
      const cw = this.sys.game.canvas.width;
      this.highScoreValue.setX(cw / 2 - this.highScoreValue.width / 2);
      localStorage.setItem('pac-devil-highscore', this.highScore.toString());
    }
  }

  private updateLives(lives: number) {
    this.livesGroup.clear(true, true);
    const cw = this.sys.game.canvas.width;
    const lifeY = Math.floor(GRID.HUD_HEIGHT / 2) + 5;
    for (let i = 0; i < lives; i++) {
      const life = this.add.image(cw - 95 + i * 22, lifeY, 'player');
      life.setDisplaySize(16, 16).setScrollFactor(0).setDepth(21);
      this.livesGroup.add(life);
    }
  }

  private showGameOver() {
    const font = '"Press Start 2P"';
    const cw = this.sys.game.canvas.width;
    const ch = this.sys.game.canvas.height;

    this.add.text(cw / 2, ch / 3, 'GAME OVER', {
      fontFamily: font, fontSize: '48px',
      color: '#' + COLORS.GHOST_RED.toString(16).padStart(6, '0'), align: 'center'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(30);

    this.add.text(cw / 2, ch / 2, 'FINAL SCORE: ' + this.currentScore, {
      fontFamily: font, fontSize: '24px', color: '#ffffff', align: 'center'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(30);

    this.restartText = this.add.text(cw / 2, ch * 0.7, 'PRESS SPACE TO RESTART', {
      fontFamily: font, fontSize: '16px',
      color: '#' + COLORS.TEXT_MAIN.toString(16).padStart(6, '0'), align: 'center'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(30);

    this.tweens.add({ targets: this.restartText, alpha: 0, duration: 500, yoyo: true, repeat: -1, ease: 'Step' });

    const restartHandler = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        window.removeEventListener('keydown', restartHandler);
        this.scene.stop('UIScene');
        this.scene.get('GameScene').scene.restart();
      }
    };
    this.time.delayedCall(500, () => window.addEventListener('keydown', restartHandler));
  }
}
