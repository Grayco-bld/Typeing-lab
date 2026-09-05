import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles, Type, FileText, Repeat } from 'lucide-react';
import { breakCustomLineIntoCharacters } from '../utils/typingGenerator';

interface CustomLineConfigScreenProps {
  customText: string;
  onUpdateCustomText: (text: string) => void;
  onStartPractice: () => void;
  onBack: () => void;
  theme?: 'light' | 'dark' | 'lab';
}

const PRESET_LINES = [
  {
    category: 'Pangram',
    title: 'The Quick Brown Fox',
    text: 'the quick brown fox jumps over the lazy dog',
  },
  {
    category: 'Rhythm',
    title: 'Precision & Flow',
    text: 'practice makes progress and typing precision builds speed',
  },
  {
    category: 'Classic',
    title: 'Pack My Box',
    text: 'pack my box with five dozen liquor jugs',
  },
  {
    category: 'Pangram',
    title: 'Black Quartz',
    text: 'sphinx of black quartz judge my vow',
  },
  {
    category: 'Code',
    title: 'JavaScript Drill',
    text: 'const typingSpeed = calculateWpm(keystrokes, elapsedSeconds);',
  },
];

export const CustomLineConfigScreen: React.FC<CustomLineConfigScreenProps> = ({
  customText,
  onUpdateCustomText,
  onStartPractice,
  onBack,
  theme = 'light',
}) => {
  const isDark = theme === 'dark' || theme === 'lab';
  const [inputText, setInputText] = useState<string>(customText || 'the quick brown fox jumps over the lazy dog');

  // Breakdown into sequential characters array
  const charactersArray = useMemo(() => {
    return breakCustomLineIntoCharacters(inputText);
  }, [inputText]);

  // Unique characters
  const uniqueChars = useMemo(() => {
    return Array.from(new Set(charactersArray.map((c) => c.toLowerCase()))).filter((c) => c !== ' ');
  }, [charactersArray]);

  // Words count
  const wordsCount = useMemo(() => {
    const trimmed = inputText.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }, [inputText]);

  const isValid = inputText.trim().length > 0;

  const handleApplyPreset = (presetText: string) => {
    setInputText(presetText);
    onUpdateCustomText(presetText);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setInputText(val);
    onUpdateCustomText(val);
  };

  const handleClear = () => {
    setInputText('');
    onUpdateCustomText('');
  };

  const handleStart = () => {
    if (!isValid) return;
    onUpdateCustomText(inputText);
    onStartPractice();
  };

  return (
    <div
      id="custom-line-config-screen"
      className="min-h-screen w-full flex flex-col items-center justify-between p-5 sm:p-8 relative overflow-hidden"
    >
      {/* Background ambient grid */}
      <div
        className={`absolute inset-0 pointer-events-none opacity-40 ${
          isDark
            ? 'bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px]'
            : 'bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px]'
        }`}
      />

      {/* Top Header */}
      <div className="w-full max-w-5xl mx-auto flex items-center justify-between z-10">
        <button
          id="btn-back-from-custom-line-config"
          onClick={onBack}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0F1116] hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-semibold transition-all cursor-pointer shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Change Mode</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            id="btn-clear-custom-line"
            onClick={handleClear}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-[#0F1116] hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear Text</span>
          </button>
        </div>
      </div>

      {/* Center Main Stage */}
      <main className="w-full max-w-4xl mx-auto my-auto py-6 flex flex-col items-center z-10">
        {/* Title & Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-400 text-xs font-semibold mb-3">
            <Repeat className="w-3.5 h-3.5 animate-spin-slow" />
            <span>Infinite Sequence Training</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-2">
            Write your custom line
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-lg mx-auto">
            Our simulator breaks your line into characters and streams them infinitely in the exact sequence you wrote.
          </p>
        </motion.div>

        {/* Input Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`w-full rounded-3xl p-6 sm:p-7 border shadow-xl ${
            isDark
              ? 'bg-[#0F1116]/95 border-slate-800/90 shadow-[0_20px_50px_rgba(0,0,0,0.6)]'
              : 'bg-white border-slate-200/90 shadow-[0_20px_40px_rgba(0,0,0,0.06)]'
          }`}
        >
          {/* Text Area */}
          <div className="relative">
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="custom-line-input"
                className="text-xs font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400 flex items-center gap-1.5"
              >
                <Type className="w-3.5 h-3.5 text-cyan-400" />
                <span>Custom Sentence or Phrase</span>
              </label>
              <div className="flex items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
                <span>{inputText.length} characters</span>
                <span>•</span>
                <span>{wordsCount} words</span>
                <span>•</span>
                <span>{uniqueChars.length} unique keys</span>
              </div>
            </div>

            <textarea
              id="custom-line-input"
              rows={3}
              value={inputText}
              onChange={handleInputChange}
              placeholder="Type or paste any custom line, quote, or sentence here..."
              className={`w-full p-4 rounded-2xl border font-mono text-base sm:text-lg resize-none outline-none transition-all duration-200 ${
                isDark
                  ? 'bg-slate-900/80 border-slate-800 text-white placeholder:text-slate-600 focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20'
                  : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
              }`}
            />
          </div>

          {/* Preset Suggestions */}
          <div className="mt-5">
            <div className="flex items-center gap-2 mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Or Choose a Quick Preset:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {PRESET_LINES.map((preset) => (
                <button
                  key={preset.title}
                  onClick={() => handleApplyPreset(preset.text)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                    inputText === preset.text
                      ? isDark
                        ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300'
                        : 'bg-blue-50 border-blue-400 text-blue-700'
                      : isDark
                      ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white'
                      : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900'
                  }`}
                >
                  <span className="opacity-60 mr-1.5 font-mono">[{preset.category}]</span>
                  <span>{preset.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Sequential Character Stream Preview */}
          <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <FileText className="w-3.5 h-3.5 text-emerald-400" />
                <span>Broken Character Stream (Infinite Order):</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-cyan-400 font-mono">
                <Repeat className="w-3 h-3" />
                <span>Repeats in exact sequence</span>
              </div>
            </div>

            {/* Character chips ribbon */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-thin">
              {charactersArray.slice(0, 24).map((ch, idx) => (
                <div
                  key={`preview-${idx}`}
                  className={`shrink-0 w-8 h-9 rounded-lg border flex flex-col items-center justify-center font-mono text-sm font-semibold transition-transform hover:scale-105 ${
                    ch === ' '
                      ? isDark
                        ? 'bg-slate-800/40 border-slate-700/60 text-slate-500'
                        : 'bg-slate-100 border-slate-300 text-slate-400'
                      : isDark
                      ? 'bg-slate-900 border-slate-700 text-cyan-300'
                      : 'bg-slate-50 border-slate-300 text-slate-800'
                  }`}
                >
                  <span>{ch === ' ' ? '␣' : ch}</span>
                  <span className="text-[8px] font-sans opacity-40 -mt-1">{idx + 1}</span>
                </div>
              ))}

              {/* Infinite indicator badge */}
              <div
                className={`shrink-0 px-3 py-1.5 rounded-lg border flex items-center gap-1.5 text-xs font-semibold ${
                  isDark
                    ? 'bg-fuchsia-500/10 border-fuchsia-500/30 text-fuchsia-400'
                    : 'bg-fuchsia-50 border-fuchsia-300 text-fuchsia-600'
                }`}
              >
                <span>...</span>
                <span>➔ ∞ Infinite Loop</span>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Bottom Start Practice Button */}
      <footer className="w-full max-w-5xl mx-auto flex items-center justify-between z-10 pt-4">
        <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Ready to stream {charactersArray.length} characters in infinite loop</span>
        </div>

        <button
          id="btn-start-custom-line-practice"
          onClick={handleStart}
          disabled={!isValid}
          className={`flex items-center gap-2.5 px-6 sm:px-8 py-3.5 rounded-2xl font-bold text-sm sm:text-base tracking-wide shadow-lg transition-all cursor-pointer ${
            isValid
              ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] hover:scale-[1.02] active:scale-[0.98]'
              : 'bg-slate-300 dark:bg-slate-800 text-slate-500 cursor-not-allowed opacity-50'
          }`}
        >
          <span>START INFINITE PRACTICE</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </footer>
    </div>
  );
};
