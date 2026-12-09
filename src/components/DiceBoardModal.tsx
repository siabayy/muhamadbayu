"use client";

import React, { useState } from "react";
import { X, Dices, ArrowRight } from "lucide-react";
import { BOARD_SQUARES, type Lang } from "@/data/portfolio";
import { DieFace, TopHatToken } from "./MonopolyArtwork";
import { PROPERTY_COLOR_STYLES } from "./BoardHelpers";
import { playCashChime, playDiceRollSound } from "@/lib/sound";

interface DiceBoardModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Lang;
  soundEnabled: boolean;
  position: number;
  setPosition: React.Dispatch<React.SetStateAction<number>>;
}

export function DiceBoardModal({
  isOpen,
  onClose,
  lang,
  soundEnabled,
  position,
  setPosition,
}: DiceBoardModalProps) {
  const [dice, setDice] = useState<[number, number]>([3, 4]);
  const [rolling, setRolling] = useState(false);

  if (!isOpen) return null;

  const currentSquare = BOARD_SQUARES[position] || BOARD_SQUARES[0];

  const handleRoll = () => {
    if (rolling) return;
    setRolling(true);
    playDiceRollSound(soundEnabled);

    let ticks = 0;
    const interval = setInterval(() => {
      setDice([
        Math.floor(Math.random() * 6) + 1,
        Math.floor(Math.random() * 6) + 1,
      ]);
      ticks += 1;
      if (ticks >= 7) {
        clearInterval(interval);
        const d1 = Math.floor(Math.random() * 6) + 1;
        const d2 = Math.floor(Math.random() * 6) + 1;
        setDice([d1, d2]);
        setPosition((prev) => (prev + d1 + d2) % BOARD_SQUARES.length);
        setRolling(false);
        playCashChime(soundEnabled);
      }
    }, 65);
  };

  const handleJump = (sectionId: string) => {
    onClose();
    const target = document.querySelector(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const getSquareHeaderBg = (color: (typeof BOARD_SQUARES)[number]["color"]) => {
    if (color === "go") return "#D92B2B";
    if (color === "chance") return "#F37C22";
    if (color === "chest") return "#1C7ED6";
    if (color === "parking") return "#1D8A4E";
    return PROPERTY_COLOR_STYLES[color].bg;
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0d1812]/80 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Monopoly Dice & Board Navigator"
    >
      <div
        className="w-full max-w-3xl bg-[#FAF6EB] border-4 border-[#141A17] shadow-[10px_10px_0_#141A17] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-[#D92B2B] text-[#FFFDF7] px-5 py-3.5 border-b-4 border-[#141A17] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Dices className="w-5 h-5" />
            <h3 className="font-display text-xl font-bold uppercase tracking-wide">
              {lang === "en"
                ? "MONOPOLY BOARD NAVIGATOR — ROLL TO EXPLORE"
                : "NAVIGASI PAPAN MONOPOLI — KOCOK DADU"}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 bg-[#FFFDF7] text-[#141A17] border-2 border-[#141A17] flex items-center justify-center font-bold hover:bg-[#F6C324] cursor-pointer"
            aria-label="Close dice modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 md:p-6 space-y-5">
          {/* Mini 10-Tile Monopoly Track */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {BOARD_SQUARES.map((sq, idx) => {
              const isCurrent = idx === position;
              const headerBg = getSquareHeaderBg(sq.color);
              return (
                <button
                  key={sq.id}
                  type="button"
                  onClick={() => setPosition(idx)}
                  className={`relative text-left bg-[#FFFDF7] border-2 border-[#141A17] transition-all cursor-pointer ${
                    isCurrent
                      ? "ring-4 ring-[#F6C324] -translate-y-1 shadow-[4px_4px_0_#141A17]"
                      : "hover:-translate-y-0.5 shadow-[2px_2px_0_#141A17]"
                  }`}
                >
                  <div
                    className="h-4 border-b-2 border-[#141A17]"
                    style={{ backgroundColor: headerBg }}
                  />
                  <div className="p-2 min-h-[62px] flex flex-col justify-between">
                    <div className="font-display font-bold text-xs leading-tight uppercase text-[#141A17]">
                      {sq.label[lang]}
                    </div>
                    <div className="font-mono-code text-[10px] font-bold text-[#435249] mt-1">
                      {sq.sublabel}
                    </div>
                  </div>
                  {isCurrent && (
                    <div
                      className="absolute -top-3 -right-2 bg-[#F6C324] border-2 border-[#141A17] rounded-full p-0.5 shadow-[2px_2px_0_#141A17]"
                      title="Current Token"
                    >
                      <TopHatToken className="w-5 h-5" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Dice & Current Landed Card */}
          <div className="grid md:grid-cols-[auto_1fr] gap-4 items-center bg-[#CBE6D4] border-3 border-[#141A17] p-4 shadow-[4px_4px_0_#141A17]">
            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center gap-3">
                <DieFace value={dice[0]} rolling={rolling} size={52} />
                <DieFace value={dice[1]} rolling={rolling} size={52} />
              </div>
              <button
                type="button"
                onClick={handleRoll}
                disabled={rolling}
                className="mono-btn bg-[#F6C324] text-[#141A17] px-4 py-2 text-sm w-full"
              >
                <Dices className="w-4 h-4" />
                {rolling
                  ? lang === "en"
                    ? "ROLLING..."
                    : "MENGOCOK..."
                  : lang === "en"
                  ? `ROLL DICE (${dice[0] + dice[1]})`
                  : `KOCOK DADU (${dice[0] + dice[1]})`}
              </button>
            </div>

            <div className="bg-[#FFFDF7] border-2 border-[#141A17] p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-code text-[11px] font-bold px-2 py-0.5 bg-[#141A17] text-[#F6C324]">
                  {lang === "en" ? "LANDED ON:" : "BERHENTI DI:"} {currentSquare.label[lang]}
                </span>
                <span className="font-mono-code text-xs font-bold text-[#1D8A4E]">
                  {currentSquare.sublabel}
                </span>
              </div>
              <p className="text-sm text-[#141A17] leading-relaxed font-medium">
                {currentSquare.fact[lang]}
              </p>
              <button
                type="button"
                onClick={() => handleJump(currentSquare.targetSection)}
                className="mono-btn bg-[#1D8A4E] text-[#FFFDF7] px-4 py-1.5 text-xs"
              >
                {lang === "en" ? "GO TO THIS SECTION" : "BUKA BAGIAN INI"}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
