"use client";

import React, { KeyboardEvent } from "react";

import { Achievement } from "@/src/data/achievements";
import { cn } from "@/src/lib/utils";

import TrophyIllustration from "./trophy-illustrations";

interface TrophyPedestalProps {
  achievement: Achievement;
  onSelect: (achievement: Achievement) => void;
}

export default function TrophyPedestal({
  achievement,
  onSelect
}: TrophyPedestalProps) {
  const isGoldStar = achievement.trophyVariant === "gold-star";
  const isBlueCrystal = achievement.trophyVariant === "blue-crystal";
  const isBronzeLaurel = achievement.trophyVariant === "bronze-laurel";

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(achievement);
    }
  };

  // Grand Architectural Spotlights
  const spotlightColor = isGoldStar
    ? "from-amber-300/40 via-amber-500/15 to-transparent"
    : isBlueCrystal
      ? "from-cyan-300/35 via-sky-500/15 to-transparent"
      : isBronzeLaurel
        ? "from-amber-200/30 via-amber-600/12 to-transparent"
        : "from-slate-200/30 via-blue-300/12 to-transparent";

  const spotlightHoverColor = isGoldStar
    ? "group-hover:from-amber-300/80 group-hover:via-amber-400/35 group-focus-visible:from-amber-300/80"
    : isBlueCrystal
      ? "group-hover:from-cyan-300/75 group-hover:via-sky-400/35 group-focus-visible:from-cyan-300/75"
      : isBronzeLaurel
        ? "group-hover:from-amber-300/65 group-hover:via-amber-500/30 group-focus-visible:from-amber-300/65"
        : "group-hover:from-slate-100/65 group-hover:via-sky-200/30 group-focus-visible:from-slate-100/65";

  // Silhouette aura glow on hover
  const hoverTrophyGlow = isGoldStar
    ? "group-hover:drop-shadow-[0_0_36px_rgba(250,204,21,0.75)]"
    : isBlueCrystal
      ? "group-hover:drop-shadow-[0_0_36px_rgba(14,165,233,0.75)]"
      : isBronzeLaurel
        ? "group-hover:drop-shadow-[0_0_36px_rgba(245,158,11,0.65)]"
        : "group-hover:drop-shadow-[0_0_36px_rgba(148,163,184,0.7)]";

  // Pedestal Metallic Plaques
  const plaqueBorder = isGoldStar
    ? "border-amber-400/70 group-hover:border-amber-300 group-hover:shadow-[0_0_15px_rgba(251,191,36,0.3)]"
    : isBlueCrystal
      ? "border-sky-400/60 group-hover:border-cyan-300 group-hover:shadow-[0_0_15px_rgba(56,189,248,0.3)]"
      : isBronzeLaurel
        ? "border-amber-600/60 group-hover:border-amber-400 group-hover:shadow-[0_0_15px_rgba(245,158,11,0.25)]"
        : "border-slate-400/60 group-hover:border-slate-200 group-hover:shadow-[0_0_15px_rgba(226,232,240,0.25)]";

  const plaqueGradient = isGoldStar
    ? "from-[#382307] via-[#52330a] to-[#241703]"
    : isBlueCrystal
      ? "from-[#082038] via-[#0e3455] to-[#06182a]"
      : isBronzeLaurel
        ? "from-[#331908] via-[#47240c] to-[#221004]"
        : "from-[#1e2633] via-[#2d3a4d] to-[#161d27]";

  const plaqueAccentText = isGoldStar
    ? "text-amber-200 group-hover:text-amber-100"
    : isBlueCrystal
      ? "text-cyan-200 group-hover:text-cyan-100"
      : isBronzeLaurel
        ? "text-amber-300 group-hover:text-amber-200"
        : "text-slate-200 group-hover:text-white";

  return (
    <div
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-label={`View details for achievement: ${achievement.title}`}
      onClick={() => onSelect(achievement)}
      onKeyDown={handleKeyDown}
      className={cn(
        "group relative flex w-full cursor-pointer flex-col items-center justify-between",
        "rounded-2xl p-2 sm:p-3 outline-none transition-all duration-300",
        "hover:bg-white/[0.02] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818]"
      )}
    >
      {/* 1. Overhead Spotlighting Fixture */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Gallery Lighting Rail Canister */}
        <div className="relative flex h-3.5 w-10 items-center justify-center rounded-b-md border border-white/25 bg-gradient-to-b from-[#2a2a2a] to-[#121212] shadow-[0_4px_12px_rgba(0,0,0,0.9)]">
          <div
            className={cn(
              "h-1.5 w-5 rounded-full transition-all duration-300",
              isGoldStar
                ? "bg-amber-300 shadow-[0_0_10px_rgba(251,191,36,0.9)]"
                : isBlueCrystal
                  ? "bg-cyan-300 shadow-[0_0_10px_rgba(56,189,248,0.9)]"
                  : isBronzeLaurel
                    ? "bg-amber-200 shadow-[0_0_10px_rgba(245,158,11,0.7)]"
                    : "bg-slate-200 shadow-[0_0_10px_rgba(226,232,240,0.7)]",
              "group-hover:scale-125 group-focus-visible:scale-125"
            )}
          />
        </div>

        {/* Dynamic Conical Spotlight Beam */}
        <div
          className={cn(
            "pointer-events-none absolute top-3.5 h-[280px] w-[210px] sm:h-[310px] sm:w-[240px]",
            "[clip-path:polygon(40%_0%,60%_0%,100%_100%,0%_100%)]",
            "bg-gradient-to-b transition-all duration-500 ease-out",
            spotlightColor,
            spotlightHoverColor,
            isGoldStar ? "opacity-55" : "opacity-45",
            "group-hover:opacity-95 group-focus-visible:opacity-95"
          )}
        />
      </div>

      {/* 2. Grand Trophy Display Stage */}
      <div className="relative z-20 my-2 flex h-[215px] w-full items-center justify-center sm:h-[245px]">
        {/* Illuminated Glass Stage Base Ring */}
        <div className="absolute bottom-2 flex flex-col items-center">
          <div
            className={cn(
              "h-7 w-40 rounded-[100%] border border-white/20 bg-gradient-to-b from-white/10 to-transparent blur-[1px] transition-all duration-300",
              "group-hover:scale-105 group-hover:border-white/40",
              isGoldStar && "border-amber-400/40 bg-amber-400/10",
              isBlueCrystal && "border-cyan-400/40 bg-cyan-400/10"
            )}
          />
          <div className="h-4 w-32 -mt-3.5 rounded-[100%] bg-black/75 blur-[5px]" />
        </div>

        {/* Trophy Illustration with 3D Float & Aura Glow */}
        <div
          className={cn(
            "relative h-[195px] w-[195px] sm:h-[225px] sm:w-[225px]",
            "transition-all duration-300 ease-out will-change-transform",
            "group-hover:-translate-y-3 group-hover:scale-[1.05]",
            "group-focus-visible:-translate-y-3 group-focus-visible:scale-[1.05]",
            hoverTrophyGlow
          )}
        >
          <TrophyIllustration
            variant={achievement.trophyVariant}
            className="transition-all duration-300"
          />
        </div>
      </div>

      {/* 3. Grand Museum Pedestal Plinth */}
      <div className="relative z-20 flex w-full max-w-[245px] flex-col items-center">
        {/* Tier 1: Plinth Top Perspective Shelf Lip */}
        <div className="h-2 w-full rounded-t-sm border-t border-white/30 bg-gradient-to-r from-[#2a2a2a] via-[#484848] to-[#2a2a2a] shadow-inner" />

        {/* Tier 2: Heavy Obsidian Pedestal Block */}
        <div className="relative flex w-full flex-col items-center justify-center border-t border-white/10 bg-gradient-to-b from-[#242424] via-[#1a1a1a] to-[#121212] px-2.5 py-3 shadow-[0_12px_24px_rgba(0,0,0,0.7)]">
          {/* Subtle Top Reflection Line */}
          <div className="absolute top-0 h-[1px] w-4/5 bg-gradient-to-r from-transparent via-white/30 to-transparent" />

          {/* Engraved Metallic Museum Plaque */}
          <div
            className={cn(
              "relative w-full rounded-md border px-2.5 py-2 shadow-[inset_0_1px_2px_rgba(255,255,255,0.2),0_4px_10px_rgba(0,0,0,0.6)]",
              "bg-gradient-to-b transition-all duration-300",
              plaqueGradient,
              plaqueBorder
            )}
          >
            {/* 4 Corner Screws / Studs */}
            <span className="absolute top-1 left-1 size-1 rounded-full bg-black/80 shadow-[inset_0_0.5px_0.5px_rgba(255,255,255,0.5)]" />
            <span className="absolute top-1 right-1 size-1 rounded-full bg-black/80 shadow-[inset_0_0.5px_0.5px_rgba(255,255,255,0.5)]" />
            <span className="absolute bottom-1 left-1 size-1 rounded-full bg-black/80 shadow-[inset_0_0.5px_0.5px_rgba(255,255,255,0.5)]" />
            <span className="absolute bottom-1 right-1 size-1 rounded-full bg-black/80 shadow-[inset_0_0.5px_0.5px_rgba(255,255,255,0.5)]" />

            {/* Plaque Title */}
            <div className="flex flex-col items-center text-center">
              <span
                className={cn(
                  "flex min-h-[30px] items-center justify-center text-center text-[11px] font-black uppercase tracking-[1.2px] leading-tight transition-colors duration-300 sm:text-[12px]",
                  plaqueAccentText
                )}
              >
                {achievement.shortTitle}
              </span>

              {/* Subtitle / Year / Points */}
              <div className="mt-1 flex items-center justify-center gap-1.5 text-[9.5px] font-semibold tracking-[0.8px] text-white/70">
                {achievement.year && (
                  <span className="text-white/80">{achievement.year}</span>
                )}
                {achievement.score && (
                  <span className="font-extrabold text-sky-300">
                    {achievement.score} PTS
                  </span>
                )}
              </div>
            </div>

            {/* Plaque Sheen Gradient Animation on Hover */}
            <div className="pointer-events-none absolute inset-0 rounded-md bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
          </div>

          {/* Clean Interactive Inspection Hint */}
          <div className="mt-2 flex items-center gap-1.5 opacity-60 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            <span className="size-1 rounded-full bg-primary shadow-[0_0_6px_rgba(218,41,28,0.9)]" />
            <span className="text-[9.5px] font-bold uppercase tracking-[1.2px] text-white/60 group-hover:text-primary transition-colors">
              View Details
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
