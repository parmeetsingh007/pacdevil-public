// Maze grid: 40 wide x 30 tall at 32px tiles
const TILE_SIZE = 32;
const COLUMNS = 40;
const ROWS = 30;
const HUD_HEIGHT = 70; // Pixels reserved above maze for score/UI

export const GRID = {
  TILE_SIZE: TILE_SIZE,
  COLUMNS: COLUMNS,
  ROWS: ROWS,
  WIDTH: COLUMNS * TILE_SIZE,
  HEIGHT: ROWS * TILE_SIZE,
  HUD_HEIGHT: HUD_HEIGHT
};


export const COLORS = {
  BACKGROUND: 0x000000,
  PACMAN_YELLOW: 0xFFFF00,
  GHOST_RED: 0xFF0000,
  GHOST_PINK: 0xFFB8FF,
  GHOST_CYAN: 0x00FFFF,
  GHOST_ORANGE: 0xFFB852,
  WALL_COLOR: 0x2121DE,
  PELLLET_COLOR: 0xFFB8AE,
  TEXT_MAIN: 0xFFFFFF,
  DYNAMIC_WALL_COLOR: 0x666666,
  TRAP_COLOR: 0xFF4444,
  TELEPORT_COLOR: 0x00FFFF,
  GHOST_HOUSE_COLOR: 0x444444,
  CHERRY_COLOR: 0xFF2244,
  POISONED_CHERRY_COLOR: 0x44FF66,
  PHASING_COLOR: 0xAA44FF
};

export const GAME = {
  PLAYER_SPEED: 80,
  GHOST_SPEED: 80,
  FRIGHTENED_SPEED: 50,
  POWER_MODE_DURATION: 10_000,
  SCREEN_SHAKE_INTENSITY: 0,
  PARTICLE_LIFETIME: 400,
  TRAP_SLOWDOWN: 0.5,
  TRAP_CATCH_DURATION: 2500,       // ms Pacman is fully frozen by trap
  WALL_CHANGE_INTERVAL: 8000,
  TELEPORT_COOLDOWN: 2000,
  GHOST_TELEPORT_COOLDOWN: 5000,
  GHOST_TELEPORT_INTERVAL_MIN: 10000, // ms between auto ghost teleports
  GHOST_TELEPORT_INTERVAL_MAX: 20000,
  GHOST_PHASE_DURATION: 4000,      // ms ghosts can walk through walls
  GHOST_PHASE_INTERVAL_MIN: 20000, // ms between phasing events
  GHOST_PHASE_INTERVAL_MAX: 35000,
  RESILIENT_CHANCE: 0.15,          // probability one ghost ignores frightened
  CHERRY_POINTS: 200,
  POISONED_CHERRY_DURATION: 4000,  // ms of poison slow
  MOVING_PELLET_CHANCE: 0.22,      // fraction of regular pellets that run away
  MOVING_PELLET_RADIUS: 4,         // tiles proximity before pellet flees
  MAZE_CHANGE_MIN_INTERVAL: 2000,  // more frequent (2s - 4.5s randomized)
  MAZE_CHANGE_MAX_INTERVAL: 4500
};

export enum TileType {
  EMPTY = 0,
  WALL = 1,
  PELLET = 2,
  POWER_PELLET = 3,
  TRAP = 4,
  TELEPORT = 5,
  GHOST_HOUSE = 6,
  CHERRY = 7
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
  TELEPORT_TILE: 'teleport-tile',
  CHERRY: 'cherry'
};
