import React from 'react';
import { motion } from 'motion/react';
import { Layers, Keyboard, Sparkles, Type, ArrowRight, Sun, Moon, Volume2, VolumeX } from 'lucide-react';
import { PracticeMode } from '../types';

interface ModeSelectionProps {
  onSelectMode: (mode: PracticeMode) => void;
  theme: 'light' | 'dark' | 'lab';
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const ModeSelection: React.FC<ModeSelectionProps> = ({
  onSelectMode,
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
}) => {
  const isDark = theme === 'dark' || theme === 'lab';

  const modes = [
    {
      id: 'row' as PracticeMode,
      title: 'ROW PRACTICE',
      badge: 'Ergonomic Drills',
      description: 'Practice specific keyboard rows (Top, Home, Bottom) with targeted biomechanical repetition.',
      icon: Layers,
      highlightColor: 'from-blue-500 to-indigo-600',
      actionText: 'SELECT ROWS →',
    },
    {
      id: 'custom' as PracticeMode,
      title: 'CUSTOM KEYS',
      badge: 'Targeted Training',
      description: 'Choose exactly which keys to drill. The generator strictly outputs your chosen keys with infinite combinations.',
      icon: Keyboard,
      highlightColor: 'from-emerald-500 to-teal-600',
      actionText: 'SELECT KEYS →',
    },
    {
      id: 'custom-line' as PracticeMode,
      title: 'CUSTOM LINE',
      badge: 'Infinite Sequence',
      description: 'Write any custom sentence or text. Broken into characters and streamed infinitely in your exact sequence.',
      icon: Type,
      highlightColor: 'from-fuchsia-500 to-pink-600',
      actionText: 'WRITE LINE →',
    },
    {
      id: 'full' as PracticeMode,
      title: 'FULL KEYBOARD',
      badge: 'Total Mastery',
      description: 'Engage all keys across the complete layout with dynamic algorithmic alternating cadence.',
      icon: Sparkles,
      highlightColor: 'from-amber-500 to-orange-600',
      actionText: 'START PRACTICE →',
    },
  ];

  return (
    <div
      id="mode-selection-screen"
      className="min-h-screen w-full flex flex-col items-center justify-between p-6 sm:p-10 relative overflow-hidden"
    >
      {/* Background ambient decorative grid */}
      <div
        className={`absolute inset-0 pointer-events-none opacity-40 ${
          isDark
            ? 'bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px]'
            : 'bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px]'
        }`}
      />

      {/* Top Header Bar */}
      <header className="w-full max-w-6xl mx-auto flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-500 text-white flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)]">
            <div className="w-4 h-4 bg-white/30 rounded-xs rotate-45" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              TYPE LAB
            </h1>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Interactive Typing Simulator & Laboratory
            </p>
          </div>
        </div>

        {/* Global Quick Preferences */}
        <div className="flex items-center gap-2">
          <button
            id="btn-sound-mode-select"
            onClick={onToggleSound}
            title={soundEnabled ? 'Mute sound' : 'Enable sound'}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0F1116] hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-all cursor-pointer shadow-sm"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
          </button>

          <button
            id="btn-theme-mode-select"
            onClick={onToggleTheme}
            title="Toggle theme"
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0F1116] hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-all cursor-pointer shadow-sm"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>
        </div>
      </header>

      {/* Main Mode Selection Hero */}
      <main className="w-full max-w-6xl mx-auto my-auto py-8 sm:py-10 flex flex-col items-center text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Interactive Typing Laboratory
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
            Choose your practice mode
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
            Experience real-time tactile finger simulation, physical keyboard mechanics, and infinite algorithmic training streams.
          </p>
        </motion.div>

        {/* 4 Mode Cards: Row, Custom Keys, Custom Line, Full Keyboard */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full">
          {modes.map((mode, index) => {
            const Icon = mode.icon;
            return (
              <motion.div
                key={mode.id}
                id={`card-mode-${mode.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                onClick={() => onSelectMode(mode.id)}
                className={`group relative rounded-3xl p-7 flex flex-col justify-between text-left border transition-all duration-300 cursor-pointer ${
                  isDark
                    ? 'bg-[#0F1116] border-slate-800 hover:border-cyan-500/40 hover:shadow-[0_20px_40px_rgba(0,0,0,0.7),0_0_25px_rgba(6,182,212,0.15)]'
                    : 'bg-white border-slate-200/90 hover:border-blue-300 hover:shadow-[0_20px_40px_rgba(37,99,235,0.08)]'
                }`}
              >
                <div>
                  {/* Icon & Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-12 h-12 rounded-2xl ${
                        isDark ? 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-400' : `bg-gradient-to-tr ${mode.highlightColor} text-white`
                      } flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold tracking-wide uppercase px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      {mode.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white mb-2.5">
                    {mode.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {mode.description}
                  </p>
                </div>

                {/* Bottom Action CTA */}
                <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                  <span className="text-sm font-bold text-blue-600 dark:text-cyan-400 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1.5">
                    {mode.actionText}
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-cyan-400 flex items-center justify-center group-hover:bg-cyan-500 group-hover:text-slate-950 transition-colors duration-200">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-5xl mx-auto py-4 text-center text-xs text-slate-400 dark:text-slate-500 z-10">
        Engineered with physical key mechanics, biomechanical touch-typing finger mapping, and infinite algorithmic generation.
      </footer>
    </div>
  );
};
