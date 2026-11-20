"use client";

import { Award, Calendar, CheckCircle, ExternalLink, X } from "lucide-react";
import React, { useEffect, useRef } from "react";

import { Achievement } from "@/src/data/achievements";
import { cn } from "@/src/lib/utils";

import TrophyIllustration from "./trophy-illustrations";

interface AchievementModalProps {
  achievement: Achievement | null;
  onClose: () => void;
}

export default function AchievementModal({
  achievement,
  onClose
}: AchievementModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Close on Escape key & manage scroll lock
  useEffect(() => {
    if (!achievement) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Set initial focus to close button
    const timer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      clearTimeout(timer);
    };
  }, [achievement, onClose]);

  if (!achievement) return null;

  const isGoldStar = achievement.trophyVariant === "gold-star";
  const isBlueCrystal = achievement.trophyVariant === "blue-crystal";
  const isBronzeLaurel = achievement.trophyVariant === "bronze-laurel";

  const accentColor = isGoldStar
    ? "text-amber-300"
    : isBlueCrystal
      ? "text-sky-400"
      : isBronzeLaurel
        ? "text-amber-400"
        : "text-slate-200";

  const badgeBg = isGoldStar
    ? "bg-amber-500/15 border-amber-400/30 text-amber-300"
    : isBlueCrystal
      ? "bg-sky-500/15 border-sky-400/30 text-sky-300"
      : isBronzeLaurel
        ? "bg-amber-600/15 border-amber-500/30 text-amber-400"
        : "bg-slate-500/15 border-slate-400/30 text-slate-300";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="achievement-modal-title"
      className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-6"
    >
      {/* Blurred Dim Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/15",
          "bg-[#1c1c1c] text-white shadow-[0_24px_64px_rgba(0,0,0,0.85)]",
          "animate-in fade-in zoom-in-95 duration-200 ease-out"
        )}
      >
        {/* Subtle Ambient Radial Backlight */}
        <div
          className={cn(
            "pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full blur-3xl opacity-35",
            isGoldStar
              ? "bg-amber-500"
              : isBlueCrystal
                ? "bg-sky-500"
                : isBronzeLaurel
                  ? "bg-amber-700"
                  : "bg-slate-400"
          )}
        />

        {/* Header Bar with Close Button */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-primary" />
            <span className="text-[11px] font-bold uppercase tracking-[2px] text-white/60">
              Exhibition Detail
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close detail modal"
            className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="relative z-10 max-h-[calc(85vh-80px)] overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
          <div className="flex flex-col items-center sm:flex-row sm:items-start sm:gap-8">
            {/* Trophy Artwork Column */}
            <div className="relative mb-6 flex h-48 w-44 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-b from-[#252525] to-[#161616] p-3 shadow-inner sm:mb-0 sm:h-56 sm:w-48">
              <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
              <TrophyIllustration
                variant={achievement.trophyVariant}
                className="h-full w-full"
              />
            </div>

            {/* Content Column */}
            <div className="flex flex-1 flex-col text-left">
              {/* Category Badge */}
              <div className="mb-2.5 flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[1.2px]",
                    badgeBg
                  )}
                >
                  <Award size={12} />
                  {achievement.category}
                </span>

                {achievement.year && (
                  <span className="inline-flex items-center gap-1 text-[12px] font-medium text-white/60">
                    <Calendar size={13} className="text-white/40" />
                    {achievement.year}
                  </span>
                )}
              </div>

              {/* Title */}
              <h3
                id="achievement-modal-title"
                className={cn(
                  "text-xl font-bold leading-snug sm:text-2xl",
                  accentColor
                )}
              >
                {achievement.title}
              </h3>

              {/* Issuer (if present) */}
              {achievement.issuer && (
                <p className="mt-1 text-sm font-medium text-white/70">
                  Đơn vị trao tặng:{" "}
                  <span className="font-semibold text-white">
                    {achievement.issuer}
                  </span>
                </p>
              )}

              {/* TOEIC Score Highlight Pill */}
              {achievement.score && (
                <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-sky-400/40 bg-sky-950/40 px-3.5 py-1.5">
                  <CheckCircle size={15} className="text-sky-400" />
                  <span className="text-xs uppercase tracking-wider text-sky-200">
                    Điểm số đạt được:
                  </span>
                  <span className="text-base font-extrabold text-white">
                    {achievement.score} / 990
                  </span>
                </div>
              )}

              {/* Description */}
              <div className="mt-4 border-t border-white/10 pt-4">
                <p className="text-xs font-bold uppercase tracking-[1.5px] text-white/40">
                  Mô tả thành tựu
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-300">
                  {achievement.description}
                </p>
              </div>

              {/* Conditional Verification / Certificate Link */}
              {(achievement.certificateUrl || achievement.verificationUrl) && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {achievement.certificateUrl && (
                    <a
                      href={achievement.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <ExternalLink size={14} />
                      Xem chứng chỉ
                    </a>
                  )}

                  {achievement.verificationUrl && (
                    <a
                      href={achievement.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-white/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <ExternalLink size={14} />
                      Xác thực trực tuyến
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
