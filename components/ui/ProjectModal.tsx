"use client";

import React, { useCallback, useEffect, useRef } from "react";
import { Project } from "@/content/projects";
import { getGSAP, prefersReducedMotion } from "@/lib/gsap";
import { X, ExternalLink, Github, CheckCircle2, Cpu, ArrowRight } from "lucide-react";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const isClosingRef = useRef(false);

  const handleClose = useCallback(() => {
    if (isClosingRef.current) return;
    if (prefersReducedMotion() || !dialogRef.current || !backdropRef.current) {
      onClose();
      return;
    }

    isClosingRef.current = true;
    const { gsap } = getGSAP();

    gsap.to(dialogRef.current, {
      scale: 0.97,
      opacity: 0,
      duration: 0.2,
      ease: "power2.in",
    });

    gsap.to(backdropRef.current, {
      opacity: 0,
      duration: 0.2,
      ease: "power2.in",
      onComplete: () => {
        isClosingRef.current = false;
        onClose();
      },
    });
  }, [onClose]);

  useEffect(() => {
    if (!project) return;
    isClosingRef.current = false;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    if (!prefersReducedMotion() && backdropRef.current && dialogRef.current) {
      const { gsap } = getGSAP();
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: "power2.out" }
      );
      gsap.fromTo(
        dialogRef.current,
        { scale: 0.97, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.28, ease: "power3.out" }
      );
    }

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, handleClose]);

  if (!project) return null;

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto bg-black/80 backdrop-blur-md"
      onClick={handleClose}
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#121418] border border-white/10 p-6 sm:p-8 md:p-10 text-primary will-change-transform"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 border border-white/10 text-primary-muted hover:text-white transition-colors"
          data-cursor="expand"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Metadata */}
        <div className="flex flex-wrap items-center gap-3 mb-3 text-xs font-mono text-accent">
          <span className="px-2.5 py-1 rounded-md bg-accent/10 border border-accent/25 font-bold">
            SYSTEM {project.number}
          </span>
          <span>•</span>
          <span className="text-primary-muted uppercase">{project.category}</span>
          <span>•</span>
          <span className="text-primary-muted">{project.role}</span>
        </div>

        {/* Title & Subtitle */}
        <h2
          id="project-modal-title"
          className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary tracking-tight mb-1"
        >
          {project.title}
        </h2>
        <p className="text-sm font-mono text-accent mb-8">{project.subtitle}</p>

        {/* System Architecture & Request Flow */}
        <div className="p-5 rounded-xl bg-[#0A0B0D] border border-white/10 mb-6">
          <h3 className="text-xs font-mono uppercase tracking-wider text-accent font-semibold mb-3 flex items-center gap-2">
            <Cpu className="w-4 h-4" /> System Architecture &amp; Data Flow
          </h3>
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {project.architectureFlow.map((step, idx) => (
              <React.Fragment key={step}>
                <span className="px-3 py-1.5 rounded-md bg-[#121418] border border-white/10 font-mono text-xs text-primary">
                  {step}
                </span>
                {idx < project.architectureFlow.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-accent shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
          <p className="text-xs sm:text-sm text-primary-muted leading-relaxed pt-3 border-t border-white/10">
            {project.engineeringFocus}
          </p>
        </div>

        {/* System Overview */}
        <div className="p-5 rounded-xl bg-white/[0.02] border border-surface-border mb-8">
          <h3 className="text-xs font-mono uppercase tracking-wider text-primary-muted font-semibold mb-2">
            Overview
          </h3>
          <p className="text-sm text-primary-muted leading-relaxed">
            {project.shortDescription}
          </p>
        </div>

        {/* Key Implementation Details */}
        <div className="mb-8">
          <h3 className="text-base font-bold text-primary mb-4 font-mono">
            Key Highlights &amp; Implementation Details
          </h3>
          <ul className="space-y-3">
            {project.keyPoints.map((pt, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-xs sm:text-sm text-slate-300"
              >
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span className="leading-relaxed">{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies */}
        <div className="mb-8">
          <h3 className="text-xs font-mono uppercase tracking-wider text-primary-muted mb-3">
            Technologies Used
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.03] border border-surface-border text-primary-muted font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-surface-border">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 text-white font-mono text-xs font-bold uppercase transition-colors"
              data-cursor="expand"
            >
              <Github className="w-4 h-4" /> VIEW ON GITHUB ↗
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent hover:bg-accent/90 text-background font-mono text-xs font-bold uppercase transition-colors"
              data-cursor="expand"
            >
              <ExternalLink className="w-4 h-4" /> LIVE SITE ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
