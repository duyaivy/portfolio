"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import React, { useRef, useState } from "react";

import SectionTitle from "@/src/components/section-title";
import { Achievement, achievements } from "@/src/data/achievements";

import AchievementModal from "./achievement-modal";
import TrophyPedestal from "./trophy-pedestal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function TrophyRoom() {
  const sectionRef = useRef<HTMLElement>(null);
  const cabinetRef = useRef<HTMLDivElement>(null);
  const [selectedAchievement, setSelectedAchievement] =
    useState<Achievement | null>(null);

  useGSAP(
    () => {
      // Respect prefers-reduced-motion
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) {
        gsap.set(
          [
            ".trophy-header-reveal",
            cabinetRef.current,
            ".trophy-item-reveal",
            ".shelf-reveal"
          ],
          { opacity: 1, y: 0 }
        );
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          invalidateOnRefresh: true
        }
      });

      // 1. Header reveal
      tl.from(".trophy-header-reveal", {
        opacity: 0,
        y: 24,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out"
      });

      // 2. Exhibition Cabinet Frame fades in
      tl.from(
        cabinetRef.current,
        {
          opacity: 0,
          scale: 0.97,
          duration: 1,
          ease: "power2.out"
        },
        "-=0.4"
      );

      // 3. Trophies stagger in onto pedestals with a smooth settle
      tl.from(
        ".trophy-item-reveal",
        {
          opacity: 0,
          y: 36,
          duration: 0.9,
          stagger: 0.16,
          ease: "back.out(1.4)"
        },
        "-=0.6"
      );

      // 4. Shelf lighting & nameplates gleam
      tl.from(
        ".shelf-reveal",
        {
          opacity: 0,
          scaleX: 0.95,
          duration: 0.8,
          ease: "power2.out"
        },
        "-=0.6"
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="trophy-room"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#181818] py-24 sm:py-32"
    >
      {/* Background Architectural Ambient Lighting */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 right-1/3 h-[500px] w-[800px] rounded-full bg-[radial-gradient(circle,rgba(218,41,28,0.06)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute top-1/3 right-1/4 h-[350px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.06)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute top-1/3 right-10 h-[350px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(2,132,199,0.06)_0%,transparent_70%)] blur-3xl" />
      </div>

      {/* Main Container - Shifted gracefully towards the right as requested */}
      <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 lg:translate-x-8 xl:translate-x-12">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center">
          <div className="trophy-header-reveal">
            <SectionTitle title="My Trophy Room" center className="mb-4" />
          </div>

          <p className="trophy-header-reveal max-w-2xl text-sm font-medium leading-relaxed text-gray-400 sm:text-base">
            Bộ sưu tập các cột mốc danh dự và học bổng ghi nhận hành trình học tập, rèn luyện và nỗ lực phát triển không ngừng.
          </p>
        </div>

        {/* 2D Exhibition Trophy Cabinet */}
        <div
          ref={cabinetRef}
          className="relative mt-16 overflow-hidden rounded-2xl border border-white/10 bg-[#121212] shadow-[0_32px_96px_rgba(0,0,0,0.85)] sm:mt-20"
        >
          {/* Cabinet Top Gallery Molding & Lighting Rail */}
          <div className="relative z-30 flex h-10 w-full items-center justify-between border-b border-white/10 bg-gradient-to-r from-[#1c1c1c] via-[#242424] to-[#1c1c1c] px-6 sm:h-12 sm:px-10">
            {/* Museum Gallery Exhibition Label */}
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-primary shadow-[0_0_8px_rgba(218,41,28,0.8)]" />
              <span className="text-[10px] font-bold uppercase tracking-[2px] text-white/70 sm:text-[11px]">
                Permanent Collection
              </span>
            </div>

            {/* Brass Screws / Accent Studs */}
            <div className="flex items-center gap-3">
              <span className="size-1.5 rounded-full bg-amber-400/60 shadow-sm" />
              <span className="text-[10px] font-semibold tracking-wider text-white/40 uppercase">
                Est. 2024–2026
              </span>
              <span className="size-1.5 rounded-full bg-amber-400/60 shadow-sm" />
            </div>
          </div>

          {/* Cabinet Interior Exhibition Stage */}
          <div className="relative px-3 pt-6 pb-4 sm:px-6 sm:pt-8 sm:pb-6 lg:px-8">
            {/* Interior Back Wall Atmosphere (Subtle Wall Panel Texture) */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(40,40,40,0.6)_0%,rgba(16,16,16,0.95)_100%)]" />

            {/* Subtle Vertical Wood / Metallic Trim Slats in background */}
            <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent_110px,rgba(255,255,255,0.015)_111px,rgba(255,255,255,0.015)_112px)] opacity-60" />

            {/* Four Trophies Grid (4 cols on desktop, 2x2 on mobile/tablet) */}
            <div className="relative z-10 grid grid-cols-2 gap-y-10 gap-x-3 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-4">
              {achievements.map((achievement) => (
                <div key={achievement.id} className="trophy-item-reveal flex justify-center">
                  <TrophyPedestal
                    achievement={achievement}
                    onSelect={(item) => setSelectedAchievement(item)}
                  />
                </div>
              ))}
            </div>

            {/* Lower Architectural Display Shelf (Continuous Mahogany/Slate Ledge) */}
            <div className="shelf-reveal relative z-20 mt-4">
              {/* Shelf Top Surface Reflection & Shadow */}
              <div className="h-3 w-full rounded-t-sm border-t border-white/20 bg-gradient-to-r from-[#282828] via-[#3d3d3d] to-[#282828] shadow-[0_-4px_16px_rgba(0,0,0,0.6)]" />

              {/* Shelf Front Beveled Face */}
              <div className="flex h-5 w-full items-center justify-between border-t border-white/10 bg-gradient-to-b from-[#1e1e1e] to-[#121212] px-6 shadow-inner">
                <span className="text-[9px] font-bold uppercase tracking-[1.5px] text-white/30">
                  Section IV • Personal Honors
                </span>
                <span className="text-[9px] font-semibold text-white/30">
                  {achievements.length} Records
                </span>
              </div>
            </div>
          </div>

          {/* Cabinet Base Plinth (Bottom Foundation) */}
          <div className="h-2 w-full border-t border-black bg-gradient-to-r from-[#141414] via-[#1a1a1a] to-[#141414]" />
        </div>
      </div>

      {/* Accessible Detail Modal - Mounted cleanly in document.body via Portal */}
      <AchievementModal
        achievement={selectedAchievement}
        onClose={() => setSelectedAchievement(null)}
      />
    </section>
  );
}
