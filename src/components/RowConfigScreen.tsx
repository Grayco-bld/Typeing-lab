import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Circle } from 'lucide-react';
import { KeyboardRowId } from '../types';
import { ROW_TOP_KEYS, ROW_HOME_KEYS, ROW_BOTTOM_KEYS } from '../utils/keyboardLayout';

interface RowConfigScreenProps {
  selectedRows: KeyboardRowId[];
  onToggleRow: (row: KeyboardRowId) => void;
  onSelectAllRows: () => void;
  onStartPractice: () => void;
  onBack: () => void;
  theme?: 'light' | 'dark' | 'lab';
}

export const RowConfigScreen: React.FC<RowConfigScreenProps> = ({
  selectedRows,
  onToggleRow,
  onSelectAllRows,
  onStartPractice,
  onBack,
  theme = 'light',
}) => {
  const isDark = theme === 'dark' || theme === 'lab';

  const rows = [
    {
      id: 'top' as KeyboardRowId,
      name: 'TOP ROW',
      keys: ROW_TOP_KEYS,
      description: 'Reach upward drills for pinky, ring, middle, and index fingers.',
    },
    {
      id: 'home' as KeyboardRowId,
      name: 'HOME ROW',
      keys: ROW_HOME_KEYS,
      description: 'The foundation of touch typing (ASDF JKL;) where fingers always rest.',
    },
    {
      id: 'bottom' as KeyboardRowId,
      name: 'BOTTOM ROW',
      keys: ROW_BOTTOM_KEYS,
      description: 'Downward curl drills for index, middle, ring, and pinky fingers.',
    },
  ];

  const isValid = selectedRows.length > 0;

  return (
    <div
      id="row-config-screen"
      className="min-h-screen w-full flex flex-col items-center justify-between p-6 sm:p-10 relative overflow-hidden"
    >
      {/* Top Navigation */}
      <div className="w-full max-w-5xl mx-auto flex items-center justify-between z-10">
        <button
          id="btn-back-from-row-config"
          onClick={onBack}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0F1116] hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-semibold transition-all cursor-pointer shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Change Mode</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={onSelectAllRows}
            className="text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:underline cursor-pointer"
          >
            Select All Rows
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="w-full max-w-4xl mx-auto my-auto py-8 flex flex-col items-center text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 mb-2 block">
            Mode 1 — Row Selection
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-3">
            Choose keyboard rows to practice
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-lg mx-auto">
            Select one row, any combination of two rows, or all three rows. The typing generator will exclusively generate patterns for your selected rows.
          </p>
        </motion.div>

        {/* Visual Row Selector Cards (Interactive Visual Keyboard Rows) */}
        <div className="flex flex-col gap-4 w-full max-w-3xl mb-10">
          {rows.map((rowItem) => {
            const isSelected = selectedRows.includes(rowItem.id);

            return (
              <motion.div
                key={rowItem.id}
                id={`row-card-${rowItem.id}`}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onToggleRow(rowItem.id)}
                className={`p-5 sm:p-6 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col sm:flex-row items-center justify-between gap-4 text-left ${
                  isSelected
                    ? isDark
                      ? 'bg-cyan-500/10 border-cyan-500/40 shadow-[0_4px_25px_rgba(6,182,212,0.15)]'
                      : 'bg-blue-50/70 border-blue-600 shadow-[0_4px_16px_rgba(37,99,235,0.12)]'
                    : isDark
                    ? 'bg-[#0F1116] border-slate-800 opacity-60 hover:opacity-90'
                    : 'bg-white border-slate-200/90 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  {/* Status Indicator (✓ or ○) */}
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      isSelected
                        ? isDark
                          ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(6,182,212,0.5)]'
                          : 'bg-blue-600 text-white shadow-md'
                        : 'border-2 border-slate-300 dark:border-slate-700 text-slate-400'
                    }`}
                  >
                    {isSelected ? <Check className="w-5 h-5 stroke-[3]" /> : <Circle className="w-4 h-4 opacity-40" />}
                  </div>

                  <div>
                    <div className="flex items-center gap-2.5">
                      <h4 className="text-base font-bold text-slate-900 dark:text-white">
                        {rowItem.name}
                      </h4>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                          isSelected
                            ? isDark
                              ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                              : 'bg-blue-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                        }`}
                      >
                        {isSelected ? 'ACTIVE' : 'OFF'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {rowItem.description}
                    </p>
                  </div>
                </div>

                {/* Visual Row Keycap Strip */}
                <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto py-1">
                  {rowItem.keys.map((k) => (
                    <div
                      key={k}
                      className={`w-7 h-8 sm:w-8 sm:h-9 rounded-lg border flex items-center justify-center font-mono text-xs sm:text-sm font-semibold transition-all ${
                        isSelected
                          ? isDark
                            ? 'bg-cyan-500 text-slate-950 font-bold border-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.4)]'
                            : 'bg-white text-blue-700 border-blue-300 shadow-sm'
                          : isDark
                          ? 'bg-slate-800 text-slate-500 border-slate-700'
                          : 'bg-slate-100 text-slate-400 border-slate-200'
                      }`}
                    >
                      {k}
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Start Practice Action */}
        <div className="flex flex-col items-center gap-3">
          <button
            id="btn-start-row-practice"
            disabled={!isValid}
            onClick={onStartPractice}
            className={`flex items-center gap-2.5 px-8 py-4 rounded-2xl font-bold text-base transition-all duration-200 cursor-pointer ${
              isValid
                ? isDark
                  ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:scale-[1.02] active:scale-[0.98]'
                  : 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_10px_25px_rgba(37,99,235,0.35)] hover:scale-[1.02] active:scale-[0.98]'
                : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
            }`}
          >
            <span>START PRACTICE</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          {!isValid && (
            <p className="text-xs text-rose-500 font-medium">
              Please select at least one row to start practicing.
            </p>
          )}
        </div>
      </main>

      <div />
    </div>
  );
};
