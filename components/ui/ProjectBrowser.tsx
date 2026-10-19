"use client";

import React, { useState } from "react";
import Image from "next/image";
import { projectsData, Project } from "@/content/projects";
import { ProjectModal } from "@/components/ui/ProjectModal";
import {
  ExternalLink,
  Github,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

export const ProjectBrowser: React.FC = () => {
  const [selectedModalProject, setSelectedModalProject] =
    useState<Project | null>(null);

  // The primary flagship project (Saarthi-AI)
  const featuredProject = projectsData[0];
  // The remaining 4 engineering projects
  const secondaryProjects = projectsData.slice(1);

  return (
    <div className="w-full space-y-12 sm:space-y-16">
      {/* 1. Flagship Featured Project Card */}
      {featuredProject && (
        <div className="relative rounded-3xl bg-surface/90 border border-white/10 hover:border-accent/40 p-6 sm:p-8 lg:p-10 backdrop-blur-md transition-all duration-300 hover:shadow-2xl hover:shadow-accent/5 group">
          {/* Subtle Ambient Hover Glow */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Information, Highlights, Stack & Actions */}
            <div className="lg:col-span-6 flex flex-col justify-between order-2 lg:order-1">
              <div>
                {/* Meta Header */}
                <div className="flex flex-wrap items-center gap-3 mb-4 font-mono text-xs">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent font-bold uppercase tracking-wider text-[11px]">
                    <Sparkles className="w-3 h-3 text-accent" />
                    FEATURED SYSTEM · {featuredProject.number}
                  </span>
                  <span className="text-white/20">•</span>
                  <span className="text-slate-400 uppercase tracking-widest font-mono text-[11px]">
                    {featuredProject.category}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary tracking-tight mb-2 group-hover:text-white transition-colors">
                  {featuredProject.title}
                </h3>
                <p className="font-mono text-xs sm:text-sm text-accent mb-4">
                  {featuredProject.subtitle}
                </p>

                {/* Summary */}
                <p className="text-sm sm:text-base text-primary-muted leading-relaxed mb-6">
                  {featuredProject.shortDescription}
                </p>

                {/* Key Architectural Highlights */}
                <div className="space-y-2.5 mb-8">
                  {featuredProject.keyPoints.slice(0, 3).map((pt, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span className="leading-snug">{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies & Action Links */}
              <div className="space-y-6 pt-6 border-t border-white/10">
                <div className="flex flex-wrap gap-2">
                  {featuredProject.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <button
                    onClick={() => setSelectedModalProject(featuredProject)}
                    className="px-6 py-3 rounded-xl bg-accent hover:bg-accent/90 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2 shadow-lg shadow-accent/20"
                  >
                    EXPLORE CASE DETAILS <ArrowUpRight className="w-4 h-4" />
                  </button>

                  {featuredProject.liveUrl && (
                    <a
                      href={featuredProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 hover:border-white/30 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2"
                    >
                      LIVE DEMO <ExternalLink className="w-4 h-4" />
                    </a>
                  )}

                  {featuredProject.githubUrl && (
                    <a
                      href={featuredProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View on GitHub"
                      className="p-3 rounded-xl bg-transparent border border-white/15 hover:border-white/30 text-primary hover:text-white transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Visual Frame */}
            <div
              onClick={() => setSelectedModalProject(featuredProject)}
              className="lg:col-span-6 relative w-full h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden bg-black/60 border border-white/10 cursor-pointer group/frame flex items-center justify-center order-1 lg:order-2"
            >
              <div className="absolute inset-0 bg-accent-glow blur-[100px] opacity-20 pointer-events-none" />
              <Image
                src={featuredProject.image}
                alt={featuredProject.title}
                fill
                priority
                className="object-contain p-4 sm:p-6 transition-transform duration-500 group-hover/frame:scale-[1.03]"
              />
              <div className="absolute top-4 right-4 font-mono text-[11px] text-accent px-2.5 py-1 rounded-md bg-background/80 border border-white/10 backdrop-blur-md opacity-0 group-hover/frame:opacity-100 transition-opacity">
                VIEW ARCHIVE ↗
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Grid of Secondary Engineering Systems (2x2 Grid) */}
      <div>
        <div className="flex items-center justify-between mb-6 pb-3 border-b border-white/10">
          <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-slate-400">
            ENGINEERING ARCHIVE / SYSTEMS 02 – 05
          </h3>
          <span className="font-mono text-xs text-accent">
            {secondaryProjects.length} ADDITIONAL SYSTEMS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {secondaryProjects.map((project) => (
            <div
              key={project.id}
              className="group relative rounded-2xl bg-surface/80 border border-white/10 hover:border-accent/40 p-6 sm:p-7 backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:shadow-accent/5 hover:-translate-y-1 flex flex-col justify-between"
            >
              {/* Card Ambient Glow on Hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div>
                {/* Project Image Preview Frame */}
                <div
                  onClick={() => setSelectedModalProject(project)}
                  className="relative w-full h-48 sm:h-56 rounded-xl overflow-hidden bg-black/60 border border-white/10 mb-5 cursor-pointer group/img flex items-center justify-center"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-contain p-3 transition-transform duration-500 group-hover/img:scale-[1.03]"
                  />
                  <div className="absolute top-3 left-3 font-mono text-[10px] text-slate-400 px-2 py-0.5 rounded bg-background/80 border border-white/10 backdrop-blur-sm">
                    SYSTEM {project.number}
                  </div>
                  <div className="absolute bottom-3 right-3 font-mono text-[10px] text-accent px-2 py-0.5 rounded bg-background/80 border border-white/10 backdrop-blur-sm opacity-0 group-hover/img:opacity-100 transition-opacity">
                    EXPAND ↗
                  </div>
                </div>

                {/* Meta & Title */}
                <div className="flex items-center justify-between gap-2 mb-2 font-mono text-xs">
                  <span className="text-accent uppercase tracking-wider text-[11px]">
                    // {project.category}
                  </span>
                  <span className="text-slate-500 text-[10px]">
                    SYS {project.number}
                  </span>
                </div>

                <h4 className="text-xl font-bold text-primary mb-1 group-hover:text-white transition-colors">
                  {project.title}
                </h4>

                <p className="font-mono text-xs text-primary-muted mb-3">
                  {project.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                  {project.shortDescription}
                </p>
              </div>

              {/* Technologies & Links */}
              <div>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <button
                    onClick={() => setSelectedModalProject(project)}
                    className="font-mono text-xs font-bold text-accent hover:text-purple-300 transition-colors inline-flex items-center gap-1.5"
                  >
                    CASE DETAILS <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white font-mono text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                      >
                        LIVE <ExternalLink className="w-3 h-3" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="View on GitHub"
                        className="p-2 rounded-lg border border-white/15 hover:border-white/30 text-primary hover:text-white transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedModalProject}
        onClose={() => setSelectedModalProject(null)}
      />
    </div>
  );
};
