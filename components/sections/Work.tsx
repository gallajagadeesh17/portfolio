"use client";

import React, { useEffect, useRef } from "react";
import { ProjectBrowser } from "@/components/ui/ProjectBrowser";
import { projectsData } from "@/content/projects";
import {
  getGSAP,
  prefersReducedMotion,
  animateLineMaskReveal,
  animateDividerDraw,
} from "@/lib/gsap";

export const Work: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;
    const { gsap } = getGSAP();

    const ctx = gsap.context(() => {
      animateLineMaskReveal(containerRef.current!);
      animateDividerDraw(containerRef.current!);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={containerRef}
      className="bg-[#0A0B0D] text-primary py-24 sm:py-32 px-6 sm:px-8 max-w-7xl mx-auto z-10 relative"
    >
      {/* Editorial Section Header */}
      <div className="mb-12 sm:mb-14">
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs mb-3">
          <span className="font-bold text-[#F59E0B] tracking-widest uppercase">
            02 / SELECTED WORK
          </span>
          <span className="text-primary-muted uppercase tracking-widest">
            {String(projectsData.length).padStart(2, "0")} SYSTEMS · FULL-STACK &amp; AI
          </span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-primary tracking-tight leading-tight mt-1">
          <span className="block overflow-hidden">
            <span data-reveal-line className="block will-change-transform">
              Shipped systems &amp;{" "}
              <span className="font-serif italic font-normal text-[#F59E0B]">
                applied AI.
              </span>
            </span>
          </span>
        </h2>

        <p className="text-sm sm:text-base text-primary-muted mt-3 max-w-2xl leading-relaxed">
          Production full-stack platforms, agentic workflows, and machine learning applications built for real operational problems.
        </p>

        <div
          data-reveal-divider
          className="w-full h-px bg-white/10 mt-8"
        />
      </div>

      <ProjectBrowser />
    </section>
  );
};
