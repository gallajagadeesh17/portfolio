"use client";

import React, { useEffect, useRef } from "react";
import { certificationsData } from "@/content/certifications";
import {
  getGSAP,
  prefersReducedMotion,
  animateLineMaskReveal,
  animateDividerDraw,
} from "@/lib/gsap";

export const Certifications: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;
    const { gsap } = getGSAP();

    const ctx = gsap.context(() => {
      animateLineMaskReveal(containerRef.current!);
      animateDividerDraw(containerRef.current!);

      const rows = containerRef.current?.querySelectorAll("[data-cert-row]");
      if (rows?.length) {
        gsap.fromTo(
          rows,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 80%",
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
      id="certifications"
      ref={containerRef}
      className="bg-[#F8F7F4] text-[#0F1115] border-y border-zinc-200 py-24 sm:py-32 relative z-10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="mb-12 sm:mb-14">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs mb-3">
            <span className="font-bold text-[#D97706] tracking-widest uppercase">
              06 / CERTIFICATIONS
            </span>
            <span className="text-zinc-500 font-mono tracking-widest uppercase">
              {certificationsData.length} VERIFIED CREDENTIALS
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F1115] tracking-tight leading-tight mt-1">
            <span className="block overflow-hidden">
              <span data-reveal-line className="block will-change-transform">
                Credentials &amp;{" "}
                <span className="font-serif italic font-normal text-[#D97706]">
                  Certifications.
                </span>
              </span>
            </span>
          </h2>

          <p className="text-sm sm:text-base text-zinc-600 mt-3 max-w-2xl leading-relaxed">
            Verified professional certifications and technical job simulations.
          </p>

          <div
            data-reveal-divider
            className="w-full h-px bg-zinc-300 mt-8"
          />
        </div>

        {/* Clean Editorial Rows with Drawing Dividers, Hover Lift (-4px), & Left Amber Accent Bar */}
        <div className="flex flex-col">
          {certificationsData.map((cert, idx) => (
            <div key={cert.id} data-cert-row className="group relative">
              <div className="relative pl-4 sm:pl-6 py-7 sm:py-8 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-8 transition-transform duration-300 ease-out group-hover:-translate-y-1">
                {/* Animated Amber Accent Bar on Left Edge */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-5 bottom-5 w-0.5 bg-[#D97706] scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-300 ease-out"
                />

                <div className="flex items-start sm:items-center gap-5 sm:gap-8 min-w-0">
                  <span className="font-mono text-xs sm:text-sm font-bold text-[#D97706] shrink-0 pt-1 sm:pt-0">
                    0{idx + 1}
                  </span>

                  <div className="min-w-0">
                    <h3 className="text-lg sm:text-2xl font-bold text-[#0F1115] group-hover:text-[#D97706] transition-colors duration-200 leading-snug break-words">
                      {cert.title}
                    </h3>
                    <p className="font-mono text-xs text-zinc-600 mt-1">
                      {cert.issuer} · {cert.date}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 md:justify-end shrink-0 pl-9 sm:pl-12 md:pl-0">
                  {cert.skillsVerified.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md bg-white border border-zinc-200 group-hover:border-amber-500/40 transition-colors text-[11px] font-mono text-zinc-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div
                data-reveal-divider
                className="w-full h-px bg-zinc-200 group-hover:bg-zinc-300 transition-colors"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
