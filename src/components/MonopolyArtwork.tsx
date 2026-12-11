"use client";

import React from "react";
import type { HardSkill, PropertyProject } from "@/data/portfolio";

export function TopHatToken({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="18" cy="29" rx="14" ry="3.5" fill="#141A17" />
      <path
        d="M9 27L11 8H25L27 27H9Z"
        fill="#24302A"
        stroke="#141A17"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect x="9.8" y="21" width="16.4" height="4" fill="#D92B2B" stroke="#141A17" strokeWidth="1.6" />
      <rect x="5" y="26" width="26" height="4" rx="2" fill="#141A17" />
      <path d="M13 11H15.5V19H13V11Z" fill="#FFFDF7" opacity="0.25" />
    </svg>
  );
}

export function BankerPortrait({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 280"
      fill="none"
      className={className}
      role="img"
      aria-label="Monopoly Tycoon stylized portrait of Muhamad Bayu Khayatullah"
    >
      {/* Classic Monopoly Banknote Radial Background */}
      <rect width="260" height="280" fill="#CBE6D4" />
      <circle cx="130" cy="148" r="96" fill="#FAF6EB" stroke="#141A17" strokeWidth="3" />
      <circle
        cx="130"
        cy="148"
        r="86"
        fill="none"
        stroke="#1D8A4E"
        strokeWidth="2"
        strokeDasharray="6 4"
      />

      {/* Floating Monopoly Money Bills */}
      <g transform="translate(20, 44) rotate(-14)">
        <rect width="46" height="24" rx="3" fill="#8CD7A8" stroke="#141A17" strokeWidth="2" />
        <text x="23" y="16" textAnchor="middle" fill="#141A17" fontSize="11" fontWeight="800" fontFamily="monospace">
          $500
        </text>
      </g>
      <g transform="translate(194, 48) rotate(14)">
        <rect width="46" height="24" rx="3" fill="#F6C324" stroke="#141A17" strokeWidth="2" />
        <text x="23" y="16" textAnchor="middle" fill="#141A17" fontSize="11" fontWeight="800" fontFamily="monospace">
          $100
        </text>
      </g>

      {/* Suit Shoulders */}
      <path
        d="M58 258C58 214 86 196 130 196C174 196 202 214 202 258H58Z"
        fill="#1E2B25"
        stroke="#141A17"
        strokeWidth="3"
      />
      {/* White Shirt & Red Tie */}
      <path d="M110 196L130 240L150 196H110Z" fill="#FFFDF7" stroke="#141A17" strokeWidth="2.5" />
      <path d="M124 204H136L139 242L130 254L121 242L124 204Z" fill="#D92B2B" stroke="#141A17" strokeWidth="2" />

      {/* Neck & Head */}
      <rect x="116" y="176" width="28" height="26" rx="8" fill="#F2C7A5" stroke="#141A17" strokeWidth="2.5" />
      <ellipse cx="86" cy="146" rx="8" ry="12" fill="#E6B48E" stroke="#141A17" strokeWidth="2.5" />
      <ellipse cx="174" cy="146" rx="8" ry="12" fill="#E6B48E" stroke="#141A17" strokeWidth="2.5" />
      <rect x="90" y="96" width="80" height="90" rx="38" fill="#F2C7A5" stroke="#141A17" strokeWidth="3" />

      {/* Hair peeks */}
      <path d="M90 128C90 105 104 94 130 94C156 94 170 105 170 128H90Z" fill="#1E2421" />

      {/* Smart Glasses */}
      <rect x="99" y="130" width="26" height="19" rx="5" fill="#FFFDF7" fillOpacity="0.45" stroke="#141A17" strokeWidth="2.8" />
      <rect x="135" y="130" width="26" height="19" rx="5" fill="#FFFDF7" fillOpacity="0.45" stroke="#141A17" strokeWidth="2.8" />
      <line x1="125" y1="139" x2="135" y2="139" stroke="#141A17" strokeWidth="2.8" />
      <circle cx="112" cy="139" r="3.4" fill="#141A17" />
      <circle cx="148" cy="139" r="3.4" fill="#141A17" />

      {/* Confident Smile */}
      <path d="M116 161C122 169 138 169 144 161" stroke="#141A17" strokeWidth="2.8" strokeLinecap="round" />

      {/* Classic Monopoly Top Hat */}
      <path
        d="M92 103L100 32H160L168 103H92Z"
        fill="#1E2421"
        stroke="#141A17"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect x="94" y="84" width="72" height="14" fill="#D92B2B" stroke="#141A17" strokeWidth="2.5" />
      <rect x="74" y="99" width="112" height="11" rx="5.5" fill="#141A17" />
      {/* Gold B Badge on Hat */}
      <circle cx="130" cy="60" r="14" fill="#F6C324" stroke="#141A17" strokeWidth="2.5" />
      <text x="130" y="65" textAnchor="middle" fill="#141A17" fontSize="15" fontWeight="900" fontFamily="sans-serif">
        B
      </text>

      {/* Mini Title Deed & Chart Card Held on Right */}
      <g transform="translate(178, 178) rotate(8)">
        <rect width="54" height="66" rx="4" fill="#FFFDF7" stroke="#141A17" strokeWidth="2.5" />
        <rect x="3" y="3" width="48" height="14" fill="#15489C" stroke="#141A17" strokeWidth="1.5" />
        <rect x="8" y="32" width="8" height="22" fill="#1D8A4E" stroke="#141A17" strokeWidth="1.5" />
        <rect x="22" y="25" width="8" height="29" fill="#F6C324" stroke="#141A17" strokeWidth="1.5" />
        <rect x="36" y="20" width="8" height="34" fill="#D92B2B" stroke="#141A17" strokeWidth="1.5" />
      </g>

      {/* Monopoly House Icon on Left */}
      <g transform="translate(22, 198) rotate(-8)">
        <path d="M18 2L34 15H2V15L18 2Z" fill="#1D8A4E" stroke="#141A17" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="6" y="15" width="24" height="20" fill="#1D8A4E" stroke="#141A17" strokeWidth="2.5" />
        <rect x="14" y="22" width="8" height="13" fill="#FAF6EB" stroke="#141A17" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function DieFace({
  value,
  rolling = false,
  size = 44,
}: {
  value: number;
  rolling?: boolean;
  size?: number;
}) {
  const pipMap: Record<number, [number, number][]> = {
    1: [[50, 50]],
    2: [
      [28, 28],
      [72, 72],
    ],
    3: [
      [28, 28],
      [50, 50],
      [72, 72],
    ],
    4: [
      [28, 28],
      [72, 28],
      [28, 72],
      [72, 72],
    ],
    5: [
      [28, 28],
      [72, 28],
      [50, 50],
      [28, 72],
      [72, 72],
    ],
    6: [
      [28, 25],
      [72, 25],
      [28, 50],
      [72, 50],
      [28, 75],
      [72, 75],
    ],
  };

  const pips = pipMap[value] || pipMap[1];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={`transition-transform duration-150 ${
        rolling ? "animate-spin" : ""
      }`}
      aria-label={`Die showing ${value}`}
    >
      <rect x="6" y="6" width="88" height="88" rx="16" fill="#FFFDF7" stroke="#141A17" strokeWidth="6" />
      <rect x="10" y="10" width="80" height="80" rx="12" fill="none" stroke="#E5DEC9" strokeWidth="3" />
      {pips.map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r={value === 1 ? 11 : 8.5}
          fill={value === 1 ? "#D92B2B" : "#141A17"}
        />
      ))}
    </svg>
  );
}

export function PropertyVisual({
  type,
}: {
  type: PropertyProject["visualType"];
}) {
  if (type === "dashboard") {
    return (
      <svg viewBox="0 0 420 200" className="w-full h-full" aria-hidden="true">
        <rect width="420" height="200" fill="#13253D" />
        {/* Grid lines */}
        <path d="M0 40H420M0 80H420M0 120H420M0 160H420" stroke="#1E3A5F" strokeWidth="1" />
        <path d="M70 0V200M140 0V200M210 0V200M280 0V200M350 0V200" stroke="#1E3A5F" strokeWidth="1" />
        {/* Dashboard Window */}
        <rect x="24" y="20" width="372" height="160" rx="8" fill="#FAF6EB" stroke="#141A17" strokeWidth="3" />
        <rect x="24" y="20" width="372" height="26" rx="5" fill="#15489C" stroke="#141A17" strokeWidth="3" />
        <circle cx="42" cy="33" r="4.5" fill="#D92B2B" />
        <circle cx="56" cy="33" r="4.5" fill="#F6C324" />
        <circle cx="70" cy="33" r="4.5" fill="#1D8A4E" />
        <text x="90" y="37" fill="#FFFDF7" fontSize="10" fontWeight="700" fontFamily="monospace">
          PUSTIPANDA × PDDIKTI RECONCILIATION
        </text>
        {/* KPI Tiles */}
        <rect x="38" y="58" width="98" height="40" rx="4" fill="#CBE6D4" stroke="#141A17" strokeWidth="2" />
        <text x="48" y="75" fill="#141A17" fontSize="9" fontWeight="700">VERIFIED</text>
        <text x="48" y="90" fill="#1D8A4E" fontSize="13" fontWeight="800" fontFamily="monospace">100% SYNC</text>
        <rect x="148" y="58" width="98" height="40" rx="4" fill="#FFF3C4" stroke="#141A17" strokeWidth="2" />
        <text x="158" y="75" fill="#141A17" fontSize="9" fontWeight="700">SOURCES</text>
        <text x="158" y="90" fill="#B57600" fontSize="12" fontWeight="800" fontFamily="monospace">GFORMS+DB</text>
        <rect x="258" y="58" width="124" height="40" rx="4" fill="#E3ECFA" stroke="#141A17" strokeWidth="2" />
        <text x="268" y="75" fill="#141A17" fontSize="9" fontWeight="700">REPORT</text>
        <text x="268" y="90" fill="#15489C" fontSize="12" fontWeight="800" fontFamily="monospace">TRACER EVAL</text>
        {/* Bar Chart */}
        <rect x="38" y="108" width="208" height="58" rx="4" fill="#FFFFFF" stroke="#141A17" strokeWidth="2" />
        <rect x="54" y="138" width="20" height="20" fill="#15489C" stroke="#141A17" strokeWidth="1.5" />
        <rect x="84" y="128" width="20" height="30" fill="#1C7ED6" stroke="#141A17" strokeWidth="1.5" />
        <rect x="114" y="120" width="20" height="38" fill="#1D8A4E" stroke="#141A17" strokeWidth="1.5" />
        <rect x="144" y="114" width="20" height="44" fill="#F6C324" stroke="#141A17" strokeWidth="1.5" />
        <rect x="174" y="118" width="20" height="40" fill="#D92B2B" stroke="#141A17" strokeWidth="1.5" />
        <rect x="204" y="112" width="20" height="46" fill="#1D8A4E" stroke="#141A17" strokeWidth="1.5" />
        {/* Donut Card */}
        <rect x="258" y="108" width="124" height="58" rx="4" fill="#FFFFFF" stroke="#141A17" strokeWidth="2" />
        <circle cx="292" cy="137" r="18" fill="none" stroke="#E2E8F0" strokeWidth="8" />
        <circle cx="292" cy="137" r="18" fill="none" stroke="#1D8A4E" strokeWidth="8" strokeDasharray="85 113" />
        <text x="322" y="134" fill="#141A17" fontSize="9" fontWeight="700">ACTIVE</text>
        <text x="322" y="148" fill="#1D8A4E" fontSize="11" fontWeight="800" fontFamily="monospace">REALTIME</text>
      </svg>
    );
  }

  if (type === "outreach") {
    return (
      <svg viewBox="0 0 420 200" className="w-full h-full" aria-hidden="true">
        <rect width="420" height="200" fill="#113825" />
        <path d="M0 40H420M0 100H420M0 160H420" stroke="#1C573A" strokeWidth="1" />
        {/* Central Broadcast Hub */}
        <rect x="30" y="24" width="160" height="152" rx="8" fill="#FAF6EB" stroke="#141A17" strokeWidth="3" />
        <rect x="30" y="24" width="160" height="28" rx="5" fill="#1D8A4E" stroke="#141A17" strokeWidth="3" />
        <text x="110" y="42" textAnchor="middle" fill="#FFFDF7" fontSize="11" fontWeight="800" fontFamily="monospace">
          WA BLAST ENGINE
        </text>
        <text x="110" y="88" textAnchor="middle" fill="#141A17" fontSize="30" fontWeight="900" fontFamily="monospace">
          650+
        </text>
        <text x="110" y="108" textAnchor="middle" fill="#1D8A4E" fontSize="11" fontWeight="800">
          MESSAGES / WEEK
        </text>
        <rect x="46" y="124" width="128" height="36" rx="4" fill="#CBE6D4" stroke="#141A17" strokeWidth="2" />
        <text x="110" y="146" textAnchor="middle" fill="#141A17" fontSize="10" fontWeight="800" fontFamily="monospace">
          RESPONSE OPTIMIZED ↑
        </text>
        {/* Outbound Message Bubbles */}
        <g transform="translate(216, 28)">
          <rect width="174" height="38" rx="6" fill="#FFFDF7" stroke="#141A17" strokeWidth="2.5" />
          <circle cx="20" cy="19" r="9" fill="#1D8A4E" />
          <path d="M16 19L19 22L25 16" stroke="#FFFDF7" strokeWidth="2.2" strokeLinecap="round" />
          <text x="38" y="17" fill="#141A17" fontSize="10" fontWeight="800">Alumni Tracer Blast</text>
          <text x="38" y="30" fill="#475569" fontSize="9" fontFamily="monospace">Targeted Batch Verified ✓✓</text>
        </g>
        <g transform="translate(216, 80)">
          <rect width="174" height="38" rx="6" fill="#FFFDF7" stroke="#141A17" strokeWidth="2.5" />
          <circle cx="20" cy="19" r="9" fill="#F6C324" stroke="#141A17" strokeWidth="1.5" />
          <text x="20" y="23" textAnchor="middle" fill="#141A17" fontSize="11" fontWeight="900">60+</text>
          <text x="38" y="17" fill="#141A17" fontSize="10" fontWeight="800">Networking HIMSI &apos;25</text>
          <text x="38" y="30" fill="#475569" fontSize="9" fontFamily="monospace">60+ Members Reached ✓✓</text>
        </g>
        <g transform="translate(216, 132)">
          <rect width="174" height="38" rx="6" fill="#FFFDF7" stroke="#141A17" strokeWidth="2.5" />
          <circle cx="20" cy="19" r="9" fill="#D92B2B" />
          <text x="20" y="23" textAnchor="middle" fill="#FFFDF7" fontSize="10" fontWeight="900">50+</text>
          <text x="38" y="17" fill="#141A17" fontSize="10" fontWeight="800">Ramadhan Series PR</text>
          <text x="38" y="30" fill="#475569" fontSize="9" fontFamily="monospace">50+ SI Students Broadcast ✓✓</text>
        </g>
      </svg>
    );
  }

  if (type === "percussion") {
    return (
      <svg viewBox="0 0 420 200" className="w-full h-full" aria-hidden="true">
        <rect width="420" height="200" fill="#4A151B" />
        <rect x="24" y="22" width="372" height="156" rx="8" fill="#FAF6EB" stroke="#141A17" strokeWidth="3" />
        <rect x="24" y="22" width="372" height="28" rx="5" fill="#D92B2B" stroke="#141A17" strokeWidth="3" />
        <text x="210" y="40" textAnchor="middle" fill="#FFFDF7" fontSize="11" fontWeight="800" fontFamily="monospace">
          HIMSI PERCUSSION · TRAINING &amp; EVALUATION
        </text>
        {/* 4 Step Pipeline */}
        {[
          { x: 40, label: "1. PLAN", sub: "Curriculum", color: "#F6C324" },
          { x: 128, label: "2. SPEAKERS", sub: "Coordination", color: "#7AD0F5" },
          { x: 216, label: "3. TRAIN", sub: "Delivery", color: "#1D8A4E" },
          { x: 304, label: "4. EVAL", sub: "Pre/Post Test", color: "#D92B2B" },
        ].map((step, i) => (
          <g key={step.label} transform={`translate(${step.x}, 66)`}>
            <rect width="76" height="58" rx="6" fill={step.color} stroke="#141A17" strokeWidth="2.5" />
            <text
              x="38"
              y="26"
              textAnchor="middle"
              fill={i >= 2 ? "#FFFDF7" : "#141A17"}
              fontSize="10"
              fontWeight="900"
              fontFamily="monospace"
            >
              {step.label}
            </text>
            <text
              x="38"
              y="44"
              textAnchor="middle"
              fill={i >= 2 ? "#FFFDF7" : "#141A17"}
              fontSize="9"
              fontWeight="700"
            >
              {step.sub}
            </text>
          </g>
        ))}
        {/* Pre vs Post Test Bar */}
        <rect x="40" y="136" width="340" height="28" rx="4" fill="#CBE6D4" stroke="#141A17" strokeWidth="2" />
        <text x="54" y="154" fill="#141A17" fontSize="10" fontWeight="800" fontFamily="monospace">
          PRE-TEST BASELINE
        </text>
        <text x="366" y="154" textAnchor="end" fill="#1D8A4E" fontSize="10" fontWeight="900" fontFamily="monospace">
          POST-TEST MEASURED ↑
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 200" className="w-full h-full" aria-hidden="true">
      <rect width="420" height="200" fill="#4B3B07" />
      <rect x="24" y="22" width="372" height="156" rx="8" fill="#FAF6EB" stroke="#141A17" strokeWidth="3" />
      <rect x="24" y="22" width="372" height="28" rx="5" fill="#F6C324" stroke="#141A17" strokeWidth="3" />
      <text x="210" y="40" textAnchor="middle" fill="#141A17" fontSize="11" fontWeight="900" fontFamily="monospace">
        COMMUNITY BANK · SPIRITUAL &amp; FUNDRAISING
      </text>
      {/* Left Banknote Milestone */}
      <rect x="38" y="64" width="164" height="98" rx="6" fill="#CBE6D4" stroke="#141A17" strokeWidth="2.5" />
      <text x="120" y="88" textAnchor="middle" fill="#141A17" fontSize="10" fontWeight="800">
        MILAD &quot;KRIUK&quot; FUNDRAISING
      </text>
      <text x="120" y="120" textAnchor="middle" fill="#1D8A4E" fontSize="22" fontWeight="900" fontFamily="monospace">
        Rp 2.45M
      </text>
      <text x="120" y="144" textAnchor="middle" fill="#141A17" fontSize="10" fontWeight="700" fontFamily="monospace">
        GENERATED IN 4 WEEKS
      </text>
      {/* Right Spiritual & Mentor Cards */}
      <rect x="214" y="64" width="168" height="44" rx="5" fill="#FFFDF7" stroke="#141A17" strokeWidth="2" />
      <text x="226" y="83" fill="#141A17" fontSize="10" fontWeight="800">One Mission One Sadaqah</text>
      <text x="226" y="98" fill="#1D8A4E" fontSize="9" fontWeight="700">One Week One Ayat · Himsi Peduli</text>
      <rect x="214" y="118" width="168" height="44" rx="5" fill="#FFFDF7" stroke="#141A17" strokeWidth="2" />
      <text x="226" y="137" fill="#141A17" fontSize="10" fontWeight="800">Meet UP 16.0 Mentor</text>
      <text x="226" y="152" fill="#D92B2B" fontSize="9" fontWeight="700">Cisarua, Bogor · Freshmen Guide</text>
    </svg>
  );
}

export function ToolIcon({ iconKey }: { iconKey: HardSkill["iconKey"] }) {
  const colors: Record<HardSkill["iconKey"], { bg: string; fg: string; label: string }> = {
    mysql: { bg: "#15489C", fg: "#FFFDF7", label: "SQL" },
    knime: { bg: "#F6C324", fg: "#141A17", label: "KN" },
    looker: { bg: "#1C7ED6", fg: "#FFFDF7", label: "LK" },
    tableau: { bg: "#E8590C", fg: "#FFFDF7", label: "TB" },
    office: { bg: "#D92B2B", fg: "#FFFDF7", label: "MS" },
    drawio: { bg: "#F37C22", fg: "#FFFDF7", label: "DR" },
    uml: { bg: "#1D8A4E", fg: "#FFFDF7", label: "UML" },
    canva: { bg: "#0CA678", fg: "#FFFDF7", label: "CV" },
    inkscape: { bg: "#212529", fg: "#FFFDF7", label: "IK" },
    capcut: { bg: "#141A17", fg: "#FFFDF7", label: "CC" },
  };
  const cfg = colors[iconKey];

  return (
    <div
      className="w-11 h-11 rounded-md border-2 border-[#141A17] flex items-center justify-center font-mono font-extrabold text-xs tracking-tight shadow-[2px_2px_0_#141A17]"
      style={{ backgroundColor: cfg.bg, color: cfg.fg }}
    >
      {cfg.label}
    </div>
  );
}

export function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function HeroMonopolyPropsBackdrop() {
  return (
    <svg
      viewBox="0 0 320 250"
      fill="none"
      className="absolute inset-0 w-full h-full pointer-events-none select-none z-10"
      aria-hidden="true"
    >
      {/* Subtle Dashed Circular Frame Behind Subject */}
      <circle
        cx="160"
        cy="132"
        r="74"
        stroke="#64748B"
        strokeWidth="1.8"
        strokeDasharray="6 6"
        strokeOpacity="0.38"
      />

      {/* $100 Green Banknote (Top Left) */}
      <g transform="translate(38, 66) rotate(-14)">
        <rect width="48" height="23" rx="3.5" fill="#74C69D" stroke="#2D6A4F" strokeWidth="1.4" />
        <rect x="3" y="3" width="42" height="17" rx="2" fill="none" stroke="#D8F3DC" strokeWidth="0.9" />
        <text x="24" y="15" textAnchor="middle" fill="#1B4332" fontSize="10" fontWeight="800" fontFamily="monospace">
          $100
        </text>
      </g>

      {/* 120K Gold Banknote (Top Right) */}
      <g transform="translate(232, 68) rotate(12)">
        <rect width="48" height="23" rx="3.5" fill="#FBBF24" stroke="#B45309" strokeWidth="1.4" />
        <rect x="3" y="3" width="42" height="17" rx="2" fill="none" stroke="#FEF3C7" strokeWidth="0.9" />
        <text x="24" y="15" textAnchor="middle" fill="#78350F" fontSize="10" fontWeight="800" fontFamily="monospace">
          120K
        </text>
      </g>

      {/* Sleek 3D Black Top Hat Overlapping Left Edge */}
      <g transform="translate(14, 114) rotate(-14)">
        <ellipse cx="24" cy="36" rx="21" ry="6" fill="#1E293B" stroke="#0F172A" strokeWidth="1.4" />
        <path d="M11 33L14 8H34L37 33H11Z" fill="#334155" stroke="#0F172A" strokeWidth="1.5" />
        <path d="M12.5 25H35.5L36 29H12L12.5 25Z" fill="#1E293B" />
        <path d="M16 11H21V24H16V11Z" fill="#FFFFFF" opacity="0.16" />
      </g>

      {/* Green Monopoly House (Bottom Left) */}
      <g transform="translate(36, 178) rotate(-8)">
        <path d="M16 2L30 13H2L16 2Z" fill="#15803D" stroke="#0F172A" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="5" y="13" width="22" height="17" fill="#16A34A" stroke="#0F172A" strokeWidth="1.5" />
        <rect x="12" y="19" width="7" height="11" fill="#ECFDF5" stroke="#0F172A" strokeWidth="1.2" />
      </g>

      {/* Tiny Floating Die + Red Hotel & Green House Cluster (Middle Right) */}
      <g transform="translate(242, 102) rotate(12)">
        <rect width="14" height="14" rx="3" fill="#FFFFFF" stroke="#475569" strokeWidth="1.2" />
        <circle cx="4.5" cy="4.5" r="1.3" fill="#141A17" />
        <circle cx="9.5" cy="9.5" r="1.3" fill="#141A17" />
        <circle cx="9.5" cy="4.5" r="1.3" fill="#141A17" />
      </g>
      <g transform="translate(254, 118) rotate(8)">
        <path d="M18 2L34 13H2L18 2Z" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.4" strokeLinejoin="round" />
        <rect x="5" y="13" width="26" height="20" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.4" />
      </g>
      <g transform="translate(238, 134) rotate(-6)">
        <path d="M13 2L24 10H2L13 2Z" fill="#15803D" stroke="#14532D" strokeWidth="1.3" strokeLinejoin="round" />
        <rect x="4" y="10" width="18" height="14" fill="#22C55E" stroke="#14532D" strokeWidth="1.3" />
      </g>

      {/* Mini Analytics Bar Chart (Bottom Right) */}
      <g transform="translate(246, 188)">
        <rect x="0" y="14" width="6.5" height="13" rx="1.5" fill="#2563EB" />
        <rect x="9.5" y="8" width="6.5" height="19" rx="1.5" fill="#F59E0B" />
        <rect x="19" y="2" width="6.5" height="25" rx="1.5" fill="#DC2626" />
      </g>
    </svg>
  );
}

