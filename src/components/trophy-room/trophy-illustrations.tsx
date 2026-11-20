import React from "react";

import { Achievement } from "@/src/data/achievements";
import { cn } from "@/src/lib/utils";

interface TrophyProps {
  className?: string;
}

/**
 * Trophy 1: TOEIC 815
 * Theme: Silver Crystal
 * Sharp faceted crystal spire with subtle ice-blue refractions and discreet 815 engraving.
 */
export function SilverCrystalTrophy({ className }: TrophyProps) {
  return (
    <svg
      viewBox="0 0 200 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-full w-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]", className)}
      aria-hidden="true"
    >
      <defs>
        {/* Silver Base Gradients */}
        <linearGradient id="sc-base-dark" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="25%" stopColor="#64748b" />
          <stop offset="50%" stopColor="#cbd5e1" />
          <stop offset="75%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>

        <linearGradient id="sc-base-tier" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="40%" stopColor="#e2e8f0" />
          <stop offset="60%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>

        {/* Crystal Facet Gradients */}
        <linearGradient id="sc-crystal-left" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="40%" stopColor="#cbd5e1" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#64748b" stopOpacity="0.85" />
        </linearGradient>

        <linearGradient id="sc-crystal-center" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#f0f9ff" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#bae6fd" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.9" />
        </linearGradient>

        <linearGradient id="sc-crystal-right" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#94a3b8" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#475569" stopOpacity="0.85" />
        </linearGradient>

        <linearGradient id="sc-rhombus-facet" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#7dd3fc" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.3" />
        </linearGradient>

        <radialGradient id="sc-glow" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
          <stop offset="60%" stopColor="#e2e8f0" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Atmospheric Ambient Glow behind crystal */}
      <circle cx="100" cy="100" r="65" fill="url(#sc-glow)" />

      {/* Pedestal Shadow */}
      <ellipse cx="100" cy="224" rx="60" ry="8" fill="#000000" fillOpacity="0.55" />

      {/* Base Tier 1 (Lowest Foundation) */}
      <path d="M42 216 L158 216 L150 224 L50 224 Z" fill="url(#sc-base-dark)" />
      <rect x="42" y="206" width="116" height="10" rx="1" fill="url(#sc-base-tier)" />

      {/* Base Tier 2 (Middle Pedestal) */}
      <polygon points="56,206 144,206 136,192 64,192" fill="url(#sc-base-dark)" />
      <rect x="64" y="184" width="72" height="8" rx="1" fill="url(#sc-base-tier)" />

      {/* Pedestal Inset Badge: '815' */}
      <rect x="76" y="196" width="48" height="8" rx="2" fill="#1e293b" stroke="#94a3b8" strokeWidth="0.75" />
      <text
        x="100"
        y="202.5"
        textAnchor="middle"
        fontSize="5.5"
        fontWeight="800"
        fill="#e2e8f0"
        letterSpacing="0.8"
        fontFamily="sans-serif"
      >
        815 PTS
      </text>

      {/* Crystal Mount Collar */}
      <polygon points="76,184 124,184 116,174 84,174" fill="url(#sc-base-tier)" />

      {/* Crystal Spire Facets */}
      {/* Back Facets for Depth */}
      <polygon points="100,26 84,174 100,166" fill="#334155" fillOpacity="0.5" />
      <polygon points="100,26 116,174 100,166" fill="#1e293b" fillOpacity="0.5" />

      {/* Main Left Crystal Obelisk Facet */}
      <polygon points="100,26 72,105 84,174 100,162" fill="url(#sc-crystal-left)" />

      {/* Main Right Crystal Obelisk Facet */}
      <polygon points="100,26 128,105 116,174 100,162" fill="url(#sc-crystal-right)" />

      {/* Center Crystal Pillar Facet */}
      <polygon points="100,26 114,88 100,162 86,88" fill="url(#sc-crystal-center)" />

      {/* Internal Geometric Rhombus Cutouts / Refractions */}
      <polygon points="100,45 112,85 100,125 88,85" fill="url(#sc-rhombus-facet)" stroke="#f8fafc" strokeWidth="0.6" strokeOpacity="0.7" />
      <polygon points="100,60 106,85 100,110 94,85" fill="#ffffff" fillOpacity="0.45" />

      {/* Specular White Highlights & Edge Lines */}
      <line x1="100" y1="26" x2="100" y2="162" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.85" />
      <line x1="100" y1="26" x2="72" y2="105" stroke="#ffffff" strokeWidth="0.8" strokeOpacity="0.6" />
      <line x1="72" y1="105" x2="84" y2="174" stroke="#ffffff" strokeWidth="0.6" strokeOpacity="0.4" />

      {/* Crown Glint Sparkle */}
      <circle cx="100" cy="26" r="2" fill="#ffffff" />
      <path d="M100 18 L100 34 M92 26 L108 26" stroke="#ffffff" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M95 21 L105 31 M95 31 L105 21" stroke="#bae6fd" strokeWidth="0.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Trophy 2: Academic Scholarship 2024–2025
 * Theme: Bronze Laurel
 * Classical academic urn/chalice with sculpted laurel branches, warm bronze finish, and book motif.
 */
export function BronzeLaurelTrophy({ className }: TrophyProps) {
  return (
    <svg
      viewBox="0 0 200 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-full w-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]", className)}
      aria-hidden="true"
    >
      <defs>
        {/* Bronze Plinth & Base Gradients */}
        <linearGradient id="bl-base" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#451a03" />
          <stop offset="25%" stopColor="#92400e" />
          <stop offset="50%" stopColor="#d97706" />
          <stop offset="75%" stopColor="#92400e" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>

        <linearGradient id="bl-cup-body" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="20%" stopColor="#b45309" />
          <stop offset="45%" stopColor="#fef3c7" />
          <stop offset="60%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>

        <linearGradient id="bl-laurel-left" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="50%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>

        <linearGradient id="bl-laurel-right" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="60%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>

        <radialGradient id="bl-warm-glow" cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.28" />
          <stop offset="70%" stopColor="#78350f" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Atmospheric Warm Amber Glow */}
      <circle cx="100" cy="105" r="70" fill="url(#bl-warm-glow)" />

      {/* Base Shadow */}
      <ellipse cx="100" cy="224" rx="58" ry="8" fill="#000000" fillOpacity="0.55" />

      {/* Tiered Base */}
      <path d="M48 216 L152 216 L144 224 L56 224 Z" fill="#2d1303" />
      <rect x="48" y="206" width="104" height="10" rx="1.5" fill="url(#bl-base)" />
      <polygon points="60,206 140,206 132,194 68,194" fill="#542307" />
      <rect x="68" y="186" width="64" height="8" rx="1" fill="url(#bl-base)" />

      {/* Pedestal Open Book Relief Emblem */}
      <g transform="translate(90, 197)">
        {/* Book pages */}
        <path d="M1 2 Q5 0 10 3 Q15 0 19 2 L19 9 Q15 7 10 10 Q5 7 1 9 Z" fill="#fef3c7" fillOpacity="0.85" />
        <path d="M10 3 L10 10" stroke="#78350f" strokeWidth="0.8" />
      </g>

      {/* Chalice Stem & Fluted Riser */}
      <path d="M88 186 C88 174 84 158 92 148 L108 148 C116 158 112 174 112 186 Z" fill="url(#bl-base)" />
      <ellipse cx="100" cy="186" rx="16" ry="3" fill="#3b1704" />
      <ellipse cx="100" cy="148" rx="14" ry="2.5" fill="url(#bl-base)" />

      {/* Chalice Main Cup Body */}
      <path
        d="M66 68 C66 122 84 148 100 148 C116 148 134 122 134 68 Z"
        fill="url(#bl-cup-body)"
      />
      {/* Cup Lip / Rim */}
      <ellipse cx="100" cy="68" rx="34" ry="7" fill="url(#bl-base)" />
      <ellipse cx="100" cy="67" rx="31" ry="5.5" fill="#3d1804" />
      <ellipse cx="100" cy="67" rx="28" ry="4" fill="#1f0c02" />

      {/* Specular Cup Sheen */}
      <path
        d="M92 73 C92 108 96 136 100 144 C98 136 95 108 95 73 Z"
        fill="#ffffff"
        fillOpacity="0.45"
      />

      {/* Ornate Handles */}
      <path
        d="M66 76 C42 80 40 114 62 128 C68 132 74 133 77 127 C71 123 58 116 56 94 C55 86 62 82 68 81 Z"
        fill="url(#bl-laurel-left)"
      />
      <path
        d="M134 76 C158 80 160 114 138 128 C132 132 126 133 123 127 C129 123 142 116 144 94 C145 86 138 82 132 81 Z"
        fill="url(#bl-laurel-right)"
      />

      {/* Classical Laurel Wreath Arching around Urn */}
      {/* Left Laurel Branch */}
      <path d="M46 140 C34 100 42 56 64 36" stroke="#92400e" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      {/* Left Laurel Leaves */}
      <path d="M48 132 C38 130 36 120 44 120 C48 126 50 130 48 132 Z" fill="url(#bl-laurel-left)" />
      <path d="M44 116 C34 112 32 102 40 102 C44 108 46 112 44 116 Z" fill="url(#bl-laurel-left)" />
      <path d="M42 98 C30 94 30 84 38 84 C43 90 44 94 42 98 Z" fill="url(#bl-laurel-left)" />
      <path d="M44 80 C34 74 36 64 44 66 C47 72 47 76 44 80 Z" fill="url(#bl-laurel-left)" />
      <path d="M50 64 C42 56 46 48 54 50 C55 56 54 60 50 64 Z" fill="url(#bl-laurel-left)" />
      <path d="M60 48 C54 40 60 32 68 36 C67 42 64 45 60 48 Z" fill="url(#bl-laurel-left)" />

      {/* Right Laurel Branch */}
      <path d="M154 140 C166 100 158 56 136 36" stroke="#78350f" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      {/* Right Laurel Leaves */}
      <path d="M152 132 C162 130 164 120 156 120 C152 126 150 130 152 132 Z" fill="url(#bl-laurel-right)" />
      <path d="M156 116 C166 112 168 102 160 102 C156 108 154 112 156 116 Z" fill="url(#bl-laurel-right)" />
      <path d="M158 98 C170 94 170 84 162 84 C157 90 156 94 158 98 Z" fill="url(#bl-laurel-right)" />
      <path d="M156 80 C166 74 164 64 156 66 C153 72 153 76 156 80 Z" fill="url(#bl-laurel-right)" />
      <path d="M150 64 C158 56 154 48 146 50 C145 56 146 60 150 64 Z" fill="url(#bl-laurel-right)" />
      <path d="M140 48 C146 40 140 32 132 36 C133 42 136 45 140 48 Z" fill="url(#bl-laurel-right)" />

      {/* Star Highlight on Rim */}
      <circle cx="100" cy="65" r="1.5" fill="#ffffff" />
      <path d="M100 59 L100 71 M94 65 L106 65" stroke="#fef3c7" strokeWidth="0.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Trophy 3: Outstanding Student Scholarship 2025–2026
 * Theme: Gold Star
 * Most prestigious award: radiant polished gold sculpture with prominent 8-pointed multi-faceted star.
 */
export function GoldStarTrophy({ className }: TrophyProps) {
  return (
    <svg
      viewBox="0 0 200 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-full w-full drop-shadow-[0_16px_32px_rgba(245,158,11,0.25)]", className)}
      aria-hidden="true"
    >
      <defs>
        {/* Polished Gold Tier Gradients */}
        <linearGradient id="gs-gold-dark" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="25%" stopColor="#b45309" />
          <stop offset="50%" stopColor="#fef08a" />
          <stop offset="75%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>

        <linearGradient id="gs-gold-light" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="30%" stopColor="#fde047" />
          <stop offset="70%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>

        <linearGradient id="gs-star-left" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="40%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>

        <linearGradient id="gs-star-right" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>

        <radialGradient id="gs-prestige-halo" cx="50%" cy="38%" r="48%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.45" />
          <stop offset="40%" stopColor="#f59e0b" stopOpacity="0.25" />
          <stop offset="80%" stopColor="#b45309" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Luminous Prestige Halo */}
      <circle cx="100" cy="80" r="75" fill="url(#gs-prestige-halo)" />

      {/* Deep Shadow */}
      <ellipse cx="100" cy="225" rx="64" ry="9" fill="#000000" fillOpacity="0.6" />

      {/* Tiered High Pedestal (Tall, Prestigious Base) */}
      <path d="M40 216 L160 216 L152 225 L48 225 Z" fill="#3b1704" />
      <rect x="40" y="206" width="120" height="10" rx="1.5" fill="url(#gs-gold-dark)" />

      {/* Stepped Pedestal Section */}
      <polygon points="52,206 148,206 140,190 60,190" fill="#78350f" />
      <rect x="58" y="180" width="84" height="10" rx="1" fill="url(#gs-gold-dark)" />

      {/* Inset Gold Plinth Plate with laurel accent */}
      <rect x="70" y="193" width="60" height="9" rx="2" fill="#2d1303" stroke="#fef08a" strokeWidth="0.8" />
      <text
        x="100"
        y="199.5"
        textAnchor="middle"
        fontSize="5.5"
        fontWeight="800"
        fill="#fef08a"
        letterSpacing="1"
        fontFamily="sans-serif"
      >
        EXCELLENCE
      </text>

      {/* Sculptural Twisted Column / Pillar Rise */}
      <path
        d="M80 180 C80 160 74 135 90 120 L110 120 C126 135 120 160 120 180 Z"
        fill="url(#gs-gold-dark)"
      />
      {/* Dynamic Ribbon Spirals Wrapping Column */}
      <path
        d="M78 174 C86 168 114 168 122 174 L118 168 C110 162 90 162 82 168 Z"
        fill="url(#gs-gold-light)"
      />
      <path
        d="M82 152 C90 146 110 146 118 152 L114 146 C106 140 94 140 86 146 Z"
        fill="url(#gs-gold-light)"
      />

      {/* Star Cradle / Decorative Calyx */}
      <polygon points="76,120 124,120 134,106 100,112 66,106" fill="url(#gs-gold-light)" />
      <polygon points="66,106 100,112 100,95" fill="url(#gs-star-left)" />
      <polygon points="134,106 100,112 100,95" fill="url(#gs-star-right)" />

      {/* Decorative Golden Ring Framing the Star */}
      <circle cx="100" cy="74" r="46" stroke="url(#gs-gold-light)" strokeWidth="3" fill="none" opacity="0.85" />
      <circle cx="100" cy="74" r="44" stroke="#78350f" strokeWidth="0.8" fill="none" opacity="0.6" />

      {/* Grand 8-Pointed Sculptural Gold Star */}
      {/* 4 Diagonal Smaller Points */}
      <g transform="rotate(45, 100, 74)">
        <polygon points="100,32 104,74 100,74" fill="url(#gs-star-left)" opacity="0.9" />
        <polygon points="100,32 96,74 100,74" fill="url(#gs-star-right)" opacity="0.9" />
        <polygon points="100,116 104,74 100,74" fill="url(#gs-star-left)" opacity="0.9" />
        <polygon points="100,116 96,74 100,74" fill="url(#gs-star-right)" opacity="0.9" />
        <polygon points="58,74 100,70 100,74" fill="url(#gs-star-left)" opacity="0.9" />
        <polygon points="58,74 100,78 100,74" fill="url(#gs-star-right)" opacity="0.9" />
        <polygon points="142,74 100,70 100,74" fill="url(#gs-star-left)" opacity="0.9" />
        <polygon points="142,74 100,78 100,74" fill="url(#gs-star-right)" opacity="0.9" />
      </g>

      {/* 4 Cardinal Major Star Points (Large, Multi-faceted) */}
      {/* Top Point */}
      <polygon points="100,18 107,74 100,74" fill="url(#gs-star-left)" />
      <polygon points="100,18 93,74 100,74" fill="url(#gs-star-right)" />

      {/* Bottom Point */}
      <polygon points="100,130 107,74 100,74" fill="url(#gs-star-left)" />
      <polygon points="100,130 93,74 100,74" fill="url(#gs-star-right)" />

      {/* Left Point */}
      <polygon points="44,74 100,67 100,74" fill="url(#gs-star-left)" />
      <polygon points="44,74 100,81 100,74" fill="url(#gs-star-right)" />

      {/* Right Point */}
      <polygon points="156,74 100,67 100,74" fill="url(#gs-star-left)" />
      <polygon points="156,74 100,81 100,74" fill="url(#gs-star-right)" />

      {/* Star Center Diamond / Core Jewel */}
      <polygon points="100,62 108,74 100,86 92,74" fill="#ffffff" fillOpacity="0.95" />
      <polygon points="100,64 106,74 100,84 94,74" fill="url(#gs-gold-light)" />

      {/* Top Flare Sparkle */}
      <circle cx="100" cy="18" r="2.5" fill="#ffffff" />
      <path d="M100 8 L100 28 M90 18 L110 18" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M93 11 L107 25 M93 25 L107 11" stroke="#fef08a" strokeWidth="0.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Trophy 4: KMS Back2School Scholarship 2026
 * Theme: Blue Crystal
 * Modern tech-driven geometric crystal shards, vibrant cobalt/cyan hues, clean titanium plinth.
 */
export function BlueCrystalTrophy({ className }: TrophyProps) {
  return (
    <svg
      viewBox="0 0 200 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-full w-full drop-shadow-[0_12px_24px_rgba(2,132,199,0.25)]", className)}
      aria-hidden="true"
    >
      <defs>
        {/* Modern Titanium Plinth Gradients */}
        <linearGradient id="bc-metal-dark" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="25%" stopColor="#1e293b" />
          <stop offset="50%" stopColor="#475569" />
          <stop offset="75%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>

        <linearGradient id="bc-metal-top" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="50%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>

        {/* Cyan & Cobalt Crystal Shards */}
        <linearGradient id="bc-shard-deep" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="50%" stopColor="#0369a1" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </linearGradient>

        <linearGradient id="bc-shard-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="35%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>

        <linearGradient id="bc-shard-light" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="40%" stopColor="#7dd3fc" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.85" />
        </linearGradient>

        <radialGradient id="bc-cyan-glow" cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#0284c7" stopOpacity="0.32" />
          <stop offset="60%" stopColor="#0369a1" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Atmospheric Electric Cyan Glow */}
      <circle cx="100" cy="100" r="70" fill="url(#bc-cyan-glow)" />

      {/* Base Shadow */}
      <ellipse cx="100" cy="224" rx="58" ry="8" fill="#000000" fillOpacity="0.55" />

      {/* Contemporary Chamfered Plinth Base */}
      <path d="M44 216 L156 216 L148 224 L52 224 Z" fill="#090d16" />
      <rect x="44" y="206" width="112" height="10" rx="1" fill="url(#bc-metal-dark)" />
      <polygon points="56,206 144,206 138,192 62,192" fill="#1e293b" />
      <rect x="62" y="184" width="76" height="8" rx="1" fill="url(#bc-metal-top)" />

      {/* Cyber Neon Accent Stripe on Plinth */}
      <rect x="74" y="197" width="52" height="3" rx="1.5" fill="#38bdf8" />
      <rect x="80" y="197.5" width="40" height="2" rx="1" fill="#ffffff" />

      {/* Crystal Socket Mount */}
      <polygon points="74,184 126,184 120,172 80,172" fill="url(#bc-metal-dark)" />

      {/* Interlocking Modern Tech Crystal Monoliths */}
      {/* Background Dark Shard (Left) */}
      <polygon points="76,172 66,110 82,70 94,172" fill="url(#bc-shard-deep)" opacity="0.8" />

      {/* Background Dark Shard (Right) */}
      <polygon points="124,172 134,115 118,75 106,172" fill="#075985" opacity="0.8" />

      {/* Main Left Wing Crystal */}
      <polygon points="80,172 58,100 84,45 98,110" fill="url(#bc-shard-cyan)" />
      <polygon points="84,45 98,110 94,172 80,172" fill="url(#bc-shard-deep)" />

      {/* Main Right Wing Crystal */}
      <polygon points="120,172 142,100 116,45 102,110" fill="url(#bc-shard-cyan)" />
      <polygon points="116,45 102,110 106,172 120,172" fill="#0c4a6e" />

      {/* Tall Soaring Center Crystal Obelisk */}
      <polygon points="100,24 88,96 100,172 100,24" fill="url(#bc-shard-light)" />
      <polygon points="100,24 112,96 100,172 100,24" fill="url(#bc-shard-cyan)" />

      {/* Internal Forward Diamond Prism */}
      <polygon points="100,65 114,105 100,145 86,105" fill="#e0f2fe" fillOpacity="0.45" stroke="#bae6fd" strokeWidth="0.8" />
      <polygon points="100,75 108,105 100,135 92,105" fill="#ffffff" fillOpacity="0.65" />

      {/* Sharp Specular Bevel Highlights */}
      <line x1="100" y1="24" x2="100" y2="172" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.9" />
      <line x1="100" y1="24" x2="84" y2="45" stroke="#e0f2fe" strokeWidth="0.8" strokeOpacity="0.8" />
      <line x1="100" y1="24" x2="116" y2="45" stroke="#e0f2fe" strokeWidth="0.8" strokeOpacity="0.8" />
      <line x1="84" y1="45" x2="58" y2="100" stroke="#bae6fd" strokeWidth="0.6" strokeOpacity="0.7" />
      <line x1="116" y1="45" x2="142" y2="100" stroke="#bae6fd" strokeWidth="0.6" strokeOpacity="0.7" />

      {/* Apex Technological Sparkle */}
      <circle cx="100" cy="24" r="2" fill="#ffffff" />
      <path d="M100 16 L100 32 M92 24 L108 24" stroke="#ffffff" strokeWidth="1" strokeLinecap="round" />
      <path d="M95 19 L105 29 M95 29 L105 19" stroke="#7dd3fc" strokeWidth="0.6" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Universal TrophyIllustration Component
 */
export default function TrophyIllustration({
  variant,
  className
}: {
  variant: Achievement["trophyVariant"];
  className?: string;
}) {
  switch (variant) {
    case "silver-crystal":
      return <SilverCrystalTrophy className={className} />;
    case "bronze-laurel":
      return <BronzeLaurelTrophy className={className} />;
    case "gold-star":
      return <GoldStarTrophy className={className} />;
    case "blue-crystal":
      return <BlueCrystalTrophy className={className} />;
    default:
      return null;
  }
}
