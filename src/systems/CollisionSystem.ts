import Phaser from 'phaser';
import Player from '../entities/Player';
import Enemy from '../entities/Enemy';
import Pellet from '../entities/Pellet';
import GameScene from '../scenes/GameScene';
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

    // Player collisions
    this.scene.physics.overlap(
      this.player,
      this.pellets,
      (player, pellet) => this.handlePelletCollision(player as Player, pellet as Pellet),
      undefined,
      this
    );
    this.scene.physics.overlap(
      this.player,
      this.powerPellets,
      (player, pellet) => this.handlePelletCollision(player as Player, pellet as Pellet),
      undefined,
      this
    );
    this.scene.physics.overlap(
      this.player,
      this.ghosts,
      (player, ghost) => this.handleGhostCollision(player as Player, ghost as Enemy),
      undefined,
      this
    );
    this.scene.physics.collide(this.player, this.walls);
    this.scene.physics.collide(this.ghosts, this.walls); // Ghosts must collide with walls too
  }

  private handlePelletCollision(player: Player, pellet: Pellet) {
    player.collectPellet(pellet);
    this.scene.events.emit('pellet-collected', pellet);
  }

  private handleGhostCollision(player: Player, ghost: Enemy) {
    if (player.isInvincible) return;

    if (ghost.stateData.state === GhostState.FRIGHTENED) {
      // Eat ghost
      this.scene.events.emit('ghost-captured', ghost);
      ghost.damage(); // Sets state to EATEN and spawns particles
    } else if (ghost.stateData.state === GhostState.EATEN) {
      // Do nothing, pass through safely
      return;
    } else {
      // Normal collision - Player gets hit
      this.scene.events.emit('player-damaged');
      player.damage();
    }
  }
}
