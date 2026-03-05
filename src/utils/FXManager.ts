import Phaser from 'phaser';
import { COLORS } from './Constants';
export class FXManager {
  constructor(private scene: Phaser.Scene) { }

  spawnPelletParticles(x: number, y: number) {
    const particles = this.scene.add.particles(x, y, 'particle', {
      speed: { min: 50, max: 100 },
      scale: { start: 0.5, end: 0 },
      alpha: { start: 1, end: 0 },
      tint: [COLORS.PACMAN_YELLOW, COLORS.GHOST_CYAN],
      lifespan: 300,
      quantity: 4,
      blendMode: 'NORMAL'
    });

    particles.explode(6);
    // Auto-destroy handled by lifespan? No, emitter stays. 
    // We should create a one-shot emitter or destroy it.
    // Phaser 3.60: particles.explode() is a one-off on the emitter. 
    // But the particle manager stays. We should make a reusable manager or destroy this one.
    // For performance, better to have a single manager in the scene.
    // But for simplicity of this "Overhaul", I'll set lifespan and destroy.
    this.scene.time.delayedCall(1000, () => particles.destroy());
  }

  spawnPowerupParticles(x: number, y: number) {
    // Simplified retro effect

    const particles = this.scene.add.particles(x, y, 'particle', {
      speed: { min: 100, max: 200 },
      scale: { start: 1, end: 0 },
      alpha: { start: 1, end: 0 },
      tint: [COLORS.PACMAN_YELLOW, COLORS.GHOST_PINK],
      lifespan: 600,
      quantity: 10,
      blendMode: 'NORMAL'
    });
    particles.explode(30);
    this.scene.time.delayedCall(1000, () => particles.destroy());
  }

  spawnDamageParticles(x: number, y: number) {

    const particles = this.scene.add.particles(x, y, 'particle', {
      speed: { min: 50, max: 150 },
      scale: { start: 0.8, end: 0 },
      alpha: { start: 1, end: 0 },
      tint: [COLORS.GHOST_RED, 0xffffff],
      lifespan: 500,
      quantity: 10,
      blendMode: 'NORMAL'
    });
    particles.explode(20);
    this.scene.time.delayedCall(1000, () => particles.destroy());
  }

  spawnGhostDeathParticles(x: number, y: number, color: number) {

    const particles = this.scene.add.particles(x, y, 'particle', {
      speed: { min: 80, max: 200 },
      scale: { start: 1, end: 0 },
      alpha: { start: 1, end: 0 },
      tint: [color, 0xffffff],
      lifespan: 800,
      quantity: 15,
      blendMode: 'NORMAL'
    });
    particles.explode(40);
    this.scene.time.delayedCall(2000, () => particles.destroy());
  }

  spawnTrapParticles(x: number, y: number) {
    const particles = this.scene.add.particles(x, y, 'particle', {
      speed: { min: 20, max: 80 },
      scale: { start: 0.7, end: 0 },
      alpha: { start: 1, end: 0 },
      tint: [COLORS.TRAP_COLOR],
      lifespan: 600,
      quantity: 12,
      blendMode: 'ADD'
    });

    particles.explode(12);
    this.scene.time.delayedCall(1000, () => particles.destroy());

    // Zap line effect
    const zap = this.scene.add.graphics();
    zap.lineStyle(2, COLORS.TRAP_COLOR, 1);
    zap.moveTo(x, y - 10);
    zap.lineTo(x, y + 10);
    zap.moveTo(x - 10, y);
    zap.lineTo(x + 10, y);

    this.scene.tweens.add({
      targets: zap,
      alpha: 0,
      scale: 2,
      rotation: Math.PI,
      duration: 300,
      onComplete: () => zap.destroy()
    });
  }

  spawnCherryParticles(x: number, y: number, poisoned: boolean) {
    const tint = poisoned ? [COLORS.POISONED_CHERRY_COLOR, 0xffffff] : [COLORS.CHERRY_COLOR, 0xffaaaa];
    const particles = this.scene.add.particles(x, y, 'particle', {
      speed: { min: 60, max: 160 },
      scale: { start: 0.8, end: 0 },
      alpha: { start: 1, end: 0 },
      tint: tint,
      lifespan: 700,
      quantity: 14,
      blendMode: 'ADD'
    });
    particles.explode(14);
    this.scene.time.delayedCall(1200, () => particles.destroy());

    if (poisoned) {
      // Extra green cloud for poison warning
      const cloud = this.scene.add.particles(x, y, 'particle', {
        speed: { min: 20, max: 60 },
        scale: { start: 1, end: 0 },
        alpha: { start: 0.7, end: 0 },
        tint: [0x44ff66],
        lifespan: 1200,
        quantity: 8,
        blendMode: 'ADD'
      });
      cloud.explode(8);
      this.scene.time.delayedCall(1500, () => cloud.destroy());
    }
  }

  spawnTeleportParticles(x: number, y: number) {
    const particles = this.scene.add.particles(x, y, 'particle', {
      speed: { min: 50, max: 150 },
      scale: { start: 0.8, end: 0 },
      alpha: { start: 1, end: 0 },
      tint: [COLORS.TELEPORT_COLOR],
      lifespan: 800,
      quantity: 20,
      blendMode: 'ADD',
      rotate: { start: 0, end: 360 }
    });

    particles.explode(20);
    this.scene.time.delayedCall(1000, () => particles.destroy());
  }


}
