import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  RotateCcw,
  Volume2,
  VolumeX,
  Flame,
  Zap,
  Target,
  Trophy,
  Sparkles,
} from 'lucide-react';
import {
  PracticeMode,
  KeyboardRowId,
  AppSettings,
  CharacterItem,
} from '../types';
import { generateCharacterItems, breakCustomLineIntoCharacters } from '../utils/typingGenerator';
import { ALL_PRACTICE_KEYS, ROW_TOP_KEYS, ROW_HOME_KEYS, ROW_BOTTOM_KEYS } from '../utils/keyboardLayout';
import { soundManager } from '../utils/audio';
import { ArcadeMascot3D, AchievementBanner } from './ArcadeMascot3D';

interface ArcadeGameScreenProps {
  mode: PracticeMode;
  selectedRows: KeyboardRowId[];
  selectedKeys: string[];
  customLineText: string;
  settings: AppSettings;
  onExit: () => void;
  onUpdateSettings: (settings: Partial<AppSettings>) => void;
}

const CARD_WIDTH = 84; // Width + gap of each character box in pixels
const STAGE_TARGET_CHARS = 20; // Number of characters per stage level

export const ArcadeGameScreen: React.FC<ArcadeGameScreenProps> = ({
  mode,
  selectedRows,
  selectedKeys,
  customLineText,
  settings,
  onExit,
  onUpdateSettings,
}) => {
  // Allowed keys pool
  const allowedKeysPool = React.useMemo(() => {
    if (mode === 'row') {
      const keys: string[] = [];
      if (selectedRows.includes('top')) keys.push(...ROW_TOP_KEYS);
      if (selectedRows.includes('home')) keys.push(...ROW_HOME_KEYS);
      if (selectedRows.includes('bottom')) keys.push(...ROW_BOTTOM_KEYS);
      return keys.length > 0 ? keys : ROW_HOME_KEYS;
    } else if (mode === 'custom') {
      return selectedKeys.length > 0 ? selectedKeys : ['A', 'S', 'D', 'F', 'J', 'K', 'L', ';'];
    } else if (mode === 'custom-line') {
      return breakCustomLineIntoCharacters(customLineText);
    } else {
      return ALL_PRACTICE_KEYS;
    }
  }, [mode, selectedRows, selectedKeys, customLineText]);

  // Infinite Character Stream state
  const [stream, setStream] = useState<CharacterItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const streamCursorRef = useRef<number>(0);

  // Game Progress States
  const [stage, setStage] = useState<number>(1);
  const [stageProgress, setStageProgress] = useState<number>(0); // 0 to STAGE_TARGET_CHARS
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [maxStreak, setMaxStreak] = useState<number>(0);

  // Telemetry Stats
  const [wpm, setWpm] = useState<number>(0);
  const [accuracy, setAccuracy] = useState<number>(100);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [errorCount, setErrorCount] = useState<number>(0);
  const startTimeRef = useRef<number | null>(null);

  // Interaction feedback states
  const [hasError, setHasError] = useState<boolean>(false);
  const [lastInputKey, setLastInputKey] = useState<string | null>(null);
  const [currentAchievement, setCurrentAchievement] = useState<AchievementBanner | null>(null);
  const achievementTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const errorTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Sound state
  const [soundEnabled, setSoundEnabled] = useState<boolean>(settings.soundEnabled);

  // Milestone tracking to prevent double triggers
  const firedMilestonesRef = useRef<Set<string>>(new Set());

  // Helper to generate a chunk of characters
  const generateMoreCharacters = useCallback(
    (count: number = 30): CharacterItem[] => {
      if (mode === 'custom-line') {
        const textChars = allowedKeysPool;
        const items: CharacterItem[] = [];
        for (let i = 0; i < count; i++) {
          const ch = textChars[streamCursorRef.current % textChars.length];
          streamCursorRef.current += 1;
          items.push({
            id: `arcade-char-${Date.now()}-${Math.random().toString(36).substring(2, 7)}-${i}`,
            char: ch,
            displayChar: ch === ' ' ? '␣' : ch,
            status: 'pending',
          });
        }
        return items;
      } else {
        // Generates with spaces interspersed for continuous arcade typing flow
        const items = generateCharacterItems(allowedKeysPool, count, true);
        return items;
      }
    },
    [mode, allowedKeysPool]
  );

  // Initialize stream
  useEffect(() => {
    streamCursorRef.current = 0;
    const initialBatch = generateMoreCharacters(40);
    if (initialBatch.length > 0) {
      initialBatch[0].status = 'active';
    }
    setStream(initialBatch);
    setCurrentIndex(0);
    startTimeRef.current = null;
    firedMilestonesRef.current.clear();
  }, [generateMoreCharacters]);

  // Ensure sound manager matches settings
  useEffect(() => {
    soundManager.setEnabled(soundEnabled);
  }, [soundEnabled]);

  // Show achievement with 3D animation and optional confetti
  const triggerAchievement = useCallback(
    (banner: AchievementBanner, burstConfetti: boolean = false) => {
      setCurrentAchievement(banner);
      setScore((prev) => prev + banner.scoreBonus);

      if (burstConfetti && typeof window !== 'undefined') {
        try {
          confetti({
            particleCount: 50,
            spread: 70,
            origin: { y: 0.45 },
            colors: ['#06b6d4', '#f59e0b', '#ec4899', '#8b5cf6', '#10b981'],
          });
        } catch {
          // failsafe
        }
      }

      if (achievementTimeoutRef.current) {
        clearTimeout(achievementTimeoutRef.current);
      }

      achievementTimeoutRef.current = setTimeout(() => {
        setCurrentAchievement(null);
      }, 2600);
    },
    []
  );

  // Update telemetry stats
  const updateTelemetry = useCallback(
    (newCorrect: number, newErrors: number) => {
      const total = newCorrect + newErrors;
      if (total === 0) return;

      const acc = Math.max(0, Math.round((newCorrect / total) * 100));
      setAccuracy(acc);

      if (startTimeRef.current) {
        const elapsedMinutes = (Date.now() - startTimeRef.current) / 60000;
        if (elapsedMinutes > 0.02) {
          // Standard typing formula: (correct characters / 5) / elapsed minutes
          const calcWpm = Math.round(newCorrect / 5 / elapsedMinutes);
          setWpm(calcWpm);

          // Speed milestones
          if (calcWpm >= 70 && !firedMilestonesRef.current.has('speed-70')) {
            firedMilestonesRef.current.add('speed-70');
            soundManager.playStreakChime();
            triggerAchievement({
              id: `speed-70-${Date.now()}`,
              type: 'speed',
              title: '⚡ 70+ WPM SPEEDSTER!',
              subtitle: 'Lightning finger velocity unlocked',
              scoreBonus: 300,
            });
          } else if (calcWpm >= 50 && !firedMilestonesRef.current.has('speed-50')) {
            firedMilestonesRef.current.add('speed-50');
            soundManager.playStreakChime();
            triggerAchievement({
              id: `speed-50-${Date.now()}`,
              type: 'speed',
              title: '🚀 50+ WPM TURBO!',
              subtitle: 'Rhythm and velocity synchronization',
              scoreBonus: 150,
            });
          }
        }
      }
    },
    [triggerAchievement]
  );

  // Handle Keystroke
  const handleKeyInput = useCallback(
    (inputChar: string) => {
      if (stream.length === 0 || currentIndex >= stream.length) return;

      if (!startTimeRef.current) {
        startTimeRef.current = Date.now();
      }

      const activeItem = stream[currentIndex];
      const targetChar = activeItem.char;
      const isSpaceTarget = targetChar === ' ';

      // Matching check (case-insensitive for letters unless strict custom line)
      const isMatch =
        mode === 'custom-line'
          ? inputChar === targetChar
          : inputChar.toLowerCase() === targetChar.toLowerCase() ||
            (isSpaceTarget && inputChar === ' ');

      if (isMatch) {
        // === CORRECT HIT ===
        soundManager.playCorrectKey(isSpaceTarget);
        setHasError(false);
        setLastInputKey(inputChar);

        const nextStreak = streak + 1;
        setStreak(nextStreak);
        if (nextStreak > maxStreak) setMaxStreak(nextStreak);

        // Calculate score with combo multiplier
        const comboMultiplier = 1 + Math.floor(nextStreak / 5) * 0.5;
        const pts = Math.round(100 * comboMultiplier);
        setScore((prev) => prev + pts);

        const newCorrect = correctCount + 1;
        setCorrectCount(newCorrect);
        updateTelemetry(newCorrect, errorCount);

        // STREAK MILESTONE ACHIEVEMENTS
        if (nextStreak === 5 && !firedMilestonesRef.current.has(`streak-5-s${stage}`)) {
          firedMilestonesRef.current.add(`streak-5-s${stage}`);
          soundManager.playStreakChime();
          triggerAchievement({
            id: `streak-5-${Date.now()}`,
            type: 'streak',
            title: '🔥 5x COMBO WARMUP!',
            subtitle: 'Cadence locked in — keep rolling!',
            scoreBonus: 100,
          });
        } else if (nextStreak === 10 && !firedMilestonesRef.current.has(`streak-10-s${stage}`)) {
          firedMilestonesRef.current.add(`streak-10-s${stage}`);
          soundManager.playStreakChime();
          triggerAchievement(
            {
              id: `streak-10-${Date.now()}`,
              type: 'streak',
              title: '⚡ 10x UNSTOPPABLE STREAK!',
              subtitle: 'Supercharged arcade flow!',
              scoreBonus: 250,
            },
            true
          );
        } else if (nextStreak === 20 && !firedMilestonesRef.current.has(`streak-20-s${stage}`)) {
          firedMilestonesRef.current.add(`streak-20-s${stage}`);
          soundManager.playStreakChime();
          triggerAchievement(
            {
              id: `streak-20-${Date.now()}`,
              type: 'streak',
              title: '👑 20x GODLIKE COMBO!',
              subtitle: 'Flawless mechanical rhythm!',
              scoreBonus: 500,
            },
            true
          );
        }

        // STAGE PROGRESSION (Every 20 characters)
        const nextProgress = stageProgress + 1;
        if (nextProgress >= STAGE_TARGET_CHARS) {
          // === STAGE LEVEL UP! ===
          const nextStage = stage + 1;
          setStage(nextStage);
          setStageProgress(0);
          soundManager.playStageUp();
          triggerAchievement(
            {
              id: `stage-${nextStage}-${Date.now()}`,
              type: 'stage',
              title: `🏆 STAGE ${stage} CONQUERED!`,
              subtitle: `Ascending to Stage ${nextStage} • Double Bonus!`,
              scoreBonus: 750,
            },
            true
          );
        } else {
          setStageProgress(nextProgress);
        }

        // Update item status in stream
        setStream((prev) => {
          const updated = [...prev];
          updated[currentIndex] = {
            ...updated[currentIndex],
            status: 'correct',
          };
          if (currentIndex + 1 < updated.length) {
            updated[currentIndex + 1] = {
              ...updated[currentIndex + 1],
              status: 'active',
            };
          }
          return updated;
        });

        // Advance stream right-to-left
        const nextIdx = currentIndex + 1;
        setCurrentIndex(nextIdx);

        // Dynamically append more items when reaching queue boundary
        if (nextIdx >= stream.length - 15) {
          const freshItems = generateMoreCharacters(25);
          setStream((prev) => [...prev, ...freshItems]);
        }
      } else {
        // === INCORRECT HIT ===
        soundManager.playIncorrectKey(isSpaceTarget);
        setHasError(true);
        setStreak(0); // Reset combo streak

        const newErrors = errorCount + 1;
        setErrorCount(newErrors);
        updateTelemetry(correctCount, newErrors);

        if (errorTimeoutRef.current) clearTimeout(errorTimeoutRef.current);
        errorTimeoutRef.current = setTimeout(() => {
          setHasError(false);
        }, 320);
      }
    },
    [
      stream,
      currentIndex,
      mode,
      streak,
      maxStreak,
      stage,
      stageProgress,
      correctCount,
      errorCount,
      updateTelemetry,
      triggerAchievement,
      generateMoreCharacters,
    ]
  );

  // Global keydown listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Allow escape to exit
      if (e.key === 'Escape') {
        onExit();
        return;
      }

      // Ignore modifier keys
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Shift' || e.key === 'CapsLock' || e.key === 'Tab') return;

      // Handle normal keys & space
      if (e.key.length === 1 || e.code === 'Space') {
        e.preventDefault();
        const char = e.code === 'Space' ? ' ' : e.key;
        handleKeyInput(char);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyInput, onExit]);

  // Restart session
  const handleRestart = () => {
    streamCursorRef.current = 0;
    const initialBatch = generateMoreCharacters(40);
    if (initialBatch.length > 0) {
      initialBatch[0].status = 'active';
    }
    setStream(initialBatch);
    setCurrentIndex(0);
    setStage(1);
    setStageProgress(0);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setWpm(0);
    setAccuracy(100);
    setCorrectCount(0);
    setErrorCount(0);
    setHasError(false);
    setCurrentAchievement(null);
    startTimeRef.current = null;
    firedMilestonesRef.current.clear();
  };

  const currentItem = stream[currentIndex] || null;

  return (
    <div
      id="arcade-game-screen"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#07080B] text-slate-100 select-none overflow-hidden"
    >
      {/* Dynamic Background Cyber Grid & Vignette */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:28px_28px]" />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_30%,#07080B_95%)]" />

      {/* 1. TOP BAR CONTROLS (Back to Practice, Sound, Restart) */}
      <header className="relative z-30 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-4 flex items-center justify-between">
        {/* Exit Button back to Normal Typing Simulator */}
        <button
          id="btn-arcade-exit"
          onClick={onExit}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-300 hover:text-white transition-all cursor-pointer shadow-lg active:scale-95"
          title="Exit Arcade Mode (Esc)"
        >
          <ArrowLeft className="w-4 h-4 text-cyan-400" />
          <span>Exit to Practice</span>
        </button>

        {/* Stage & Score Pill */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-xs font-mono font-bold text-purple-300">
            <Trophy className="w-3.5 h-3.5 text-purple-400" />
            <span>STAGE {stage}</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs font-mono font-bold text-amber-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{score.toLocaleString()} PTS</span>
          </div>
        </div>

        {/* Sound & Restart Buttons */}
        <div className="flex items-center gap-2">
          <button
            id="btn-arcade-sound"
            onClick={() => {
              const next = !soundEnabled;
              setSoundEnabled(next);
              onUpdateSettings({ soundEnabled: next });
            }}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${
              soundEnabled
                ? 'bg-slate-900/90 border-slate-800 text-cyan-400 hover:bg-slate-800'
                : 'bg-transparent border-transparent text-slate-500 hover:text-slate-300'
            }`}
            title={soundEnabled ? 'Mute audio' : 'Enable audio'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            id="btn-arcade-restart"
            onClick={handleRestart}
            className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-all cursor-pointer"
            title="Restart Game"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* 2. MAIN GAME STAGE (3D Mascot Achievement on Top + Conveyor moving Right-to-Left) */}
      <main className="relative z-20 flex-1 flex flex-col items-center justify-center w-full max-w-6xl mx-auto px-4">
        {/* TOP: 3D CHARACTER MASCOT & ACHIEVEMENT ANIMATIONS */}
        <div className="w-full flex flex-col items-center mb-4">
          <ArcadeMascot3D
            streak={streak}
            stage={stage}
            isComboActive={streak >= 3}
            hasError={hasError}
            currentAchievement={currentAchievement}
            wpm={wpm}
          />

          {/* Stage Progress Bar (towards next Stage) */}
          <div className="w-48 sm:w-64 h-1.5 rounded-full bg-slate-900 border border-slate-800 overflow-hidden mt-1">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-500 via-purple-500 to-amber-400"
              initial={{ width: '0%' }}
              animate={{ width: `${(stageProgress / STAGE_TARGET_CHARS) * 100}%` }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          </div>
        </div>

        {/* CENTER: HORIZONTAL CHARACTER CONVEYOR STREAM (Right to Left) */}
        <div className="relative w-full h-36 sm:h-44 flex items-center justify-center overflow-hidden">
          {/* Edge Fade Gradients */}
          <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-40 z-20 bg-gradient-to-r from-[#07080B] to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-40 z-20 bg-gradient-to-l from-[#07080B] to-transparent pointer-events-none" />

          {/* STATIC CENTER FOCUS RETICLE PORTAL */}
          <div
            className={`absolute z-10 w-20 h-24 sm:w-24 sm:h-28 rounded-2xl border-2 pointer-events-none transition-all duration-200 ${
              hasError
                ? 'border-rose-500 shadow-[0_0_35px_rgba(244,63,94,0.6)] bg-rose-500/10 animate-shake'
                : streak >= 10
                ? 'border-amber-400 shadow-[0_0_40px_rgba(245,158,11,0.6)] bg-amber-400/10'
                : streak >= 5
                ? 'border-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.5)] bg-cyan-400/10'
                : 'border-cyan-500/80 shadow-[0_0_20px_rgba(6,182,212,0.3)] bg-cyan-500/5'
            }`}
          >
            {/* Corner Crosshair Accents */}
            <span className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-cyan-400" />
            <span className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-cyan-400" />
            <span className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-cyan-400" />
            <span className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-cyan-400" />

            {/* Bottom Target Pointer Arrow */}
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center">
              <span className="w-2 h-2 rotate-45 bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.9)]" />
            </div>
          </div>

          {/* DYNAMIC CONVEYOR BELT: Moves Right-to-Left by exactly CARD_WIDTH per typed character */}
          <motion.div
            className="flex items-center absolute"
            animate={{
              x: -currentIndex * CARD_WIDTH,
            }}
            transition={{
              type: 'spring',
              stiffness: 480,
              damping: 34,
              mass: 0.8,
            }}
            style={{
              left: '50%',
              marginLeft: -CARD_WIDTH / 2, // Centering offset so currentIndex sits dead center
            }}
          >
            {stream.map((item, index) => {
              const isActive = index === currentIndex;
              const isPast = index < currentIndex;
              const isFuture = index > currentIndex;
              const isSpace = item.char === ' ';

              return (
                <div
                  key={item.id}
                  style={{ width: `${CARD_WIDTH}px` }}
                  className="flex items-center justify-center shrink-0"
                >
                  <motion.div
                    animate={
                      isActive
                        ? {
                            scale: hasError ? [1, 0.92, 1] : 1.08,
                            opacity: 1,
                          }
                        : isPast
                        ? {
                            scale: 0.82,
                            opacity: 0.35,
                          }
                        : {
                            scale: 0.9,
                            opacity: 0.7,
                          }
                    }
                    transition={{ duration: 0.2 }}
                    className={`relative w-18 h-22 sm:w-20 sm:h-26 rounded-2xl flex flex-col items-center justify-center font-mono font-bold transition-all duration-200 ${
                      isActive
                        ? hasError
                          ? 'bg-rose-950/80 border-2 border-rose-500 text-rose-300 shadow-[0_0_25px_rgba(244,63,94,0.4)]'
                          : 'bg-slate-900/90 border border-cyan-400/60 text-cyan-200 shadow-xl'
                        : isPast
                        ? 'bg-emerald-950/30 border border-emerald-500/40 text-emerald-400'
                        : 'bg-slate-900/50 border border-slate-800 text-slate-400'
                    }`}
                  >
                    {/* Character Display */}
                    {isSpace ? (
                      <span className="flex flex-col items-center justify-center gap-1">
                        <span className="text-xl sm:text-2xl font-mono text-cyan-400">␣</span>
                        <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                          SPACE
                        </span>
                      </span>
                    ) : (
                      <span className="text-2xl sm:text-3xl md:text-4xl">{item.displayChar}</span>
                    )}

                    {/* Past Checkmark Badge */}
                    {isPast && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 text-slate-950 text-[10px] font-black flex items-center justify-center shadow">
                        ✓
                      </span>
                    )}
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Current Target Helper Instruction */}
        <div className="h-8 flex items-center justify-center mt-3 text-xs font-mono text-slate-400">
          {currentItem && (
            <span className="flex items-center gap-2">
              <span>Press:</span>
              <kbd className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 font-bold text-cyan-400 shadow-inner">
                {currentItem.char === ' ' ? 'SPACEBAR' : currentItem.char.toUpperCase()}
              </kbd>
            </span>
          )}
        </div>
      </main>

      {/* 3. VERY BOTTOM STATS DOCK WITH HALF OPACITY (User requirement: half opacity show typing speed and accuracy) */}
      <footer
        id="arcade-bottom-telemetry"
        className="relative z-30 w-full pb-4 px-4 flex justify-center opacity-50 hover:opacity-100 transition-opacity duration-300 select-none"
      >
        <div className="flex items-center gap-4 sm:gap-8 px-6 py-2.5 rounded-2xl bg-slate-900/60 backdrop-blur-md border border-slate-800/80 shadow-lg text-xs font-mono text-slate-300">
          {/* WPM Speed */}
          <div className="flex items-center gap-1.5" title="Typing Speed">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-slate-400 uppercase text-[10px]">SPEED:</span>
            <span className="font-bold text-cyan-300 text-sm">{wpm} WPM</span>
          </div>

          {/* Accuracy */}
          <div className="flex items-center gap-1.5" title="Accuracy Rate">
            <Target className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-slate-400 uppercase text-[10px]">ACC:</span>
            <span className="font-bold text-emerald-300 text-sm">{accuracy}%</span>
          </div>

          {/* Combo Streak */}
          <div className="flex items-center gap-1.5" title="Current Streak">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-slate-400 uppercase text-[10px]">COMBO:</span>
            <span className="font-bold text-amber-300 text-sm">{streak}x</span>
          </div>

          {/* Stage info */}
          <div className="hidden sm:flex items-center gap-1.5" title="Current Stage">
            <Trophy className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-slate-400 uppercase text-[10px]">STAGE:</span>
            <span className="font-bold text-purple-300 text-sm">{stage}</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
