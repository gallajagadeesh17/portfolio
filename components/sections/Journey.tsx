"use client";

import React, { useEffect, useRef } from "react";
import { journeyData } from "@/content/journey";
import {
  getGSAP,
  prefersReducedMotion,
  animateLineMaskReveal,
  animateDividerDraw,
} from "@/lib/gsap";
import { ArrowRight } from "lucide-react";

export const Journey: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const linePathRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;
    const { gsap, ScrollTrigger } = getGSAP();

    const ctx = gsap.context(() => {
      animateLineMaskReveal(containerRef.current!);
      animateDividerDraw(containerRef.current!);

      if (linePathRef.current) {
        gsap.fromTo(
          linePathRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: "top center",
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 65%",
              end: "bottom 80%",
              scrub: 0.5,
            },
          }
        );
      }

      const nodes = containerRef.current?.querySelectorAll("[data-journey-node]");
      nodes?.forEach((node) => {
        gsap.fromTo(
          node,
          { opacity: 0.35, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: {
              trigger: node,
              start: "top 82%",
              once: true,
              toggleActions: "play none none none",
            },
          }
        );

        ScrollTrigger.create({
          trigger: node,
          start: "top 75%",
          end: "bottom 25%",
          onEnter: () => node.classList.add("journey-active"),
          onLeave: () => node.classList.remove("journey-active"),
          onEnterBack: () => node.classList.add("journey-active"),
          onLeaveBack: () => node.classList.remove("journey-active"),
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={containerRef}
      className="bg-[#0A0B0D] text-primary py-24 sm:py-32 px-6 sm:px-8 max-w-7xl mx-auto z-10 relative"
    >
      {/* Header */}
      <div className="mb-14 sm:mb-16">
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs mb-3">
          <span className="font-bold text-[#F59E0B] tracking-widest uppercase">
            04 / JOURNEY
          </span>
          <span className="text-primary-muted uppercase tracking-widest">
            EDUCATION &amp; FOUNDATION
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
          Academic foundations combined with hands-on AI application, LLM workflow, and automation engineering.
        </p>

        <div
          data-reveal-divider
          className="w-full h-px bg-white/10 mt-8"
        />
      </div>

      {/* Scrubbed Vertical Timeline */}
      <div className="relative border-l border-white/10 ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-14 sm:space-y-16">
        <div
          ref={linePathRef}
          className="absolute top-0 bottom-0 -left-px w-0.5 bg-[#F59E0B] z-0"
        />

        {journeyData.map((item) => (
          <div
            key={item.id}
            data-journey-node
            className="relative opacity-100 group pb-10 border-b border-white/10 last:border-b-0 last:pb-0"
          >
            <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#0A0B0D] border-2 border-white/30 group-[.journey-active]:border-[#F59E0B] group-[.journey-active]:bg-[#F59E0B] transition-colors duration-200" />

            <div className="flex flex-wrap items-center justify-between gap-2 mb-2 font-mono text-xs">
              <span className="font-bold text-[#F59E0B]">{item.year}</span>
              <span className="text-primary-muted uppercase tracking-widest text-[11px]">
                {item.type}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mb-1">
              {item.title}
            </h3>
            <p className="text-xs font-mono text-primary-muted mb-4">
              {item.organization}
            </p>

            <p className="text-sm sm:text-base text-primary-muted max-w-3xl mb-5 leading-relaxed">
              {item.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-3xl">
              {item.highlights.map((h, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 text-xs text-primary-muted"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-[#F59E0B] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
