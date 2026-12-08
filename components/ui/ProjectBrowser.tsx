"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { projectsData, Project, ProjectFilterCategory } from "@/content/projects";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { getGSAP, prefersReducedMotion } from "@/lib/gsap";
import {
  ExternalLink,
  Github,
  ArrowUpRight,
  Globe,
  CheckCircle2,
} from "lucide-react";

type FilterOption = "All" | ProjectFilterCategory;

const filterOptions: FilterOption[] = [
  "All",
  "Full-Stack",
  "AI Agents",
  "Automation",
  "Machine Learning",
];

export const ProjectBrowser: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const flagshipVisualRef = useRef<HTMLDivElement | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [selectedModalProject, setSelectedModalProject] =
    useState<Project | null>(null);

  const filteredProjects =
    activeFilter === "All"
      ? projectsData
      : projectsData.filter((project) =>
          project.filterTags.includes(activeFilter)
        );

  const showSpotlight =
    activeFilter === "All" || activeFilter === "Full-Stack";
  const flagshipProject = showSpotlight ? filteredProjects[0] : null;
  const gridProjects = showSpotlight
    ? filteredProjects.slice(1)
    : filteredProjects;

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;
    const { gsap, ScrollTrigger } = getGSAP();

    const ctx = gsap.context(() => {
      // Staggered card entrance (`y: 28 -> 0`, `opacity: 0 -> 1`, `stagger: 0.08`, `0.65s`, `power3.out`)
      const cards = containerRef.current?.querySelectorAll("[data-work-card]");
      if (cards?.length) {
        gsap.fromTo(
          cards,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 82%",
              once: true,
              toggleActions: "play none none none",
            },
          }
        );
      }

      // Subtle scroll-linked vertical parallax on MAKKMAL visual (`y: -18 -> 18`)
      if (flagshipVisualRef.current) {
        gsap.fromTo(
          flagshipVisualRef.current,
          { y: -18 },
          {
            y: 18,
            ease: "none",
            scrollTrigger: {
              trigger: flagshipVisualRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }
    }, containerRef);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, [activeFilter]);

  return (
    <div className="w-full space-y-12">
      {/* Subtle Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2"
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
                    ? "bg-[#F59E0B] text-[#0A0B0D] border-[#F59E0B] font-bold"
                    : "bg-transparent text-primary-muted border-white/10 hover:border-white/25 hover:text-primary"
                }`}
                data-cursor="open"
              >
                {option}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-primary-muted">
          {String(filteredProjects.length).padStart(2, "0")} /{" "}
          {String(projectsData.length).padStart(2, "0")} SYSTEMS
        </span>
      </div>

      {/* All-Visible Projects */}
      <div ref={containerRef} className="space-y-14">
        {/* 1. Flagship Case Study — 01 / MAKKMAL */}
        {flagshipProject && (
          <article
            data-work-card
            className="pt-8 pb-10 border-t border-b border-white/10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Visual Frame with Scroll Parallax (6 Cols) */}
              <div
                onClick={() => setSelectedModalProject(flagshipProject)}
                className="lg:col-span-6 relative rounded-xl overflow-hidden bg-[#121418] border border-white/10 hover:border-amber-500/40 cursor-pointer group transition-colors duration-300"
              >
                <div className="relative w-full h-64 sm:h-72 lg:h-80 overflow-hidden">
                  <div
                    ref={flagshipVisualRef}
                    className="relative w-full h-full will-change-transform"
                  >
                    <Image
                      src={flagshipProject.image}
                      alt={flagshipProject.title}
                      fill
                      priority
                      className="object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>

              {/* Engineering Breakdown (6 Cols) */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-3 font-mono text-xs">
                    <span className="text-[#F59E0B] font-bold">
                      {flagshipProject.number} / FLAGSHIP
                    </span>
                    <span className="text-white/20">•</span>
                    <span className="text-primary-muted uppercase tracking-wider text-[11px]">
                      Technical Department Head &amp; Lead Full-Stack Developer
                    </span>
                  </div>

                  <div className="flex flex-wrap items-baseline gap-4 mb-3">
                    <h3 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
                      {flagshipProject.title}
                    </h3>
                    {flagshipProject.liveUrl && (
                      <a
                        href={flagshipProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F59E0B] hover:underline"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>makkmal.com</span>
                      </a>
                    )}
                  </div>

                  <p className="text-sm sm:text-base text-primary-muted leading-relaxed mb-5">
                    {flagshipProject.shortDescription}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {flagshipProject.keyPoints.slice(0, 3).map((pt, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-primary-muted"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-5 pt-5 border-t border-white/10">
                  <div className="flex flex-wrap gap-2">
                    {flagshipProject.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md border border-white/10 text-xs font-mono text-primary-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
                    {flagshipProject.liveUrl && (
                      <a
                        href={flagshipProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 rounded-lg bg-[#F59E0B] hover:bg-[#F59E0B]/90 text-[#0A0B0D] font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2"
                        data-cursor="open"
                      >
                        VISIT LIVE SITE ↗
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedModalProject(flagshipProject)}
                      className="px-5 py-2.5 rounded-lg border border-white/10 hover:border-amber-500/40 text-primary font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-1.5"
                      data-cursor="open"
                    >
                      CASE STUDY <ArrowUpRight className="w-3.5 h-3.5 text-[#F59E0B]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* 2. All-Visible Project Grid (`02`–`06`) */}
        {gridProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gridProjects.map((project) => (
              <article
                key={project.id}
                data-work-card
                className="group rounded-xl bg-[#121418]/70 border border-white/10 hover:border-amber-500/40 p-5 sm:p-6 transition-colors duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Index & Category */}
                  <div className="flex items-center justify-between gap-2 mb-3 font-mono text-[11px]">
                    <span className="text-[#F59E0B] font-bold">
                      {project.number}
                    </span>
                    <span className="text-primary-muted uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>

                  {/* Preview Image */}
                  <div
                    onClick={() => setSelectedModalProject(project)}
                    className="relative w-full h-44 rounded-lg overflow-hidden bg-[#0A0B0D] border border-white/10 mb-4 cursor-pointer"
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <h3 className="text-lg font-bold text-primary tracking-tight mb-1">
                    {project.title}
                  </h3>
                  <p className="text-xs text-primary-muted leading-relaxed line-clamp-2 mb-4">
                    {project.shortDescription}
                  </p>
                </div>

                <div>
                  {/* Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.slice(0, 4).map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded border border-white/10 text-[11px] font-mono text-primary-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Direct Triggers */}
                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/10 font-mono text-[11px]">
                    <div className="flex items-center gap-3">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} Source Code`}
                          className="text-primary-muted hover:text-primary transition-colors inline-flex items-center gap-1"
                          data-cursor="open"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>CODE</span>
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#F59E0B] hover:underline inline-flex items-center gap-1 font-semibold"
                          data-cursor="open"
                        >
                          LIVE <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedModalProject(project)}
                      className="font-bold text-primary hover:text-[#F59E0B] transition-colors inline-flex items-center gap-1"
                      data-cursor="open"
                    >
                      DETAILS <ArrowUpRight className="w-3.5 h-3.5 text-[#F59E0B]" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedModalProject}
        onClose={() => setSelectedModalProject(null)}
      />
    </div>
  );
};
