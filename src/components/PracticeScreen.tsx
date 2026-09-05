import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Settings as SettingsIcon, Layers, Maximize2, Minimize2, Gamepad2 } from 'lucide-react';
import {
  PracticeMode,
  KeyboardRowId,
  TypingLine,
  PracticeStats,
  AppSettings,
  KeyDef,
} from '../types';
import {
  getKeyForChar,
  getFingerForChar,
  FINGER_NAMES,
  ROW_TOP_KEYS,
  ROW_HOME_KEYS,
  ROW_BOTTOM_KEYS,
  ALL_PRACTICE_KEYS,
} from '../utils/keyboardLayout';
import { createTypingLine, breakCustomLineIntoCharacters, createCustomTypingLine } from '../utils/typingGenerator';
import { soundManager } from '../utils/audio';
import { CharacterStream } from './CharacterStream';
import { Keyboard } from './Keyboard';
import { HandsVisualizer } from './HandsVisualizer';
import { StatisticsBar } from './StatisticsBar';

interface PracticeScreenProps {
  mode: PracticeMode;
  selectedRows: KeyboardRowId[];
  selectedKeys: string[];
  customLineText?: string;
  settings: AppSettings;
  onUpdateSettings: (newSettings: Partial<AppSettings>) => void;
  onOpenSettings: () => void;
  onChangeMode: () => void;
  onOpenGameMode?: () => void;
  onEndSessionWithStats: (stats: PracticeStats) => void;
}

export const PracticeScreen: React.FC<PracticeScreenProps> = ({
  mode,
  selectedRows,
  selectedKeys,
  customLineText,
  settings,
  onUpdateSettings,
  onOpenSettings,
  onChangeMode,
  onOpenGameMode,
  onEndSessionWithStats,
}) => {
  // Break down custom line into normalized characters array for infinite sequence
  const customLineChars = React.useMemo(() => {
    return breakCustomLineIntoCharacters(customLineText || '');
  }, [customLineText]);

  // Cursor tracker for infinite sequential chunks of custom line
  const customLineCursorRef = useRef<number>(14);

  // Resolve allowed keys list according to mode
  const allowedKeysPool = React.useMemo(() => {
    if (mode === 'row') {
      const pool: string[] = [];
      if (selectedRows.includes('top')) pool.push(...ROW_TOP_KEYS);
      if (selectedRows.includes('home')) pool.push(...ROW_HOME_KEYS);
      if (selectedRows.includes('bottom')) pool.push(...ROW_BOTTOM_KEYS);
      return pool.length > 0 ? pool : ROW_HOME_KEYS;
    } else if (mode === 'custom') {
      return selectedKeys.length > 0 ? selectedKeys : ['A', 'S', 'D', 'F'];
    } else if (mode === 'custom-line') {
      return customLineChars.map((c) => c.toUpperCase());
    } else {
      return ALL_PRACTICE_KEYS;
    }
  }, [mode, selectedRows, selectedKeys, customLineChars]);

  // Function to get next infinite line in exact custom line sequence
  const getNextCustomLine = useCallback(() => {
    const { line, nextIndex } = createCustomTypingLine(customLineChars, customLineCursorRef.current, 7);
    customLineCursorRef.current = nextIndex;
    return line;
  }, [customLineChars]);

  // Track completed lines in the current session
  const [completedLines, setCompletedLines] = useState<number>(0);
  const completedLinesRef = useRef<number>(0);

  // Typing line stream states (conveyor belt)
  const [previousLine, setPreviousLine] = useState<TypingLine | null>(null);
  const [currentLine, setCurrentLine] = useState<TypingLine>(() => {
    if (mode === 'custom-line') {
      return createCustomTypingLine(customLineChars, 0, 7).line;
    }
    // Line 1: No space (first 2 lines are pure key drills)
    return createTypingLine(allowedKeysPool, 7, false);
  });
  const [nextLine, setNextLine] = useState<TypingLine>(() => {
    if (mode === 'custom-line') {
      return createCustomTypingLine(customLineChars, 7, 7).line;
    }
    // Line 2: No space
    return createTypingLine(allowedKeysPool, 7, false);
  });

  // Current active target character
  const activeCharItem = currentLine.characters[currentLine.currentIndex] || null;
  const activeTargetChar = activeCharItem ? activeCharItem.char : '';
  const activeKeyDef = getKeyForChar(activeTargetChar);
  const activeFinger = getFingerForChar(activeTargetChar);

  // Interaction feedback states
  const [pressedKeyCode, setPressedKeyCode] = useState<string | null>(null);
  const [errorKeyCode, setErrorKeyCode] = useState<string | null>(null);
  const [hasErrorOnCurrent, setHasErrorOnCurrent] = useState<boolean>(false);
  const [isKeyPressed, setIsKeyPressed] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Live Statistics
  const [stats, setStats] = useState<PracticeStats>({
    wpm: 0,
    rawWpm: 0,
    accuracy: 100,
    correctChars: 0,
    incorrectChars: 0,
    errors: 0,
    totalTyped: 0,
    elapsedSeconds: 0,
    streak: 0,
    maxStreak: 0,
  });

  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const keyPressTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const errorTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Sync sound manager with setting
  useEffect(() => {
    soundManager.setEnabled(settings.soundEnabled);
  }, [settings.soundEnabled]);

  // Timer interval for elapsed time and live WPM calculation
  useEffect(() => {
    if (isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setStats((prev) => {
        const nextSeconds = prev.elapsedSeconds + 1;
        // Standard WPM = (correct chars / 5) / (elapsed minutes)
        const minutes = nextSeconds / 60;
        const computedWpm = minutes > 0.05 ? Math.round((prev.correctChars / 5) / minutes) : 0;
        const computedRaw = minutes > 0.05 ? Math.round((prev.totalTyped / 5) / minutes) : 0;

        return {
          ...prev,
          elapsedSeconds: nextSeconds,
          wpm: computedWpm,
          rawWpm: computedRaw,
        };
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused]);

  // Handle Character Input (physical or virtual click)
  const handleInputCharacter = useCallback((inputKey: string) => {
    if (isPaused) return;
    if (!activeCharItem) return;

    const inputUpper = inputKey.toUpperCase();
    const targetUpper = activeTargetChar.toUpperCase();

    // Physical key feedback animation
    setPressedKeyCode(inputUpper);
    setIsKeyPressed(true);
    if (keyPressTimeoutRef.current) clearTimeout(keyPressTimeoutRef.current);
    keyPressTimeoutRef.current = setTimeout(() => {
      setPressedKeyCode(null);
      setIsKeyPressed(false);
    }, 140);

    // Correct vs Incorrect check
    const isCorrect = inputUpper === targetUpper || (targetUpper === ' ' && inputKey === ' ');

    // 1. Play mechanical key sound IMMEDIATELY for sub-millisecond tactile response
    if (isCorrect) {
      soundManager.playCorrectKey(targetUpper === ' ');
    } else {
      soundManager.playIncorrectKey(inputUpper === ' ' || inputKey === ' ');
    }

    if (isCorrect) {
      // Clear error state if any
      setHasErrorOnCurrent(false);
      setErrorKeyCode(null);

      // 3. Update stats
      setStats((prev) => {
        const nextCorrect = prev.correctChars + 1;
        const nextTotal = prev.totalTyped + 1;
        const nextAccuracy = (nextCorrect / nextTotal) * 100;
        const nextStreak = prev.streak + 1;
        const nextMaxStreak = Math.max(prev.maxStreak, nextStreak);
        const minutes = Math.max(prev.elapsedSeconds, 1) / 60;
        const nextWpm = Math.round((nextCorrect / 5) / minutes);

        return {
          ...prev,
          correctChars: nextCorrect,
          totalTyped: nextTotal,
          accuracy: nextAccuracy,
          streak: nextStreak,
          maxStreak: nextMaxStreak,
          wpm: nextWpm,
        };
      });

      // 4. Advance character within current line or trigger infinite line conveyor belt
      const nextIdx = currentLine.currentIndex + 1;

      if (nextIdx < currentLine.characters.length) {
        // Move to next character in current line
        setCurrentLine((prev) => ({
          ...prev,
          currentIndex: nextIdx,
        }));
      } else {
        // LINE COMPLETED! Smooth Conveyor Belt Transition:
        // Current line moves up to previousLine, nextLine becomes currentLine,
        // and a freshly generated line queues as nextLine!
        soundManager.playLineComplete();

        completedLinesRef.current += 1;
        const countFinished = completedLinesRef.current;
        setCompletedLines(countFinished);

        const completedLine: TypingLine = {
          ...currentLine,
          currentIndex: nextIdx,
          isCompleted: true,
        };

        setPreviousLine(completedLine);
        setCurrentLine(nextLine);
        if (mode === 'custom-line') {
          setNextLine(getNextCustomLine());
        } else {
          // When 1 line has been completed (countFinished = 1), the newly queued nextLine is Line 3.
          // By the time the user reaches Line 3, exactly 2 lines have been completed!
          // Thus, for any line queued once countFinished >= 1, space is naturally introduced!
          const shouldIncludeSpace = countFinished >= 1;
          setNextLine(createTypingLine(allowedKeysPool, 7, shouldIncludeSpace));
        }
      }
    } else {
      // INCORRECT KEY PRESSED
      // Visual error animations (brief key shake, character box red outline)
      setErrorKeyCode(inputUpper);
      setHasErrorOnCurrent(true);

      if (errorTimeoutRef.current) clearTimeout(errorTimeoutRef.current);
      errorTimeoutRef.current = setTimeout(() => {
        setErrorKeyCode(null);
        setHasErrorOnCurrent(false);
      }, 350);

      // 3. Update errors in stats (does NOT advance target)
      setStats((prev) => {
        const nextIncorrect = prev.incorrectChars + 1;
        const nextErrors = prev.errors + 1;
        const nextTotal = prev.totalTyped + 1;
        const nextAccuracy = prev.correctChars > 0 ? (prev.correctChars / nextTotal) * 100 : 0;

        return {
          ...prev,
          incorrectChars: nextIncorrect,
          errors: nextErrors,
          totalTyped: nextTotal,
          accuracy: nextAccuracy,
          streak: 0,
        };
      });
    }
  }, [activeCharItem, activeTargetChar, allowedKeysPool, currentLine, isPaused, nextLine]);

  // Global physical keyboard listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore functional hotkeys like F5, Cmd+R, etc.
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Tab') {
        e.preventDefault();
        return;
      }
      if (e.key === 'Escape') {
        setIsPaused((p) => !p);
        return;
      }

      // If user typed a single character or space
      if (e.key.length === 1) {
        e.preventDefault();
        handleInputCharacter(e.key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleInputCharacter]);

  // Reset / restart current session
  const handleRestartSession = () => {
    completedLinesRef.current = 0;
    setCompletedLines(0);
    setPreviousLine(null);
    if (mode === 'custom-line') {
      customLineCursorRef.current = 14;
      setCurrentLine(createCustomTypingLine(customLineChars, 0, 7).line);
      setNextLine(createCustomTypingLine(customLineChars, 7, 7).line);
    } else {
      setCurrentLine(createTypingLine(allowedKeysPool, 7, false));
      setNextLine(createTypingLine(allowedKeysPool, 7, false));
    }
    setStats({
      wpm: 0,
      rawWpm: 0,
      accuracy: 100,
      correctChars: 0,
      incorrectChars: 0,
      errors: 0,
      totalTyped: 0,
      elapsedSeconds: 0,
      streak: 0,
      maxStreak: 0,
    });
    setHasErrorOnCurrent(false);
    setIsPaused(false);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const isDark = settings.theme === 'dark' || settings.theme === 'lab';

  return (
    <div
      id="practice-screen"
      className={`min-h-screen w-full flex flex-col justify-between p-3 sm:p-5 md:p-6 relative overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-[#0A0B0E] text-slate-300' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Background ambient lighting */}
      <div
        className={`absolute inset-0 pointer-events-none opacity-30 ${
          isDark
            ? 'bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px]'
            : 'bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px]'
        }`}
      />

      {/* 1. TOP HEADER & NAVIGATION */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between z-20 pb-2">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            id="btn-back-to-modes"
            onClick={onChangeMode}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0F1116] hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-all cursor-pointer shadow-xs"
          >
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span>
              {mode === 'row'
                ? 'Row Mode'
                : mode === 'custom'
                ? 'Custom Keys'
                : mode === 'custom-line'
                ? 'Custom Line'
                : 'Full Keyboard'}
            </span>
          </button>

          {/* Space Introduction Status Pill for Row / Custom / Full modes */}
          {mode !== 'custom-line' && (
            completedLines >= 2 ? (
              <span
                id="badge-space-active"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono font-medium text-cyan-400"
                title="Spacebar character active in practice lines"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                <span>␣ Space Active</span>
              </span>
            ) : (
              <span
                id="badge-space-locked"
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-500/10 border border-slate-500/20 text-[11px] font-mono text-slate-400"
                title="Line 1 & 2 practice isolated keys; spacebar is unlocked after 2 lines"
              >
                Line {completedLines + 1}/2 (Key Intro)
              </span>
            )
          )}
        </div>

        {/* Action Controls: Arcade Game, Fullscreen, Settings */}
        <div className="flex items-center gap-2">
          {/* Arcade Game Mode Button */}
          {onOpenGameMode && (
            <button
              id="btn-open-arcade-game"
              onClick={onOpenGameMode}
              title="Enter Arcade Game Mode"
              className="flex items-center gap-1.5 px-3 py-1.5 sm:py-2 rounded-xl border border-purple-500/35 bg-purple-500/10 hover:bg-purple-500/20 text-purple-600 dark:text-purple-300 text-xs font-bold transition-all duration-200 cursor-pointer shadow-xs hover:scale-105 active:scale-95"
            >
              <Gamepad2 className="w-4 h-4 text-purple-500 dark:text-purple-400 animate-pulse" />
              <span className="hidden sm:inline font-mono">Arcade Mode</span>
            </button>
          )}

          <button
            id="btn-toggle-fullscreen"
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Exit full screen' : 'Full screen'}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0F1116] hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer shadow-xs"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          <button
            id="btn-open-settings"
            onClick={onOpenSettings}
            title="Simulator Settings"
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0F1116] hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer shadow-xs"
          >
            <SettingsIcon className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* 2. STATS BAR & CONTROLS DOCKED ON RIGHT IN VERTICAL POSITION */}
      <section className="fixed right-3 sm:right-5 xl:right-8 top-20 sm:top-24 z-30 pointer-events-auto transition-all duration-300">
        <StatisticsBar
          stats={stats}
          isPaused={isPaused}
          soundEnabled={settings.soundEnabled}
          onToggleSound={() => onUpdateSettings({ soundEnabled: !settings.soundEnabled })}
          onTogglePause={() => setIsPaused(!isPaused)}
          onEndSession={() => onEndSessionWithStats(stats)}
          onRestartSession={handleRestartSession}
          fingerName={activeFinger ? FINGER_NAMES[activeFinger] : undefined}
          theme={settings.theme}
        />
      </section>

      {/* 3. CENTERPIECE: TYPING CHARACTER STREAM (Elevated with height from keyboard like in image) */}
      <section className="w-full flex flex-col items-center justify-center z-20 pt-4 sm:pt-8 pb-10 sm:pb-14 md:pb-18 my-auto">
        <CharacterStream
          previousLine={previousLine}
          currentLine={currentLine}
          nextLine={nextLine}
          hasErrorOnCurrent={hasErrorOnCurrent}
          theme={settings.theme}
        />
      </section>

      {/* 4. MAIN STAGE: KEYBOARD + ANIMATED HANDS OVERLAY */}
      <main className="relative w-full max-w-4xl xl:max-w-5xl mx-auto flex flex-col items-center justify-end z-10 select-none pb-12 sm:pb-20">
        <div className="relative w-full">
          {/* Physical Keyboard Model */}
          <Keyboard
            activeKeyDef={activeKeyDef}
            pressedKeyCode={pressedKeyCode}
            errorKeyCode={errorKeyCode}
            mode={mode}
            selectedRows={selectedRows}
            selectedKeys={selectedKeys}
            onKeyClick={(key) => handleInputCharacter(key.code)}
            isConfigMode={false}
            theme={settings.theme}
          />

          {/* Biomechanical Touch-Typing Animated Hands Overlay */}
          {settings.showHands && (
            <HandsVisualizer
              activeKey={activeKeyDef}
              activeFinger={activeFinger}
              isKeyPressed={isKeyPressed}
              theme={settings.theme}
            />
          )}
        </div>
      </main>

      {/* PAUSE OVERLAY */}
      {isPaused && (
        <div className="fixed inset-0 z-40 bg-[#0A0B0E]/80 backdrop-blur-xs flex flex-col items-center justify-center text-center p-6">
          <div className="p-8 rounded-3xl bg-white dark:bg-[#0F1116] border border-slate-200 dark:border-slate-800 shadow-2xl max-w-sm w-full">
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2">
              Practice Paused
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
              Press Escape or click Resume to continue training your fingers.
            </p>
            <button
              onClick={() => setIsPaused(false)}
              className="w-full py-3.5 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all cursor-pointer active:scale-95"
            >
              Resume Practice
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
