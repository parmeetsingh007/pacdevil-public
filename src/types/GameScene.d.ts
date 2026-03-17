import Phaser from 'phaser';
import Player from '../entities/Player';
import Enemy from '../entities/Enemy';

declare module 'phaser' {
    interface Scene {
        player?: Player;
        pellets?: Phaser.GameObjects.Group;
        powerPellets?: Phaser.GameObjects.Group;
        ghosts?: Phaser.GameObjects.Group;
        walls?: Phaser.Physics.Arcade.StaticGroup;
        playerPosition?: Phaser.Math.Vector2;
        playerDirection?: Phaser.Math.Vector2;
        getGhostPosition?(type: string): Phaser.Math.Vector2;
        isWall?(x: number, y: number): boolean;
        isValidTile?(x: number, y: number): boolean;
        isGhostWalkable?(x: number, y: number): boolean;
        isInsideGhostHouse?(x: number, y: number): boolean;
        getGhostTeleportCooldownRemaining?(ghostId: number): number;
    }
}


