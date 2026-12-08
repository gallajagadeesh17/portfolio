"use client";

import React, { useEffect, useRef, useState } from "react";
import { skillsData, SkillDomainFilter, SkillItem } from "@/content/skills";
import {
  getGSAP,
  prefersReducedMotion,
  animateLineMaskReveal,
  animateDividerDraw,
} from "@/lib/gsap";
import { Search, X, Sparkles } from "lucide-react";

type FilterOption = "All" | SkillDomainFilter;

const filterOptions: FilterOption[] = [
  "All",
  "AI & Automation",
  "Web & Full-Stack",
  "APIs & Data",
  "Product & Docs",
];

export const Skills: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const usageStripRef = useRef<HTMLDivElement | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(
    skillsData[0].skillDetails[0]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleCategories = skillsData
    .filter(
      (cat) => activeFilter === "All" || cat.filterLabel === activeFilter
    )
    .map((cat) => ({
      ...cat,
      matchedDetails: normalizedQuery
        ? cat.skillDetails.filter((item) =>
            item.name.toLowerCase().includes(normalizedQuery)
          )
        : cat.skillDetails,
    }))
    .filter((cat) => cat.matchedDetails.length > 0);

  const activeSkillsCount = visibleCategories.reduce(
    (acc, cat) => acc + cat.matchedDetails.length,
    0
  );

  // Staggered GSAP ScrollTrigger entrance for headers, blocks, and skill pills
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
        "[data-skill-pill]",
        { scale: 0.92, y: 16, opacity: 0 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.025,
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

  // Animate Live Usage Strip on skill hover/click
  useEffect(() => {
    if (prefersReducedMotion() || !usageStripRef.current) return;
    const { gsap } = getGSAP();
    gsap.fromTo(
      usageStripRef.current,
      { opacity: 0.4, y: 4 },
      { opacity: 1, y: 0, duration: 0.25, ease: "power2.out", overwrite: "auto" }
    );
  }, [selectedSkill.name]);

  useEffect(() => {
    const { ScrollTrigger } = getGSAP();
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [activeFilter, normalizedQuery]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--sx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--sy", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="skills"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="group/skills bg-[#F8F7F4] text-[#0F1115] border-y border-zinc-300 py-24 sm:py-32 relative z-10 overflow-hidden"
    >
      {/* Subtle Warm Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/skills:opacity-100 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(520px circle at var(--sx, 50%) var(--sy, 50%), rgba(217, 119, 6, 0.06), transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        {/* Editorial Header */}
        <div className="mb-8 sm:mb-10">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs mb-3">
            <span className="font-bold text-[#D97706] tracking-widest uppercase">
              03 / TOOLKIT
            </span>
            <span className="text-zinc-500 uppercase tracking-widest">
              {visibleCategories.length} GROUPS · {activeSkillsCount} SKILLS
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F1115] tracking-tight leading-tight mt-1">
            <span className="block overflow-hidden">
              <span data-reveal-line className="block will-change-transform">
                Technical stack &amp; product{" "}
                <span className="font-serif italic font-normal text-[#D97706]">
                  capabilities.
                </span>
              </span>
            </span>
          </h2>

          <div
            data-reveal-divider
            className="w-full h-px bg-zinc-300 mt-8"
          />
        </div>

        {/* Live Usage Strip ("Where I Used This") */}
        <div
          ref={usageStripRef}
          className="mb-8 p-4 sm:p-5 rounded-xl bg-white border border-zinc-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all duration-200"
        >
          <div className="flex items-start sm:items-center gap-3 min-w-0">
            <Sparkles className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5 sm:mt-0" />
            <p className="font-mono text-xs sm:text-sm text-[#0F1115] leading-relaxed">
              <span className="font-bold text-[#D97706] uppercase tracking-wider mr-2">
                {selectedSkill.name}
              </span>
              <span className="text-zinc-700">{selectedSkill.appliedIn}</span>
            </p>
          </div>
          <span className="font-mono text-[11px] text-zinc-500 uppercase tracking-wider shrink-0">
            {activeSkillsCount} ACTIVE SKILLS
          </span>
        </div>

        {/* Filter Pills + Live Skill Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-12">
          <div
            role="tablist"
            aria-label="Filter skill domains"
            className="flex flex-wrap items-center gap-2"
          >
            {filterOptions.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option)}
                  className={`px-3.5 py-1.5 rounded-md font-mono text-xs transition-colors duration-200 border ${
                    isActive
                      ? "bg-[#0F1115] text-[#F8F7F4] border-[#0F1115] font-bold"
                      : "bg-white text-zinc-600 border-zinc-300 hover:border-zinc-500 hover:text-[#0F1115]"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-64">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills..."
              aria-label="Search skills"
              className="w-full pl-9 pr-8 py-1.5 rounded-md bg-white border border-zinc-300 focus:border-[#D97706] outline-none font-mono text-xs text-[#0F1115] placeholder:text-zinc-400 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear skill search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-[#0F1115]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Architectural Ledger with Oversized Watermark Numbers */}
        {visibleCategories.length > 0 ? (
          <div
            className={`grid grid-cols-1 ${
              visibleCategories.length === 1 ? "max-w-3xl" : "md:grid-cols-2"
            } gap-8 sm:gap-10`}
          >
            {visibleCategories.map((category) => (
              <div
                key={category.id}
                data-skill-block
                className="relative pt-8 border-t border-zinc-300 flex flex-col justify-between"
              >
                {/* Oversized Watermark Number */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none font-mono text-6xl sm:text-7xl font-extrabold text-zinc-200/80 leading-none absolute top-4 right-0"
                >
                  {category.number}
                </span>

                <div className="relative z-10 pr-16">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#D97706]">
                    {category.tagline}
                  </span>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F1115] tracking-tight mt-1 mb-2">
                    {category.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed mb-6">
                    {category.description}
                  </p>
                </div>

                <div className="relative z-10 flex flex-wrap gap-2">
                  {category.matchedDetails.map((detail) => {
                    const isSelected = selectedSkill.name === detail.name;
                    return (
                      <button
                        key={detail.name}
                        type="button"
                        data-skill-pill
                        onMouseEnter={() => setSelectedSkill(detail)}
                        onClick={() => setSelectedSkill(detail)}
                        className={`group/pill px-3.5 py-1.5 rounded-md text-xs font-mono border transition-colors duration-150 inline-flex items-center gap-2 ${
                          isSelected
                            ? "bg-[#0F1115] text-[#F8F7F4] border-[#0F1115] font-semibold"
                            : "bg-white border-zinc-300 text-[#0F1115] hover:border-[#D97706]"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors duration-150 ${
                            isSelected
                              ? "bg-[#F59E0B]"
                              : "bg-zinc-300 group-hover/pill:bg-[#D97706]"
                          }`}
                        />
                        <span>{detail.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-10 border-t border-zinc-300 font-mono text-xs text-zinc-500">
            No skills match &ldquo;{searchQuery}&rdquo; in {activeFilter}.
          </div>
        )}
      </div>
    </section>
  );
};
