"use client";

import React, { useEffect, useRef, useState } from "react";
import { journeyData } from "@/content/journey";
import {
  getGSAP,
  prefersReducedMotion,
  animateLineMaskReveal,
  animateDividerDraw,
} from "@/lib/gsap";
import { ArrowRight, GraduationCap } from "lucide-react";

export const Journey: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeChapter = journeyData[activeIndex] ?? journeyData[0];

  // Section entrance on scroll
  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;
    const { gsap } = getGSAP();

    const ctx = gsap.context(() => {
      animateLineMaskReveal(containerRef.current!);
      animateDividerDraw(containerRef.current!);

      gsap.fromTo(
        "[data-journey-reveal]",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 82%",
            once: true,
            toggleActions: "play none none none",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Smooth GSAP transition on chapter switch
  useEffect(() => {
    if (prefersReducedMotion() || !stageRef.current) return;
    const { gsap } = getGSAP();

    gsap.fromTo(
      stageRef.current,
      { opacity: 0, y: 14 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto",
      }
    );
  }, [activeChapter.id]);

  return (
    <section
      id="journey"
      ref={containerRef}
      className="bg-[#0A0B0D] text-primary py-24 sm:py-32 px-6 sm:px-8 max-w-7xl mx-auto z-10 relative"
    >
      {/* Header */}
      <div className="mb-10 sm:mb-12">
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs mb-3">
          <span className="font-bold text-[#F59E0B] tracking-widest uppercase">
            04 / JOURNEY
          </span>
          <span className="text-primary-muted uppercase tracking-widest">
            GANPAT UNIVERSITY · 2023 — 2027
          </span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-primary tracking-tight leading-tight mt-1">
          <span className="block overflow-hidden">
            <span data-reveal-line className="block will-change-transform">
              Learning by{" "}
              <span className="font-serif italic font-normal text-[#F59E0B]">
                building.
              </span>
            </span>
          </span>
        </h2>

        <p className="text-sm sm:text-base text-primary-muted mt-3 max-w-2xl leading-relaxed">
          Academic foundations in Computer Engineering (Artificial Intelligence) at Ganpat University paired with applied systems engineering.
        </p>

        <div data-reveal-divider className="w-full h-px bg-white/10 mt-8" />
      </div>

      {/* Horizontal Chapter Selector */}
      <div
        data-journey-reveal
        role="tablist"
        aria-label="Journey chapters"
        className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10"
      >
        {journeyData.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`text-left p-4 sm:p-5 rounded-xl border transition-colors duration-200 flex items-center justify-between gap-4 ${
                isActive
                  ? "bg-[#121418] border-[#F59E0B]/60 text-primary"
                  : "bg-transparent border-white/10 text-primary-muted hover:border-white/25 hover:text-primary"
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono text-[11px] mb-1">
                  <span
                    className={`font-bold ${
                      isActive ? "text-[#F59E0B]" : "text-primary-muted"
                    }`}
                  >
                    CHAPTER 0{idx + 1}
                  </span>
                  <span className="text-white/20">•</span>
                  <span>{item.year}</span>
                </div>
                <p className="text-sm sm:text-base font-bold truncate">
                  {item.organization}
                </p>
                <p className="font-mono text-xs text-primary-muted truncate mt-0.5">
                  {item.title}
                </p>
              </div>

              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  isActive ? "bg-[#F59E0B]" : "bg-white/15"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Split Editorial Stage */}
      <div
        data-journey-reveal
        className="rounded-2xl bg-[#121418] border border-white/10 p-6 sm:p-8 lg:p-10"
      >
        <div
          ref={stageRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start will-change-transform"
        >
          {/* Left Column: Oversized Chapter Number, Badge, Title & Summary (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="font-mono text-5xl sm:text-6xl font-extrabold text-[#F59E0B]/90 leading-none">
                  0{activeIndex + 1}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0A0B0D] border border-white/10 font-mono text-[11px] uppercase tracking-wider text-primary-muted">
                  <GraduationCap className="w-3.5 h-3.5 text-[#F59E0B]" />
                  {activeChapter.type} · {activeChapter.year}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight leading-snug mb-2">
                {activeChapter.title}
              </h3>

              <p className="font-mono text-xs text-[#F59E0B] uppercase tracking-wider mb-4">
                {activeChapter.organization}
              </p>

              <p className="text-sm sm:text-base text-primary-muted leading-relaxed">
                {activeChapter.description}
              </p>
            </div>
          </div>

          {/* Right Column: Structured Highlight Rows (7 Cols) */}
          <div className="lg:col-span-7 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-primary-muted mb-3">
              Core Focus Areas &amp; Engineering Outcomes
            </p>

            {activeChapter.highlights.map((highlight, hIdx) => (
              <div
                key={highlight}
                className="p-4 sm:p-5 rounded-xl bg-[#0A0B0D] border border-white/10 hover:border-amber-500/40 transition-colors duration-200 flex items-start gap-4"
              >
                <span className="font-mono text-xs font-bold text-[#F59E0B] pt-0.5 shrink-0">
                  0{hIdx + 1}
                </span>
                <p className="text-sm text-primary leading-relaxed flex-1">
                  {highlight}
                </p>
                <ArrowRight className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
