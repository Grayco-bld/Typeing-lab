import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Trophy, Zap, Star, Sparkles, Award } from 'lucide-react';

export interface AchievementBanner {
  id: string;
  type: 'streak' | 'stage' | 'speed' | 'perfect';
  title: string;
  subtitle: string;
  levelBadge?: string;
  scoreBonus: number;
}

interface ArcadeMascot3DProps {
  streak: number;
  stage: number;
  isComboActive: boolean;
  hasError: boolean;
  currentAchievement: AchievementBanner | null;
  wpm: number;
}

export const ArcadeMascot3D: React.FC<ArcadeMascot3DProps> = ({
  streak,
  stage,
  isComboActive,
  hasError,
  currentAchievement,
  wpm,
}) => {
  // Determine mascot emotional state and tier
  const isSuperCharged = streak >= 15;
  const isOnFire = streak >= 7;
  const isHyped = streak >= 3;

  return (
    <div className="relative flex flex-col items-center justify-center w-full max-w-xl mx-auto py-2 select-none">
      {/* 1. FLOATING 3D ACHIEVEMENT BANNER POPUP */}
      <div className="h-16 flex items-center justify-center mb-1">
        <AnimatePresence mode="wait">
          {currentAchievement ? (
            <motion.div
              key={currentAchievement.id}
              initial={{ opacity: 0, y: -25, scale: 0.7, rotateX: -60 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, y: -15, scale: 0.8, rotateX: 45 }}
              transition={{ type: 'spring', stiffness: 450, damping: 24 }}
              className="relative z-30 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500/25 via-purple-500/25 to-cyan-500/25 border-2 border-amber-400/60 backdrop-blur-xl shadow-[0_0_35px_rgba(245,158,11,0.4)] flex items-center gap-3.5"
            >
              {/* 3D Spinning Medal / Badge */}
              <motion.div
                animate={{ rotateY: [0, 360] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-yellow-200 p-0.5 shadow-lg flex items-center justify-center text-slate-950 font-black"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {currentAchievement.type === 'stage' && <Trophy className="w-6 h-6 text-amber-900" />}
                {currentAchievement.type === 'streak' && <Flame className="w-6 h-6 text-orange-900" />}
                {currentAchievement.type === 'speed' && <Zap className="w-6 h-6 text-yellow-950" />}
                {currentAchievement.type === 'perfect' && <Star className="w-6 h-6 text-amber-900" />}
              </motion.div>

              {/* Banner Text */}
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black tracking-wider uppercase text-amber-400 font-mono flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 animate-spin text-amber-300" />
                    {currentAchievement.title}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-400/40">
                    +{currentAchievement.scoreBonus} PTS
                  </span>
                </div>
                <span className="text-xs font-medium text-slate-200">
                  {currentAchievement.subtitle}
                </span>
              </div>
            </motion.div>
          ) : (
            /* Idle Stage & Mascot Mood Bar */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2 text-xs font-mono text-slate-400"
            >
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/60 border border-slate-700/60">
                <Award className="w-3.5 h-3.5 text-purple-400" />
                <span className="font-bold text-slate-300">STAGE {stage}</span>
              </div>
              {streak > 0 && (
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 font-bold">
                  <Flame className="w-3.5 h-3.5 animate-bounce" />
                  <span>{streak}x COMBO</span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 2. THE 3D INTERACTIVE ROBOT MASCOT ("TYPO-BOT 3D") */}
      <div className="relative flex flex-col items-center justify-center my-1" style={{ perspective: '800px' }}>
        {/* Flame/Aura Backdrop on Combos */}
        {isOnFire && (
          <motion.div
            animate={{
              scale: isSuperCharged ? [1.15, 1.35, 1.15] : [1.05, 1.2, 1.05],
              opacity: isSuperCharged ? [0.65, 0.85, 0.65] : [0.35, 0.55, 0.35],
            }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            className={`absolute -inset-4 rounded-full blur-2xl pointer-events-none ${
              isSuperCharged
                ? 'bg-gradient-to-t from-orange-600 via-amber-400 to-cyan-400'
                : 'bg-gradient-to-t from-orange-500 to-amber-400'
            }`}
          />
        )}

        {/* Mascot Body Container with Floating Physics */}
        <motion.div
          animate={
            hasError
              ? {
                  x: [-8, 8, -6, 6, -3, 3, 0],
                  rotateZ: [-6, 6, -4, 4, 0],
                  scale: 0.95,
                }
              : isSuperCharged
              ? {
                  y: [-12, 4, -12],
                  rotateZ: [-2, 2, -2],
                  rotateY: [-10, 10, -10],
                  scale: [1.05, 1.1, 1.05],
                }
              : isHyped
              ? {
                  y: [-8, 2, -8],
                  rotateZ: [-1, 1, -1],
                }
              : {
                  y: [-5, 3, -5],
                }
          }
          transition={{
            duration: isSuperCharged ? 1.4 : 2.2,
            repeat: hasError ? 0 : Infinity,
            ease: 'easeInOut',
          }}
          className="relative flex flex-col items-center cursor-pointer"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Cyber Crown / Flame on High Streak */}
          {isSuperCharged && (
            <motion.div
              initial={{ scale: 0, y: 10 }}
              animate={{ scale: 1, y: -18 }}
              className="absolute z-20 flex items-center justify-center text-amber-300"
            >
              <span className="text-xl filter drop-shadow-[0_0_8px_rgba(245,158,11,0.8)] animate-pulse">
                👑
              </span>
            </motion.div>
          )}

          {/* Robot Head (3D Metallic Rounded Cube) */}
          <div
            className={`relative w-20 h-16 sm:w-24 sm:h-18 rounded-2xl p-1.5 border-2 transition-all duration-300 shadow-2xl flex flex-col items-center justify-between ${
              hasError
                ? 'bg-rose-950 border-rose-500 shadow-rose-900/50'
                : isSuperCharged
                ? 'bg-gradient-to-b from-slate-900 via-amber-950/40 to-slate-900 border-amber-400 shadow-[0_0_25px_rgba(245,158,11,0.5)]'
                : isOnFire
                ? 'bg-gradient-to-b from-slate-900 via-slate-800 to-slate-950 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)]'
                : 'bg-gradient-to-b from-slate-900 to-slate-950 border-slate-700 shadow-black/80'
            }`}
          >
            {/* Top Antenna / Signal Indicator */}
            <div className="absolute -top-3 flex flex-col items-center">
              <span
                className={`w-2 h-2 rounded-full transition-all ${
                  hasError
                    ? 'bg-rose-500 animate-ping'
                    : isSuperCharged
                    ? 'bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.9)] animate-pulse'
                    : 'bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]'
                }`}
              />
              <span className="w-0.5 h-1.5 bg-slate-600" />
            </div>

            {/* Glowing Digital Visor / Eyes */}
            <div className="w-full h-8 sm:h-9 rounded-xl bg-black/90 border border-slate-800 flex items-center justify-around px-2.5 overflow-hidden relative">
              {/* Visor scanlines effect */}
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.5)_51%)] bg-[length:100%_4px] pointer-events-none opacity-40" />

              {/* Eyes Expression */}
              {hasError ? (
                // Dizzy / X eyes on error
                <div className="w-full flex justify-around text-rose-500 font-mono font-black text-xs">
                  <span>&gt;_&lt;</span>
                </div>
              ) : isSuperCharged ? (
                // Flaming cool eyes
                <div className="w-full flex justify-around items-center">
                  <span className="w-3.5 h-3.5 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,1)] flex items-center justify-center text-[9px] text-black font-black animate-pulse">
                    ★
                  </span>
                  <span className="w-3.5 h-3.5 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,1)] flex items-center justify-center text-[9px] text-black font-black animate-pulse">
                    ★
                  </span>
                </div>
              ) : isOnFire ? (
                // Confident happy eyes
                <div className="w-full flex justify-around items-center">
                  <span className="w-4 h-2 rounded-t-full border-t-2 border-cyan-300 shadow-[0_0_6px_rgba(6,182,212,0.8)]" />
                  <span className="w-4 h-2 rounded-t-full border-t-2 border-cyan-300 shadow-[0_0_6px_rgba(6,182,212,0.8)]" />
                </div>
              ) : (
                // Normal blinking circular cyan eyes
                <div className="w-full flex justify-around items-center">
                  <motion.span
                    animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
                    transition={{ duration: 3.5, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
                    className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.9)]"
                  />
                  <motion.span
                    animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
                    transition={{ duration: 3.5, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
                    className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.9)]"
                  />
                </div>
              )}
            </div>

            {/* Mouth / Smile Bar */}
            <div className="flex items-center justify-center w-full pb-0.5">
              {hasError ? (
                <span className="w-4 h-0.5 bg-rose-500 rounded-full" />
              ) : isOnFire ? (
                <span className="w-5 h-1.5 border-b-2 border-cyan-400 rounded-b-full shadow-[0_0_4px_rgba(6,182,212,0.6)]" />
              ) : (
                <span className="w-3 h-0.5 bg-slate-600 rounded-full" />
              )}
            </div>
          </div>

          {/* Floating Hands (hovering at sides) */}
          <div className="w-28 sm:w-34 flex items-center justify-between -mt-3 pointer-events-none">
            <motion.div
              animate={{ y: [0, -3, 0], rotate: [-5, 5, -5] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-slate-800 border border-slate-600 shadow-md flex items-center justify-center"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            </motion.div>
            <motion.div
              animate={{ y: [0, 3, 0], rotate: [5, -5, 5] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-slate-800 border border-slate-600 shadow-md flex items-center justify-center"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            </motion.div>
          </div>

          {/* Hover Propulsion Glow Shadow */}
          <motion.div
            animate={{ scaleX: [0.7, 1, 0.7], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-14 h-2 rounded-full bg-cyan-500/40 blur-sm mt-1"
          />
        </motion.div>
      </div>
    </div>
  );
};
