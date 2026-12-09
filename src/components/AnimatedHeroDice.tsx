"use client";

import React from "react";

interface CubeFaceProps {
  pips: number[];
  transform: string;
}

function CubeFace({ pips, transform }: CubeFaceProps) {
  return (
    <div className="dice-face" style={{ transform }}>
      {Array.from({ length: 9 }).map((_, idx) => (
        <div key={idx} className="flex items-center justify-center">
          {pips.includes(idx) && <span className="dice-pip" />}
        </div>
      ))}
    </div>
  );
}

function Single3DDie({
  variant,
  size = 84,
}: {
  variant: "left" | "right";
  size?: number;
}) {
  const half = size / 2;

  return (
    <div
      className={`relative flex items-center justify-center ${
        variant === "left" ? "dice-float-left" : "dice-float-right"
      }`}
    >
      {/* Golden Motion Swish & Sparkles Ring */}
      <svg
        viewBox="0 0 160 160"
        className={`absolute -inset-6 w-[calc(100%+48px)] h-[calc(100%+48px)] pointer-events-none ${
          variant === "left" ? "dice-orbit-ring" : "dice-orbit-ring-reverse"
        }`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`swish-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF3C4" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#F6C324" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F6C324" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M 28 80 A 52 52 0 0 1 118 42"
          fill="none"
          stroke={`url(#swish-${variant})`}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M 132 84 A 52 52 0 0 1 46 122"
          fill="none"
          stroke={`url(#swish-${variant})`}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="122" cy="40" r="2.8" fill="#FFFDF7" />
        <circle cx="38" cy="118" r="2.2" fill="#F6C324" />
        <path
          d="M 136 62 L 138 68 L 144 70 L 138 72 L 136 78 L 134 72 L 128 70 L 134 68 Z"
          fill="#FFFDF7"
          opacity="0.9"
        />
      </svg>

      {/* 3D Cube */}
      <div
        className="dice-scene"
        style={{ "--dice-size": `${size}px` } as React.CSSProperties}
      >
        <div
          className={`dice-cube ${
            variant === "left" ? "dice-cube-left" : "dice-cube-right"
          }`}
        >
          {/* Front: 4 or 5 */}
          <CubeFace
            pips={variant === "left" ? [0, 2, 6, 8] : [0, 2, 4, 6, 8]}
            transform={`translateZ(${half}px)`}
          />
          {/* Back: 3 or 2 */}
          <CubeFace
            pips={variant === "left" ? [0, 4, 8] : [0, 8]}
            transform={`rotateY(180deg) translateZ(${half}px)`}
          />
          {/* Right: 2 or 6 */}
          <CubeFace
            pips={variant === "left" ? [0, 8] : [0, 2, 3, 5, 6, 8]}
            transform={`rotateY(90deg) translateZ(${half}px)`}
          />
          {/* Left: 5 or 1 */}
          <CubeFace
            pips={variant === "left" ? [0, 2, 4, 6, 8] : [4]}
            transform={`rotateY(-90deg) translateZ(${half}px)`}
          />
          {/* Top: 1 or 3 */}
          <CubeFace
            pips={variant === "left" ? [4] : [0, 4, 8]}
            transform={`rotateX(90deg) translateZ(${half}px)`}
          />
          {/* Bottom: 6 or 4 */}
          <CubeFace
            pips={variant === "left" ? [0, 2, 3, 5, 6, 8] : [0, 2, 6, 8]}
            transform={`rotateX(-90deg) translateZ(${half}px)`}
          />
        </div>
      </div>
    </div>
  );
}

export function AnimatedHeroDice({
  onClick,
}: {
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative flex items-center justify-center gap-12 sm:gap-24 py-2 px-6 cursor-pointer focus:outline-none"
      aria-label="Animated Monopoly Dice — click to open Board Navigator"
      title="Click to roll on the Monopoly Board!"
    >
      {/* Subtle radial glow behind dice */}
      <div
        className="absolute inset-0 rounded-full bg-[#38bdf8]/30 blur-2xl pointer-events-none group-hover:bg-[#F6C324]/30 transition-colors"
        aria-hidden="true"
      />
      <div className="hidden sm:block">
        <Single3DDie variant="left" size={96} />
      </div>
      <div className="sm:hidden">
        <Single3DDie variant="left" size={68} />
      </div>
      <div className="hidden sm:block">
        <Single3DDie variant="right" size={102} />
      </div>
      <div className="sm:hidden">
        <Single3DDie variant="right" size={72} />
      </div>
    </button>
  );
}
