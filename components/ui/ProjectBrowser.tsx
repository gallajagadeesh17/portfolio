"use client";

import React, { useEffect, useRef, useState } from "react";
import { projectsData, Project, ProjectFilterCategory } from "@/content/projects";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { getGSAP, prefersReducedMotion } from "@/lib/gsap";
import {
  ExternalLink,
  Github,
  ArrowUpRight,
  CheckCircle2,
  Activity,
} from "lucide-react";

type FilterOption = "All" | ProjectFilterCategory;

const filterOptions: FilterOption[] = [
  "All",
  "Full-Stack",
  "AI Agents",
  "Automation",
  "Machine Learning",
];

function getThreeStageNodes(flow: string[]) {
  const input = flow[0] ?? "Trigger / Input";
  const engine =
    flow.length > 2 ? flow.slice(1, -1).join(" · ") : flow[1] ?? "Backend Engine";
  const output = flow[flow.length - 1] ?? "Data / Output";
  return [
    { stage: "Trigger / Input", label: input },
    { stage: "AI / Backend Engine", label: engine },
    { stage: "Data / Output", label: output },
  ];
}

export const ProjectBrowser: React.FC = () => {
  const rightColRef = useRef<HTMLDivElement | null>(null);
  const flowCardRef = useRef<HTMLDivElement | null>(null);
  const svgLineRefs = useRef<(SVGLineElement | null)[]>([]);
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [activeProjectId, setActiveProjectId] = useState<string>(
    projectsData[0].id
  );
  const [selectedModalProject, setSelectedModalProject] =
    useState<Project | null>(null);

  const filteredProjects =
    activeFilter === "All"
      ? projectsData
      : projectsData.filter((project) =>
          project.filterTags.includes(activeFilter)
        );

  const activeIndex = Math.max(
    0,
    filteredProjects.findIndex((p) => p.id === activeProjectId)
  );
  const activeProject =
    filteredProjects[activeIndex] ?? filteredProjects[0] ?? projectsData[0];

  const threeStageNodes = getThreeStageNodes(activeProject.architectureFlow);

  // Reset active project when filter changes
  useEffect(() => {
    if (filteredProjects[0]) {
      setActiveProjectId(filteredProjects[0].id);
    }
  }, [activeFilter]); // eslint-disable-line react-hooks/exhaustive-deps

  // Staggered entrance, ScrollTrigger active tracking, and parallax numerals
  useEffect(() => {
    if (prefersReducedMotion() || !rightColRef.current) return;
    const { gsap, ScrollTrigger } = getGSAP();

    const ctx = gsap.context(() => {
      const blocks = rightColRef.current?.querySelectorAll("[data-work-block]");
      if (blocks?.length) {
        gsap.fromTo(
          blocks,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: rightColRef.current,
              start: "top 82%",
              once: true,
              toggleActions: "play none none none",
            },
          }
        );

        blocks.forEach((block) => {
          const projectId = block.getAttribute("data-project-id");
          if (!projectId) return;

          ScrollTrigger.create({
            trigger: block,
            start: "top 55%",
            end: "bottom 45%",
            onEnter: () => setActiveProjectId(projectId),
            onEnterBack: () => setActiveProjectId(projectId),
          });
        });
      }

      const numerals = rightColRef.current?.querySelectorAll(
        "[data-work-parallax-index]"
      );
      numerals?.forEach((numEl) => {
        gsap.fromTo(
          numEl,
          { y: 20 },
          {
            y: -20,
            ease: "none",
            scrollTrigger: {
              trigger: numEl.parentElement || numEl,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          }
        );
      });
    }, rightColRef);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, [activeFilter]);

  // Animate 3-node SVG pipeline signal pulse when active project changes
  useEffect(() => {
    if (prefersReducedMotion() || !flowCardRef.current) return;
    const { gsap } = getGSAP();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-flow-node]",
        { y: 6, opacity: 0.4 },
        { y: 0, opacity: 1, duration: 0.3, stagger: 0.05, ease: "power2.out" }
      );

      svgLineRefs.current.forEach((line) => {
        if (!line) return;
        gsap.fromTo(
          line,
          { strokeDashoffset: 36 },
          { strokeDashoffset: 0, duration: 1.2, repeat: -1, ease: "none" }
        );
      });
    }, flowCardRef);

    return () => ctx.revert();
  }, [activeProject.id]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      {/* Left Sticky Column (5 Cols) */}
      <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start space-y-6">
        <div>
          <div className="flex items-center justify-between gap-3 font-mono text-xs mb-3">
            <span className="font-bold text-[#D97706] tracking-widest uppercase">
              02 / SELECTED WORK
            </span>
            <span className="font-bold text-[#0F1115]">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(filteredProjects.length).padStart(2, "0")}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F1115] tracking-tight leading-[1.08]">
            <span className="block overflow-hidden">
              <span data-reveal-line className="block will-change-transform">
                Shipped systems &amp;{" "}
                <span className="font-serif italic font-normal text-[#D97706]">
                  applied AI.
                </span>
              </span>
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#52525B] mt-3 leading-relaxed">
            Production web platforms, multi-agent workflows, and machine learning pipelines.
          </p>

          <div data-reveal-divider className="w-full h-px bg-zinc-200 mt-6" />
        </div>

        {/* Category Filter Pills */}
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
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(option)}
                className={`px-3 py-1.5 rounded-md font-mono text-xs transition-colors duration-200 border ${
                  isActive
                    ? "bg-[#0F1115] text-white border-[#0F1115] font-bold"
                    : "bg-[#F8F7F4] text-zinc-700 border-zinc-200 hover:border-zinc-400"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        {/* Interactive System Architecture Flow Card */}
        <div
          ref={flowCardRef}
          className="bg-[#F8F7F4] border border-zinc-200 rounded-2xl p-6 space-y-5"
        >
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-zinc-200 font-mono text-xs">
            <span className="inline-flex items-center gap-2 font-bold text-[#0F1115] uppercase tracking-wider">
              <Activity className="w-4 h-4 text-[#D97706]" />
              System Architecture
            </span>
            <span className="text-[#D97706] font-bold">
              {activeProject.number} · {activeProject.title}
            </span>
          </div>

          {/* 3-Node Animated SVG Pipeline */}
          <div className="space-y-1">
            {threeStageNodes.map((node, idx) => (
              <React.Fragment key={`${activeProject.id}-${node.stage}`}>
                <div
                  data-flow-node
                  className="p-3.5 rounded-xl bg-white border border-zinc-200 flex flex-col gap-1"
                >
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#D97706] font-bold">
                    {node.stage}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#0F1115]">
                    {node.label}
                  </span>
                </div>

                {idx < threeStageNodes.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="flex justify-center py-0.5"
                  >
                    <svg viewBox="0 0 16 24" className="w-4 h-5 overflow-visible">
                      <line
                        x1="8"
                        y1="0"
                        x2="8"
                        y2="18"
                        stroke="#E4E4E7"
                        strokeWidth="1.5"
                      />
                      <line
                        ref={(el) => {
                          svgLineRefs.current[idx] = el;
                        }}
                        x1="8"
                        y1="0"
                        x2="8"
                        y2="18"
                        stroke="#D97706"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />
                      <polygon points="4,17 8,24 12,17" fill="#D97706" />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <p className="text-xs text-[#52525B] leading-relaxed pt-2 border-t border-zinc-200">
            {activeProject.engineeringFocus}
          </p>
        </div>
      </div>

      {/* Right Column: Unboxed White Editorial Blocks (7 Cols) */}
      <div ref={rightColRef} className="lg:col-span-7 divide-y divide-zinc-200">
        {filteredProjects.map((project) => {
          const isActive = project.id === activeProject.id;

          return (
            <article
              key={project.id}
              data-work-block
              data-project-id={project.id}
              onMouseEnter={() => setActiveProjectId(project.id)}
              className="relative py-10 first:pt-2 overflow-hidden"
            >
              {/* Oversized Faint Background Index Numeral with Scrubbed Parallax */}
              <span
                data-work-parallax-index
                aria-hidden="true"
                className="pointer-events-none select-none font-mono text-7xl sm:text-8xl font-extrabold text-zinc-100 leading-none absolute top-4 right-0 will-change-transform"
              >
                {project.number}
              </span>

              <div className="relative z-10 space-y-5">
                {/* Index & Role Badge */}
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                  <span
                    className={`font-bold transition-colors ${
                      isActive ? "text-[#D97706]" : "text-zinc-400"
                    }`}
                  >
                    {project.number}
                  </span>
                  <span className="text-zinc-300">/</span>
                  <span className="px-2.5 py-0.5 rounded-md bg-[#F8F7F4] border border-zinc-200 text-zinc-700 uppercase tracking-wider text-[11px]">
                    {project.category}
                  </span>
                  <span className="text-[#52525B] text-[11px]">
                    {project.role}
                  </span>
                </div>

                {/* Title & Summary */}
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F1115] tracking-tight mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>

                {/* 3 Key Technical Highlights */}
                <ul className="space-y-2">
                  {project.keyPoints.slice(0, 3).map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#52525B]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-[#F8F7F4] border border-zinc-200 font-mono text-xs text-zinc-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Direct Action Triggers */}
                <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-lg bg-[#0F1115] hover:bg-[#0F1115]/90 text-white font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
                    >
                      LIVE SITE <ExternalLink className="w-3.5 h-3.5 text-[#D97706]" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-lg bg-[#F8F7F4] border border-zinc-200 hover:border-zinc-400 text-[#0F1115] font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GITHUB ↗</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedModalProject(project)}
                    className="font-bold text-[#D97706] hover:underline uppercase tracking-wider inline-flex items-center gap-1"
                  >
                    INSPECT SPEC <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Light Editorial Project Modal */}
      <ProjectModal
        project={selectedModalProject}
        onClose={() => setSelectedModalProject(null)}
      />
    </div>
  );
};
