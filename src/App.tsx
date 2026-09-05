/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PracticeMode,
  AppView,
  KeyboardRowId,
  KeyDef,
  PracticeStats,
  AppSettings,
} from './types';
import { ROW_TOP_KEYS, ROW_HOME_KEYS, ROW_BOTTOM_KEYS, ALL_PRACTICE_KEYS } from './utils/keyboardLayout';
import { ModeSelection } from './components/ModeSelection';
import { RowConfigScreen } from './components/RowConfigScreen';
import { CustomKeyConfigScreen } from './components/CustomKeyConfigScreen';
import { CustomLineConfigScreen } from './components/CustomLineConfigScreen';
import { PracticeScreen } from './components/PracticeScreen';
import { ArcadeGameScreen } from './components/ArcadeGameScreen';
import { SessionSummary } from './components/SessionSummary';
import { SettingsModal } from './components/SettingsModal';

export default function App() {
  // Navigation & Mode States
  const [currentView, setCurrentView] = useState<AppView>('mode-select');
  const [practiceMode, setPracticeMode] = useState<PracticeMode>('row');

  // Mode Configuration Data
  const [selectedRows, setSelectedRows] = useState<KeyboardRowId[]>(['home']);
  const [selectedKeys, setSelectedKeys] = useState<string[]>(['A', 'S', 'D', 'F', 'J', 'K', 'L', ';']);
  const [customLineText, setCustomLineText] = useState<string>('the quick brown fox jumps over the lazy dog');

  // Settings & Theme
  const [settings, setSettings] = useState<AppSettings>({
    soundEnabled: true,
    theme: 'dark',
    showHands: true,
    showFingerGuideLine: true,
    strictMode: true,
  });
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Final Session Summary Data
  const [finalStats, setFinalStats] = useState<PracticeStats | null>(null);

  // Sync document dark class for Tailwind
  useEffect(() => {
    if (settings.theme === 'dark' || settings.theme === 'lab') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.theme]);

  // Handle Mode Selection click
  const handleSelectMode = (mode: PracticeMode) => {
    setPracticeMode(mode);
    if (mode === 'row') {
      setCurrentView('row-config');
    } else if (mode === 'custom') {
      setCurrentView('custom-config');
    } else if (mode === 'custom-line') {
      setCurrentView('custom-line-config');
    } else {
      // Full keyboard mode starts immediately!
      setCurrentView('practice');
    }
  };

  // Row selection toggling
  const handleToggleRow = (row: KeyboardRowId) => {
    setSelectedRows((prev) => {
      if (prev.includes(row)) {
        return prev.filter((r) => r !== row);
      } else {
        return [...prev, row];
      }
    });
  };

  const handleSelectAllRows = () => {
    setSelectedRows(['top', 'home', 'bottom']);
  };

  // Custom Key selection toggling
  const handleToggleCustomKey = (key: KeyDef) => {
    const codeUpper = key.code.toUpperCase();
    setSelectedKeys((prev) => {
      if (prev.includes(codeUpper)) {
        return prev.filter((k) => k !== codeUpper);
      } else {
        return [...prev, codeUpper];
      }
    });
  };

  const handleClearAllCustomKeys = () => {
    setSelectedKeys([]);
  };

  const handleSelectAllCustomKeys = () => {
    setSelectedKeys([...ALL_PRACTICE_KEYS]);
  };

  const handleSelectPresetCustomKeys = (presetKeys: string[]) => {
    setSelectedKeys([...presetKeys]);
  };

  // Update Settings
  const handleUpdateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  // Session Lifecycle
  const handleEndSessionWithStats = (stats: PracticeStats) => {
    setFinalStats(stats);
    setCurrentView('summary');
  };

  const handlePracticeAgain = () => {
    setFinalStats(null);
    setCurrentView('practice');
  };

  const handleChangeMode = () => {
    setFinalStats(null);
    setCurrentView('mode-select');
  };

  return (
    <div
      id="typelab-app"
      className={`min-h-screen w-full transition-colors duration-300 font-sans selection:bg-cyan-500/30 selection:text-white ${
        settings.theme === 'dark' || settings.theme === 'lab'
          ? 'bg-[#0A0B0E] text-slate-300'
          : 'bg-slate-50 text-slate-900'
      }`}
    >
      <AnimatePresence mode="wait">
        {/* VIEW 1: MODE SELECTION */}
        {currentView === 'mode-select' && (
          <motion.div
            key="mode-select-view"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            <ModeSelection
              onSelectMode={handleSelectMode}
              theme={settings.theme}
              onToggleTheme={() =>
                handleUpdateSettings({
                  theme: settings.theme === 'light' ? 'dark' : 'light',
                })
              }
              soundEnabled={settings.soundEnabled}
              onToggleSound={() =>
                handleUpdateSettings({ soundEnabled: !settings.soundEnabled })
              }
            />
          </motion.div>
        )}

        {/* VIEW 2: ROW CONFIGURATION */}
        {currentView === 'row-config' && (
          <motion.div
            key="row-config-view"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            <RowConfigScreen
              selectedRows={selectedRows}
              onToggleRow={handleToggleRow}
              onSelectAllRows={handleSelectAllRows}
              onStartPractice={() => setCurrentView('practice')}
              onBack={() => setCurrentView('mode-select')}
              theme={settings.theme}
            />
          </motion.div>
        )}

        {/* VIEW 3: CUSTOM KEY CONFIGURATION */}
        {currentView === 'custom-config' && (
          <motion.div
            key="custom-config-view"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            <CustomKeyConfigScreen
              selectedKeys={selectedKeys}
              onToggleKey={handleToggleCustomKey}
              onClearAll={handleClearAllCustomKeys}
              onSelectAll={handleSelectAllCustomKeys}
              onSelectPreset={handleSelectPresetCustomKeys}
              onStartPractice={() => setCurrentView('practice')}
              onBack={() => setCurrentView('mode-select')}
              theme={settings.theme}
            />
          </motion.div>
        )}

        {/* VIEW 3.5: CUSTOM LINE CONFIGURATION */}
        {currentView === 'custom-line-config' && (
          <motion.div
            key="custom-line-config-view"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            <CustomLineConfigScreen
              customText={customLineText}
              onUpdateCustomText={setCustomLineText}
              onStartPractice={() => setCurrentView('practice')}
              onBack={() => setCurrentView('mode-select')}
              theme={settings.theme}
            />
          </motion.div>
        )}

        {/* VIEW 4: MAIN INTERACTIVE PRACTICE SIMULATOR */}
        {currentView === 'practice' && (
          <motion.div
            key="practice-view"
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.3 }}
            className="w-full"
          >
            <PracticeScreen
              mode={practiceMode}
              selectedRows={selectedRows}
              selectedKeys={selectedKeys}
              customLineText={customLineText}
              settings={settings}
              onUpdateSettings={handleUpdateSettings}
              onOpenSettings={() => setIsSettingsOpen(true)}
              onChangeMode={() => setCurrentView('mode-select')}
              onOpenGameMode={() => setCurrentView('game-mode')}
              onEndSessionWithStats={handleEndSessionWithStats}
            />
          </motion.div>
        )}

        {/* VIEW 5: 3D ARCADE GAME MODE SCREEN */}
        {currentView === 'game-mode' && (
          <motion.div
            key="arcade-game-view"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            <ArcadeGameScreen
              mode={practiceMode}
              selectedRows={selectedRows}
              selectedKeys={selectedKeys}
              customLineText={customLineText}
              settings={settings}
              onExit={() => setCurrentView('practice')}
              onUpdateSettings={handleUpdateSettings}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* SESSION SUMMARY MODAL */}
      <AnimatePresence>
        {currentView === 'summary' && finalStats && (
          <SessionSummary
            stats={finalStats}
            mode={practiceMode}
            onPracticeAgain={handlePracticeAgain}
            onChangeMode={handleChangeMode}
            onBackToHome={handleChangeMode}
            theme={settings.theme}
          />
        )}
      </AnimatePresence>

      {/* SETTINGS MODAL */}
      <AnimatePresence>
        {isSettingsOpen && (
          <SettingsModal
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            onClose={() => setIsSettingsOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
