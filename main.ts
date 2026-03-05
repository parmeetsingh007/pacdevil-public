import Phaser from 'phaser';
import BootScene from './scenes/BootScene';
import MenuScene from './scenes/MenuScene';
import GameScene from './scenes/GameScene';
import UIScene from './scenes/UIScene';

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 456,  // 19 columns * 24px
  height: 504, // 21 rows * 24px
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
    mode: Phaser.Scale.NONE, // No auto-scaling, fixed size
    autoCenter: Phaser.Scale.CENTER_BOTH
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
