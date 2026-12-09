"use client";

import { useEffect, useRef, useState } from "react";
import { skillsData } from "@/content/skills";
import {
  getGSAP,
  prefersReducedMotion,
  animateLineMaskReveal,
} from "@/lib/gsap";

const DOMAIN_PROOF: Record<string, string> = {
  "ai-workflow-automation":
    "Saarthi-AI · LinkedIn Automation AI · Project Archaeologist · LinkedIn Job Finder · AI Spam Email Detection",
  "web-full-stack":
    "MAKKMAL · Saarthi-AI · Project Archaeologist · AI Spam Email Detection",
  "apis-data-dev-tools":
    "MAKKMAL · Saarthi-AI · LinkedIn Automation AI · Project Archaeologist · LinkedIn Job Finder",
  "product-documentation":
    "MAKKMAL · Saarthi-AI · LinkedIn Automation AI · Project Archaeologist",
};

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const activeDomain = skillsData[activeIndex] ?? skillsData[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const { gsap, ScrollTrigger } = getGSAP();
    const reduced = prefersReducedMotion();
    setReducedMotion(reduced);

    const ctx = gsap.context(() => {
      animateLineMaskReveal(section);

      if (reduced) {
        if (progressLineRef.current) {
          gsap.set(progressLineRef.current, { scaleX: 1 });
        }
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const viewport = viewportRef.current;
        const track = trackRef.current;
        if (!viewport || !track) return;

        if (progressLineRef.current) {
          gsap.set(progressLineRef.current, { scaleX: 0 });
        }

        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - viewport.clientWidth);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=220%",
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const nextIdx = Math.min(
                skillsData.length - 1,
                Math.floor(self.progress * skillsData.length)
              );
              setActiveIndex((prev) => (prev !== nextIdx ? nextIdx : prev));
            },
          },
        });

        tl.to(
          track,
          {
            x: () => -getScrollDistance(),
            ease: "none",
            duration: 1,
          },
          0
        );

        if (progressLineRef.current) {
          tl.to(
            progressLineRef.current,
            {
              scaleX: 1,
              ease: "none",
              duration: 1,
            },
            0
          );
        }

        return () => {
          tl.kill();
        };
      });

      mm.add("(max-width: 1023px)", () => {
        const mobileBlocks = section.querySelectorAll("[data-mobile-domain]");
        if (mobileBlocks.length > 0) {
          gsap.fromTo(
            mobileBlocks,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                once: true,
              },
            }
          );
        }
      });

      return () => {
        mm.revert();
        ScrollTrigger.refresh();
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`bg-white border-y border-zinc-200 text-[#0F1115] py-12 ${
        reducedMotion
          ? "lg:py-20"
          : "lg:h-screen lg:flex lg:flex-col lg:justify-between lg:py-10 overflow-hidden"
      }`}
    >
      {/* Compact Top Header Bar */}
      <div className="max-w-[1200px] mx-auto w-full px-6 sm:px-10 lg:px-12 shrink-0">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#D97706] mb-2.5">
              03 / TOOLKIT
            </p>
            <div className="overflow-hidden">
              <h2
                data-reveal-line
                className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.1] text-[#0F1115]"
              >
                Capabilities engineered for real workflows.
              </h2>
            </div>
          </div>

          <div className="hidden lg:flex items-baseline gap-1 font-mono text-sm shrink-0">
            <span className="text-[#D97706] font-semibold">
              {activeDomain.number}
            </span>
            <span className="text-zinc-400">/</span>
            <span className="text-zinc-500">0{skillsData.length}</span>
          </div>
        </div>

        {/* Scrubbed Horizontal Progress Rule */}
        <div className="relative h-px w-full bg-zinc-200 mt-5 overflow-hidden">
          <div
            ref={progressLineRef}
            className="absolute inset-y-0 left-0 w-full bg-[#D97706] origin-left"
          />
        </div>
      </div>

      {/* Desktop Full-Width Horizontal Scroll Reel (>= 1024px) */}
      {!reducedMotion && (
        <div
          ref={viewportRef}
          className="hidden lg:flex flex-1 items-center w-full overflow-hidden min-h-0"
        >
          <div
            ref={trackRef}
            className="flex items-stretch will-change-transform pl-[max(3rem,calc((100vw-1200px)/2+3rem))] pr-16"
          >
            {skillsData.map((domain, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={domain.id}
                  className={`w-[78vw] max-w-[880px] shrink-0 pr-12 mr-12 flex flex-col justify-between transition-opacity duration-300 ${
                    idx < skillsData.length - 1
                      ? "border-r border-zinc-200"
                      : ""
                  } ${isActive ? "opacity-100" : "opacity-65"}`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4 mb-4">
                      <span
                        className={`text-6xl xl:text-7xl font-bold tracking-tighter leading-none select-none transition-colors duration-300 ${
                          isActive ? "text-zinc-200" : "text-zinc-100"
                        }`}
                      >
                        {domain.number}
                      </span>
                      <span className="font-mono text-xs uppercase tracking-widest text-[#D97706]">
                        {domain.tagline} · {domain.skills.length} capabilities
                      </span>
                    </div>

                    <h3 className="text-3xl xl:text-4xl font-bold tracking-tight text-[#0F1115]">
                      {domain.title}
                    </h3>
                    <p className="mt-2.5 text-base text-zinc-600 max-w-2xl leading-relaxed line-clamp-2">
                      {domain.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5 my-7">
                    {domain.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-2.5 bg-[#F8F7F4] border border-zinc-200/90 px-4 py-2 text-sm font-medium text-[#0F1115]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D97706] shrink-0" />
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="border-t border-zinc-200 pt-4 flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 shrink-0">
                      Shipped In
                    </span>
                    <p className="font-mono text-xs text-zinc-700 truncate">
                      {DOMAIN_PROOF[domain.id] ?? ""}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Mobile Stack (< 1024px) & Reduced Motion Fallback */}
      <div
        className={`${
          reducedMotion ? "block" : "lg:hidden"
        } max-w-[1200px] mx-auto w-full px-6 sm:px-10 lg:px-12 mt-8 divide-y divide-zinc-200`}
      >
        {skillsData.map((domain) => (
          <div
            key={domain.id}
            data-mobile-domain
            className="py-8 first:pt-2 last:pb-2"
          >
            <div className="flex items-baseline justify-between gap-4 mb-2">
              <span className="font-mono text-xs tracking-widest text-[#D97706]">
                {domain.number} / {domain.tagline}
              </span>
              <span className="font-mono text-xs text-zinc-500">
                {domain.skills.length} capabilities
              </span>
            </div>

            <h3 className="text-2xl font-bold tracking-tight text-[#0F1115]">
              {domain.title}
            </h3>
            <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
              {domain.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {domain.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-2 bg-[#F8F7F4] border border-zinc-200/90 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#0F1115]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D97706] shrink-0" />
                  {skill}
                </span>
              ))}
            </div>

            <p className="mt-4 pt-3 border-t border-zinc-100 font-mono text-[11px] text-zinc-600">
              <span className="text-zinc-400 uppercase mr-2">Shipped in:</span>
              {DOMAIN_PROOF[domain.id] ?? ""}
            </p>
          </div>
        ))}
      </div>

      {/* Compact Desktop Footer Cue */}
      {!reducedMotion && (
        <div className="hidden lg:flex items-center justify-between max-w-[1200px] mx-auto w-full px-6 sm:px-10 lg:px-12 pt-3 border-t border-zinc-100 shrink-0">
          <p className="font-mono text-[11px] text-zinc-400 uppercase tracking-wider">
            Scroll to pan across domains
          </p>
          <p className="font-mono text-[11px] text-zinc-500">
            33 capabilities across 4 engineering pillars
          </p>
        </div>
      )}
    </section>
  );
}
