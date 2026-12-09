"use client";

import { useEffect, useRef } from "react";
import { certificationsData } from "@/content/certifications";
import {
  getGSAP,
  prefersReducedMotion,
  animateLineMaskReveal,
  animateDividerDraw,
} from "@/lib/gsap";

export function Certifications() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const { gsap } = getGSAP();
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      animateLineMaskReveal(section);
      animateDividerDraw(section, "[data-cert-divider]");

      const cards = section.querySelectorAll("[data-cert-card]");
      const topRules = section.querySelectorAll("[data-cert-rule]");

      if (reduced) {
        if (cards.length > 0) {
          gsap.set(cards, { clipPath: "inset(0 0% 0 0)", y: 0, opacity: 1 });
        }
        if (topRules.length > 0) {
          gsap.set(topRules, { scaleX: 1 });
        }
        return;
      }

      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          {
            clipPath: "inset(0 100% 0 0)",
            y: 24,
            opacity: 0,
          },
          {
            clipPath: "inset(0 0% 0 0)",
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              once: true,
            },
          }
        );
      }

      if (topRules.length > 0) {
        gsap.fromTo(
          topRules,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="bg-white border-y border-zinc-200 text-[#0F1115] lg:min-h-screen lg:flex lg:flex-col lg:justify-center py-16 lg:py-12"
    >
      <div className="max-w-[1200px] mx-auto w-full px-6 sm:px-10 lg:px-12">
        {/* Editorial Header */}
        <div>
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#D97706] mb-3">
            06 / CERTIFICATIONS
          </p>
          <div className="overflow-hidden">
            <h2
              data-reveal-line
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] text-[#0F1115] max-w-3xl"
            >
              Validated credentials in AI, analytics &amp; enterprise readiness.
            </h2>
          </div>

          <div
            data-cert-divider
            className="h-px w-full bg-zinc-200 mt-8 origin-left"
          />
        </div>

        {/* 3-Column Editorial Credential Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {certificationsData.map((cert, idx) => {
            const numLabel = String(idx + 1).padStart(2, "0");

            return (
              <article
                key={cert.id}
                data-cert-card
                className="bg-[#F8F7F4] border border-zinc-200 rounded-2xl p-7 relative overflow-hidden flex flex-col justify-between hover:border-amber-500/50 transition-colors duration-300"
              >
                {/* Top Amber Accent Rule */}
                <div
                  data-cert-rule
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[2px] bg-[#D97706] origin-left"
                />

                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <span className="font-mono text-xs font-semibold tracking-wider text-[#D97706]">
                      {numLabel}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-white border border-zinc-200 text-zinc-600">
                      {cert.context}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold tracking-tight leading-snug text-[#0F1115]">
                    {cert.title}
                  </h3>

                  <div className="mt-3 flex items-center gap-2 font-mono text-xs text-zinc-500">
                    <span className="text-[#0F1115] font-medium">
                      {cert.issuer}
                    </span>
                    <span className="text-zinc-300">·</span>
                    <span>{cert.date}</span>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-zinc-200/80">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-3">
                    Focus Areas
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {cert.skillsVerified.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-2 bg-white border border-zinc-200 px-3 py-1.5 rounded-lg text-xs font-medium text-[#0F1115]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D97706] shrink-0" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
