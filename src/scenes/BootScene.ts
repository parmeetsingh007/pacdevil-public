import Phaser from 'phaser';
import { AssetGenerator } from '../utils/AssetGenerator';

export default class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  preload() {
    // Assets are generated procedurally
  }

  create() {
    const generator = new AssetGenerator(this);
    generator.generateAll();

    this.scene.start('MenuScene');
  }
}
