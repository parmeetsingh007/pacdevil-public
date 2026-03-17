import Phaser from 'phaser';
import Enemy from '../entities/Enemy';
import { GRID, GAME, TileType } from '../utils/Constants';
import GameScene from '../scenes/GameScene';
import { RLInferenceService } from './RLInferenceService';

export enum GhostState {
  CHASE,
  SCATTER,
  FRIGHTENED,
  EATEN
}

type GhostType = 'blinky' | 'pinky' | 'inky' | 'clyde';

/** Direction vectors indexed to match the RL environment's DIRECTION_DELTAS. */
const DIR_VECTORS = [
  new Phaser.Math.Vector2(0, 0),   // 0: stay
  new Phaser.Math.Vector2(0, -1),  // 1: up
  new Phaser.Math.Vector2(0, 1),   // 2: down
  new Phaser.Math.Vector2(-1, 0),  // 3: left
  new Phaser.Math.Vector2(1, 0)    // 4: right
];

export default class AISystem {
  private stateTimers: Map<number, Phaser.Time.TimerEvent> = new Map();
  private gameScene: GameScene;
  private rlService: RLInferenceService;
  private visitedMap: number[][]; // (9th channel) - simple visited mask
  private isRLReady = false;
  private rlPending = false;
  private rlDirections: Map<number, Phaser.Math.Vector2> = new Map();
  private logCount = 0;

  constructor(private scene: Phaser.Scene) {
    this.gameScene = scene as GameScene;
    this.rlService = new RLInferenceService();
    this.visitedMap = Array(GRID.ROWS).fill(0).map(() => Array(GRID.COLUMNS).fill(0));

    // Initialize RL once
    this.rlService.init().then(() => {
      this.isRLReady = true;
      const spec = this.rlService.getModelSpec();
      console.log(`AISystem: RL Agent ready (C=${spec.channels}, G=${spec.gridSize}, A=${spec.actionDim}).`);
    }).catch(() => {
      this.isRLReady = false;
    });
  }

  /** Convert world coordinates to tile coordinates, accounting for maze offset. */
  private worldToTile(wx: number, wy: number): { x: number; y: number } {
    return this.gameScene.worldToTile(wx, wy);
  }

  /** Convert tile coordinates to world center, accounting for maze offset. */
  private tileCenter(tx: number, ty: number): { x: number; y: number } {
    return this.gameScene.tileToWorld(tx, ty);
  }

  /** Check if a ghost can walk on this tile (walls block, ghost-house tiles are OK). */
  private isGhostWalkable(tx: number, ty: number, ghost: Enemy): boolean {
    if (ghost.isPhasing) {
      return tx >= 0 && tx < this.gameScene.tileColumns && ty >= 0 && ty < this.gameScene.tileRows;
    }
    return this.gameScene.isGhostWalkable(tx, ty);
  }

  update(ghosts: Enemy[]) {
    // 1. Decay the visited map slightly (matches env visited *= 0.97)
    for (let y = 0; y < GRID.ROWS; y++) {
      for (let x = 0; x < GRID.COLUMNS; x++) {
        this.visitedMap[y][x] *= 0.97;
      }
    }

    // 2. Mark current ghost locations using correct tile coords
    ghosts.forEach(ghost => {
      const t = this.worldToTile(ghost.x, ghost.y);
      if (t.y >= 0 && t.y < GRID.ROWS && t.x >= 0 && t.x < GRID.COLUMNS) {
        this.visitedMap[t.y][t.x] = 1.0;
      }
    });

    // 3. Fire one centralized RL inference call per frame
    this.dispatchRLActions(ghosts);

    // 4. Per-ghost behavior: tile-center decisions + stuck recovery
    ghosts.forEach(ghost => {
      this.updateGhostBehavior(ghost);
    });
  }

  /** Centralized RL dispatch: call the model once and apply to the targeted ghost. */
  private dispatchRLActions(_ghosts: Enemy[]) {
    if (!this.isRLReady || this.rlPending) return;

    // Deterministic ghost ordering matching training
    const ghostOrder = ['blinky', 'pinky', 'inky', 'clyde'];
    const allGhostsOrdered: Enemy[] = [];
    for (const t of ghostOrder) {
      const found = (this.gameScene.ghosts.getChildren() as Enemy[]).find(g => (g as Enemy).ghostType === t) as Enemy | undefined;
      if (found) allGhostsOrdered.push(found);
    }
    if (allGhostsOrdered.length === 0) return;

    // Skip RL if all ghosts are in special states
    const anyChaseOrScatter = allGhostsOrdered.some(g =>
      g.stateData.state === GhostState.CHASE || g.stateData.state === GhostState.SCATTER
    );
    if (!anyChaseOrScatter) return;

    // Build observation
    const pacmanPos = this.worldToTile(this.gameScene.player.x, this.gameScene.player.y);
    const ghostPosList = allGhostsOrdered.map(g => this.worldToTile(g.x, g.y));
    const ghostPhasingFlags = allGhostsOrdered.map(g => !!g.isPhasing);
    const ghostTeleportCooldowns = allGhostsOrdered.map(g => this.gameScene.getGhostTeleportCooldownRemaining(g.id));

    // Bug #2 fix: only mark actual WALL tiles, not ghost-house tiles
    const wallsSet = new Set<string>();
    if (this.gameScene.tileMap) {
      for (let y = 0; y < GRID.ROWS; y++) {
        for (let x = 0; x < GRID.COLUMNS; x++) {
          if (this.gameScene.tileMap[y]?.[x] === TileType.WALL) {
            wallsSet.add(`${x},${y}`);
          }
        }
      }
    }

    const trapsSet = new Set<string>();
    if (this.gameScene.trapTiles) {
      this.gameScene.trapTiles.getChildren().forEach(t => {
        const tp = this.worldToTile((t as any).x, (t as any).y);
        trapsSet.add(`${tp.x},${tp.y}`);
      });
    }

    const obs = this.rlService.buildObservation(
      GRID.COLUMNS,
      GRID.ROWS,
      wallsSet,
      pacmanPos,
      trapsSet,
      ghostPosList,
      this.visitedMap,
      ghostPhasingFlags,
      ghostTeleportCooldowns,
      GAME.GHOST_TELEPORT_COOLDOWN
    );

    this.rlPending = true;
    this.rlService.getActionProbabilities(obs).then(probs => {
      this.rlPending = false;
      if (!probs || probs.length === 0) return;

      const isActionValid = (combinedIdx: number): boolean => {
        const targetGhostIdx = Math.floor(combinedIdx / 5);
        const directionIdx = combinedIdx % 5;
        const targetGhost = allGhostsOrdered[targetGhostIdx];
        if (!targetGhost) return false;
        if (targetGhost.stateData.state === GhostState.FRIGHTENED || targetGhost.stateData.state === GhostState.EATEN) return false;

        const gTile = this.worldToTile(targetGhost.x, targetGhost.y);
        if (this.gameScene.isInsideGhostHouse(gTile.x, gTile.y)) return false;
        if (directionIdx <= 0) return false;

        const chosenDir = DIR_VECTORS[directionIdx];
        const tx = gTile.x + chosenDir.x;
        const ty = gTile.y + chosenDir.y;
        return this.isGhostWalkable(tx, ty, targetGhost);
      };

      const ranked = Array.from(probs)
        .map((p, i) => ({ i, p }))
        .sort((a, b) => b.p - a.p);

      const selected = ranked.find(x => isActionValid(x.i));
      if (!selected) return;

      const combinedIdx = selected.i;
      const targetGhostIdx = Math.floor(combinedIdx / 5);
      const directionIdx = combinedIdx % 5;
      const targetGhost = allGhostsOrdered[targetGhostIdx];
      if (!targetGhost) return;

      const gTile = this.worldToTile(targetGhost.x, targetGhost.y);
      const chosenDir = DIR_VECTORS[directionIdx];
      const tx = gTile.x + chosenDir.x;
      const ty = gTile.y + chosenDir.y;

      this.rlDirections.set(targetGhost.id, chosenDir.clone());

      if (this.logCount < 200) {
        const top = ranked.slice(0, 3).map(x => `${x.i}:${x.p.toFixed(3)}`).join(', ');
        console.log(`RL Dispatch: selected=${combinedIdx} ghost=${targetGhostIdx}(${targetGhost.ghostType}) dir=${directionIdx} tile=(${gTile.x},${gTile.y})->(${tx},${ty}) top3=[${top}]`);
        this.logCount++;
      }
    }).catch(() => {
      this.rlPending = false;
    });
  }

  private updateGhostBehavior(ghost: Enemy) {
    const tile = this.worldToTile(ghost.x, ghost.y);
    const center = this.tileCenter(tile.x, tile.y);

    const dist = Phaser.Math.Distance.Between(ghost.x, ghost.y, center.x, center.y);
    const isAtCenter = dist < 2;

    if (isAtCenter) {
      // If the ghost is inside the ghost house, use a dedicated exit heuristic
      if (this.gameScene.isInsideGhostHouse(tile.x, tile.y)) {
        this.navigateOutOfHouse(ghost, tile.x, tile.y);
        ghost.stuckFrames = 0;
        return;
      }

      // Non-chase states continue to use local state-specific movement.
      if (ghost.stateData.state === GhostState.FRIGHTENED || ghost.stateData.state === GhostState.EATEN) {
        this.chooseDirection(ghost, tile.x, tile.y);
        ghost.stuckFrames = 0;
        return;
      }

      // CHASE/SCATTER: apply only RL command; no heuristic fallback policy.
      const rlDir = this.rlDirections.get(ghost.id);
      if (rlDir) {
        const tx = tile.x + rlDir.x;
        const ty = tile.y + rlDir.y;
        if (this.isGhostWalkable(tx, ty, ghost)) {
          ghost.setDirection(rlDir);
          ghost.setVelocity(rlDir.x * GAME.GHOST_SPEED, rlDir.y * GAME.GHOST_SPEED);
        } else {
          ghost.setVelocity(0, 0);
        }
        this.rlDirections.delete(ghost.id);
      } else {
        // Keep moving in current valid direction; stop instead of heuristic rerouting.
        const tx = tile.x + ghost.direction.x;
        const ty = tile.y + ghost.direction.y;
        if (this.isGhostWalkable(tx, ty, ghost)) {
          ghost.setVelocity(ghost.direction.x * GAME.GHOST_SPEED, ghost.direction.y * GAME.GHOST_SPEED);
        } else {
          ghost.setVelocity(0, 0);
        }
      }
      ghost.stuckFrames = 0;
    } else {
      // Stuck detection
      if (Math.abs(ghost.x - ghost.lastX) < 0.5 && Math.abs(ghost.y - ghost.lastY) < 0.5) {
        ghost.stuckFrames++;
      } else {
        ghost.stuckFrames = 0;
      }

      ghost.lastX = ghost.x;
      ghost.lastY = ghost.y;

      if (ghost.stuckFrames > 60) {
        ghost.setVelocity(0, 0);
        ghost.stuckFrames = 0;
      }
    }
  }

  /** Navigate a ghost out of the ghost house toward the door (top, center). */
  private navigateOutOfHouse(ghost: Enemy, tileX: number, tileY: number) {
    const house = this.gameScene.ghostHousePosition;
    // The door is at the top of the house: (house.x, house.y - doorOffset)
    // In MazeGenerator, HOUSE_TOP = 2 and the door is at (HOUSE_DOOR_X, HOUSE_TOP)
    // Ghost house center y ~ (HOUSE_TOP + HOUSE_BOT) / 2 = 5
    // So the door is ~3 tiles above center.  Just move UP first, then toward door X.

    let dir: Phaser.Math.Vector2;

    // First priority: move toward the door's X column
    if (tileX < house.x) {
      dir = new Phaser.Math.Vector2(1, 0);
    } else if (tileX > house.x) {
      dir = new Phaser.Math.Vector2(-1, 0);
    } else {
      // Aligned with door X — move up toward the exit
      dir = new Phaser.Math.Vector2(0, -1);
    }

    // Verify the direction is walkable
    if (this.isGhostWalkable(tileX + dir.x, tileY + dir.y, ghost)) {
      ghost.setDirection(dir);
      ghost.setVelocity(dir.x * GAME.GHOST_SPEED, dir.y * GAME.GHOST_SPEED);
      return;
    }

    // Fallback: just move up if possible
    const upDir = new Phaser.Math.Vector2(0, -1);
    if (this.isGhostWalkable(tileX, tileY - 1, ghost)) {
      ghost.setDirection(upDir);
      ghost.setVelocity(0, -GAME.GHOST_SPEED);
      return;
    }

    // Last resort: any walkable direction
    for (const d of [new Phaser.Math.Vector2(1, 0), new Phaser.Math.Vector2(-1, 0), new Phaser.Math.Vector2(0, 1)]) {
      if (this.isGhostWalkable(tileX + d.x, tileY + d.y, ghost)) {
        ghost.setDirection(d);
        ghost.setVelocity(d.x * GAME.GHOST_SPEED, d.y * GAME.GHOST_SPEED);
        return;
      }
    }
  }

  private chooseDirection(ghost: Enemy, tileX: number, tileY: number) {
    let target = this.getTargetPosition(ghost);

    const possibleDirs = [
      new Phaser.Math.Vector2(0, -1), // Up
      new Phaser.Math.Vector2(0, 1),  // Down
      new Phaser.Math.Vector2(-1, 0), // Left
      new Phaser.Math.Vector2(1, 0)   // Right
    ];

    const tileCheck = (tx: number, ty: number) => this.isGhostWalkable(tx, ty, ghost);

    // Filter out walls and reversing (unless only option or frightened)
    const validDirs = possibleDirs.filter(dir => {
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
      if (validDirs.length > 0) {
        bestDir = Phaser.Utils.Array.GetRandom(validDirs);
      }
    } else {
      let minDst = Infinity;
      validDirs.forEach(dir => {
        const nextCenter = this.tileCenter(tileX + dir.x, tileY + dir.y);
        const d = Phaser.Math.Distance.Between(nextCenter.x, nextCenter.y, target.x, target.y);
        if (d < minDst) {
          minDst = d;
          bestDir = dir;
        }
      });
    }

    if (bestDir.length() > 0) {
      ghost.setDirection(bestDir);

      let speed = GAME.GHOST_SPEED;
      if (ghost.stateData.state === GhostState.FRIGHTENED) {
        speed = GAME.FRIGHTENED_SPEED;
      } else if (ghost.stateData.state === GhostState.EATEN) {
        speed = GAME.GHOST_SPEED * 2;
      }

      if (ghost.isPhasing && ghost.stateData.state !== GhostState.FRIGHTENED && ghost.stateData.state !== GhostState.EATEN) {
        speed = GAME.GHOST_SPEED * 1.4;
      }

      ghost.setVelocity(bestDir.x * speed, bestDir.y * speed);
    } else {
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
