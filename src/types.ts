export type PracticeMode = 'row' | 'custom' | 'full' | 'custom-line';

export type AppView =
  | 'mode-select'
  | 'row-config'
  | 'custom-config'
  | 'custom-line-config'
  | 'practice'
  | 'summary'
  | 'game-mode';

export type FingerId =
  | 'left-pinky'
  | 'left-ring'
  | 'left-middle'
  | 'left-index'
  | 'left-thumb'
  | 'right-thumb'
  | 'right-index'
  | 'right-middle'
  | 'right-ring'
  | 'right-pinky';

export type HandSide = 'left' | 'right';

export type KeyboardRowId = 'top' | 'home' | 'bottom' | 'number' | 'space';

export interface KeyDef {
  id: string; // e.g. 'KeyA', 'Space'
  code: string; // standard e.key.toUpperCase() or key code
  display: string; // 'A', 'Shift', 'Space'
  row: KeyboardRowId;
  finger: FingerId;
  hand: HandSide;
  widthUnits: number; // 1 = 1u (standard letter key), 1.5, 1.75, 2, 2.25, 6.25 for space
  subLabel?: string;
  isSpecial?: boolean;
  // Normalized center coordinate on standard keyboard matrix (0 to 1) for finger targeting
  targetX: number;
  targetY: number;
}

export interface CharacterItem {
  id: string;
  char: string; // character to type (e.g. 's', 'F', ' ')
  displayChar: string; // 's' or '␣' for space
  status: 'pending' | 'active' | 'correct' | 'incorrect';
}

export interface TypingLine {
  id: string;
  characters: CharacterItem[];
  currentIndex: number;
  isCompleted: boolean;
}

export interface PracticeStats {
  wpm: number;
  rawWpm: number;
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
  errors: number;
  totalTyped: number;
  elapsedSeconds: number;
  streak: number;
  maxStreak: number;
}

export interface AppSettings {
  soundEnabled: boolean;
  theme: 'light' | 'dark' | 'lab';
  showHands: boolean;
  showFingerGuideLine: boolean;
  strictMode: boolean; // must retype incorrect key
}
