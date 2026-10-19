"use client";

import React, { useEffect, useRef } from "react";
import { certificationsData } from "@/content/certifications";
import { getGSAP, prefersReducedMotion } from "@/lib/gsap";

export const Certifications: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;
    const { gsap } = getGSAP();

    const ctx = gsap.context(() => {
      // Staggered reveal of certificate rows
      const rows = containerRef.current?.querySelectorAll("[data-cert-row]");
      if (rows?.length) {
        gsap.fromTo(
          rows,
          { opacity: 0.2, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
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
      className="py-32 sm:py-40 px-6 sm:px-8 max-w-7xl mx-auto z-10 relative overflow-hidden"
    >
      {/* Section Header */}
      <div className="mb-14 sm:mb-16">
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs mb-3">
          <span className="font-bold text-accent tracking-widest uppercase">
            05 / CERTIFICATIONS
          </span>
          <span className="text-slate-400 font-mono tracking-widest uppercase px-3 py-1 rounded-full bg-white/5 border border-white/10">
            {certificationsData.length} CREDENTIALS
          </span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-primary tracking-tight leading-tight mt-1">
          Credentials &amp;{" "}
          <span className="font-serif italic font-normal text-accent bg-gradient-to-r from-accent via-purple-300 to-accent-cyan bg-clip-text text-transparent">
            Certifications.
          </span>
        </h2>
        <p className="text-sm sm:text-base text-primary-muted mt-3 max-w-2xl leading-relaxed">
          Verified professional certifications and technical simulations.
        </p>
      </div>

      {/* Clean Minimal Vertical List */}
      <div className="flex flex-col border-t border-white/10">
        {certificationsData.map((cert, idx) => (
          <div
            key={cert.id}
            data-cert-row
            className="py-7 sm:py-8 border-b border-white/10 flex items-start sm:items-center gap-5 sm:gap-8 group transition-colors hover:border-accent/30 opacity-100"
          >
            {/* Number index */}
            <span className="font-mono text-xs sm:text-sm font-bold text-accent shrink-0 pt-1 sm:pt-0">
              0{idx + 1}
            </span>

            {/* Certificate Title Only */}
            <h3 className="text-lg sm:text-2xl md:text-3xl font-bold text-primary group-hover:text-accent transition-colors leading-snug break-words">
              {cert.title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
};
