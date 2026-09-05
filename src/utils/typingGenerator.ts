import { CharacterItem, TypingLine } from '../types';

// Preset real touch-typing drill patterns
const HOME_ROW_PATTERNS = [
  'ASDF', 'JKL;', 'FJDK', 'SLAK', 'ASDF JKL;', 'FDSA LKJ;', 'SADF', 'LKJ;',
  'FALL', 'GLAD', 'LASS', 'DASH', 'FLASH', 'FLASK', 'HALF', 'SKILL',
  'ALAS', 'DAD', 'FAD', 'SAD', 'LAD', 'ASK', 'ALL'
];

const TOP_ROW_PATTERNS = [
  'QWER', 'UIOP', 'POIU', 'TREW', 'TYPE', 'ROOT', 'TREE', 'WIRE',
  'PEER', 'QUIET', 'POWER', 'TOWER', 'WRITE', 'RIPE', 'QUOTE', 'POUR',
  'TRUE', 'ROPE', 'YOUTH', 'TRIP', 'PURE'
];

const BOTTOM_ROW_PATTERNS = [
  'ZXCV', 'MBNV', 'VBCX', 'ZXCVM', 'MNCV', 'BVCX', 'ZMCV', 'XBVM'
];

/**
 * Generates an array of characters (6-8 items) strictly from allowed keys.
 * If includeSpace is true (introduced after the first 2 lines in row, custom, and full modes),
 * spaces are naturally interspersed between letter groups, enabling thumb spacebar practice.
 */
export function generateCharacterItems(
  allowedKeys: string[],
  count: number = 7,
  includeSpace: boolean = false
): CharacterItem[] {
  if (!allowedKeys || allowedKeys.length === 0) {
    allowedKeys = ['A', 'S', 'D', 'F', 'J', 'K', 'L', ';'];
  }

  // Normalize allowed uppercase
  const keys = allowedKeys.map((k) => k.toUpperCase());
  const selectedChars: string[] = [];

  if (includeSpace) {
    // AFTER 2 LINES: Space is introduced!
    // Method 1: Try real drill word pairs separated by space if available
    const allPatterns = [...HOME_ROW_PATTERNS, ...TOP_ROW_PATTERNS, ...BOTTOM_ROW_PATTERNS];
    const validWords = allPatterns
      .flatMap((p) => p.split(/\s+/))
      .filter((word) => {
        const letters = word.split('');
        return (
          letters.length >= 2 &&
          letters.length <= 4 &&
          letters.every((ch) => keys.includes(ch))
        );
      });

    if (validWords.length >= 2 && Math.random() < 0.55) {
      // Pick 2 short words and join with space (e.g. "dad ask", "all lad")
      const w1 = validWords[Math.floor(Math.random() * validWords.length)];
      const w2 = validWords[Math.floor(Math.random() * validWords.length)];
      const phrase = `${w1} ${w2}`;
      const phraseChars = phrase.split('');
      for (let i = 0; i < count; i++) {
        selectedChars.push(phraseChars[i % phraseChars.length]);
      }
    } else {
      // Method 2: Algorithmic cadence clusters with space
      // For count = 7:
      // Option A (60%): 3 letters + space + 3 letters (e.g. "asd jkl", "fff jjj")
      // Option B (20%): 2 letters + space + 4 letters (e.g. "as dfjk")
      // Option C (20%): 4 letters + space + 2 letters (e.g. "asdf jk")
      const style = Math.random();
      let spaceIndices: number[] = [3];

      if (count === 7) {
        if (style < 0.6) {
          spaceIndices = [3]; // 3 chars + space + 3 chars
        } else if (style < 0.8) {
          spaceIndices = [2]; // 2 chars + space + 4 chars
        } else {
          spaceIndices = [4]; // 4 chars + space + 2 chars
        }
      } else {
        spaceIndices = [Math.floor(count / 2)];
      }

      let lastChar = '';
      for (let i = 0; i < count; i++) {
        if (spaceIndices.includes(i)) {
          selectedChars.push(' ');
          lastChar = ' ';
        } else {
          let pick: string;
          if (keys.length <= 4) {
            // Small subsets (e.g. A S D F or F J): rhythmic bursts
            if (i < spaceIndices[0]) {
              pick = keys[0];
            } else {
              pick = keys[keys.length > 1 ? 1 : 0];
            }
            if (Math.random() > 0.45 && keys.length > 1) {
              const candidates = keys.filter((k) => k !== lastChar);
              pick = candidates[Math.floor(Math.random() * candidates.length)] || keys[0];
            }
          } else {
            const candidates = keys.filter((k) => k !== lastChar);
            pick =
              candidates.length > 0 && Math.random() > 0.25
                ? candidates[Math.floor(Math.random() * candidates.length)]
                : keys[Math.floor(Math.random() * keys.length)];
          }
          selectedChars.push(pick);
          lastChar = pick;
        }
      }
    }
  } else {
    // FIRST 2 LINES: NO SPACE (pure keys drill)
    const strategy = Math.random();

    if (keys.length <= 4) {
      if (strategy < 0.35) {
        // Clustered repetitions (like reference image: s s s s l l l)
        const k1 = keys[Math.floor(Math.random() * keys.length)];
        const k2 = keys[Math.floor(Math.random() * keys.length)];
        const split = Math.floor(count / 2) + (Math.random() > 0.5 ? 1 : 0);
        for (let i = 0; i < count; i++) {
          selectedChars.push(i < split ? k1 : k2);
        }
      } else if (strategy < 0.7) {
        // Alternating pairs (e.g. A S A S D F D)
        const k1 = keys[Math.floor(Math.random() * keys.length)];
        let k2 = keys[Math.floor(Math.random() * keys.length)];
        if (keys.length > 1 && k2 === k1) {
          k2 = keys.find((k) => k !== k1) || k1;
        }
        for (let i = 0; i < count; i++) {
          selectedChars.push(i % 2 === 0 ? k1 : k2);
        }
      } else {
        // Permuted cadence
        let last = '';
        for (let i = 0; i < count; i++) {
          const filtered = keys.filter((k) => k !== last);
          const pick =
            filtered.length > 0 && Math.random() > 0.3
              ? filtered[Math.floor(Math.random() * filtered.length)]
              : keys[Math.floor(Math.random() * keys.length)];
          selectedChars.push(pick);
          last = pick;
        }
      }
    } else {
      // Larger key set (multiple rows, custom, or full keyboard)
      if (strategy < 0.4) {
        const allPatterns = [...HOME_ROW_PATTERNS, ...TOP_ROW_PATTERNS, ...BOTTOM_ROW_PATTERNS];
        const validPatterns = allPatterns.filter((p) => {
          const letters = p.replace(/\s/g, '').split('');
          return letters.every((ch) => keys.includes(ch));
        });

        if (validPatterns.length > 0) {
          const word = validPatterns[Math.floor(Math.random() * validPatterns.length)].replace(/\s/g, '');
          for (let i = 0; i < count; i++) {
            selectedChars.push(word[i % word.length]);
          }
        }
      }

      if (selectedChars.length === 0) {
        let lastChar = '';
        let repeatCount = 0;

        for (let i = 0; i < count; i++) {
          let pick: string;
          if (repeatCount >= 2) {
            const candidates = keys.filter((k) => k !== lastChar);
            pick = candidates[Math.floor(Math.random() * candidates.length)] || keys[0];
            repeatCount = 1;
          } else if (Math.random() < 0.25 && lastChar && keys.includes(lastChar)) {
            pick = lastChar;
            repeatCount++;
          } else {
            pick = keys[Math.floor(Math.random() * keys.length)];
            if (pick === lastChar) repeatCount++;
            else repeatCount = 1;
          }
          selectedChars.push(pick);
          lastChar = pick;
        }
      }
    }
  }

  // Turn into CharacterItem with lowercase display matching standard visual style
  return selectedChars.map((char, index) => ({
    id: `char-${Date.now()}-${Math.random().toString(36).substring(2, 7)}-${index}`,
    char: char === ' ' ? ' ' : char.toLowerCase(),
    displayChar: char === ' ' ? '␣' : char.toLowerCase(),
    status: index === 0 ? 'active' : 'pending',
  }));
}

/**
 * Creates a brand new TypingLine with optional space inclusion
 */
export function createTypingLine(
  allowedKeys: string[],
  count: number = 7,
  includeSpace: boolean = false
): TypingLine {
  const characters = generateCharacterItems(allowedKeys, count, includeSpace);
  return {
    id: `line-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
    characters,
    currentIndex: 0,
    isCompleted: false,
  };
}

/**
 * Normalizes and breaks user's custom line into an array of characters.
 * Ensures clean sequence and appends a trailing space so infinite loops transition naturally.
 */
export function breakCustomLineIntoCharacters(rawText: string): string[] {
  const cleaned = (rawText || '').replace(/\r\n/g, ' ').replace(/\n/g, ' ').trim();
  const text = cleaned.length > 0 ? cleaned : 'the quick brown fox jumps over the lazy dog';
  const chars = text.split('');

  // Add trailing space for natural loop sequence if not already present
  if (chars[chars.length - 1] !== ' ') {
    chars.push(' ');
  }
  return chars;
}

/**
 * Generates the next sequential chunk of characters from user's custom line,
 * looping infinitely in the exact sequence the user wrote.
 */
export function createCustomTypingLine(
  customChars: string[],
  startIndex: number,
  count: number = 7
): { line: TypingLine; nextIndex: number } {
  const safeChars = customChars && customChars.length > 0
    ? customChars
    : breakCustomLineIntoCharacters('practice makes perfect');

  const characters: CharacterItem[] = [];

  for (let i = 0; i < count; i++) {
    const charIndex = (startIndex + i) % safeChars.length;
    const ch = safeChars[charIndex];
    characters.push({
      id: `char-custom-${Date.now()}-${Math.random().toString(36).substring(2, 7)}-${i}`,
      char: ch,
      displayChar: ch === ' ' ? '␣' : ch,
      status: i === 0 ? 'active' : 'pending',
    });
  }

  const nextIndex = (startIndex + count) % safeChars.length;

  return {
    line: {
      id: `custom-line-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
      characters,
      currentIndex: 0,
      isCompleted: false,
    },
    nextIndex,
  };
}
