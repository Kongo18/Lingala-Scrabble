
import { MultiplierType } from './types';

export const BOARD_SIZE = 15;

// Based on official table VI.2 and Page 14
export const LETTER_VALUES: { [key: string]: number } = {
  'A': 1, 'E': 1, 'I': 1, 'O': 1, 'U': 1, 'N': 1, 'R': 1, 'S': 1, 'T': 1,
  'K': 2, 'D': 2, 'L': 2, 'M': 2, 'P': 2, 'MB': 2, 'ND': 2, 'NG': 2, 'MP': 2,
  'B': 3, 'Y': 3, 'Z': 3,
  'G': 4, 'F': 4, 'V': 4, 'H': 4,
  'J': 5,
  'Q': 8, 'X': 8, 'W': 8
};

export const LETTER_DISTRIBUTION: { [key: string]: number } = {
  'A': 10, 'E': 10, 'I': 10, 'O': 10, 'U': 10, 'N': 8, 'R': 4, 'S': 6, 'T': 6,
  'K': 6, 'D': 4, 'L': 6, 'M': 4, 'P': 2, 'MB': 2, 'ND': 2, 'NG': 3, 'MP': 2,
  'B': 4, 'Y': 2, 'Z': 2,
  'G': 3, 'F': 2, 'V': 2, 'H': 2,
  'J': 2,
  'Q': 1, 'X': 1, 'W': 1
};

// Official Scrabble Grid Multipliers
export const MULTIPLIERS: { [key: string]: MultiplierType } = {
  // Triple Word Score (TWS)
  '0,0': 'TW', '0,7': 'TW', '0,14': 'TW',
  '7,0': 'TW', '7,14': 'TW',
  '14,0': 'TW', '14,7': 'TW', '14,14': 'TW',

  // Double Word Score (DWS)
  '1,1': 'DW', '2,2': 'DW', '3,3': 'DW', '4,4': 'DW',
  '13,1': 'DW', '12,2': 'DW', '11,3': 'DW', '10,4': 'DW',
  '1,13': 'DW', '2,12': 'DW', '3,11': 'DW', '4,10': 'DW',
  '13,13': 'DW', '12,12': 'DW', '11,11': 'DW', '10,10': 'DW',
  '7,7': 'K', // Center is Double Word Score

  // Triple Letter Score (TLS)
  '1,5': 'TL', '1,9': 'TL',
  '5,1': 'TL', '5,5': 'TL', '5,9': 'TL', '5,13': 'TL',
  '9,1': 'TL', '9,5': 'TL', '9,9': 'TL', '9,13': 'TL',
  '13,5': 'TL', '13,9': 'TL',

  // Double Letter Score (DLS)
  '3,0': 'DL', '11,0': 'DL',
  '6,2': 'DL', '8,2': 'DL',
  '0,3': 'DL', '7,3': 'DL', '14,3': 'DL',
  '2,6': 'DL', '6,6': 'DL', '8,6': 'DL', '12,6': 'DL',
  '3,7': 'DL', '11,7': 'DL',
  '2,8': 'DL', '6,8': 'DL', '8,8': 'DL', '12,8': 'DL',
  '0,11': 'DL', '7,11': 'DL', '14,11': 'DL',
  '6,12': 'DL', '8,12': 'DL',
  '3,14': 'DL', '11,14': 'DL'
};
