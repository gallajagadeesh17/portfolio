"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { experienceData } from "@/content/experience";
import {
  getGSAP,
  prefersReducedMotion,
  animateLineMaskReveal,
  animateDividerDraw,
} from "@/lib/gsap";

const CORE_STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Python",
  "Flask",
  "PostgreSQL",
  "REST APIs",
  "Meta WhatsApp Cloud API",
];

const DELIVERABLES = [
  "Developed and deployed MAKKMAL, translating business requirements into functional e-commerce features.",
  "Built end-to-end workflows covering user authentication, shopping cart, checkout, payment processing, order management, and administration.",
  "Identified and resolved application usability and workflow bottlenecks to improve the customer shopping experience.",
  "Planned and shipped feature improvements across frontend, backend, database schemas, and third-party APIs.",
  "Collaborated with stakeholders to align business operations with practical full-stack engineering solutions.",
];

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const role = experienceData[0];

  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isDesktopAnimated, setIsDesktopAnimated] = useState<boolean>(false);

  const segments = useMemo(
    () => [role.description, ...DELIVERABLES],
    [role.description]
  );

  const totalChars = useMemo(
    () => segments.reduce((sum, text) => sum + text.length, 0),
    [segments]
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const { gsap, ScrollTrigger } = getGSAP();
    const reduced = prefersReducedMotion();

    if (reduced) {
      setIsDesktopAnimated(false);
      setScrollProgress(1);
      if (progressBarRef.current) {
        gsap.set(progressBarRef.current, { scaleX: 1 });
      }
      return;
    }

    const ctx = gsap.context(() => {
      animateLineMaskReveal(section);
      animateDividerDraw(section, "[data-experience-divider]");

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        setIsDesktopAnimated(true);
        setScrollProgress(0);

        if (progressBarRef.current) {
          gsap.set(progressBarRef.current, { scaleX: 0 });
        }

        const st = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "+=140%",
          pin: true,
          scrub: 0.4,
          anticipatePin: 1,
          onUpdate: (self) => {
            setScrollProgress(self.progress);
            if (progressBarRef.current) {
              gsap.set(progressBarRef.current, { scaleX: self.progress });
            }
          },
        });

        return () => {
          st.kill();
        };
      });

      mm.add("(max-width: 1023px)", () => {
        setIsDesktopAnimated(false);
        setScrollProgress(1);
      });

      return () => {
        mm.revert();
        ScrollTrigger.refresh();
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const effectiveProgress = !isDesktopAnimated ? 1 : scrollProgress;
  const visibleTotalChars = Math.round(effectiveProgress * totalChars);

  let remaining = visibleTotalChars;
  let activeCursorSegment = segments.length - 1;
  let foundCursor = false;

  const renderedSegments = segments.map((text, idx) => {
    const take = Math.max(0, Math.min(text.length, remaining));
    remaining = Math.max(0, remaining - text.length);

    if (!foundCursor && take < text.length) {
      activeCursorSegment = idx;
      foundCursor = true;
    }

    return {
      full: text,
      visible: text.slice(0, take),
      isComplete: take >= text.length,
    };
  });

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="bg-[#0A0B0D] border-y border-white/10 text-[#F4F4F5] py-16 lg:py-10 lg:h-screen lg:flex lg:flex-col lg:justify-center overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto w-full px-6 sm:px-10 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#F59E0B] mb-2">
              05 / EXPERIENCE
            </p>
            <div className="overflow-hidden">
              <h2
                data-reveal-line
                className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight leading-[1.1] text-[#F4F4F5]"
              >
                Production e-commerce engineering.
              </h2>
            </div>
          </div>

          <span className="font-mono text-xs px-3 py-1.5 rounded-full border border-[#F59E0B]/40 bg-[#F59E0B]/10 text-[#F59E0B] self-start sm:self-auto shrink-0">
            {role.period}
          </span>
        </div>

        <div
          data-experience-divider
          className="h-px w-full bg-white/10 mt-5 origin-left"
        />

        {/* Role Identity Header */}
        <div className="mt-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F4F4F5]">
            {role.role}
          </h3>
          <p className="font-mono text-xs text-[#F59E0B]">
            {role.organization}
          </p>
        </div>

        {/* Single Unified Stage Card */}
        <div className="mt-4 relative bg-[#111318] border border-white/10 rounded-2xl p-6 sm:p-8 overflow-hidden">
          <div
            ref={progressBarRef}
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 h-[2px] bg-[#F59E0B] origin-left"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Role Overview + Core Stack */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#F59E0B] mb-2.5">
                  Role Overview
                </p>

                <div className="relative">
                  <p
                    aria-hidden="true"
                    className="text-sm sm:text-[15px] text-[#A1A1AA] leading-relaxed opacity-0 select-none pointer-events-none"
                  >
                    {renderedSegments[0]?.full}
                  </p>
                  <p className="absolute inset-0 text-sm sm:text-[15px] text-[#A1A1AA] leading-relaxed">
                    {renderedSegments[0]?.visible}
                    {isDesktopAnimated && activeCursorSegment === 0 && (
                      <span
                        aria-hidden="true"
                        className="inline-block text-[#F59E0B] animate-pulse ml-0.5"
                      >
                        ▍
                      </span>
                    )}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-white/10">
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/45 mb-3">
                  Core Stack &amp; Integrations
                </p>
                <div className="flex flex-wrap gap-2">
                  {CORE_STACK.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-[#F4F4F5]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: All 5 Resume Deliverables */}
            <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-8">
              <p className="font-mono text-[11px] uppercase tracking-wider text-white/45 mb-4">
                Key Responsibilities &amp; Deliverables
              </p>
              <ul className="space-y-3.5">
                {renderedSegments.slice(1).map((seg, idx) => {
                  const segIndex = idx + 1;
                  const showCursor =
                    isDesktopAnimated &&
                    activeCursorSegment === segIndex &&
                    (!seg.isComplete ||
                      segIndex === renderedSegments.length - 1);

                  return (
                    <li
                      key={seg.full}
                      className="flex items-start gap-3 text-sm text-[#F4F4F5]/90 leading-relaxed"
                    >
                      <span
                        className={`font-mono text-xs mt-0.5 shrink-0 transition-colors duration-200 ${
                          seg.visible.length > 0
                            ? "text-[#F59E0B]"
                            : "text-white/25"
                        }`}
                      >
                        0{idx + 1}
                      </span>

                      <div className="relative flex-1">
                        <span
                          aria-hidden="true"
                          className="block opacity-0 select-none pointer-events-none"
                        >
                          {seg.full}
                        </span>
                        <span className="absolute inset-0 block">
                          {seg.visible}
                          {showCursor && (
                            <span
                              aria-hidden="true"
                              className="inline-block text-[#F59E0B] animate-pulse ml-0.5"
                            >
                              ▍
                            </span>
                          )}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* Subtle Desktop Scroll Cue */}
        {isDesktopAnimated && (
          <div className="hidden lg:flex items-center justify-between mt-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-white/35">
              Scroll to read deliverables
            </p>
            <p className="font-mono text-[11px] text-white/45">
              {Math.round(effectiveProgress * 100)}%
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
