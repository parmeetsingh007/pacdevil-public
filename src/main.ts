import Phaser from 'phaser';
import BootScene from './scenes/BootScene';
import MenuScene from './scenes/MenuScene';
import GameScene from './scenes/GameScene';
import UIScene from './scenes/UIScene';
import { GRID } from './utils/Constants';

// Canvas is sized exactly to fit maze + HUD; Scale.FIT shrinks/grows it to fill
// any window while keeping the full maze always visible.
const CANVAS_W = GRID.WIDTH;
const CANVAS_H = GRID.HEIGHT + GRID.HUD_HEIGHT;

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: CANVAS_W,
  height: CANVAS_H,
  parent: 'game-container',
  backgroundColor: '#0a0a15',
  scene: [BootScene, MenuScene, GameScene, UIScene],
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { x: 0, y: 0 },
      debug: false
    }
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: CANVAS_W,
    height: CANVAS_H
  },
  render: {
    pixelArt: true,
    antialias: false
  },
  dom: {
    createContainer: true
  },
  callbacks: {
    postBoot: () => {
      document.getElementById('loading-screen')?.remove();
    }
  }
};

window.addEventListener('load', () => {
  new Phaser.Game(config);
});
