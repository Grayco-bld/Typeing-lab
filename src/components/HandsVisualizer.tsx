import React, { useMemo } from 'react';
import { FingerId, KeyDef } from '../types';
import { FINGER_HOME_COORDS } from '../utils/keyboardLayout';

interface HandsVisualizerProps {
  activeKey?: KeyDef;
  activeFinger?: FingerId;
  isKeyPressed?: boolean;
  theme?: 'light' | 'dark' | 'lab';
}

/**
 * HandsVisualizer: Vector-based hands positioned over the keyboard.
 * Directly inspired by the reference image with clean ergonomic outline,
 * resting fingers on home row, dynamic finger reach to target key,
 * and vivid signature accent trace connecting the active finger to the key.
 */
export const HandsVisualizer: React.FC<HandsVisualizerProps> = ({
  activeKey,
  activeFinger,
  isKeyPressed = false,
  theme = 'light',
}) => {
  // SVG coordinate space: 1000 width x 560 height
  // The keyboard occupies approximately (x: 40 to 960, y: 30 to 350)
  // Hands rest from y: 180 down to y: 560

  const keyToSvg = useMemo(() => {
    return (normX: number, normY: number) => {
      // Mapping normalized keyboard coords (0..1) to SVG space
      const kbLeft = 60;
      const kbRight = 940;
      const kbTop = 45;
      const kbBottom = 335;

      return {
        x: kbLeft + normX * (kbRight - kbLeft),
        y: kbTop + normY * (kbBottom - kbTop),
      };
    };
  }, []);

  // Compute fingertip target positions
  const fingerPositions = useMemo(() => {
    const defaultCoords = { ...FINGER_HOME_COORDS };
    const positions: Record<FingerId, { x: number; y: number; isActive: boolean }> = {
      'left-pinky': { ...keyToSvg(defaultCoords['left-pinky'].x, defaultCoords['left-pinky'].y), isActive: false },
      'left-ring': { ...keyToSvg(defaultCoords['left-ring'].x, defaultCoords['left-ring'].y), isActive: false },
      'left-middle': { ...keyToSvg(defaultCoords['left-middle'].x, defaultCoords['left-middle'].y), isActive: false },
      'left-index': { ...keyToSvg(defaultCoords['left-index'].x, defaultCoords['left-index'].y), isActive: false },
      'left-thumb': { ...keyToSvg(defaultCoords['left-thumb'].x, defaultCoords['left-thumb'].y), isActive: false },
      'right-thumb': { ...keyToSvg(defaultCoords['right-thumb'].x, defaultCoords['right-thumb'].y), isActive: false },
      'right-index': { ...keyToSvg(defaultCoords['right-index'].x, defaultCoords['right-index'].y), isActive: false },
      'right-middle': { ...keyToSvg(defaultCoords['right-middle'].x, defaultCoords['right-middle'].y), isActive: false },
      'right-ring': { ...keyToSvg(defaultCoords['right-ring'].x, defaultCoords['right-ring'].y), isActive: false },
      'right-pinky': { ...keyToSvg(defaultCoords['right-pinky'].x, defaultCoords['right-pinky'].y), isActive: false },
    };

    if (activeFinger && activeKey) {
      // The active finger reaches directly toward activeKey
      const targetPos = keyToSvg(activeKey.targetX, activeKey.targetY);
      positions[activeFinger] = {
        x: targetPos.x,
        y: isKeyPressed ? targetPos.y + 4 : targetPos.y,
        isActive: true,
      };
    }

    return positions;
  }, [activeKey, activeFinger, isKeyPressed, keyToSvg]);

  // Styling colors based on theme
  const isDark = theme === 'dark' || theme === 'lab';
  const handFill = isDark ? 'rgba(26, 29, 36, 0.65)' : 'rgba(255, 255, 255, 0.65)';
  const handStroke = isDark ? '#475569' : '#94a3b8';
  const accentColor = isDark ? '#06b6d4' : '#0284c7'; // Sophisticated Dark cyan
  const accentGlow = isDark ? 'rgba(6, 182, 212, 0.55)' : 'rgba(2, 132, 199, 0.35)';

  // Left hand anchor points
  const leftWristX = 175;
  const leftWristY = 560;
  const leftOuterWristX = 100;
  const leftKnuckleBaseY = 380;

  // Right hand anchor points
  const rightWristX = 825;
  const rightWristY = 560;
  const rightOuterWristX = 900;
  const rightKnuckleBaseY = 380;

  // Left hand finger tips
  const lp = fingerPositions['left-pinky'];
  const lr = fingerPositions['left-ring'];
  const lm = fingerPositions['left-middle'];
  const li = fingerPositions['left-index'];
  const lt = fingerPositions['left-thumb'];

  // Right hand finger tips
  const rt = fingerPositions['right-thumb'];
  const ri = fingerPositions['right-index'];
  const rm = fingerPositions['right-middle'];
  const rr = fingerPositions['right-ring'];
  const rp = fingerPositions['right-pinky'];

  // Helper to draw an elegant curved finger with realistic taper
  const createFingerPath = (
    baseX1: number,
    baseY1: number,
    tipX: number,
    tipY: number,
    baseX2: number,
    baseY2: number,
    tipRadius: number = 13
  ) => {
    // control points for natural curve
    const midY = (baseY1 + tipY) * 0.52;
    const cpLeftX = baseX1 + (tipX - baseX1) * 0.45;
    const cpRightX = baseX2 + (tipX - baseX2) * 0.45;

    return `M ${baseX1} ${baseY1}
      C ${cpLeftX} ${midY}, ${tipX - tipRadius} ${tipY + 15}, ${tipX - tipRadius} ${tipY}
      A ${tipRadius} ${tipRadius} 0 0 1 ${tipX + tipRadius} ${tipY}
      C ${tipX + tipRadius} ${tipY + 15}, ${cpRightX} midY, ${baseX2} ${baseY2}`;
  };

  // Helper for the dynamic spine trace line (reference image signature look)
  const createSpinePath = (wristX: number, wristY: number, tipX: number, tipY: number) => {
    const midX = wristX + (tipX - wristX) * 0.4;
    const midY = wristY + (tipY - wristY) * 0.5;
    return `M ${wristX} ${wristY} Q ${midX} ${midY}, ${tipX} ${tipY}`;
  };

  return (
    <div className="absolute -top-[4%] left-0 right-0 -bottom-[68%] pointer-events-none z-10 flex items-start justify-center overflow-visible">
      <svg
        viewBox="0 0 1000 560"
        className="w-full h-full max-w-[980px] select-none overflow-visible"
        preserveAspectRatio="xMidYMin meet"
      >
        <defs>
          {/* Subtle drop shadow for hands */}
          <filter id="handShadow" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0f172a" floodOpacity="0.07" />
          </filter>
          {/* Neon glow filter for active finger spine trace */}
          <filter id="accentGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ============================================================ */}
        {/* LEFT HAND */}
        {/* ============================================================ */}
        <g id="left-hand" filter="url(#handShadow)">
          {/* Palm base & wrist contour */}
          <path
            d={`M ${leftOuterWristX} ${leftWristY}
                C ${leftOuterWristX - 10} 480, 115 420, 140 ${leftKnuckleBaseY}
                L 395 ${leftKnuckleBaseY}
                C 385 430, 360 480, ${leftWristX + 110} ${leftWristY}
                Z`}
            fill={handFill}
            stroke={handStroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
            className="transition-all duration-300"
          />

          {/* Left Pinky */}
          <path
            id="finger-left-pinky"
            d={createFingerPath(140, leftKnuckleBaseY, lp.x, lp.y, 185, leftKnuckleBaseY, 12)}
            fill={handFill}
            stroke={lp.isActive ? accentColor : handStroke}
            strokeWidth={lp.isActive ? '3' : '2.2'}
            className="transition-all duration-150 ease-out"
          />

          {/* Left Ring */}
          <path
            id="finger-left-ring"
            d={createFingerPath(195, leftKnuckleBaseY, lr.x, lr.y, 250, leftKnuckleBaseY, 13)}
            fill={handFill}
            stroke={lr.isActive ? accentColor : handStroke}
            strokeWidth={lr.isActive ? '3' : '2.2'}
            className="transition-all duration-150 ease-out"
          />

          {/* Left Middle */}
          <path
            id="finger-left-middle"
            d={createFingerPath(260, leftKnuckleBaseY, lm.x, lm.y, 315, leftKnuckleBaseY, 13.5)}
            fill={handFill}
            stroke={lm.isActive ? accentColor : handStroke}
            strokeWidth={lm.isActive ? '3' : '2.2'}
            className="transition-all duration-150 ease-out"
          />

          {/* Left Index */}
          <path
            id="finger-left-index"
            d={createFingerPath(325, leftKnuckleBaseY, li.x, li.y, 380, leftKnuckleBaseY, 13)}
            fill={handFill}
            stroke={li.isActive ? accentColor : handStroke}
            strokeWidth={li.isActive ? '3' : '2.2'}
            className="transition-all duration-150 ease-out"
          />

          {/* Left Thumb */}
          <path
            id="finger-left-thumb"
            d={`M 365 410
                C 390 410, ${lt.x - 12} ${lt.y + 20}, ${lt.x - 12} ${lt.y}
                A 12 12 0 0 1 ${lt.x + 12} ${lt.y}
                C ${lt.x + 12} ${lt.y + 20}, 395 440, 360 460
                Z`}
            fill={handFill}
            stroke={lt.isActive ? accentColor : handStroke}
            strokeWidth={lt.isActive ? '3' : '2.2'}
            className="transition-all duration-150 ease-out"
          />

          {/* Left Hand Palm Crease / Metacarpal contour lines for realistic depth */}
          <path
            d="M 170 430 Q 230 460, 330 435"
            fill="none"
            stroke={handStroke}
            strokeWidth="1.2"
            strokeOpacity="0.4"
          />
          <path
            d="M 230 460 Q 280 500, 320 530"
            fill="none"
            stroke={handStroke}
            strokeWidth="1.2"
            strokeOpacity="0.3"
          />
        </g>

        {/* ============================================================ */}
        {/* RIGHT HAND */}
        {/* ============================================================ */}
        <g id="right-hand" filter="url(#handShadow)">
          {/* Palm base & wrist contour */}
          <path
            d={`M ${rightOuterWristX} ${rightWristY}
                C ${rightOuterWristX + 10} 480, 885 420, 860 ${rightKnuckleBaseY}
                L 605 ${rightKnuckleBaseY}
                C 615 430, 640 480, ${rightWristX - 110} ${rightWristY}
                Z`}
            fill={handFill}
            stroke={handStroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
            className="transition-all duration-300"
          />

          {/* Right Thumb */}
          <path
            id="finger-right-thumb"
            d={`M 635 410
                C 610 410, ${rt.x - 12} ${rt.y + 20}, ${rt.x - 12} ${rt.y}
                A 12 12 0 0 1 ${rt.x + 12} ${rt.y}
                C ${rt.x + 12} ${rt.y + 20}, 605 440, 640 460
                Z`}
            fill={handFill}
            stroke={rt.isActive ? accentColor : handStroke}
            strokeWidth={rt.isActive ? '3' : '2.2'}
            className="transition-all duration-150 ease-out"
          />

          {/* Right Index */}
          <path
            id="finger-right-index"
            d={createFingerPath(620, rightKnuckleBaseY, ri.x, ri.y, 675, rightKnuckleBaseY, 13)}
            fill={handFill}
            stroke={ri.isActive ? accentColor : handStroke}
            strokeWidth={ri.isActive ? '3' : '2.2'}
            className="transition-all duration-150 ease-out"
          />

          {/* Right Middle */}
          <path
            id="finger-right-middle"
            d={createFingerPath(685, rightKnuckleBaseY, rm.x, rm.y, 740, rightKnuckleBaseY, 13.5)}
            fill={handFill}
            stroke={rm.isActive ? accentColor : handStroke}
            strokeWidth={rm.isActive ? '3' : '2.2'}
            className="transition-all duration-150 ease-out"
          />

          {/* Right Ring */}
          <path
            id="finger-right-ring"
            d={createFingerPath(750, rightKnuckleBaseY, rr.x, rr.y, 805, rightKnuckleBaseY, 13)}
            fill={handFill}
            stroke={rr.isActive ? accentColor : handStroke}
            strokeWidth={rr.isActive ? '3' : '2.2'}
            className="transition-all duration-150 ease-out"
          />

          {/* Right Pinky */}
          <path
            id="finger-right-pinky"
            d={createFingerPath(815, rightKnuckleBaseY, rp.x, rp.y, 860, rightKnuckleBaseY, 12)}
            fill={handFill}
            stroke={rp.isActive ? accentColor : handStroke}
            strokeWidth={rp.isActive ? '3' : '2.2'}
            className="transition-all duration-150 ease-out"
          />

          {/* Right Hand Palm Creases */}
          <path
            d="M 830 430 Q 770 460, 670 435"
            fill="none"
            stroke={handStroke}
            strokeWidth="1.2"
            strokeOpacity="0.4"
          />
          <path
            d="M 770 460 Q 720 500, 680 530"
            fill="none"
            stroke={handStroke}
            strokeWidth="1.2"
            strokeOpacity="0.3"
          />
        </g>

        {/* ============================================================ */}
        {/* SIGNATURE ACTIVE FINGER GUIDE TRACE (Directly from reference) */}
        {/* ============================================================ */}
        {activeFinger && activeKey && (
          <g id="active-finger-guide" filter="url(#accentGlow)">
            {/* Left Hand active spine trace */}
            {activeFinger.startsWith('left') && (
              <>
                <path
                  d={createSpinePath(
                    activeFinger === 'left-pinky' ? 145 : activeFinger === 'left-ring' ? 180 : activeFinger === 'left-middle' ? 240 : activeFinger === 'left-index' ? 300 : 330,
                    460,
                    fingerPositions[activeFinger].x,
                    fingerPositions[activeFinger].y
                  )}
                  fill="none"
                  stroke={accentColor}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="transition-all duration-150 ease-out"
                />
                {/* Glowing target halo at fingertip */}
                <circle
                  cx={fingerPositions[activeFinger].x}
                  cy={fingerPositions[activeFinger].y}
                  r="7"
                  fill={accentColor}
                  opacity="0.9"
                  className="animate-pulse"
                />
              </>
            )}

            {/* Right Hand active spine trace */}
            {activeFinger.startsWith('right') && (
              <>
                <path
                  d={createSpinePath(
                    activeFinger === 'right-pinky' ? 855 : activeFinger === 'right-ring' ? 820 : activeFinger === 'right-middle' ? 760 : activeFinger === 'right-index' ? 700 : 670,
                    460,
                    fingerPositions[activeFinger].x,
                    fingerPositions[activeFinger].y
                  )}
                  fill="none"
                  stroke={accentColor}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="transition-all duration-150 ease-out"
                />
                {/* Glowing target halo at fingertip */}
                <circle
                  cx={fingerPositions[activeFinger].x}
                  cy={fingerPositions[activeFinger].y}
                  r="7"
                  fill={accentColor}
                  opacity="0.9"
                  className="animate-pulse"
                />
              </>
            )}
          </g>
        )}
      </svg>
    </div>
  );
};
