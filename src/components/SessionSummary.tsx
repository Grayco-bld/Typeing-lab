import React from 'react';
import { motion } from 'motion/react';
import { Trophy, RotateCcw, Home, Layers, Zap, Target, AlertTriangle, Clock } from 'lucide-react';
import { PracticeStats, PracticeMode } from '../types';

interface SessionSummaryProps {
  stats: PracticeStats;
  mode: PracticeMode;
  onPracticeAgain: () => void;
  onChangeMode: () => void;
  onBackToHome: () => void;
  theme?: 'light' | 'dark' | 'lab';
}

export const SessionSummary: React.FC<SessionSummaryProps> = ({
  stats,
  mode,
  onPracticeAgain,
  onChangeMode,
  onBackToHome,
  theme = 'light',
}) => {
  const isDark = theme === 'dark' || theme === 'lab';

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const modeLabel = {
    row: 'Row Practice',
    custom: 'Custom Key Practice',
    'custom-line': 'Custom Line Practice',
    full: 'Full Keyboard',
  }[mode];

  return (
    <div
      id="session-summary-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 350 }}
        className={`w-full max-w-lg rounded-3xl p-6 sm:p-8 border shadow-2xl relative overflow-hidden text-center ${
          isDark
            ? 'bg-[#0F1116] border-slate-800 text-white shadow-black/80'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Top Trophy / Badge */}
        <div className="w-16 h-16 rounded-2xl mx-auto mb-4 bg-cyan-500/10 dark:bg-cyan-500/15 border border-cyan-500/20 text-cyan-400 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.2)]">
          <Trophy className="w-8 h-8" />
        </div>

        <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
          {modeLabel}
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1 mb-6">
          SESSION COMPLETE
        </h2>

        {/* 4 Key Metrics Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-8">
          {/* WPM */}
          <div
            className={`p-4 rounded-2xl border flex flex-col items-center justify-center ${
              isDark ? 'bg-[#0A0B0E] border-slate-800' : 'bg-slate-50 border-slate-100'
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              <span>SPEED</span>
            </div>
            <span className="font-mono text-3xl font-extrabold text-cyan-400">
              {stats.wpm}
            </span>
            <span className="text-[11px] text-slate-400">words per min</span>
          </div>

          {/* ACCURACY */}
          <div
            className={`p-4 rounded-2xl border flex flex-col items-center justify-center ${
              isDark ? 'bg-[#0A0B0E] border-slate-800' : 'bg-slate-50 border-slate-100'
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
              <Target className="w-3.5 h-3.5 text-emerald-400" />
              <span>ACCURACY</span>
            </div>
            <span className="font-mono text-3xl font-extrabold text-emerald-400">
              {stats.accuracy.toFixed(1)}%
            </span>
            <span className="text-[11px] text-slate-400">precision rate</span>
          </div>

          {/* CORRECT CHARS */}
          <div
            className={`p-4 rounded-2xl border flex flex-col items-center justify-center ${
              isDark ? 'bg-[#0A0B0E] border-slate-800' : 'bg-slate-50 border-slate-100'
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>CORRECT CHARS</span>
            </div>
            <span className="font-mono text-2xl font-bold text-slate-800 dark:text-slate-100">
              {stats.correctChars}
            </span>
            <span className="text-[11px] text-slate-400">of {stats.totalTyped} total</span>
          </div>

          {/* ERRORS & TIME */}
          <div
            className={`p-4 rounded-2xl border flex flex-col items-center justify-center ${
              isDark ? 'bg-[#0A0B0E] border-slate-800' : 'bg-slate-50 border-slate-100'
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>DURATION</span>
            </div>
            <span className="font-mono text-2xl font-bold text-slate-800 dark:text-slate-100">
              {formatTime(stats.elapsedSeconds)}
            </span>
            <span className="text-[11px] text-rose-500 font-medium">
              {stats.errors} errors
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2.5">
          <button
            id="btn-practice-again"
            onClick={onPracticeAgain}
            className="w-full py-3.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>PRACTICE AGAIN</span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              id="btn-change-mode"
              onClick={onChangeMode}
              className="py-3 px-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-xs text-slate-700 dark:text-slate-300 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>CHANGE MODE</span>
            </button>

            <button
              id="btn-back-home"
              onClick={onBackToHome}
              className="py-3 px-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-xs text-slate-700 dark:text-slate-300 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>BACK TO HOME</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
