
export type MultiplierType = 
  | 'NORMAL' 
  | 'TW'  // Triple Word
  | 'DW'  // Double Word
  | 'TL'  // Triple Letter
  | 'DL'  // Double Letter
  | 'K';   // Start/Center (usually a DW)

export interface Square {
  x: number;
  y: number;
  multiplier: MultiplierType;
  tile?: Tile;
}

export interface Tile {
  id: string;
  letter: string;
  points: number;
}

export interface Player {
  id: string;
  name: string;
  score: number;
  rack: Tile[];
  isAI: boolean;
}

export type GameMode = 'SINGLE' | 'PVP' | 'PVE' | 'MENU';

export interface GameState {
  board: Square[][];
  players: Player[];
  currentPlayerIndex: number;
  bag: Tile[];
  history: { playerName: string; word: string; points: number }[];
  currentTurnTiles: { x: number; y: number; tile: Tile }[];
  message: string;
  gameMode: GameMode;
}
