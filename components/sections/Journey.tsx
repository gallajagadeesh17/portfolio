"use client";

import { useEffect, useRef, useState } from "react";
import { journeyData } from "@/content/journey";
import {
  getGSAP,
  prefersReducedMotion,
  animateLineMaskReveal,
  animateDividerDraw,
} from "@/lib/gsap";

export function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string>(
    journeyData[1]?.id ?? journeyData[0].id
  );

  const academicItem = journeyData[0];
  const milestoneItems = journeyData.slice(1);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const { gsap } = getGSAP();
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      animateLineMaskReveal(section);
      animateDividerDraw(section, "[data-journey-divider]");

      if (reduced) return;

      const cards = section.querySelectorAll("[data-journey-card]");
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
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
      id="journey"
      ref={sectionRef}
      className="bg-white border-y border-zinc-200 text-[#0F1115] py-20 lg:py-28"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* Editorial Header */}
        <div>
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#D97706] mb-3">
            04 / JOURNEY
          </p>
          <div className="overflow-hidden">
            <h2
              data-reveal-line
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] text-[#0F1115]"
            >
              Engineering foundation &amp; applied trajectory.
            </h2>
          </div>

          <div
            data-journey-divider
            className="h-px w-full bg-zinc-200 mt-8 origin-left"
          />
        </div>

        {/* Asymmetrical Bento & Expandable Focus Layout */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Feature Block: Academic Track */}
          <article
            data-journey-card
            className="lg:col-span-5 bg-[#F8F7F4] border border-zinc-200 rounded-2xl p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="font-mono text-xs tracking-widest uppercase text-[#D97706]">
                  01 · ACADEMIC TRACK
                </span>
                <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-white border border-zinc-200 text-zinc-700">
                  {academicItem.year}
                </span>
              </div>

              <h3 className="text-2xl sm:text-[1.75rem] font-bold tracking-tight leading-snug text-[#0F1115]">
                {academicItem.title}
              </h3>

              <p className="mt-2 font-mono text-xs text-zinc-500">
                {academicItem.organization}
              </p>

              <p className="mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed">
                {academicItem.description}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-200/80">
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-3">
                Core Coursework
              </p>
              <div className="flex flex-wrap gap-2">
                {academicItem.highlights.map((tag) => (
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

          {/* Right Interactive Stack */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {milestoneItems.map((item, idx) => {
              const isExpanded = activeId === item.id;
              const numLabel = String(idx + 2).padStart(2, "0");

              return (
                <article
                  key={item.id}
                  data-journey-card
                  onMouseEnter={() => setActiveId(item.id)}
                  onClick={() => setActiveId(item.id)}
                  className={`rounded-2xl border p-6 sm:p-7 transition-colors duration-300 cursor-pointer ${
                    isExpanded
                      ? "border-amber-500/60 bg-[#F8F7F4]"
                      : "border-zinc-200 bg-white hover:border-zinc-300"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-3.5">
                      <span
                        className={`font-mono text-sm font-semibold transition-colors duration-200 ${
                          isExpanded ? "text-[#D97706]" : "text-zinc-400"
                        }`}
                      >
                        {numLabel}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 mb-1">
                          <span className="font-mono text-[11px] uppercase tracking-wider text-[#D97706]">
                            {item.type}
                          </span>
                          <span className="text-zinc-300">·</span>
                          <span className="font-mono text-[11px] text-zinc-500">
                            {item.year}
                          </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F1115]">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`font-mono text-xs px-2.5 py-1 rounded-full border shrink-0 transition-colors duration-200 ${
                        isExpanded
                          ? "border-amber-500/40 bg-white text-[#D97706]"
                          : "border-zinc-200 text-zinc-500"
                      }`}
                    >
                      {isExpanded ? "ACTIVE" : "INSPECT"}
                    </span>
                  </div>

                  {/* Smooth Expandable Details */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isExpanded
                        ? "grid-rows-[1fr] opacity-100 mt-4"
                        : "grid-rows-[0fr] opacity-0 mt-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                        {item.description}
                      </p>

                      <ul className="mt-4 pt-4 border-t border-zinc-200/80 space-y-2">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-sm text-[#0F1115]"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#D97706] mt-2 shrink-0" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
