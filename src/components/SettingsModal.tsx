import React from 'react';
import { motion } from 'motion/react';
import { X, Volume2, Moon, Sun, Hand, Eye, ShieldCheck } from 'lucide-react';
import { AppSettings } from '../types';

interface SettingsModalProps {
  settings: AppSettings;
  onUpdateSettings: (newSettings: Partial<AppSettings>) => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  onUpdateSettings,
  onClose,
}) => {
  const isDark = settings.theme === 'dark' || settings.theme === 'lab';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className={`w-full max-w-md rounded-3xl p-6 border shadow-2xl relative ${
          isDark
            ? 'bg-[#0F1116] border-slate-800 text-white shadow-black/80'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-lg font-bold">Simulator Settings</h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col gap-3.5">
          {/* Sound */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0A0B0E] border border-slate-200/50 dark:border-slate-800/80">
            <div className="flex items-center gap-3">
              <Volume2 className="w-5 h-5 text-cyan-400" />
              <div>
                <p className="text-sm font-semibold">Mechanical Click Sound</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Synthesized tactile switch clicks</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.soundEnabled}
              onChange={(e) => onUpdateSettings({ soundEnabled: e.target.checked })}
              className="w-5 h-5 accent-cyan-500 rounded cursor-pointer"
            />
          </div>

          {/* Theme */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0A0B0E] border border-slate-200/50 dark:border-slate-800/80">
            <div className="flex items-center gap-3">
              {isDark ? <Moon className="w-5 h-5 text-cyan-400" /> : <Sun className="w-5 h-5 text-amber-500" />}
              <div>
                <p className="text-sm font-semibold">Color Appearance</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Sophisticated Dark vs Light</p>
              </div>
            </div>
            <button
              onClick={() => onUpdateSettings({ theme: isDark ? 'light' : 'dark' })}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold cursor-pointer"
            >
              {settings.theme.toUpperCase()}
            </button>
          </div>

          {/* Hand Visualization */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0A0B0E] border border-slate-200/50 dark:border-slate-800/80">
            <div className="flex items-center gap-3">
              <Hand className="w-5 h-5 text-cyan-400" />
              <div>
                <p className="text-sm font-semibold">Show Animated Hands</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Vector anatomical touch-typing hands</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.showHands}
              onChange={(e) => onUpdateSettings({ showHands: e.target.checked })}
              className="w-5 h-5 accent-cyan-500 rounded cursor-pointer"
            />
          </div>

          {/* Finger Trace Guide */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0A0B0E] border border-slate-200/50 dark:border-slate-800/80">
            <div className="flex items-center gap-3">
              <Eye className="w-5 h-5 text-cyan-400" />
              <div>
                <p className="text-sm font-semibold">Finger Guide Line</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Signature luminous finger reach trace</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.showFingerGuideLine}
              onChange={(e) => onUpdateSettings({ showFingerGuideLine: e.target.checked })}
              className="w-5 h-5 accent-cyan-500 rounded cursor-pointer"
            />
          </div>

          {/* Strict Mode */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0A0B0E] border border-slate-200/50 dark:border-slate-800/80">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-rose-500" />
              <div>
                <p className="text-sm font-semibold">Strict Typing</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Cannot advance until target key is typed</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.strictMode}
              onChange={(e) => onUpdateSettings({ strictMode: e.target.checked })}
              className="w-5 h-5 accent-rose-500 rounded cursor-pointer"
            />
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 font-bold text-sm shadow-[0_0_15px_rgba(6,182,212,0.3)] cursor-pointer transition-all"
          >
            Done
          </button>
        </div>
      </motion.div>
    </div>
  );
};
