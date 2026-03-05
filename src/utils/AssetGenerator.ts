import Phaser from 'phaser';
import { GRID, COLORS } from './Constants';

export class AssetGenerator {
    constructor(private scene: Phaser.Scene) { }

    generateAll() {
        this.createWallTexture();
        this.createPlayerTexture();
        this.createGhostTextures();
        this.createPelletTexture();
        this.createTrapTileTexture();
        this.createParticleTexture();
    }

    private createWallTexture() {
        const graphics = this.scene.make.graphics({ x: 0, y: 0 });

        // Base block - simple outline style for retro feel
        graphics.lineStyle(2, COLORS.WALL_COLOR, 1);
        graphics.strokeRect(1, 1, GRID.TILE_SIZE - 2, GRID.TILE_SIZE - 2);

        // Inner detail
        graphics.strokeRect(GRID.TILE_SIZE * 0.25, GRID.TILE_SIZE * 0.25, GRID.TILE_SIZE * 0.5, GRID.TILE_SIZE * 0.5);

        graphics.generateTexture('wall', GRID.TILE_SIZE, GRID.TILE_SIZE);
        graphics.destroy();
    }

    private createPlayerTexture() {
        const graphics = this.scene.make.graphics({ x: 0, y: 0 });
        const size = GRID.TILE_SIZE;
        const c = size / 2;

        // Simple Yellow Pacman Body
        graphics.fillStyle(COLORS.PACMAN_YELLOW, 1);
        graphics.fillCircle(c, c, size * 0.4);

        graphics.generateTexture('player', size, size);
        graphics.destroy();
    }

    private createGhostTextures() {
        const size = GRID.TILE_SIZE;

        // Base shape for all ghosts (white base to be tinted later)
        const graphics = this.scene.make.graphics({ x: 0, y: 0 });

        // Head
        graphics.fillStyle(0xffffff, 1);
        graphics.fillCircle(size / 2, size / 2 - 2, size / 2 - 2);

        // Skirt
        graphics.fillRect(2, size / 2, size - 4, size / 2 - 2);

        // Wiggles
        graphics.fillCircle(4, size - 2, 3);
        graphics.fillCircle(size / 2, size - 2, 3);
        graphics.fillCircle(size - 4, size - 2, 3);

        graphics.generateTexture('ghost-base', size, size);
        graphics.destroy();
    }

    private createPelletTexture() {
        const size = GRID.TILE_SIZE / 2;
        const graphics = this.scene.make.graphics({ x: 0, y: 0 });

        // Simple square/dot for retro pellet
        graphics.fillStyle(COLORS.PELLLET_COLOR, 1);
        graphics.fillRect(size - 2, size - 2, 4, 4);

        graphics.generateTexture('pellet', size * 2, size * 2);
        graphics.destroy();
    }

    private createTrapTileTexture() {
        const graphics = this.scene.make.graphics({ x: 0, y: 0 });
        const size = GRID.TILE_SIZE;

        // Trap tile - simple opaque red circle for clarity
        graphics.fillStyle(COLORS.TRAP_COLOR, 1);
        graphics.fillCircle(size / 2, size / 2, size / 2 - 2);

        // Subtle darker rim
        graphics.lineStyle(2, 0x990000, 1);
        graphics.strokeCircle(size / 2, size / 2, size / 2 - 3);

        graphics.generateTexture('trap-tile', size, size);
        graphics.destroy();
    }

    private createParticleTexture() {
        const graphics = this.scene.make.graphics({ x: 0, y: 0 });
        graphics.fillStyle(0xffffff, 1);
        graphics.fillRect(0, 0, 4, 4); // Square particles
        graphics.generateTexture('particle', 4, 4);
        graphics.destroy();
    }
}
