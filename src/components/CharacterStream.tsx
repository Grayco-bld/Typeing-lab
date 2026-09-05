import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, AlertCircle } from 'lucide-react';
import { CharacterItem, TypingLine } from '../types';

interface CharacterStreamProps {
  previousLine: TypingLine | null;
  currentLine: TypingLine;
  nextLine: TypingLine;
  hasErrorOnCurrent?: boolean;
  theme?: 'light' | 'dark' | 'lab';
}

export const CharacterStream: React.FC<CharacterStreamProps> = ({
  previousLine,
  currentLine,
  nextLine,
  hasErrorOnCurrent = false,
  theme = 'light',
}) => {
  const isDark = theme === 'dark' || theme === 'lab';

  const renderCharacterBox = (
    item: CharacterItem,
    index: number,
    isActiveLine: boolean,
    isCompletedLine: boolean = false
  ) => {
    const isActiveChar = isActiveLine && index === currentLine.currentIndex;
    const isPastChar = isCompletedLine || (isActiveLine && index < currentLine.currentIndex);
    const isPendingChar = !isPastChar && !isActiveChar;

    let boxBg = '';
    let boxBorder = '';
    let boxText = '';
    let boxShadow = '';

    if (isActiveChar) {
      if (hasErrorOnCurrent) {
        // Error state
        boxBg = isDark ? 'bg-rose-950/50' : 'bg-rose-50';
        boxBorder = 'border-rose-500 ring-2 ring-rose-400/50';
        boxText = isDark ? 'text-rose-300' : 'text-rose-600';
        boxShadow = 'shadow-[0_4px_16px_rgba(244,63,94,0.25)]';
      } else {
        // Active Target (Sophisticated Dark cyan glowing card)
        boxBg = isDark ? 'bg-cyan-500/10' : 'bg-white';
        boxBorder = isDark ? 'border-2 border-cyan-500 ring-2 ring-cyan-500/30' : 'border-blue-600 ring-2 ring-blue-400/40';
        boxText = isDark ? 'text-white' : 'text-slate-900';
        boxShadow = isDark ? 'shadow-[0_0_30px_rgba(6,182,212,0.35)] scale-105' : 'shadow-[0_8px_20px_rgba(37,99,235,0.18)] scale-105';
      }
    } else if (isPastChar) {
      // Completed character (Green checkmark and tint matching reference image)
      boxBg = isDark ? 'bg-emerald-500/10' : 'bg-emerald-50';
      boxBorder = isDark ? 'border-emerald-500/60' : 'border-emerald-400';
      boxText = isDark ? 'text-emerald-400' : 'text-emerald-600';
      boxShadow = isDark ? 'shadow-[0_0_12px_rgba(16,185,129,0.15)]' : 'shadow-[0_2px_6px_rgba(16,185,129,0.1)]';
    } else {
      // Upcoming pending
      boxBg = isDark ? 'bg-[#0F1116]/90' : 'bg-white';
      boxBorder = isDark ? 'border-slate-800' : 'border-slate-200';
      boxText = isDark ? 'text-slate-300' : 'text-slate-600';
      boxShadow = isDark ? 'shadow-none' : 'shadow-[0_2px_4px_rgba(15,23,42,0.03)]';
    }

    return (
      <div
        key={item.id || `char-${index}`}
        id={`char-box-${item.id}`}
        className="relative flex flex-col items-center justify-center transition-all duration-150"
      >
        {/* Top Status Icon (Green checkmark above completed character like in image) */}
        <div className="h-6 flex items-center justify-center mb-1">
          {isPastChar && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            >
              <Check className="w-5 h-5 text-emerald-400 dark:text-emerald-400 stroke-[3.5]" />
            </motion.div>
          )}
          {isActiveChar && hasErrorOnCurrent && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-rose-500"
            >
              <AlertCircle className="w-4 h-4" />
            </motion.div>
          )}
        </div>

        {/* Character Box */}
        <div
          className={`relative w-12 h-14 sm:w-16 sm:h-18 md:w-18 md:h-20 rounded-2xl border flex items-center justify-center font-mono text-2xl sm:text-3xl md:text-4xl font-semibold select-none transition-all duration-200 ${boxBg} ${boxBorder} ${boxText} ${boxShadow} ${
            isActiveChar && hasErrorOnCurrent ? 'animate-shake' : ''
          }`}
        >
          {item.char === ' ' || item.displayChar === '␣' ? (
            <span className="text-xl sm:text-2xl md:text-3xl opacity-70 font-mono select-none">␣</span>
          ) : (
            item.displayChar
          )}

          {/* Underline focus bar for active character (like in image) */}
          {isActiveChar && (
            <motion.div
              layoutId="activeCharUnderline"
              className={`absolute -bottom-3 w-10 sm:w-12 h-1 sm:h-1.5 rounded-full ${
                isDark
                  ? 'bg-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.85)]'
                  : 'bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.7)]'
              }`}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
          )}
        </div>
      </div>
    );
  };

  return (
    <div
      id="typing-character-stream"
      className="relative w-full max-w-4xl mx-auto h-[110px] sm:h-[120px] flex items-center justify-center pointer-events-none"
    >
      <div className="relative w-full flex flex-col items-center justify-center">
        <AnimatePresence mode="popLayout" initial={false}>
          {/* 1. PREVIOUS COMPLETED LINE (Floating upwards and fading away) */}
          {previousLine && (
            <motion.div
              key={`prev-${previousLine.id}`}
              initial={{ opacity: 0.5, y: 0, scale: 0.98 }}
              animate={{ opacity: 0, y: -50, scale: 0.9, filter: 'blur(3px)' }}
              exit={{ opacity: 0, y: -70 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute flex items-center justify-center gap-2.5 sm:gap-3.5 md:gap-4 pointer-events-none"
            >
              {previousLine.characters.map((item, idx) =>
                renderCharacterBox(item, idx, false, true)
              )}
            </motion.div>
          )}

          {/* 2. CURRENT ACTIVE LINE (Prominently centered with height above keyboard) */}
          <motion.div
            key={`current-${currentLine.id}`}
            initial={{ opacity: 0, y: 25, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -35, scale: 0.96, filter: 'blur(2px)' }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            className="flex items-center justify-center gap-2.5 sm:gap-3.5 md:gap-4 z-10"
          >
            {currentLine.characters.map((item, idx) =>
              renderCharacterBox(item, idx, true, false)
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
