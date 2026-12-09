"use client";

import React, { useEffect, useRef } from "react";
import { ProjectBrowser } from "@/components/ui/ProjectBrowser";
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
      className="bg-white border-y border-zinc-200 text-[#0F1115] py-24 sm:py-32 relative z-10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <ProjectBrowser />
      </div>
    </section>
  );
};
