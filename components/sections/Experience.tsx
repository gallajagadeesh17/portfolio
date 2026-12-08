"use client";

import React, { useEffect, useRef } from "react";
import { experienceData } from "@/content/experience";
import {
  getGSAP,
  prefersReducedMotion,
  animateLineMaskReveal,
  animateDividerDraw,
} from "@/lib/gsap";
import { CheckCircle2 } from "lucide-react";

export const Experience: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const timelineLineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;
    const { gsap, ScrollTrigger } = getGSAP();

    const ctx = gsap.context(() => {
      animateLineMaskReveal(containerRef.current!);
      animateDividerDraw(containerRef.current!);

      if (timelineLineRef.current) {
        gsap.fromTo(
          timelineLineRef.current,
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

      const rows = containerRef.current?.querySelectorAll("[data-exp-timeline-row]");
      rows?.forEach((row) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top 75%",
          end: "bottom 25%",
          onEnter: () => row.classList.add("exp-active"),
          onLeaveBack: () => row.classList.remove("exp-active"),
        });
      });

      const bullets = containerRef.current?.querySelectorAll("[data-exp-bullet]");
      if (bullets?.length) {
        gsap.fromTo(
          bullets,
          { opacity: 0.3, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.04,
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 75%",
              once: true,
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="bg-[#0A0B0D] text-primary py-24 sm:py-32 px-6 sm:px-8 max-w-7xl mx-auto z-10 relative border-t border-white/10"
    >
      {/* Header */}
      <div className="mb-14 sm:mb-16">
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs mb-3">
          <span className="font-bold text-[#F59E0B] tracking-widest uppercase">
            05 / BUILDING EXPERIENCE
          </span>
          <span className="text-primary-muted uppercase tracking-widest">
            LEADERSHIP &amp; APPLIED ENGINEERING
          </span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-primary tracking-tight leading-tight mt-1">
          <span className="block overflow-hidden">
            <span data-reveal-line className="block will-change-transform">
              Experience through{" "}
              <span className="font-serif italic font-normal text-[#F59E0B]">
                building.
              </span>
            </span>
          </span>
        </h2>

        <p className="text-sm sm:text-base text-primary-muted mt-3 max-w-2xl leading-relaxed">
          Production leadership and hands-on technical execution across full-stack commerce, AI systems, automated pipelines, and API integrations.
        </p>

        <div
          data-reveal-divider
          className="w-full h-px bg-white/10 mt-8"
        />
      </div>

      {/* Scrubbed Vertical Experience Timeline */}
      <div className="relative border-l border-white/10 ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-14 sm:space-y-16">
        <div
          ref={timelineLineRef}
          className="absolute top-0 bottom-0 -left-px w-0.5 bg-[#F59E0B] z-0"
        />

        {experienceData.map((exp, idx) => (
          <div
            key={exp.id}
            data-exp-timeline-row
            className="relative group pb-12 border-b border-white/10 last:border-b-0 last:pb-0 opacity-100"
          >
            <div className="absolute -left-[31px] sm:-left-[47px] top-2 w-3.5 h-3.5 rounded-full bg-[#0A0B0D] border-2 border-white/30 group-[.exp-active]:border-[#F59E0B] group-[.exp-active]:bg-[#F59E0B] transition-colors duration-200" />

            <div className="flex flex-col gap-4">
              <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-bold text-[#F59E0B]">
                    0{idx + 1}
                  </span>
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-primary group-hover:text-[#F59E0B] transition-colors duration-200 leading-snug">
                    {exp.role}
                  </h3>
                </div>

                <div className="flex items-center gap-2.5 font-mono text-xs text-primary-muted shrink-0">
                  <span className="text-primary font-medium">{exp.organization}</span>
                  <span>•</span>
                  <span className="text-[#F59E0B]">{exp.period}</span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-primary-muted max-w-3xl leading-relaxed">
                {exp.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                {exp.keyPoints.map((pt, pIdx) => (
                  <div
                    key={pIdx}
                    data-exp-bullet
                    className="flex items-start gap-2.5 pt-3 border-t border-white/10 opacity-100"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-primary-muted leading-relaxed">
                      {pt}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
