"use client";

import React, { useEffect, useRef, useState } from "react";
import { profileData } from "@/content/profile";
import { getGSAP, prefersReducedMotion, animateLineMaskReveal, animateDividerDraw } from "@/lib/gsap";
import { ArrowRight } from "lucide-react";

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const cards = profileData.gridBlocks;

  useEffect(() => {
    const isReduced = prefersReducedMotion();
    setReducedMotion(isReduced);
    if (isReduced || !sectionRef.current || !trackRef.current) return;

    const { gsap, ScrollTrigger } = getGSAP();

    const ctx = gsap.context(() => {
      animateLineMaskReveal(sectionRef.current!);
      animateDividerDraw(sectionRef.current!);

      // Subtle one-time narrative reveal
      gsap.fromTo(
        "[data-about-reveal]",
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      // Pinned ScrollTrigger scrubbed deck for desktop
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const updateCards = (progress: number) => {
          const total = cards.length - 1;
          const activeFloat = progress * total;
          setActiveIndex(Math.round(activeFloat));

          cardRefs.current.forEach((card, idx) => {
            if (!card) return;
            const offset = idx - activeFloat;
            const absOffset = Math.abs(offset);

            const x = offset * 340;
            const y = absOffset * 24;
            const scale = Math.max(0.84, 1 - absOffset * 0.1);
            const opacity = Math.max(0.18, 1 - absOffset * 0.55);
            const zIndex = 30 - Math.round(absOffset * 10);

            gsap.set(card, {
              x,
              y,
              scale,
              opacity,
              zIndex,
            });
          });
        };

        // Set initial state for card 0 centered
        updateCards(0);

        ScrollTrigger.create({
          trigger: trackRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          onUpdate: (self) => updateCards(self.progress),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [cards.length]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-paper text-paper-ink border-b border-paper-border relative z-10"
    >
      {/* Top Editorial Intro */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-24 sm:pt-32 pb-12 sm:pb-16">
        <div className="mb-12 sm:mb-14">
          <span
            data-about-reveal
            className="inline-block font-mono text-xs font-bold text-accent-light tracking-widest uppercase"
          >
            01 / ABOUT
          </span>
          <h2 className="text-[clamp(40px,5.2vw,72px)] font-extrabold text-paper-ink tracking-tight leading-[1.06] mt-3 max-w-4xl">
            <span className="block overflow-hidden">
              <span data-reveal-line className="block will-change-transform">
                I build with AI,{" "}
                <span className="font-serif italic font-normal text-accent-light">
                  automation
                </span>
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-reveal-line className="block will-change-transform">
                and curiosity.
              </span>
            </span>
          </h2>
          <div data-reveal-divider className="w-full h-px bg-paper-border mt-8" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8 space-y-5 text-paper-muted text-base sm:text-lg leading-relaxed">
            <p
              data-about-reveal
              className="text-paper-ink font-medium text-lg sm:text-xl leading-snug"
            >
              {profileData.aboutText.paragraph1}
            </p>
            <p data-about-reveal>{profileData.aboutText.paragraph2}</p>
          </div>

          <div data-about-reveal className="lg:col-span-4 flex lg:justify-end">
            <button
              onClick={() => {
                document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-paper-ink hover:bg-paper-ink/90 text-paper text-xs font-mono font-bold uppercase tracking-wider transition-colors"
              data-cursor="open"
            >
              EXPLORE WORK <ArrowRight className="w-4 h-4 text-accent" />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Pinned Scroll-Scrubbed Capability Deck */}
      {!reducedMotion && (
        <div ref={trackRef} className="hidden lg:block relative h-[240vh]">
          <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden px-8">
            <div className="max-w-7xl w-full mx-auto">
              <div className="flex items-center justify-between mb-8 font-mono text-xs text-paper-muted">
                <span className="uppercase tracking-widest">
                  CORE ENGINEERING CAPABILITIES
                </span>
                <span className="text-paper-ink font-bold">
                  0{activeIndex + 1} / 0{cards.length}
                </span>
              </div>

              {/* Card Stage */}
              <div className="relative h-[340px] flex items-center justify-center">
                {cards.map((block, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={block.title}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      className={`absolute w-[420px] rounded-2xl bg-paper-card border p-8 transition-colors duration-200 will-change-transform ${
                        isActive
                          ? "border-paper-ink/25 shadow-xl shadow-black/5"
                          : "border-paper-border"
                      }`}
                    >
                      <div className="flex items-center justify-between pb-5 mb-6 border-b border-paper-border">
                        <span className="font-mono text-xs font-bold text-accent-light tracking-widest">
                          0{idx + 1}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-widest text-paper-muted">
                          CAPABILITY
                        </span>
                      </div>

                      <h3 className="text-2xl font-extrabold text-paper-ink tracking-tight mb-3">
                        {block.title}
                      </h3>

                      <p className="text-sm text-paper-muted leading-relaxed">
                        {block.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Minimal Step Indicator */}
              <div className="flex items-center justify-center gap-2 mt-10">
                {cards.map((block, idx) => (
                  <span
                    key={block.title}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? "w-8 bg-accent-light"
                        : "w-2 bg-paper-ink/15"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile & Reduced-Motion Clean Stacked Grid */}
      <div
        className={`${
          reducedMotion ? "block" : "lg:hidden"
        } max-w-7xl mx-auto px-6 sm:px-8 pb-24`}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {cards.map((block, idx) => (
            <div
              key={block.title}
              className="rounded-2xl bg-paper-card border border-paper-border p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-paper-border">
                  <span className="font-mono text-xs font-bold text-accent-light">
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-paper-muted">
                    CAPABILITY
                  </span>
                </div>
                <h3 className="text-lg font-bold text-paper-ink mb-2">
                  {block.title}
                </h3>
                <p className="text-sm text-paper-muted leading-relaxed">
                  {block.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
