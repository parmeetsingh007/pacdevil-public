import Phaser from 'phaser';
import GameScene from '../scenes/GameScene';
import Enemy from '../entities/Enemy';
import { GAME } from '../utils/Constants';
import { GhostState } from './AISystem';

export class GhostManager {
  private scene: GameScene;
  private ghostPhaseScheduled = false;

  constructor(scene: GameScene) {
    this.scene = scene;
  }

  public updateInternal() {
    this.scheduleGhostPhasing();
  }

  private scheduleGhostPhasing(): void {
    if (this.ghostPhaseScheduled) return;
    this.ghostPhaseScheduled = true;
    const delay = Phaser.Math.Between(GAME.GHOST_PHASE_INTERVAL_MIN, GAME.GHOST_PHASE_INTERVAL_MAX);
    this.scene.time.delayedCall(delay, () => {
      this.activateGhostPhasing();
      this.ghostPhaseScheduled = false;
    }, [], this);
  }

  private activateGhostPhasing(): void {
    if (this.scene.isGameOver) return;
    const alive = this.scene.ghosts.getChildren().filter(
      g => (g as Enemy).active && (g as Enemy).stateData.state !== GhostState.EATEN
    ) as Enemy[];
    if (alive.length === 0) return;

    const count = Phaser.Math.Between(1, Math.min(2, alive.length));
    Phaser.Utils.Array.Shuffle(alive);
    for (let i = 0; i < count; i++) {
        const ghost = alive[i];
        ghost.isPhasing = true;
        this.scene.time.delayedCall(GAME.GHOST_PHASE_DURATION, () => {
            ghost.isPhasing = false;
        });
    }
  }

  public activatePowerMode() {
    const ghosts = this.scene.ghosts.getChildren() as Enemy[];
    ghosts.forEach((g) => {
      g.isResilient = false;
    });

    if (Math.random() < GAME.RESILIENT_CHANCE && ghosts.length > 0) {
      const resilient = Phaser.Utils.Array.GetRandom(ghosts) as Enemy;
      resilient.isResilient = true;
    }

    ghosts.forEach((ghost) => {
      (this.scene as any).aiSystem.setState(ghost, GhostState.FRIGHTENED, GAME.POWER_MODE_DURATION);
    });
  }
}
