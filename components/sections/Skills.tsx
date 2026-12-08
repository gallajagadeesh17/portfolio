"use client";

import React, { useEffect, useRef, useState } from "react";
import { skillsData, SkillDomainFilter } from "@/content/skills";
import {
  getGSAP,
  prefersReducedMotion,
  animateLineMaskReveal,
  animateDividerDraw,
} from "@/lib/gsap";

type FilterOption = "All" | SkillDomainFilter;

const filterOptions: FilterOption[] = [
  "All",
  "AI & GenAI",
  "Full-Stack & Web",
  "Machine Learning",
  "Databases & Tools",
];

export const Skills: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const totalSkillsCount = skillsData.reduce(
    (acc, cat) => acc + cat.skills.length,
    0
  );

  const visibleCategories =
    activeFilter === "All"
      ? skillsData
      : skillsData.filter((cat) => cat.filterLabel === activeFilter);

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;
    const { gsap } = getGSAP();

    const ctx = gsap.context(() => {
      animateLineMaskReveal(containerRef.current!);
      animateDividerDraw(containerRef.current!);

      gsap.fromTo(
        "[data-skill-block]",
        { y: 24, opacity: 0 },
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

      gsap.fromTo(
        "[data-skill-chip]",
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.02,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            once: true,
            toggleActions: "play none none none",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const { ScrollTrigger } = getGSAP();
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [activeFilter]);

  return (
    <section
      id="skills"
      ref={containerRef}
      className="bg-[#F8F7F4] text-[#0F1115] border-y border-zinc-200 py-24 sm:py-32 relative z-10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Editorial Header */}
        <div className="mb-10 sm:mb-12">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs mb-3">
            <span className="font-bold text-[#D97706] tracking-widest uppercase">
              03 / TOOLKIT
            </span>
            <span className="text-zinc-500 uppercase tracking-widest">
              {skillsData.length} DOMAINS · {totalSkillsCount} TECHNOLOGIES
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F1115] tracking-tight leading-tight mt-1">
            <span className="block overflow-hidden">
              <span data-reveal-line className="block will-change-transform">
                Technical stack &amp; core{" "}
                <span className="font-serif italic font-normal text-[#D97706]">
                  capabilities.
                </span>
              </span>
            </span>
          </h2>

          <div
            data-reveal-divider
            className="w-full h-px bg-zinc-200 mt-8"
          />
        </div>

        {/* Crisp Domain Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technical domains"
          className="flex flex-wrap items-center gap-2 mb-12"
        >
          {filterOptions.map((option) => {
            const isActive = activeFilter === option;
            return (
              <button
                key={option}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(option)}
                className={`px-3.5 py-1.5 rounded-md font-mono text-xs transition-colors duration-200 border ${
                  isActive
                    ? "bg-[#0F1115] text-[#F8F7F4] border-[#0F1115] font-bold"
                    : "bg-transparent text-zinc-600 border-zinc-200 hover:border-zinc-400 hover:text-[#0F1115]"
                }`}
                data-cursor="open"
              >
                {option}
              </button>
            );
          })}
        </div>

        {/* Unboxed Architectural Grid */}
        <div
          className={`grid grid-cols-1 ${
            visibleCategories.length === 1 ? "max-w-3xl" : "md:grid-cols-2"
          } gap-8 sm:gap-10`}
        >
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              data-skill-block
              className="pt-7 border-t border-zinc-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-2 font-mono text-xs">
                  <span className="font-bold text-[#D97706]">
                    {category.number}
                  </span>
                  <span className="text-zinc-500 uppercase tracking-wider text-[11px]">
                    {category.skills.length} tools
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F1115] tracking-tight mb-2">
                  {category.title}
                </h3>

                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed mb-6">
                  {category.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    data-skill-chip
                    tabIndex={0}
                    className="group/pill px-3.5 py-1.5 rounded-md text-xs font-mono bg-white border border-zinc-200/90 text-[#0F1115] hover:border-amber-500 transition-colors duration-150 cursor-default outline-none focus-visible:border-amber-500 inline-flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 group-hover/pill:bg-[#D97706] transition-colors duration-150 shrink-0" />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
