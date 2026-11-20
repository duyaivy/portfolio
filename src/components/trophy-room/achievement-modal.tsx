"use client";

import {
  Award,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Maximize2,
  Sparkles,
  X
} from "lucide-react";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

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
  const [mounted, setMounted] = useState(false);
  const [showFullCert, setShowFullCert] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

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
        if (showFullCert) {
          setShowFullCert(false);
        } else {
          onClose();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      clearTimeout(timer);
    };
  }, [achievement, onClose, showFullCert]);

  if (!mounted || !achievement) return null;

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

  const glowColor = isGoldStar
    ? "bg-amber-500/25"
    : isBlueCrystal
      ? "bg-sky-500/25"
      : isBronzeLaurel
        ? "bg-amber-600/25"
        : "bg-slate-400/20";

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="achievement-modal-title"
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-5 md:p-6"
    >
      {/* Blurred Dim Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Main Modal Dialog Box */}
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "relative z-10 flex flex-col overflow-hidden rounded-2xl border border-white/15",
          "bg-[#181818] text-white shadow-[0_24px_70px_rgba(0,0,0,0.9)]",
          "w-[94vw] sm:w-[620px] md:w-[740px] lg:w-[860px] max-w-4xl max-h-[90vh]",
          "animate-in fade-in zoom-in-95 duration-200 ease-out"
        )}
      >
        {/* Subtle Ambient Radial Backlight */}
        <div
          className={cn(
            "pointer-events-none absolute -top-24 left-1/2 h-64 w-[480px] -translate-x-1/2 rounded-full blur-3xl",
            glowColor
          )}
        />

        {/* Header Bar */}
        <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-white/10 bg-[#1f1f1f]/80 px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="size-2 rounded-full bg-primary shadow-[0_0_8px_rgba(218,41,28,0.8)]" />
            <span className="text-[11px] font-bold uppercase tracking-[2px] text-white/70">
              Exhibition Archive • Record
            </span>
            <span
              className={cn(
                "hidden sm:inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                badgeBg
              )}
            >
              {achievement.category}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close detail modal"
            className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X size={16} />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="relative z-10 flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6 space-y-6">
          {/* Top Hero: Trophy & Title Card */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
            {/* Trophy Pedestal Display Card */}
            <div className="relative flex h-44 w-36 shrink-0 self-center items-center justify-center rounded-xl border border-white/10 bg-gradient-to-b from-[#252525] to-[#141414] p-3 shadow-inner sm:self-start sm:h-48 sm:w-40">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent rounded-t-xl" />
              <TrophyIllustration
                variant={achievement.trophyVariant}
                className="h-full w-full"
              />
            </div>

            {/* Title & Metadata */}
            <div className="flex flex-1 flex-col text-left">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "inline-flex sm:hidden items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                    badgeBg
                  )}
                >
                  <Award size={11} />
                  {achievement.category}
                </span>

                {achievement.year && (
                  <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-white/75">
                    <Calendar size={12} className="text-white/40" />
                    {achievement.date || achievement.year}
                  </span>
                )}

                {achievement.issuer && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-gray-400">
                    Trao bởi:{" "}
                    <strong className="text-white/90">
                      {achievement.issuer}
                    </strong>
                  </span>
                )}
              </div>

              <h3
                id="achievement-modal-title"
                className={cn(
                  "mt-2 text-xl font-black leading-snug sm:text-2xl",
                  accentColor
                )}
              >
                {achievement.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-gray-300">
                {achievement.description}
              </p>

              {/* Stats Grid Pills */}
              {achievement.stats && achievement.stats.length > 0 && (
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {achievement.stats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-white/10 bg-[#202020] px-3 py-2 text-center"
                    >
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        {stat.label}
                      </span>
                      <span className="mt-0.5 block text-sm font-black text-white">
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Certificate / Official Award Document Preview */}
          {achievement.certificateImage && (
            <div className="rounded-xl border border-white/10 bg-[#1f1f1f] p-3.5 sm:p-4">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles size={14} className="text-amber-400" />
                  <span className="text-xs font-bold uppercase tracking-[1.5px] text-white/80">
                    Bằng khen &amp; Chứng nhận chính thức
                  </span>
                </div>

                <a
                  href={achievement.certificateImage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-sky-400 hover:text-sky-300 transition-colors"
                >
                  <Maximize2 size={12} />
                  Mở ảnh gốc
                </a>
              </div>

              {/* Interactive Certificate View Container */}
              <div
                onClick={() => setShowFullCert(true)}
                className="group relative cursor-pointer overflow-hidden rounded-lg border border-white/15 bg-black/40 p-2 transition-all hover:border-white/30"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded shadow-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={achievement.certificateImage}
                    alt={`Chứng nhận ${achievement.title}`}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20 flex items-center justify-center">
                    <span className="rounded-full bg-black/75 px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 flex items-center gap-1.5 shadow-lg">
                      <Maximize2 size={13} />
                      Click để phóng to
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Key Highlights / Criteria Section */}
          {achievement.highlights && achievement.highlights.length > 0 && (
            <div className="rounded-xl border border-white/10 bg-[#1c1c1c] p-4 sm:p-5">
              <h4 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[1.5px] text-white/70">
                <CheckCircle2 size={14} className="text-emerald-400" />
                Điểm nổi bật &amp; Tiêu chí đạt được
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
                {achievement.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="relative z-10 flex shrink-0 flex-wrap items-center justify-between border-t border-white/10 bg-[#1a1a1a] px-5 py-3.5 sm:px-6">
          <span className="text-[11px] text-gray-400">
            Hồ sơ thành tích được lưu trữ vĩnh viễn trong triển lãm cá nhân
          </span>

          <div className="flex items-center gap-3">
            {achievement.certificateImage && (
              <a
                href={achievement.certificateImage}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10"
              >
                <ExternalLink size={13} />
                Xem chứng chỉ
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-primary px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-primary-hover cursor-pointer"
            >
              Đóng
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Full Size Certificate Preview */}
      {showFullCert && achievement.certificateImage && (
        <div
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/95 p-4 backdrop-blur-lg"
          onClick={() => setShowFullCert(false)}
        >
          <button
            type="button"
            onClick={() => setShowFullCert(false)}
            className="absolute top-5 right-5 flex size-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            aria-label="Close enlarged certificate"
          >
            <X size={20} />
          </button>
          <div
            className="relative max-h-[92vh] max-w-[95vw] overflow-hidden rounded-xl border border-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={achievement.certificateImage}
              alt={`Chứng nhận ${achievement.title}`}
              className="max-h-[88vh] max-w-full object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );

  return createPortal(modalContent, document.body);
}
