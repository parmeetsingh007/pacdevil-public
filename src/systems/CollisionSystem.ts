import Phaser from 'phaser';
import Player from '../entities/Player';
import Enemy from '../entities/Enemy';
import Pellet from '../entities/Pellet';
import Cherry from '../entities/Cherry';
import GameScene from '../scenes/GameScene';
import { GRID } from '../utils/Constants';
import { GhostState } from '../systems/AISystem';

export default class CollisionSystem {
  private player!: Player;
  private pellets!: Phaser.GameObjects.Group;
  private powerPellets!: Phaser.GameObjects.Group;
  private ghosts!: Phaser.GameObjects.Group;
  private walls!: Phaser.Physics.Arcade.StaticGroup;
  private gameScene: GameScene;

  constructor(private scene: Phaser.Scene) {
    this.gameScene = scene as GameScene;
  }

  update() {
    this.player = this.gameScene.player;
    this.pellets = this.gameScene.pellets;
    this.powerPellets = this.gameScene.powerPellets;
    this.ghosts = this.gameScene.ghosts;
    this.walls = this.gameScene.walls;

    // Don't process collisions if essential objects aren't ready
    if (!this.player || !this.walls || !this.pellets || !this.powerPellets || !this.ghosts) {
      return;
    }

    // Additional safety check - ensure all objects have physics bodies
    if (!this.player.body || !this.walls.children.entries.some(w => (w as any).body)) {
      return;
    }

    // Player — pellet overlaps
    try {
      if (this.pellets) {
        this.scene.physics.overlap(
          this.player,
          this.pellets,
          (player, pellet) => this.handlePelletCollision(player as Player, pellet as Pellet),
          undefined,
          this
        );
      }
    } catch (e) {
      console.error('Pellet collision error:', e);
    }

    try {
      if (this.powerPellets) {
        this.scene.physics.overlap(
          this.player,
          this.powerPellets,
          (player, pellet) => this.handlePelletCollision(player as Player, pellet as Pellet),
          undefined,
          this
        );
      }
    } catch (e) {
      console.error('Power pellet collision error:', e);
    }

    // Player — ghost collision
    try {
      if (this.ghosts) {
        this.scene.physics.overlap(
          this.player,
          this.ghosts,
          (player, ghost) => this.handleGhostCollision(player as Player, ghost as Enemy),
          undefined,
          this
        );
      }
    } catch (e) {
      console.error('Ghost collision error:', e);
    }

    // Player — trap activation only when player is in the same tile as the trap
    try {
      const trapGroup = (this.gameScene as any).trapTiles as Phaser.GameObjects.Group | undefined;
      if (trapGroup && this.player) {
        const playerTile = (this.gameScene as any).worldToTile(this.player.x, this.player.y);
        trapGroup.getChildren().forEach(t => {
          const trap = t as Phaser.GameObjects.GameObject & { x: number; y: number; activate?: Function };
          const trapTile = (this.gameScene as any).worldToTile(trap.x, trap.y);
          if (trapTile.x === playerTile.x && trapTile.y === playerTile.y) {
            // Require player to be reasonably centered in the tile before activating
            const center = (this.gameScene as any).tileToWorld(trapTile.x, trapTile.y);
            const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, center.x, center.y);
            if (dist <= GRID.TILE_SIZE * 0.35) {
              try {
                trap.activate?.(this.player);
              } catch (err) {
                // ignore activation errors
              }
            }
          }
        });
      }
    } catch (e) {
      console.error('Trap activation error:', e);
    }

    // Player — cherry overlap
    try {
      if (this.gameScene.cherries) {
        this.scene.physics.overlap(
          this.player,
          this.gameScene.cherries,
          (player, cherry) => this.handleCherryCollision(player as Player, cherry as Cherry),
          undefined,
          this
        );
      }
    } catch (e) {
      console.error('Cherry collision error:', e);
    }

    // Player collides with walls
    try {
      this.scene.physics.collide(this.player, this.walls);
    } catch (e) {
      console.error('Wall collision error:', e);
    }

    // Moving pellets collide with walls (so they don't escape the maze)
    try {
      if (this.pellets) {
        const movingPellets = this.pellets.getChildren().filter(
          p => (p as Pellet).isMoving
        ) as Pellet[];
        movingPellets.forEach(mp => this.scene.physics.collide(mp, this.walls));
      }
    } catch (e) {
      console.error('Moving pellet collision error:', e);
    }

    // Ghosts collide with walls ONLY if not phasing
    try {
      if (this.ghosts) {
        this.ghosts.getChildren().forEach(ghost => {
          const g = ghost as Enemy;
          if (!g.isPhasing) {
            this.scene.physics.collide(g, this.walls);
          }
        });
      }
    } catch (e) {
      console.error('Ghost wall collision error:', e);
    }
  }

  private handlePelletCollision(player: Player, pellet: Pellet) {
    player.collectPellet(pellet);
    this.scene.events.emit('pellet-collected', pellet);
  }

  private handleCherryCollision(player: Player, cherry: Cherry) {
    const poisoned = cherry.collect();
    this.scene.events.emit('cherry-collected', poisoned);

    if (poisoned) {
      // Apply poison: slow for POISONED_CHERRY_DURATION
      player.setData('poisoned', true);
      player.setTintFill(0x44ff88);
      // Mark controls inverted until player scores 500 more points
      player.setData('controlsInverted', true);

      this.scene.time.delayedCall(4000, () => {
        if (player.active) {
          player.clearTint();
          player.setData('poisoned', false);
        }
      });
    }
  }

  private handleGhostCollision(player: Player, ghost: Enemy) {
    if (player.isInvincible) return;

    if (ghost.stateData.state === GhostState.FRIGHTENED) {
      // Eat ghost
      this.scene.events.emit('ghost-captured', ghost);
      ghost.damage();
    } else if (ghost.stateData.state === GhostState.EATEN) {
      // Pass through safely
      return;
    } else {
      // Normal hit
      this.scene.events.emit('player-damaged');
      player.damage();
    }
  }
}
