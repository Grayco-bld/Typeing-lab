import { FingerId, KeyDef } from '../types';

export const FINGER_NAMES: Record<FingerId, string> = {
  'left-pinky': 'Left Pinky',
  'left-ring': 'Left Ring Finger',
  'left-middle': 'Left Middle Finger',
  'left-index': 'Left Index Finger',
  'left-thumb': 'Left Thumb',
  'right-thumb': 'Right Thumb',
  'right-index': 'Right Index Finger',
  'right-middle': 'Right Middle Finger',
  'right-ring': 'Right Ring Finger',
  'right-pinky': 'Right Pinky',
};

// Colors for fingers in visual guide (refined, not garish)
export const FINGER_COLORS: Record<FingerId, string> = {
  'left-pinky': '#6366f1', // Indigo
  'left-ring': '#3b82f6',  // Blue
  'left-middle': '#06b6d4', // Cyan
  'left-index': '#10b981',  // Emerald
  'left-thumb': '#84cc16',  // Lime
  'right-thumb': '#84cc16', // Lime
  'right-index': '#f59e0b', // Amber
  'right-middle': '#f97316', // Orange
  'right-ring': '#ef4444',  // Rose
  'right-pinky': '#ec4899', // Pink
};

// Normalized keyboard width is 15u (units)
// Row 0: Number row (15u)
// Row 1: Top row (Tab 1.5u + 10 letters 1u + [ 1u + ] 1u + \ 1.5u = 15u)
// Row 2: Home row (Caps 1.75u + 9 letters 1u + ; 1u + ' 1u + Enter 2.25u = 15u)
// Row 3: Bottom row (Shift 2.25u + 7 letters 1u + , 1u + . 1u + / 1u + Shift 2.75u = 15u)
// Row 4: Space row (Ctrl 1.5u + Win 1.25u + Alt 1.25u + Space 6u + Alt 1.25u + Win 1.25u + Ctrl 1.5u = 14u)

export const ROW_TOP_KEYS = ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'];
export const ROW_HOME_KEYS = ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';'];
export const ROW_BOTTOM_KEYS = ['Z', 'X', 'C', 'V', 'B', 'N', 'M'];

export const ALL_PRACTICE_KEYS = [
  ...ROW_TOP_KEYS,
  ...ROW_HOME_KEYS,
  ...ROW_BOTTOM_KEYS,
];

export const KEYBOARD_LAYOUT: KeyDef[][] = [
  // Number row
  [
    { id: 'Backquote', code: '`', display: '`', row: 'number', finger: 'left-pinky', hand: 'left', widthUnits: 1, targetX: 0.033, targetY: 0.1 },
    { id: 'Digit1', code: '1', display: '1', row: 'number', finger: 'left-pinky', hand: 'left', widthUnits: 1, targetX: 0.1, targetY: 0.1 },
    { id: 'Digit2', code: '2', display: '2', row: 'number', finger: 'left-ring', hand: 'left', widthUnits: 1, targetX: 0.166, targetY: 0.1 },
    { id: 'Digit3', code: '3', display: '3', row: 'number', finger: 'left-middle', hand: 'left', widthUnits: 1, targetX: 0.233, targetY: 0.1 },
    { id: 'Digit4', code: '4', display: '4', row: 'number', finger: 'left-index', hand: 'left', widthUnits: 1, targetX: 0.3, targetY: 0.1 },
    { id: 'Digit5', code: '5', display: '5', row: 'number', finger: 'left-index', hand: 'left', widthUnits: 1, targetX: 0.366, targetY: 0.1 },
    { id: 'Digit6', code: '6', display: '6', row: 'number', finger: 'right-index', hand: 'right', widthUnits: 1, targetX: 0.433, targetY: 0.1 },
    { id: 'Digit7', code: '7', display: '7', row: 'number', finger: 'right-index', hand: 'right', widthUnits: 1, targetX: 0.5, targetY: 0.1 },
    { id: 'Digit8', code: '8', display: '8', row: 'number', finger: 'right-middle', hand: 'right', widthUnits: 1, targetX: 0.566, targetY: 0.1 },
    { id: 'Digit9', code: '9', display: '9', row: 'number', finger: 'right-ring', hand: 'right', widthUnits: 1, targetX: 0.633, targetY: 0.1 },
    { id: 'Digit0', code: '0', display: '0', row: 'number', finger: 'right-pinky', hand: 'right', widthUnits: 1, targetX: 0.7, targetY: 0.1 },
    { id: 'Minus', code: '-', display: '-', row: 'number', finger: 'right-pinky', hand: 'right', widthUnits: 1, targetX: 0.766, targetY: 0.1 },
    { id: 'Equal', code: '=', display: '=', row: 'number', finger: 'right-pinky', hand: 'right', widthUnits: 1, targetX: 0.833, targetY: 0.1 },
    { id: 'Backspace', code: 'BACKSPACE', display: 'delete', row: 'number', finger: 'right-pinky', hand: 'right', widthUnits: 1.8, isSpecial: true, targetX: 0.93, targetY: 0.1 },
  ],
  // Top row
  [
    { id: 'Tab', code: 'TAB', display: 'tab', row: 'top', finger: 'left-pinky', hand: 'left', widthUnits: 1.5, isSpecial: true, targetX: 0.05, targetY: 0.3 },
    { id: 'KeyQ', code: 'Q', display: 'Q', row: 'top', finger: 'left-pinky', hand: 'left', widthUnits: 1, targetX: 0.133, targetY: 0.3 },
    { id: 'KeyW', code: 'W', display: 'W', row: 'top', finger: 'left-ring', hand: 'left', widthUnits: 1, targetX: 0.2, targetY: 0.3 },
    { id: 'KeyE', code: 'E', display: 'E', row: 'top', finger: 'left-middle', hand: 'left', widthUnits: 1, targetX: 0.266, targetY: 0.3 },
    { id: 'KeyR', code: 'R', display: 'R', row: 'top', finger: 'left-index', hand: 'left', widthUnits: 1, targetX: 0.333, targetY: 0.3 },
    { id: 'KeyT', code: 'T', display: 'T', row: 'top', finger: 'left-index', hand: 'left', widthUnits: 1, targetX: 0.4, targetY: 0.3 },
    { id: 'KeyY', code: 'Y', display: 'Y', row: 'top', finger: 'right-index', hand: 'right', widthUnits: 1, targetX: 0.466, targetY: 0.3 },
    { id: 'KeyU', code: 'U', display: 'U', row: 'top', finger: 'right-index', hand: 'right', widthUnits: 1, targetX: 0.533, targetY: 0.3 },
    { id: 'KeyI', code: 'I', display: 'I', row: 'top', finger: 'right-middle', hand: 'right', widthUnits: 1, targetX: 0.6, targetY: 0.3 },
    { id: 'KeyO', code: 'O', display: 'O', row: 'top', finger: 'right-ring', hand: 'right', widthUnits: 1, targetX: 0.666, targetY: 0.3 },
    { id: 'KeyP', code: 'P', display: 'P', row: 'top', finger: 'right-pinky', hand: 'right', widthUnits: 1, targetX: 0.733, targetY: 0.3 },
    { id: 'BracketLeft', code: '[', display: '[', row: 'top', finger: 'right-pinky', hand: 'right', widthUnits: 1, targetX: 0.8, targetY: 0.3 },
    { id: 'BracketRight', code: ']', display: ']', row: 'top', finger: 'right-pinky', hand: 'right', widthUnits: 1, targetX: 0.866, targetY: 0.3 },
    { id: 'Backslash', code: '\\', display: '\\', row: 'top', finger: 'right-pinky', hand: 'right', widthUnits: 1.3, isSpecial: true, targetX: 0.94, targetY: 0.3 },
  ],
  // Home row
  [
    { id: 'CapsLock', code: 'CAPSLOCK', display: 'caps', row: 'home', finger: 'left-pinky', hand: 'left', widthUnits: 1.75, isSpecial: true, targetX: 0.058, targetY: 0.5 },
    { id: 'KeyA', code: 'A', display: 'A', row: 'home', finger: 'left-pinky', hand: 'left', widthUnits: 1, targetX: 0.15, targetY: 0.5 },
    { id: 'KeyS', code: 'S', display: 'S', row: 'home', finger: 'left-ring', hand: 'left', widthUnits: 1, targetX: 0.216, targetY: 0.5 },
    { id: 'KeyD', code: 'D', display: 'D', row: 'home', finger: 'left-middle', hand: 'left', widthUnits: 1, targetX: 0.283, targetY: 0.5 },
    { id: 'KeyF', code: 'F', display: 'F', row: 'home', finger: 'left-index', hand: 'left', widthUnits: 1, subLabel: '—', targetX: 0.35, targetY: 0.5 },
    { id: 'KeyG', code: 'G', display: 'G', row: 'home', finger: 'left-index', hand: 'left', widthUnits: 1, targetX: 0.416, targetY: 0.5 },
    { id: 'KeyH', code: 'H', display: 'H', row: 'home', finger: 'right-index', hand: 'right', widthUnits: 1, targetX: 0.483, targetY: 0.5 },
    { id: 'KeyJ', code: 'J', display: 'J', row: 'home', finger: 'right-index', hand: 'right', widthUnits: 1, subLabel: '—', targetX: 0.55, targetY: 0.5 },
    { id: 'KeyK', code: 'K', display: 'K', row: 'home', finger: 'right-middle', hand: 'right', widthUnits: 1, targetX: 0.616, targetY: 0.5 },
    { id: 'KeyL', code: 'L', display: 'L', row: 'home', finger: 'right-ring', hand: 'right', widthUnits: 1, targetX: 0.683, targetY: 0.5 },
    { id: 'Semicolon', code: ';', display: ';', row: 'home', finger: 'right-pinky', hand: 'right', widthUnits: 1, targetX: 0.75, targetY: 0.5 },
    { id: 'Quote', code: "'", display: "'", row: 'home', finger: 'right-pinky', hand: 'right', widthUnits: 1, targetX: 0.816, targetY: 0.5 },
    { id: 'Enter', code: 'ENTER', display: 'enter', row: 'home', finger: 'right-pinky', hand: 'right', widthUnits: 2.1, isSpecial: true, targetX: 0.92, targetY: 0.5 },
  ],
  // Bottom row
  [
    { id: 'ShiftLeft', code: 'SHIFT', display: 'shift', row: 'bottom', finger: 'left-pinky', hand: 'left', widthUnits: 2.25, isSpecial: true, targetX: 0.075, targetY: 0.7 },
    { id: 'KeyZ', code: 'Z', display: 'Z', row: 'bottom', finger: 'left-pinky', hand: 'left', widthUnits: 1, targetX: 0.183, targetY: 0.7 },
    { id: 'KeyX', code: 'X', display: 'X', row: 'bottom', finger: 'left-ring', hand: 'left', widthUnits: 1, targetX: 0.25, targetY: 0.7 },
    { id: 'KeyC', code: 'C', display: 'C', row: 'bottom', finger: 'left-middle', hand: 'left', widthUnits: 1, targetX: 0.316, targetY: 0.7 },
    { id: 'KeyV', code: 'V', display: 'V', row: 'bottom', finger: 'left-index', hand: 'left', widthUnits: 1, targetX: 0.383, targetY: 0.7 },
    { id: 'KeyB', code: 'B', display: 'B', row: 'bottom', finger: 'left-index', hand: 'left', widthUnits: 1, targetX: 0.45, targetY: 0.7 },
    { id: 'KeyN', code: 'N', display: 'N', row: 'bottom', finger: 'right-index', hand: 'right', widthUnits: 1, targetX: 0.516, targetY: 0.7 },
    { id: 'KeyM', code: 'M', display: 'M', row: 'bottom', finger: 'right-index', hand: 'right', widthUnits: 1, targetX: 0.583, targetY: 0.7 },
    { id: 'Comma', code: ',', display: ',', row: 'bottom', finger: 'right-middle', hand: 'right', widthUnits: 1, targetX: 0.65, targetY: 0.7 },
    { id: 'Period', code: '.', display: '.', row: 'bottom', finger: 'right-ring', hand: 'right', widthUnits: 1, targetX: 0.716, targetY: 0.7 },
    { id: 'Slash', code: '/', display: '/', row: 'bottom', finger: 'right-pinky', hand: 'right', widthUnits: 1, targetX: 0.783, targetY: 0.7 },
    { id: 'ShiftRight', code: 'SHIFT', display: 'shift', row: 'bottom', finger: 'right-pinky', hand: 'right', widthUnits: 2.6, isSpecial: true, targetX: 0.91, targetY: 0.7 },
  ],
  // Space row
  [
    { id: 'ControlLeft', code: 'CTRL', display: 'ctrl', row: 'space', finger: 'left-pinky', hand: 'left', widthUnits: 1.5, isSpecial: true, targetX: 0.05, targetY: 0.9 },
    { id: 'MetaLeft', code: 'WIN', display: 'cmd', row: 'space', finger: 'left-thumb', hand: 'left', widthUnits: 1.25, isSpecial: true, targetX: 0.14, targetY: 0.9 },
    { id: 'AltLeft', code: 'ALT', display: 'alt', row: 'space', finger: 'left-thumb', hand: 'left', widthUnits: 1.25, isSpecial: true, targetX: 0.22, targetY: 0.9 },
    { id: 'Space', code: ' ', display: 'space', row: 'space', finger: 'right-thumb', hand: 'right', widthUnits: 6.2, isSpecial: true, targetX: 0.48, targetY: 0.9 },
    { id: 'AltRight', code: 'ALT', display: 'alt', row: 'space', finger: 'right-thumb', hand: 'right', widthUnits: 1.25, isSpecial: true, targetX: 0.74, targetY: 0.9 },
    { id: 'MetaRight', code: 'WIN', display: 'cmd', row: 'space', finger: 'right-thumb', hand: 'right', widthUnits: 1.25, isSpecial: true, targetX: 0.82, targetY: 0.9 },
    { id: 'ControlRight', code: 'CTRL', display: 'ctrl', row: 'space', finger: 'right-pinky', hand: 'right', widthUnits: 1.8, isSpecial: true, targetX: 0.92, targetY: 0.9 },
  ],
];

// Flat key list for fast lookups
export const ALL_KEYS: KeyDef[] = KEYBOARD_LAYOUT.flat();

// Map character or key code to KeyDef
export const CHAR_TO_KEY_MAP: Record<string, KeyDef> = {};
ALL_KEYS.forEach((key) => {
  CHAR_TO_KEY_MAP[key.code.toUpperCase()] = key;
  CHAR_TO_KEY_MAP[key.code.toLowerCase()] = key;
  CHAR_TO_KEY_MAP[key.display.toUpperCase()] = key;
  CHAR_TO_KEY_MAP[key.display.toLowerCase()] = key;
  if (key.id) {
    CHAR_TO_KEY_MAP[key.id.toUpperCase()] = key;
    CHAR_TO_KEY_MAP[key.id.toLowerCase()] = key;
  }
});

// Explicit mappings for special symbols, shifted characters, and space
CHAR_TO_KEY_MAP[' '] = CHAR_TO_KEY_MAP['SPACE'];
CHAR_TO_KEY_MAP[';'] = ALL_KEYS.find((k) => k.code === ';')!;
CHAR_TO_KEY_MAP[':'] = ALL_KEYS.find((k) => k.code === ';')!;
CHAR_TO_KEY_MAP["'"] = ALL_KEYS.find((k) => k.code === "'")!;
CHAR_TO_KEY_MAP['"'] = ALL_KEYS.find((k) => k.code === "'")!;
CHAR_TO_KEY_MAP[','] = ALL_KEYS.find((k) => k.code === ',')!;
CHAR_TO_KEY_MAP['<'] = ALL_KEYS.find((k) => k.code === ',')!;
CHAR_TO_KEY_MAP['.'] = ALL_KEYS.find((k) => k.code === '.')!;
CHAR_TO_KEY_MAP['>'] = ALL_KEYS.find((k) => k.code === '.')!;
CHAR_TO_KEY_MAP['/'] = ALL_KEYS.find((k) => k.code === '/')!;
CHAR_TO_KEY_MAP['?'] = ALL_KEYS.find((k) => k.code === '/')!;
CHAR_TO_KEY_MAP['`'] = ALL_KEYS.find((k) => k.code === '`')!;
CHAR_TO_KEY_MAP['~'] = ALL_KEYS.find((k) => k.code === '`')!;
CHAR_TO_KEY_MAP['-'] = ALL_KEYS.find((k) => k.code === '-')!;
CHAR_TO_KEY_MAP['_'] = ALL_KEYS.find((k) => k.code === '-')!;
CHAR_TO_KEY_MAP['='] = ALL_KEYS.find((k) => k.code === '=')!;
CHAR_TO_KEY_MAP['+'] = ALL_KEYS.find((k) => k.code === '=')!;
CHAR_TO_KEY_MAP['['] = ALL_KEYS.find((k) => k.code === '[')!;
CHAR_TO_KEY_MAP['{'] = ALL_KEYS.find((k) => k.code === '[')!;
CHAR_TO_KEY_MAP[']'] = ALL_KEYS.find((k) => k.code === ']')!;
CHAR_TO_KEY_MAP['}'] = ALL_KEYS.find((k) => k.code === ']')!;
CHAR_TO_KEY_MAP['\\'] = ALL_KEYS.find((k) => k.code === '\\')!;
CHAR_TO_KEY_MAP['|'] = ALL_KEYS.find((k) => k.code === '\\')!;
CHAR_TO_KEY_MAP['!'] = ALL_KEYS.find((k) => k.code === '1')!;
CHAR_TO_KEY_MAP['@'] = ALL_KEYS.find((k) => k.code === '2')!;
CHAR_TO_KEY_MAP['#'] = ALL_KEYS.find((k) => k.code === '3')!;
CHAR_TO_KEY_MAP['$'] = ALL_KEYS.find((k) => k.code === '4')!;
CHAR_TO_KEY_MAP['%'] = ALL_KEYS.find((k) => k.code === '5')!;
CHAR_TO_KEY_MAP['^'] = ALL_KEYS.find((k) => k.code === '6')!;
CHAR_TO_KEY_MAP['&'] = ALL_KEYS.find((k) => k.code === '7')!;
CHAR_TO_KEY_MAP['*'] = ALL_KEYS.find((k) => k.code === '8')!;
CHAR_TO_KEY_MAP['('] = ALL_KEYS.find((k) => k.code === '9')!;
CHAR_TO_KEY_MAP[')'] = ALL_KEYS.find((k) => k.code === '0')!;

// Default home rest coordinates for each finger (normalized 0..1 in keyboard coordinate space)
export const FINGER_HOME_COORDS: Record<FingerId, { x: number; y: number }> = {
  'left-pinky': { x: 0.15, y: 0.5 },    // Key A
  'left-ring': { x: 0.216, y: 0.5 },   // Key S
  'left-middle': { x: 0.283, y: 0.5 }, // Key D
  'left-index': { x: 0.35, y: 0.5 },    // Key F
  'left-thumb': { x: 0.42, y: 0.82 },   // Left side of Space
  'right-thumb': { x: 0.54, y: 0.82 },  // Right side of Space
  'right-index': { x: 0.55, y: 0.5 },   // Key J
  'right-middle': { x: 0.616, y: 0.5 }, // Key K
  'right-ring': { x: 0.683, y: 0.5 },   // Key L
  'right-pinky': { x: 0.75, y: 0.5 },   // Key ;
};

export function getKeyForChar(char: string): KeyDef | undefined {
  if (!char) return undefined;
  if (char === ' ') return CHAR_TO_KEY_MAP[' '];
  return CHAR_TO_KEY_MAP[char.toUpperCase()] || CHAR_TO_KEY_MAP[char.toLowerCase()];
}

export function getFingerForChar(char: string): FingerId | undefined {
  const key = getKeyForChar(char);
  return key?.finger;
}
