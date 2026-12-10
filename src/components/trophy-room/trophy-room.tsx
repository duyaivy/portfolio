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
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) {
        gsap.set(
          [
            ".trophy-header-reveal",
            cabinetRef.current,
            ".trophy-item-reveal"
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

      // 1. Header reveals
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

      // 3. Trophies settle in onto pedestals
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
        <div className="absolute top-1/4 left-1/4 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(218,41,28,0.06)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute top-1/3 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.05)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute top-1/3 right-1/4 h-[400px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(2,132,199,0.05)_0%,transparent_70%)] blur-3xl" />
      </div>

      {/* Main Container - Standard Left Alignment matching all other sections */}
      <div className="container relative z-10">
        {/* Clean Left-Aligned Section Title matching About Me, Tech Stack, My Projects */}
        <div className="trophy-header-reveal mb-8">
          <SectionTitle title="My Trophy Room" />
        </div>

        {/* 2D Exhibition Trophy Cabinet */}
        <div
          ref={cabinetRef}
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#121212] shadow-[0_32px_96px_rgba(0,0,0,0.85)]"
        >
          {/* Cabinet Top Gallery Rail */}
          <div className="relative z-30 flex h-11 w-full items-center justify-between border-b border-white/10 bg-gradient-to-r from-[#1c1c1c] via-[#242424] to-[#1c1c1c] px-6 sm:px-8">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-primary shadow-[0_0_8px_rgba(218,41,28,0.8)]" />
              <span className="text-[11px] font-bold uppercase tracking-[2px] text-white/70">
                Permanent Collection
              </span>
            </div>

            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-white/40">
              <span>Est. 2024–2026</span>
            </div>
          </div>

          {/* Cabinet Interior Exhibition Stage */}
          <div className="relative px-3 pt-6 pb-6 sm:px-6 sm:pt-8 sm:pb-8 lg:px-8">
            {/* Interior Back Wall Atmosphere */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(40,40,40,0.6)_0%,rgba(16,16,16,0.95)_100%)]" />

            {/* Subtle Vertical Architectural Slats in background */}
            <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent_110px,rgba(255,255,255,0.015)_111px,rgba(255,255,255,0.015)_112px)] opacity-60" />

            {/* Four Trophies Grid (4 cols on desktop, 2 cols on mobile/tablet) */}
            <div className="relative z-10 grid grid-cols-2 gap-y-10 gap-x-3 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-4">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="trophy-item-reveal flex justify-center"
                >
                  <TrophyPedestal
                    achievement={achievement}
                    onSelect={(item) => setSelectedAchievement(item)}
                  />
                </div>
              ))}
            </div>

            {/* Clean Shelf Base Ledge */}
            <div className="relative z-20 mt-6">
              <div className="h-2.5 w-full rounded-t-sm border-t border-white/20 bg-gradient-to-r from-[#282828] via-[#3d3d3d] to-[#282828] shadow-[0_-4px_16px_rgba(0,0,0,0.6)]" />
            </div>
          </div>

          {/* Cabinet Base Plinth Foundation */}
          <div className="h-2.5 w-full border-t border-black bg-gradient-to-r from-[#141414] via-[#1a1a1a] to-[#141414]" />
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
