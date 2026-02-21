// Calculate grid based on window size
// Ensure even number of columns/rows for symmetry (optional but good practice)
const TILE_SIZE = 48;
const COLUMNS = Math.floor(window.innerWidth / TILE_SIZE);
const ROWS = Math.floor(window.innerHeight / TILE_SIZE);

export const GRID = {
  TILE_SIZE: TILE_SIZE,
  COLUMNS: COLUMNS,
  ROWS: ROWS,
  WIDTH: COLUMNS * TILE_SIZE,
  HEIGHT: ROWS * TILE_SIZE
};


export const COLORS = {
  BACKGROUND: 0x000000,
  PACMAN_YELLOW: 0xFFFF00,
  GHOST_RED: 0xFF0000,
  GHOST_PINK: 0xFFB8FF,
  GHOST_CYAN: 0x00FFFF,
  GHOST_ORANGE: 0xFFB852,
  WALL_COLOR: 0x2121DE, // Classic Arcade Blue
  PELLLET_COLOR: 0xFFB8AE,
  TEXT_MAIN: 0xFFFFFF,
  DYNAMIC_WALL_COLOR: 0x888888, // Grey for dynamic
  TRAP_COLOR: 0xFF0000,
  TELEPORT_COLOR: 0x00FFFF
};

export const GAME = {
  PLAYER_SPEED: 80,
  GHOST_SPEED: 60,
  FRIGHTENED_SPEED: 40,
  POWER_MODE_DURATION: 10_000,
  SCREEN_SHAKE_INTENSITY: 0.01,
  PARTICLE_LIFETIME: 800,
  TRAP_SLOWDOWN: 0.5,
  WALL_CHANGE_INTERVAL: 15000,
  TELEPORT_COOLDOWN: 1000
};

export enum TileType {
  EMPTY = 0,
  WALL = 1,
  PELLET = 2,
  POWER_PELLET = 3,
  TRAP = 4,
  TELEPORT = 5,
  GHOST_HOUSE = 6
}

export const SPRITE_KEYS = {
  PLAYER: 'pac-devil',
  GHOST_RED: 'ghost-red',
  GHOST_PURPLE: 'ghost-purple',
  GHOST_CYAN: 'ghost-cyan',
  GHOST_YELLOW: 'ghost-yellow',
  PELLET: 'pellet',
  POWER_PELLET: 'power-pellet',
  TRAP_TILE: 'trap-tile',
  TELEPORT_TILE: 'teleport-tile'
};
