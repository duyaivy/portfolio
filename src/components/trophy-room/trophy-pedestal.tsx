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

  // Variant-specific styling tokens for spotlights, plaques, and glows
  const spotlightColor = isGoldStar
    ? "from-amber-300/35 via-amber-400/15 to-transparent"
    : isBlueCrystal
      ? "from-cyan-300/30 via-sky-500/15 to-transparent"
      : isBronzeLaurel
        ? "from-amber-200/25 via-amber-600/10 to-transparent"
        : "from-slate-200/25 via-blue-200/10 to-transparent";

  const spotlightHoverColor = isGoldStar
    ? "group-hover:from-amber-300/70 group-hover:via-amber-400/30 group-focus-visible:from-amber-300/70"
    : isBlueCrystal
      ? "group-hover:from-cyan-300/65 group-hover:via-sky-400/30 group-focus-visible:from-cyan-300/65"
      : isBronzeLaurel
        ? "group-hover:from-amber-300/55 group-hover:via-amber-500/25 group-focus-visible:from-amber-300/55"
        : "group-hover:from-slate-100/55 group-hover:via-sky-200/25 group-focus-visible:from-slate-100/55";

  // Silhouette aura glow on hover (conforms to trophy contours, NOT a square box!)
  const hoverTrophyGlow = isGoldStar
    ? "group-hover:drop-shadow-[0_0_28px_rgba(250,204,21,0.65)]"
    : isBlueCrystal
      ? "group-hover:drop-shadow-[0_0_28px_rgba(14,165,233,0.65)]"
      : isBronzeLaurel
        ? "group-hover:drop-shadow-[0_0_28px_rgba(245,158,11,0.55)]"
        : "group-hover:drop-shadow-[0_0_28px_rgba(148,163,184,0.6)]";

  const plaqueBorder = isGoldStar
    ? "border-amber-400/60 group-hover:border-amber-300 group-focus-visible:border-amber-300"
    : isBlueCrystal
      ? "border-sky-400/50 group-hover:border-cyan-300 group-focus-visible:border-cyan-300"
      : isBronzeLaurel
        ? "border-amber-600/50 group-hover:border-amber-400 group-focus-visible:border-amber-400"
        : "border-slate-400/50 group-hover:border-slate-200 group-focus-visible:border-slate-200";

  const plaqueGradient = isGoldStar
    ? "from-[#2e1d05] via-[#452b0a] to-[#221503]"
    : isBlueCrystal
      ? "from-[#081b2e] via-[#0d2a45] to-[#061423]"
      : isBronzeLaurel
        ? "from-[#291407] via-[#3d1f0b] to-[#1f0e04]"
        : "from-[#1b222c] via-[#28323f] to-[#151a22]";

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
        "group relative flex cursor-pointer flex-col items-center justify-between",
        "w-full rounded-xl p-2 sm:p-3 outline-none transition-all duration-300",
        "focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818]"
      )}
    >
      {/* Overhead Spotlight Fixture */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Spotlight Hardware Canister */}
        <div className="relative flex h-3 w-8 items-center justify-center rounded-b-md border border-white/20 bg-gradient-to-b from-[#222222] to-[#111111] shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          <div
            className={cn(
              "h-1 w-4 rounded-full transition-all duration-300",
              isGoldStar
                ? "bg-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.8)]"
                : isBlueCrystal
                  ? "bg-cyan-300 shadow-[0_0_8px_rgba(56,189,248,0.8)]"
                  : isBronzeLaurel
                    ? "bg-amber-200 shadow-[0_0_8px_rgba(245,158,11,0.6)]"
                    : "bg-slate-200 shadow-[0_0_8px_rgba(226,232,240,0.6)]",
              "group-hover:scale-110 group-focus-visible:scale-110"
            )}
          />
        </div>

        {/* Dynamic Conical Spotlight Beam */}
        <div
          className={cn(
            "pointer-events-none absolute top-3 h-[250px] w-[180px] sm:h-[280px] sm:w-[210px]",
            "[clip-path:polygon(42%_0%,58%_0%,100%_100%,0%_100%)]",
            "bg-gradient-to-b transition-all duration-500 ease-out",
            spotlightColor,
            spotlightHoverColor,
            isGoldStar ? "opacity-45" : "opacity-35",
            "group-hover:opacity-90 group-focus-visible:opacity-90"
          )}
        />
      </div>

      {/* Trophy Display Stage */}
      <div className="relative z-20 my-2 flex h-[190px] w-full items-center justify-center sm:h-[220px]">
        {/* Ambient Floor Shadow under Trophy */}
        <div
          className={cn(
            "absolute bottom-2 h-5 w-32 rounded-[100%] bg-black/60 blur-[6px] transition-transform duration-300",
            "group-hover:scale-90 group-focus-visible:scale-90"
          )}
        />

        {/* Trophy Illustration Container with Hover Lift & Organic Aura Glow (No square box!) */}
        <div
          className={cn(
            "relative h-[175px] w-[175px] sm:h-[205px] sm:w-[205px]",
            "transition-all duration-300 ease-out will-change-transform",
            "group-hover:-translate-y-2.5 group-hover:scale-[1.04]",
            "group-focus-visible:-translate-y-2.5 group-focus-visible:scale-[1.04]",
            hoverTrophyGlow
          )}
        >
          <TrophyIllustration
            variant={achievement.trophyVariant}
            className="transition-all duration-300"
          />
        </div>
      </div>

      {/* Architectural Display Pedestal Plinth */}
      <div className="relative z-20 flex w-full max-w-[225px] flex-col items-center">
        {/* Plinth Top Rim (Perspective Shelf Lip) */}
        <div className="h-1.5 w-full rounded-t-sm bg-gradient-to-r from-[#2a2a2a] via-[#484848] to-[#2a2a2a] shadow-inner" />

        {/* Plinth Front Facade */}
        <div className="relative flex w-full flex-col items-center justify-center border-t border-white/10 bg-gradient-to-b from-[#222222] via-[#1a1a1a] to-[#141414] px-2 py-3 shadow-[0_8px_16px_rgba(0,0,0,0.5)]">
          {/* Subtle Pedestal Floor Reflection Line */}
          <div className="absolute top-0 h-[1px] w-4/5 bg-gradient-to-r from-transparent via-white/25 to-transparent" />

          {/* Engraved Metallic Museum Nameplate */}
          <div
            className={cn(
              "relative w-full rounded-md border px-2 py-2 shadow-[inset_0_1px_2px_rgba(255,255,255,0.15),0_2px_6px_rgba(0,0,0,0.6)]",
              "bg-gradient-to-b transition-all duration-300",
              plaqueGradient,
              plaqueBorder
            )}
          >
            {/* 4 Corner Screws / Studs */}
            <span className="absolute top-1 left-1 size-1 rounded-full bg-black/70 shadow-[inset_0_0.5px_0.5px_rgba(255,255,255,0.4)]" />
            <span className="absolute top-1 right-1 size-1 rounded-full bg-black/70 shadow-[inset_0_0.5px_0.5px_rgba(255,255,255,0.4)]" />
            <span className="absolute bottom-1 left-1 size-1 rounded-full bg-black/70 shadow-[inset_0_0.5px_0.5px_rgba(255,255,255,0.4)]" />
            <span className="absolute bottom-1 right-1 size-1 rounded-full bg-black/70 shadow-[inset_0_0.5px_0.5px_rgba(255,255,255,0.4)]" />

            {/* Nameplate Content - Fully readable with wrap support, never truncated */}
            <div className="flex flex-col items-center text-center">
              <span
                className={cn(
                  "flex min-h-[30px] items-center justify-center text-center text-[10.5px] font-bold uppercase tracking-[1px] leading-tight transition-colors duration-300 sm:text-[11.5px]",
                  plaqueAccentText
                )}
              >
                {achievement.shortTitle}
              </span>

              <div className="mt-1 flex items-center justify-center gap-1.5 text-[9px] font-medium tracking-[0.8px] text-white/60">
                {achievement.year && (
                  <span className="text-white/70">{achievement.year}</span>
                )}
                {achievement.score && (
                  <span className="font-semibold text-sky-300">
                    {achievement.score} PTS
                  </span>
                )}
                {achievement.issuer && !achievement.year && (
                  <span className="text-white/70">{achievement.issuer}</span>
                )}
              </div>
            </div>

            {/* Nameplate Sheen Gradient Animation on Hover */}
            <div className="pointer-events-none absolute inset-0 rounded-md bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
          </div>

          {/* Interactive Hint Indicator */}
          <div className="mt-2 flex items-center gap-1 opacity-60 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            <span className="size-1 rounded-full bg-primary" />
            <span className="text-[9px] font-semibold uppercase tracking-[1px] text-white/50 group-hover:text-primary">
              View Details
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
