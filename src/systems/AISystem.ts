import Phaser from 'phaser';
import Enemy from '../entities/Enemy';
import { GRID, GAME } from '../utils/Constants';
import GameScene from '../scenes/GameScene';

export enum GhostState {
  CHASE,
  SCATTER,
  FRIGHTENED,
  EATEN
}

type GhostType = 'blinky' | 'pinky' | 'inky' | 'clyde';

export default class AISystem {
  private stateTimers: Map<number, Phaser.Time.TimerEvent> = new Map();
  private gameScene: GameScene;

  constructor(private scene: Phaser.Scene) {
    this.gameScene = scene as GameScene;
  }

  update(ghosts: Enemy[]) {
    ghosts.forEach(ghost => {
      this.updateGhostBehavior(ghost);
    });
  }

  private updateGhostBehavior(ghost: Enemy) {
    // Only make decisions when close to the center of a tile
    const currentTileX = Math.floor(ghost.x / GRID.TILE_SIZE);
    const currentTileY = Math.floor(ghost.y / GRID.TILE_SIZE);

    const centerX = (currentTileX * GRID.TILE_SIZE) + (GRID.TILE_SIZE / 2);
    const centerY = (currentTileY * GRID.TILE_SIZE) + (GRID.TILE_SIZE / 2);

    const dist = Phaser.Math.Distance.Between(ghost.x, ghost.y, centerX, centerY);

    // Check if we need to make a decision
    const isAtCenter = dist < 4;

    // Only make decisions at tile centers to avoid interfering with initial velocity
    if (isAtCenter) {
      this.chooseDirection(ghost, currentTileX, currentTileY);
      // Reset stuck counter when we successfully reach a decision point
      ghost.stuckFrames = 0;
    } else {
      // Stuck detection logic
      if (Math.abs(ghost.x - ghost.lastX) < 0.5 && Math.abs(ghost.y - ghost.lastY) < 0.5) {
        ghost.stuckFrames++;
      } else {
        ghost.stuckFrames = 0;
      }

      ghost.lastX = ghost.x;
      ghost.lastY = ghost.y;

      // If stuck for ~1 second (60 frames), force a random direction
      if (ghost.stuckFrames > 60) {
        // console.log(`Ghost ${ghost.id} is stuck! Forcing random direction.`);
        const possibleDirs = [
          new Phaser.Math.Vector2(0, -1),
          new Phaser.Math.Vector2(0, 1),
          new Phaser.Math.Vector2(-1, 0),
          new Phaser.Math.Vector2(1, 0)
        ];

        // Filter valid ones
        const validDirs = possibleDirs.filter(dir =>
          ghost.isPhasing
            ? (currentTileX + dir.x >= 0 && currentTileX + dir.x < this.gameScene.tileColumns &&
               currentTileY + dir.y >= 0 && currentTileY + dir.y < this.gameScene.tileRows)
            : this.gameScene.isValidTile(currentTileX + dir.x, currentTileY + dir.y)
        );

        if (validDirs.length > 0) {
          const randomDir = Phaser.Utils.Array.GetRandom(validDirs);
          ghost.setDirection(randomDir);
          ghost.setVelocity(
            randomDir.x * GAME.GHOST_SPEED,
            randomDir.y * GAME.GHOST_SPEED
          );
        }
        ghost.stuckFrames = 0;
      }
    }
  }

  private chooseDirection(ghost: Enemy, tileX: number, tileY: number) {
    let target = this.getTargetPosition(ghost);

    // Get valid directions
    const possibleDirs = [
      new Phaser.Math.Vector2(0, -1), // Up
      new Phaser.Math.Vector2(0, 1),  // Down
      new Phaser.Math.Vector2(-1, 0), // Left
      new Phaser.Math.Vector2(1, 0)   // Right
    ];

    // Phasing ghosts can enter any tile (only respect world bounds)
    const tileCheck = (tx: number, ty: number) => ghost.isPhasing
      ? (tx >= 0 && tx < this.gameScene.tileColumns && ty >= 0 && ty < this.gameScene.tileRows)
      : this.gameScene.isValidTile(tx, ty);

    // Filter out walls and reversing (unless only option or frightened)
    const validDirs = possibleDirs.filter(dir => {
      // Don't go back unless stuck
      if (ghost.direction &&
        dir.x === -ghost.direction.x &&
        dir.y === -ghost.direction.y &&
        ghost.stateData.state !== GhostState.FRIGHTENED) {
        return false;
      }

      return tileCheck(tileX + dir.x, tileY + dir.y);
    });

    // If we filtered all out (e.g. dead end), allow reversing
    if (validDirs.length === 0) {
      const reverseDir = possibleDirs.filter(dir =>
        tileCheck(tileX + dir.x, tileY + dir.y)
      );
      validDirs.push(...reverseDir);
    }

    let bestDir = new Phaser.Math.Vector2(0, 0);

    if (ghost.stateData.state === GhostState.FRIGHTENED) {
      // Pick random valid direction
      if (validDirs.length > 0) {
        bestDir = Phaser.Utils.Array.GetRandom(validDirs);
      }
    } else {
      // Pick direction that minimizes distance to target
      let minDst = Infinity;

      validDirs.forEach(dir => {
        const nextTileX = tileX + dir.x;
        const nextTileY = tileY + dir.y;

        // Convert tile to world for distance check
        const nextWorldX = nextTileX * GRID.TILE_SIZE + GRID.TILE_SIZE / 2;
        const nextWorldY = nextTileY * GRID.TILE_SIZE + GRID.TILE_SIZE / 2;

        const d = Phaser.Math.Distance.Between(nextWorldX, nextWorldY, target.x, target.y);

        if (d < minDst) {
          minDst = d;
          bestDir = dir;
        }
      });
    }

    // Apply movement
    if (bestDir.length() > 0) {
      ghost.setDirection(bestDir);

      let speed = GAME.GHOST_SPEED;
      if (ghost.stateData.state === GhostState.FRIGHTENED) {
        speed = GAME.FRIGHTENED_SPEED;
      } else if (ghost.stateData.state === GhostState.EATEN) {
        speed = GAME.GHOST_SPEED * 2;
      }

      // Phasing gives a speed boost only when the ghost is in a normal (CHASE/SCATTER) state.
      if (ghost.isPhasing && ghost.stateData.state !== GhostState.FRIGHTENED && ghost.stateData.state !== GhostState.EATEN) {
        speed = GAME.GHOST_SPEED * 1.4; // faster while wall-phasing
      }

      ghost.setVelocity(bestDir.x * speed, bestDir.y * speed);
    } else {
      // No valid direction found - keep current velocity instead of stopping
      console.warn(`Ghost at (${tileX},${tileY}) has no valid directions!`);
    }
  }

  private getTargetPosition(ghost: Enemy): Phaser.Math.Vector2 {
    switch (ghost.stateData.state) {
      case GhostState.CHASE:
        return this.getChaseTarget(ghost);
      case GhostState.SCATTER:
        return this.getScatterTarget(ghost);
      case GhostState.EATEN:
        return this.getEatenTarget(ghost);
      case GhostState.FRIGHTENED:
        // Target doesn't matter for random movement, but return something safe
        return new Phaser.Math.Vector2(0, 0);
    }
    return new Phaser.Math.Vector2(0, 0);
  }

  private getChaseTarget(ghost: Enemy): Phaser.Math.Vector2 {
    switch (ghost.ghostType) {
      case 'blinky':
        return this.gameScene.playerPosition.clone();
      case 'pinky':
        return this.gameScene.playerPosition.clone().add(
          this.gameScene.playerDirection.clone().scale(4 * GRID.TILE_SIZE)
        );
      case 'inky':
        // Simplified Inky: Targets 2 tiles ahead of player (aggressive ambush)
        // Removed dependency on Blinky for stability
        return this.gameScene.playerPosition.clone().add(
          this.gameScene.playerDirection.clone().scale(2 * GRID.TILE_SIZE)
        );
      case 'clyde':
        // Improved Clyde: Targets the player directly but slower decision making or just standard chase
        // Removed the "run away when close" logic which made him seem "bad"
        // Now he behaves like Blinky (direct chase) to ensure all ghosts are threats
        return this.gameScene.playerPosition.clone();
      default:
        return this.gameScene.playerPosition.clone();
    }
  }

  private getScatterTarget(ghost: Enemy): Phaser.Math.Vector2 {
    const mx = this.gameScene.mazeX;
    const my = this.gameScene.mazeY;
    const corners: Record<GhostType, Phaser.Math.Vector2> = {
      blinky: new Phaser.Math.Vector2(mx + GRID.WIDTH, my),
      pinky:  new Phaser.Math.Vector2(mx, my),
      inky:   new Phaser.Math.Vector2(mx + GRID.WIDTH, my + GRID.HEIGHT),
      clyde:  new Phaser.Math.Vector2(mx, my + GRID.HEIGHT)
    };
    return corners[ghost.ghostType as GhostType];
  }

  private getEatenTarget(ghost: Enemy): Phaser.Math.Vector2 {
    // Use the actual ghost house position from the game scene, offsetted correctly
    const house = this.gameScene.ghostHousePosition ?? { x: Math.floor(GRID.COLUMNS / 2), y: Math.floor(GRID.ROWS / 2) };
    const houseWorld = this.gameScene.tileToWorld(house.x, house.y);
    const houseCenter = new Phaser.Math.Vector2(houseWorld.x, houseWorld.y);

    // Check if reached house
    if (Phaser.Math.Distance.Between(ghost.x, ghost.y, houseCenter.x, houseCenter.y) < 10) {
      ghost.respawn();
      this.setState(ghost, GhostState.CHASE, 0);
    }

    return houseCenter;
  }

  setState(ghost: Enemy, newState: GhostState, duration?: number) {
    if (this.stateTimers.has(ghost.id)) {
      this.stateTimers.get(ghost.id)?.remove();
    }

    // Resilient ghosts ignore the frightened state and stay in CHASE
    if (newState === GhostState.FRIGHTENED && ghost.isResilient) {
      ghost.stateData = { state: GhostState.CHASE, duration: duration || 0 };
      return;
    }

    ghost.stateData = {
      state: newState,
      duration: duration || 0
    };

    const body = ghost.body as Phaser.Physics.Arcade.Body;
    // Reverse direction on state change (Pacman mechanic)
    if (body.velocity.length() > 0) {
      ghost.direction.negate();
      const speed = body.velocity.length();
      ghost.setVelocity(ghost.direction.x * speed, ghost.direction.y * speed);
    }

    if (duration) {
      const timer = this.scene.time.delayedCall(duration, () => {
        this.transitionState(ghost);
      });
      this.stateTimers.set(ghost.id, timer);
    }
  }

  private transitionState(ghost: Enemy) {
    switch (ghost.stateData.state) {
      case GhostState.CHASE:
        this.setState(ghost, GhostState.SCATTER, 7000);
        break;
      case GhostState.SCATTER:
        this.setState(ghost, GhostState.CHASE, 20000);
        break;
      case GhostState.FRIGHTENED:
        this.setState(ghost, GhostState.CHASE);
        break;
    }
  }
}
