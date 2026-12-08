"use client";

import React, { useEffect, useRef, useState } from "react";
import { projectsData, Project, ProjectFilterCategory } from "@/content/projects";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { getGSAP, prefersReducedMotion, supportsPointerMotion } from "@/lib/gsap";
import {
  ExternalLink,
  Github,
  ArrowUpRight,
  ArrowRight,
  Globe,
  Cpu,
  CheckCircle2,
  Layers,
  Activity,
} from "lucide-react";

type FilterOption = "All" | ProjectFilterCategory;
type ViewMode = "all-systems" | "architecture-specs";

const filterOptions: FilterOption[] = [
  "All",
  "Full-Stack",
  "AI Agents",
  "Automation",
  "Machine Learning",
];

function handleCardPointerMove(
  e: React.MouseEvent<HTMLElement>,
  tiltEnabled: boolean
) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  el.style.setProperty("--x", `${x}px`);
  el.style.setProperty("--y", `${y}px`);

  if (tiltEnabled) {
    const xRatio = x / rect.width - 0.5;
    const yRatio = y / rect.height - 0.5;
    const rotY = (xRatio * 6).toFixed(2); // ±3deg
    const rotX = (-yRatio * 6).toFixed(2); // ±3deg
    el.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  }
}

function handleCardPointerLeave(e: React.MouseEvent<HTMLElement>) {
  e.currentTarget.style.transform =
    "perspective(1000px) rotateX(0deg) rotateY(0deg)";
}

export const ProjectBrowser: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pipelineRef = useRef<HTMLDivElement | null>(null);
  const svgLineRefs = useRef<(SVGLineElement | null)[]>([]);
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [viewMode, setViewMode] = useState<ViewMode>("all-systems");
  const [expandedSpecId, setExpandedSpecId] = useState<string | null>("makkmal");
  const [activePipelineId, setActivePipelineId] = useState<string>(
    projectsData[0].id
  );
  const [tiltEnabled, setTiltEnabled] = useState(false);
  const [selectedModalProject, setSelectedModalProject] =
    useState<Project | null>(null);

  const filteredProjects =
    activeFilter === "All"
      ? projectsData
      : projectsData.filter((project) =>
          project.filterTags.includes(activeFilter)
        );

  const activePipelineProject =
    filteredProjects.find((p) => p.id === activePipelineId) ??
    filteredProjects[0] ??
    projectsData[0];

  const showSpotlight =
    viewMode === "all-systems" &&
    (activeFilter === "All" || activeFilter === "Full-Stack");
  const flagshipProject = showSpotlight ? filteredProjects[0] : null;
  const gridProjects = showSpotlight
    ? filteredProjects.slice(1)
    : filteredProjects;

  useEffect(() => {
    setTiltEnabled(supportsPointerMotion(1024));
  }, []);

  // Staggered GSAP ScrollTrigger card reveals (`y: 36 -> 0`, `opacity: 0 -> 1`, `stagger: 0.09`, `0.75s`)
  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;
    const { gsap, ScrollTrigger } = getGSAP();

    const ctx = gsap.context(() => {
      const items = containerRef.current?.querySelectorAll("[data-work-item]");
      if (!items?.length) return;

      gsap.fromTo(
        items,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 84%",
            once: true,
            toggleActions: "play none none none",
          },
        }
      );
    }, containerRef);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, [activeFilter, viewMode]);

  // Animate Interactive SVG Architecture Pipeline signal pulse & nodes on active project change
  useEffect(() => {
    if (prefersReducedMotion() || !pipelineRef.current) return;
    const { gsap } = getGSAP();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-pipeline-node]",
        { scale: 0.96, opacity: 0.4 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.35,
          stagger: 0.05,
          ease: "power2.out",
        }
      );

      svgLineRefs.current.forEach((line) => {
        if (!line) return;
        gsap.fromTo(
          line,
          { strokeDashoffset: 48 },
          {
            strokeDashoffset: 0,
            duration: 1.4,
            repeat: -1,
            ease: "none",
          }
        );
      });
    }, pipelineRef);

    return () => ctx.revert();
  }, [activePipelineProject.id]);

  return (
    <div className="w-full space-y-10">
      {/* Filter Pills + View Toggle Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-surface-border">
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
                className={`px-3.5 py-1.5 rounded-md font-mono text-xs transition-colors duration-200 border ${
                  isActive
                    ? "bg-accent text-background border-accent font-bold"
                    : "bg-transparent text-primary-muted border-surface-border hover:border-white/25 hover:text-primary"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-4">
          <div
            role="group"
            aria-label="Project view mode"
            className="inline-flex rounded-lg bg-surface border border-surface-border p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode("all-systems")}
              className={`px-3 py-1 rounded-md font-mono text-[11px] uppercase tracking-wider transition-colors ${
                viewMode === "all-systems"
                  ? "bg-white/10 text-primary font-bold"
                  : "text-primary-muted hover:text-primary"
              }`}
            >
              All Systems
            </button>
            <button
              type="button"
              onClick={() => setViewMode("architecture-specs")}
              className={`px-3 py-1 rounded-md font-mono text-[11px] uppercase tracking-wider transition-colors ${
                viewMode === "architecture-specs"
                  ? "bg-white/10 text-accent font-bold"
                  : "text-primary-muted hover:text-primary"
              }`}
            >
              Architecture Specs
            </button>
          </div>

          <span className="font-mono text-xs text-primary-muted">
            {String(filteredProjects.length).padStart(2, "0")} /{" "}
            {String(projectsData.length).padStart(2, "0")} SYSTEMS
          </span>
        </div>
      </div>

      {/* Live Interactive Architecture Pipeline Stage */}
      <div
        ref={pipelineRef}
        className="rounded-2xl bg-surface border border-surface-border p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-surface-border font-mono text-xs">
          <div className="flex items-center gap-2.5">
            <Activity className="w-4 h-4 text-accent" />
            <span className="font-bold text-primary uppercase tracking-wider">
              Interactive Architecture Pipeline
            </span>
            <span className="text-white/20">•</span>
            <span className="text-accent font-semibold">
              {activePipelineProject.number} / {activePipelineProject.title}
            </span>
          </div>
          <span className="text-[11px] text-primary-muted">
            Hover or click any project below to inspect its live flow
          </span>
        </div>

        {/* SVG Node-and-Connector Flow Diagram */}
        <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
          {activePipelineProject.architectureFlow.slice(0, 4).map((step, idx, arr) => {
            const stageLabel =
              idx === 0
                ? "Trigger / Input"
                : idx === arr.length - 1
                ? "Database / Output"
                : "AI / Backend Engine";

            return (
              <React.Fragment key={`${activePipelineProject.id}-${step}`}>
                <div
                  data-pipeline-node
                  className="md:col-span-2 rounded-xl bg-background border border-surface-border p-3.5 flex flex-col justify-between min-h-[76px]"
                >
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                    {stageLabel}
                  </span>
                  <span className="font-mono text-xs font-semibold text-primary mt-1.5 leading-snug">
                    {step}
                  </span>
                </div>

                {idx < arr.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden md:flex md:col-span-1 items-center justify-center"
                  >
                    <svg
                      viewBox="0 0 48 16"
                      className="w-full h-4 overflow-visible"
                    >
                      <line
                        x1="0"
                        y1="8"
                        x2="42"
                        y2="8"
                        stroke="rgba(255,255,255,0.12)"
                        strokeWidth="1.5"
                      />
                      <line
                        ref={(el) => {
                          svgLineRefs.current[idx] = el;
                        }}
                        x1="0"
                        y1="8"
                        x2="42"
                        y2="8"
                        stroke="#F59E0B"
                        strokeWidth="1.5"
                        strokeDasharray="6 6"
                      />
                      <polygon
                        points="40,4 48,8 40,12"
                        fill="#F59E0B"
                      />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Main Project List */}
      <div ref={containerRef} className="space-y-12">
        {viewMode === "architecture-specs" ? (
          <div className="divide-y divide-surface-border border-t border-b border-surface-border">
            {filteredProjects.map((project) => {
              const isExpanded = expandedSpecId === project.id;
              return (
                <div
                  key={project.id}
                  data-work-item
                  onMouseEnter={() => setActivePipelineId(project.id)}
                  className="py-6 sm:py-8 transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setActivePipelineId(project.id);
                        setExpandedSpecId((prev) =>
                          prev === project.id ? null : project.id
                        );
                      }}
                      className="text-left flex items-start sm:items-center gap-4 group"
                    >
                      <span className="font-mono text-xs font-bold text-accent px-2.5 py-1 rounded bg-accent/10 border border-accent/25 shrink-0">
                        {project.number}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-xl sm:text-2xl font-bold text-primary group-hover:text-accent transition-colors">
                            {project.title}
                          </h3>
                          <span className="font-mono text-[11px] uppercase tracking-wider text-primary-muted">
                            // {project.category}
                          </span>
                        </div>
                        <p className="font-mono text-xs text-primary-muted mt-1">
                          {project.role}
                        </p>
                      </div>
                    </button>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-1.5 rounded-md bg-accent hover:bg-accent/90 text-background font-mono text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
                        >
                          LIVE SITE <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-1.5 rounded-md border border-surface-border hover:border-white/25 text-primary font-mono text-[11px] uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
                        >
                          GITHUB <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedModalProject(project)}
                        className="px-3.5 py-1.5 rounded-md border border-surface-border hover:border-accent/50 text-accent font-mono text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
                      >
                        INSPECT SPEC <Layers className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="mt-6 pt-6 border-t border-surface-border/70 grid grid-cols-1 lg:grid-cols-12 gap-6">
                      <div className="lg:col-span-6 space-y-4">
                        <div>
                          <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold">
                            Data &amp; Request Flow
                          </span>
                          <div className="flex flex-wrap items-center gap-2 mt-2.5">
                            {project.architectureFlow.map((step, sIdx) => (
                              <React.Fragment key={step}>
                                <span className="px-3 py-1.5 rounded-md bg-surface border border-surface-border font-mono text-xs text-primary">
                                  {step}
                                </span>
                                {sIdx < project.architectureFlow.length - 1 && (
                                  <ArrowRight className="w-3.5 h-3.5 text-accent shrink-0" />
                                )}
                              </React.Fragment>
                            ))}
                          </div>
                        </div>

                        <div>
                          <span className="font-mono text-[11px] uppercase tracking-wider text-primary-muted">
                            Key Engineering Challenge Solved
                          </span>
                          <p className="text-sm text-primary-muted leading-relaxed mt-1.5">
                            {project.engineeringFocus}
                          </p>
                        </div>
                      </div>

                      <div className="lg:col-span-6 space-y-4">
                        <ul className="space-y-2">
                          {project.keyPoints.slice(0, 3).map((pt) => (
                            <li
                              key={pt}
                              className="flex items-start gap-2 text-xs sm:text-sm text-primary-muted"
                            >
                              <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded bg-surface border border-surface-border font-mono text-[11px] text-primary-muted"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <>
            {/* 1. Flagship Case Study — 01 / MAKKMAL with Spotlight & Tilt */}
            {flagshipProject && (
              <article
                data-work-item
                onMouseEnter={() => setActivePipelineId(flagshipProject.id)}
                onMouseMove={(e) => handleCardPointerMove(e, tiltEnabled)}
                onMouseLeave={handleCardPointerLeave}
                className="group relative rounded-2xl bg-surface border border-surface-border hover:border-amber-500/50 p-6 sm:p-8 lg:p-10 transition-[border-color,transform] duration-200 will-change-transform overflow-hidden"
              >
                {/* Mouse-Tracking Radial Spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgba(245, 158, 11, 0.12), transparent 70%)",
                  }}
                />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <div className="lg:col-span-6 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-3 font-mono text-xs">
                        <span className="px-2.5 py-0.5 rounded bg-accent/10 border border-accent/25 text-accent font-bold">
                          {flagshipProject.number} / FLAGSHIP
                        </span>
                        <span className="text-primary-muted uppercase tracking-wider text-[11px]">
                          {flagshipProject.category}
                        </span>
                      </div>

                      <p className="font-mono text-xs text-accent mb-2">
                        {flagshipProject.role}
                      </p>

                      <div className="flex flex-wrap items-baseline gap-4 mb-3">
                        <h3 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
                          {flagshipProject.title}
                        </h3>
                        {flagshipProject.liveUrl && (
                          <a
                            href={flagshipProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
                          >
                            <Globe className="w-3.5 h-3.5" />
                            <span>makkmal.com</span>
                          </a>
                        )}
                      </div>

                      <p className="text-sm sm:text-base text-primary-muted leading-relaxed mb-6">
                        {flagshipProject.shortDescription}
                      </p>

                      <ul className="space-y-2 mb-6">
                        {flagshipProject.keyPoints.slice(0, 3).map((pt, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-primary-muted"
                          >
                            <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-5 pt-5 border-t border-surface-border">
                      <div className="flex flex-wrap gap-2">
                        {flagshipProject.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md bg-background border border-surface-border text-xs font-mono text-primary-muted"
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
                            className="px-5 py-2.5 rounded-lg bg-accent hover:bg-accent/90 text-background font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2"
                          >
                            LIVE SITE ↗
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => setSelectedModalProject(flagshipProject)}
                          className="px-5 py-2.5 rounded-lg border border-surface-border hover:border-white/25 text-primary font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-1.5"
                        >
                          INSPECT SPEC <ArrowUpRight className="w-3.5 h-3.5 text-accent" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right: System Architecture Breakdown */}
                  <div className="lg:col-span-6 rounded-xl bg-background border border-surface-border p-6 space-y-6">
                    <div className="flex items-center justify-between pb-4 border-b border-surface-border font-mono text-xs">
                      <span className="inline-flex items-center gap-2 text-accent font-bold uppercase tracking-wider">
                        <Cpu className="w-4 h-4" />
                        System Architecture &amp; Workflow
                      </span>
                      <span className="text-primary-muted">PROD SPEC</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {flagshipProject.architectureFlow.map((node, nIdx) => (
                        <div
                          key={node}
                          className="px-3.5 py-2.5 rounded-lg bg-surface border border-surface-border flex items-center gap-2.5 font-mono text-xs text-primary"
                        >
                          <span className="text-accent font-bold">
                            0{nIdx + 1}
                          </span>
                          <span className="truncate">{node}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-surface-border">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-primary-muted mb-1.5">
                        Auth, Messaging &amp; Fulfillment
                      </p>
                      <p className="text-xs sm:text-sm text-primary-muted leading-relaxed">
                        {flagshipProject.engineeringFocus}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            )}

            {/* 2. 3-Column Spotlight + Tilt Project Cards (`02`–`06`) */}
            {gridProjects.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {gridProjects.map((project) => (
                  <article
                    key={project.id}
                    data-work-item
                    onMouseEnter={() => setActivePipelineId(project.id)}
                    onMouseMove={(e) => handleCardPointerMove(e, tiltEnabled)}
                    onMouseLeave={handleCardPointerLeave}
                    className="group relative rounded-2xl bg-surface border border-surface-border hover:border-amber-500/50 p-6 transition-[border-color,transform] duration-200 will-change-transform flex flex-col justify-between overflow-hidden"
                  >
                    {/* Mouse-Tracking Radial Spotlight */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background:
                          "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgba(245, 158, 11, 0.12), transparent 70%)",
                      }}
                    />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-2 mb-3 font-mono text-[11px]">
                        <span className="px-2 py-0.5 rounded bg-accent/10 border border-accent/25 text-accent font-bold">
                          {project.number}
                        </span>
                        <span className="text-primary-muted uppercase tracking-wider">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-primary tracking-tight mb-1">
                        {project.title}
                      </h3>
                      <p className="font-mono text-[11px] text-accent mb-3">
                        {project.role}
                      </p>

                      <p className="text-xs sm:text-sm text-primary-muted leading-relaxed mb-4">
                        {project.shortDescription}
                      </p>

                      <div className="p-3.5 rounded-lg bg-background border border-surface-border mb-5">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-primary-muted mb-2">
                          Architecture Flow
                        </p>
                        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-primary">
                          {project.architectureFlow.map((step, idx) => (
                            <React.Fragment key={step}>
                              <span>{step}</span>
                              {idx < project.architectureFlow.length - 1 && (
                                <span className="text-accent">→</span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="relative z-10">
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded bg-background border border-surface-border text-[11px] font-mono text-primary-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-3 border-t border-surface-border font-mono text-[11px]">
                        <div className="flex items-center gap-3">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-accent hover:underline inline-flex items-center gap-1 font-semibold"
                            >
                              LIVE SITE ↗
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} GitHub`}
                              className="text-primary-muted hover:text-primary transition-colors inline-flex items-center gap-1"
                            >
                              <Github className="w-3.5 h-3.5" />
                              <span>GITHUB ↗</span>
                            </a>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedModalProject(project)}
                          className="font-bold text-primary hover:text-accent transition-colors inline-flex items-center gap-1"
                        >
                          INSPECT SPEC <ArrowUpRight className="w-3.5 h-3.5 text-accent" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <ProjectModal
        project={selectedModalProject}
        onClose={() => setSelectedModalProject(null)}
      />
    </div>
  );
};
