import React, { useState } from 'react';
import {
  Volume2,
  VolumeX,
  Pause,
  Play,
  StopCircle,
  RotateCcw,
  Flame,
  Zap,
  Target,
  Clock,
  AlertCircle,
  ChevronRight,
  ChevronLeft,
  Activity,
  Hand,
} from 'lucide-react';
import { PracticeStats } from '../types';

interface StatisticsBarProps {
  stats: PracticeStats;
  isPaused: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onTogglePause: () => void;
  onEndSession: () => void;
  onRestartSession: () => void;
  fingerName?: string;
  theme?: 'light' | 'dark' | 'lab';
}

export const StatisticsBar: React.FC<StatisticsBarProps> = ({
  stats,
  isPaused,
  soundEnabled,
  onToggleSound,
  onTogglePause,
  onEndSession,
  onRestartSession,
  fingerName,
  theme = 'light',
}) => {
  const isDark = theme === 'dark' || theme === 'lab';
  const [isCollapsed, setIsCollapsed] = useState(false);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div
      id="practice-stats-bar"
      className={`rounded-2xl backdrop-blur-md transition-all duration-300 select-none shadow-2xl ${
        isDark
          ? 'bg-[#0F1116]/95 border border-slate-800 text-slate-300 shadow-black/80'
          : 'bg-white/95 border border-slate-200 text-slate-700 shadow-[0_10px_30px_rgba(15,23,42,0.12)]'
      } ${
        isCollapsed ? 'w-14 p-2' : 'w-48 sm:w-52 p-3.5 sm:p-4'
      }`}
    >
      {/* HUD Header Bar */}
      <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-200/60 dark:border-slate-800/80">
        {!isCollapsed ? (
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              TELEMETRY
            </span>
          </div>
        ) : (
          <div className="w-full flex justify-center">
            <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
          </div>
        )}

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          title={isCollapsed ? 'Expand telemetry dock' : 'Minimize telemetry dock'}
          className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
        >
          {isCollapsed ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* When Collapsed: Minimal Vertical Icon Stack */}
      {isCollapsed ? (
        <div className="flex flex-col items-center gap-3.5 py-1">
          {/* WPM */}
          <div className="flex flex-col items-center" title={`Speed: ${stats.wpm} WPM`}>
            <Zap className="w-3.5 h-3.5 text-cyan-400 mb-0.5" />
            <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">
              {stats.wpm}
            </span>
          </div>

          {/* Accuracy */}
          <div className="flex flex-col items-center" title={`Accuracy: ${stats.accuracy.toFixed(1)}%`}>
            <Target className="w-3.5 h-3.5 text-emerald-400 mb-0.5" />
            <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">
              {Math.round(stats.accuracy)}%
            </span>
          </div>

          {/* Time */}
          <div className="flex flex-col items-center" title={`Elapsed: ${formatTime(stats.elapsedSeconds)}`}>
            <Clock className="w-3.5 h-3.5 text-slate-400 mb-0.5" />
            <span className="font-mono text-[10px] font-semibold text-slate-500 dark:text-slate-400">
              {formatTime(stats.elapsedSeconds)}
            </span>
          </div>

          <div className="w-full h-px bg-slate-200 dark:bg-slate-800 my-1" />

          {/* Mini Control Icons */}
          <button
            onClick={onTogglePause}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-200 cursor-pointer"
            title={isPaused ? 'Resume' : 'Pause'}
          >
            {isPaused ? <Play className="w-3.5 h-3.5 text-cyan-400 fill-current" /> : <Pause className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={onToggleSound}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-200 cursor-pointer"
            title={soundEnabled ? 'Mute' : 'Unmute'}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-cyan-400" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>
        </div>
      ) : (
        /* When Expanded: Full Vertical Laboratory HUD */
        <div className="flex flex-col gap-3">
          {/* 1. SPEED / WPM MODULE */}
          <div className="flex flex-col p-2.5 rounded-xl bg-slate-100/70 dark:bg-[#0A0B0E] border border-slate-200/70 dark:border-slate-800/80">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                SPEED
              </span>
              <Zap className="w-3 h-3 text-cyan-400" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-mono text-3xl font-extrabold text-slate-900 dark:text-white leading-none">
                {stats.wpm}
              </span>
              <span className="text-[10px] font-semibold text-slate-400">WPM</span>
            </div>
          </div>

          {/* 2. ACCURACY MODULE */}
          <div className="flex flex-col p-2.5 rounded-xl bg-slate-100/70 dark:bg-[#0A0B0E] border border-slate-200/70 dark:border-slate-800/80">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                ACCURACY
              </span>
              <Target className="w-3 h-3 text-emerald-400" />
            </div>
            <div className="flex items-baseline justify-between mb-1.5">
              <span className="font-mono text-2xl font-bold text-slate-900 dark:text-white leading-none">
                {stats.accuracy.toFixed(1)}%
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                {stats.correctChars}/{stats.totalTyped}
              </span>
            </div>
            {/* Accuracy Progress Bar */}
            <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-300"
                style={{ width: `${Math.min(100, Math.max(0, stats.accuracy))}%` }}
              />
            </div>
          </div>

          {/* 3. TIME & ERRORS DUAL STRIP */}
          <div className="grid grid-cols-2 gap-2">
            {/* Time */}
            <div className="p-2 rounded-xl bg-slate-100/70 dark:bg-[#0A0B0E] border border-slate-200/70 dark:border-slate-800/80 flex flex-col">
              <div className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">
                <Clock className="w-2.5 h-2.5 text-cyan-400" />
                <span>TIME</span>
              </div>
              <span className="font-mono text-sm font-bold text-cyan-400">
                {formatTime(stats.elapsedSeconds)}
              </span>
            </div>

            {/* Errors */}
            <div className="p-2 rounded-xl bg-slate-100/70 dark:bg-[#0A0B0E] border border-slate-200/70 dark:border-slate-800/80 flex flex-col">
              <div className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">
                <AlertCircle className="w-2.5 h-2.5 text-rose-400" />
                <span>ERRORS</span>
              </div>
              <span
                className={`font-mono text-sm font-bold ${
                  stats.errors > 0 ? 'text-rose-500 font-extrabold' : 'text-slate-400'
                }`}
              >
                {stats.errors}
              </span>
            </div>
          </div>

          {/* 4. ACTIVE STREAK (if streak > 3) */}
          {stats.streak > 3 && (
            <div className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
              <div className="flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 fill-current animate-pulse text-amber-400" />
                <span>Streak</span>
              </div>
              <span className="font-mono font-extrabold text-amber-300">
                {stats.streak}x
              </span>
            </div>
          )}

          {/* 5. ACTIVE FINGER GUIDANCE */}
          {fingerName && (
            <div className="p-2.5 rounded-xl bg-cyan-500/5 dark:bg-[#0A0B0E] border border-cyan-500/20 dark:border-slate-800/80 flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                  <Hand className="w-2.5 h-2.5 text-cyan-400" />
                  <span>TARGET FINGER</span>
                </div>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              </div>
              <span className="text-xs font-bold text-cyan-400 truncate">
                {fingerName}
              </span>
            </div>
          )}

          {/* 6. CONTROL BUTTONS ROW */}
          <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800/80 flex items-center justify-between gap-1.5">
            {/* Sound Toggle */}
            <button
              id="btn-toggle-sound"
              onClick={onToggleSound}
              title={soundEnabled ? 'Mute mechanical clicks' : 'Enable mechanical clicks'}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                soundEnabled
                  ? isDark
                    ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.2)]'
                    : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700'
                  : 'bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800 border-transparent text-slate-400'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Restart Session */}
            <button
              id="btn-restart"
              onClick={onRestartSession}
              title="Restart practice run"
              className="p-2 rounded-xl border border-transparent hover:border-slate-200 dark:hover:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Pause / Resume */}
            <button
              id="btn-pause-toggle"
              onClick={onTogglePause}
              title={isPaused ? 'Resume typing' : 'Pause practice'}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                isPaused
                  ? 'bg-cyan-500 hover:bg-cyan-400 border-cyan-400 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                  : isDark
                  ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300'
                  : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700'
              }`}
            >
              {isPaused ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4" />}
            </button>

            {/* End Session */}
            <button
              id="btn-end-session"
              onClick={onEndSession}
              title="End session and see summary"
              className="p-2 rounded-xl border border-transparent hover:border-rose-500/30 hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 transition-all cursor-pointer"
            >
              <StopCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
