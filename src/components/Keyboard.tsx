import React from 'react';
import { KeyDef, KeyboardRowId, PracticeMode } from '../types';
import { KEYBOARD_LAYOUT } from '../utils/keyboardLayout';

interface KeyboardProps {
  // Practice states
  activeKeyDef?: KeyDef;
  pressedKeyCode?: string | null;
  errorKeyCode?: string | null;
  // Mode filtering
  mode?: PracticeMode;
  selectedRows?: KeyboardRowId[];
  selectedKeys?: string[]; // uppercase codes/letters e.g. ['A', 'S']
  // Interactive clicking
  onKeyClick?: (key: KeyDef) => void;
  isConfigMode?: boolean; // in config mode, clicking toggles selection
  theme?: 'light' | 'dark' | 'lab';
}

export const Keyboard: React.FC<KeyboardProps> = ({
  activeKeyDef,
  pressedKeyCode,
  errorKeyCode,
  mode = 'full',
  selectedRows = ['top', 'home', 'bottom'],
  selectedKeys = [],
  onKeyClick,
  isConfigMode = false,
  theme = 'light',
}) => {
  const isDark = theme === 'dark' || theme === 'lab';

  // Helper to determine key highlight and active states
  const getKeyStatus = (key: KeyDef) => {
    const keyUpper = key.code.toUpperCase();
    const isTarget = activeKeyDef?.code.toUpperCase() === keyUpper;
    const isPressed = pressedKeyCode?.toUpperCase() === keyUpper;
    const isError = errorKeyCode?.toUpperCase() === keyUpper;

    // Filter status for practice modes
    let isKeyAllowed = true;
    if (mode === 'row' && !key.isSpecial) {
      isKeyAllowed = selectedRows.includes(key.row);
    } else if (mode === 'custom' && !key.isSpecial) {
      isKeyAllowed = selectedKeys.includes(keyUpper);
    }

    const isSelectedInConfig = isConfigMode && selectedKeys.includes(keyUpper);

    return {
      isTarget,
      isPressed,
      isError,
      isKeyAllowed,
      isSelectedInConfig,
    };
  };

  return (
    <div
      id="physical-keyboard"
      className={`relative w-full max-w-[980px] mx-auto p-3 sm:p-4 rounded-3xl transition-all duration-300 select-none ${
        isDark
          ? 'bg-[#1A1D24] border border-white/5 shadow-[0_25px_60px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(255,255,255,0.06)]'
          : 'bg-white/95 border border-slate-200/90 shadow-[0_20px_45px_rgba(15,23,42,0.08),0_4px_12px_rgba(15,23,42,0.04),inset_0_1px_2px_rgba(255,255,255,0.8)]'
      }`}
    >
      {/* Keyboard Case Bevel & Recess */}
      <div
        className={`p-2 sm:p-2.5 rounded-2xl flex flex-col gap-1.5 sm:gap-2 ${
          isDark
            ? 'bg-[#0F1116] shadow-[inset_0_3px_6px_rgba(0,0,0,0.6)]'
            : 'bg-slate-100/80 shadow-[inset_0_2px_5px_rgba(15,23,42,0.06)]'
        }`}
      >
        {KEYBOARD_LAYOUT.map((row, rowIndex) => (
          <div
            key={`row-${rowIndex}`}
            className="flex items-center justify-center gap-1 sm:gap-1.5 w-full"
          >
            {row.map((key) => {
              const { isTarget, isPressed, isError, isKeyAllowed, isSelectedInConfig } = getKeyStatus(key);

              // Calculate width flex grow based on unit width
              // 1 unit = flex-1, space = flex-[6.2]
              const flexStyle = {
                flexGrow: key.widthUnits,
                flexBasis: `${key.widthUnits * 36}px`,
                minWidth: key.widthUnits > 1 ? `${key.widthUnits * 28}px` : '24px',
              };

              // Physical key styling
              let keyBg = '';
              let keyText = '';
              let keyBorder = '';
              let keyShadow = '';

              if (isError) {
                // Red error feedback
                keyBg = isDark ? 'bg-rose-600' : 'bg-rose-500';
                keyText = 'text-white font-bold';
                keyBorder = 'border-rose-700';
                keyShadow = 'shadow-[0_0_12px_rgba(244,63,94,0.6)]';
              } else if (isTarget) {
                // Active Target Key — prominent cyan in Sophisticated Dark
                keyBg = isDark ? 'bg-cyan-500' : 'bg-blue-600';
                keyText = 'text-white font-extrabold';
                keyBorder = isDark ? 'border-b-4 border-cyan-700' : 'border-blue-700';
                keyShadow = isDark
                  ? 'shadow-[0_0_22px_rgba(6,182,212,0.6)] translate-y-0.5'
                  : 'shadow-[0_0_16px_rgba(37,99,235,0.55),0_4px_8px_rgba(37,99,235,0.3)] scale-[1.03]';
              } else if (isSelectedInConfig) {
                // Selected in Custom Config
                keyBg = isDark ? 'bg-cyan-500/20' : 'bg-emerald-500';
                keyText = isDark ? 'text-cyan-300 font-bold' : 'text-white font-bold';
                keyBorder = isDark ? 'border border-cyan-500/60' : 'border-emerald-700';
                keyShadow = isDark
                  ? 'shadow-[0_0_15px_rgba(6,182,212,0.35)] -translate-y-0.5'
                  : 'shadow-[0_0_12px_rgba(16,185,129,0.4)] -translate-y-0.5';
              } else if (isPressed) {
                // Pressed state
                keyBg = isDark ? 'bg-slate-700' : 'bg-slate-200';
                keyText = isDark ? 'text-white' : 'text-slate-900';
                keyBorder = isDark ? 'border-b border-slate-950' : 'border-slate-300';
                keyShadow = 'shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] translate-y-0.5';
              } else if (!isKeyAllowed && !isConfigMode) {
                // Dimmed key in practice mode
                keyBg = isDark ? 'bg-[#0F1116]/50' : 'bg-slate-100/50';
                keyText = isDark ? 'text-slate-650' : 'text-slate-300';
                keyBorder = isDark ? 'border-b border-slate-900/30' : 'border-slate-200/50';
                keyShadow = 'shadow-none';
              } else {
                // Normal standard key
                keyBg = isDark
                  ? key.isSpecial
                    ? 'bg-slate-850 hover:bg-slate-800'
                    : 'bg-slate-800 hover:bg-slate-750'
                  : key.isSpecial
                  ? 'bg-slate-100 hover:bg-slate-150'
                  : 'bg-white hover:bg-slate-50';
                keyText = isDark
                  ? key.isSpecial
                    ? 'text-slate-400'
                    : 'text-slate-200'
                  : key.isSpecial
                  ? 'text-slate-500'
                  : 'text-slate-800';
                keyBorder = isDark ? 'border-b-2 border-slate-900' : 'border-slate-200/90';
                keyShadow = isDark
                  ? 'shadow-[0_2px_0px_#0A0B0E,0_3px_5px_rgba(0,0,0,0.5)]'
                  : 'shadow-[0_2px_0px_#cbd5e1,0_3px_5px_rgba(15,23,42,0.04)]';
              }

              return (
                <button
                  key={key.id}
                  id={`key-${key.code === ' ' ? 'space' : key.code.toLowerCase()}`}
                  style={flexStyle}
                  onClick={() => onKeyClick?.(key)}
                  className={`relative group h-10 sm:h-12 md:h-13 rounded-lg sm:rounded-xl border transition-all duration-100 flex flex-col items-center justify-center cursor-pointer active:translate-y-0.5 ${keyBg} ${keyText} ${keyBorder} ${keyShadow} ${
                    isError ? 'animate-bounce' : ''
                  }`}
                  aria-label={key.display}
                >
                  {/* Keycap label */}
                  <span
                    className={`font-mono text-xs sm:text-sm md:text-base tracking-tight leading-none ${
                      key.isSpecial ? 'text-[10px] sm:text-xs font-sans uppercase' : 'font-medium'
                    }`}
                  >
                    {key.display}
                  </span>

                  {/* Tactile indicator bar on F and J home keys */}
                  {key.subLabel === '—' && !isTarget && !isError && (
                    <span
                      className={`absolute bottom-1 w-2.5 sm:w-3 h-0.5 rounded-full ${
                        isDark ? 'bg-slate-500' : 'bg-slate-400'
                      }`}
                    />
                  )}

                  {/* Finger color cue indicator dot in config or practice */}
                  {isTarget && (
                    <span className="absolute -top-1 w-2 h-2 rounded-full bg-blue-300 animate-ping" />
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
