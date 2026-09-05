import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, RotateCcw, CheckSquare, Sparkles } from 'lucide-react';
import { KeyDef } from '../types';
import { Keyboard } from './Keyboard';
import { ALL_PRACTICE_KEYS, ROW_HOME_KEYS } from '../utils/keyboardLayout';

interface CustomKeyConfigScreenProps {
  selectedKeys: string[];
  onToggleKey: (key: KeyDef) => void;
  onClearAll: () => void;
  onSelectAll: () => void;
  onSelectPreset: (presetKeys: string[]) => void;
  onStartPractice: () => void;
  onBack: () => void;
  theme?: 'light' | 'dark' | 'lab';
}

export const CustomKeyConfigScreen: React.FC<CustomKeyConfigScreenProps> = ({
  selectedKeys,
  onToggleKey,
  onClearAll,
  onSelectAll,
  onSelectPreset,
  onStartPractice,
  onBack,
  theme = 'light',
}) => {
  const isDark = theme === 'dark' || theme === 'lab';
  const isValid = selectedKeys.length > 0;

  const presets = [
    { label: 'Home Row (ASDF JKL;)', keys: ROW_HOME_KEYS },
    { label: 'Vowels (A E I O U)', keys: ['A', 'E', 'I', 'O', 'U'] },
    { label: 'Left Hand (QWERT ASDFG ZXCVB)', keys: ['Q','W','E','R','T','A','S','D','F','G','Z','X','C','V','B'] },
    { label: 'Right Hand (YUIOP HJKL; NM)', keys: ['Y','U','I','O','P','H','J','K','L',';','N','M'] },
  ];

  return (
    <div
      id="custom-key-config-screen"
      className="min-h-screen w-full flex flex-col items-center justify-between p-6 sm:p-8 relative overflow-hidden"
    >
      {/* Top Header */}
      <div className="w-full max-w-5xl mx-auto flex items-center justify-between z-10">
        <button
          id="btn-back-from-custom-config"
          onClick={onBack}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0F1116] hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-semibold transition-all cursor-pointer shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Change Mode</span>
        </button>

        {/* Action buttons: Clear All, Select All */}
        <div className="flex items-center gap-2">
          <button
            id="btn-clear-all-keys"
            onClick={onClearAll}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-[#0F1116] hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>CLEAR ALL</span>
          </button>
          <button
            id="btn-select-all-keys"
            onClick={onSelectAll}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-[#0F1116] hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-blue-600 dark:text-cyan-400 transition-all cursor-pointer"
          >
            <CheckSquare className="w-3.5 h-3.5" />
            <span>SELECT ALL</span>
          </button>
        </div>
      </div>

      {/* Main Workspace */}
      <main className="w-full max-w-5xl mx-auto my-auto py-6 flex flex-col items-center text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 mb-2 block">
            Mode 2 — Custom Key Selection
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-2">
            Click keys to toggle practice selection
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-lg mx-auto">
            The typing generator will NEVER generate keys that you have not selected.
          </p>

          {/* Selected Counter Badge */}
          <div className="mt-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono font-bold text-sm">
            <Sparkles className="w-4 h-4" />
            <span>Selected: {selectedKeys.length} {selectedKeys.length === 1 ? 'key' : 'keys'}</span>
          </div>
        </motion.div>

        {/* Quick Presets */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          <span className="text-xs font-semibold text-slate-400 mr-1">Presets:</span>
          {presets.map((preset) => (
            <button
              key={preset.label}
              onClick={() => onSelectPreset(preset.keys)}
              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#0F1116] border border-transparent dark:border-slate-800 hover:bg-slate-200 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 transition-all cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Complete Interactive Keyboard */}
        <div className="w-full mb-8">
          <Keyboard
            mode="custom"
            selectedKeys={selectedKeys}
            isConfigMode={true}
            onKeyClick={onToggleKey}
            theme={theme}
          />
        </div>

        {/* Selected Keys Display Strip */}
        {selectedKeys.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-1.5 max-w-2xl mb-8 p-3 rounded-2xl bg-white/60 dark:bg-[#0F1116] border border-slate-200/80 dark:border-slate-800">
            <span className="text-xs font-bold text-slate-400 mr-2 uppercase tracking-wider">Active Pool:</span>
            {selectedKeys.sort().map((k) => (
              <span
                key={k}
                className="w-7 h-7 rounded-lg bg-cyan-500 text-slate-950 font-mono text-xs font-bold flex items-center justify-center shadow-[0_0_8px_rgba(6,182,212,0.4)]"
              >
                {k}
              </span>
            ))}
          </div>
        )}

        {/* Start Practice Button */}
        <div className="flex flex-col items-center gap-3">
          <button
            id="btn-start-custom-practice"
            disabled={!isValid}
            onClick={onStartPractice}
            className={`flex items-center gap-2.5 px-8 py-4 rounded-2xl font-bold text-base transition-all duration-200 cursor-pointer ${
              isValid
                ? isDark
                  ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:scale-[1.02] active:scale-[0.98]'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_10px_25px_rgba(16,185,129,0.35)] hover:scale-[1.02] active:scale-[0.98]'
                : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
            }`}
          >
            <span>START PRACTICE</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          {!isValid && (
            <p className="text-xs text-rose-500 font-medium">
              Please select at least 1 key to start practice.
            </p>
          )}
        </div>
      </main>

      <div />
    </div>
  );
};
