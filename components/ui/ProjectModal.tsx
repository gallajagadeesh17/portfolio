"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, ExternalLink, Github, X } from "lucide-react";
import type { Project } from "@/content/projects";
import { ProjectWorkflow } from "@/components/ui/ProjectWorkflow";

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab") {
        const dialog = closeRef.current?.closest("[role=dialog]");
        const items = dialog?.querySelectorAll<HTMLElement>("button, a[href], summary");
        if (!items?.length) return;
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      previousFocus?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;
  return (
    <div className="fixed inset-0 z-[80] overflow-y-auto bg-black/55 p-3 backdrop-blur-md sm:p-8" onMouseDown={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="project-title" className="mx-auto min-h-full max-w-5xl bg-page p-6 text-copy shadow-2xl sm:p-10" onMouseDown={(event) => event.stopPropagation()}>
        <div className="flex items-start justify-between border-b hairline pb-5">
          <div><p className="eyebrow accent-text">System {project.number} / {project.category}</p><h2 id="project-title" className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">{project.title}</h2></div>
          <button ref={closeRef} onClick={onClose} aria-label="Close project specification" className="grid h-12 w-12 shrink-0 place-items-center border hairline"><X /></button>
        </div>
        <div className="grid gap-12 py-10 lg:grid-cols-12">
          <div className="lg:col-span-5"><p className="eyebrow text-muted">Engineering focus</p><p className="mt-5 text-xl leading-relaxed">{project.engineeringFocus}</p><p className="mt-6 text-sm leading-relaxed text-muted">{project.shortDescription}</p></div>
          <div className="lg:col-span-7">
            <p className="eyebrow text-muted">Architecture / request flow</p>
            <div className="mt-5 flex flex-col gap-2">{project.architectureFlow.map((step, index) => <div key={step} className="flex items-center gap-3 border hairline bg-surface p-4"><span className="font-mono text-[10px] accent-text">0{index + 1}</span><span className="text-sm">{step}</span>{index < project.architectureFlow.length - 1 && <ArrowRight className="ml-auto h-4 w-4 text-muted" />}</div>)}</div>
          </div>
        </div>
        <ProjectWorkflow projectId={project.id} />
        <div className="border-t hairline py-9"><p className="eyebrow text-muted">Implementation details</p><ul className="mt-5 grid gap-4 md:grid-cols-2">{project.keyPoints.map((point) => <li key={point} className="border-l-2 border-l-copy pl-4 text-sm leading-relaxed text-muted">{point}</li>)}</ul></div>
        <div className="flex flex-wrap items-center justify-between gap-5 border-t hairline pt-7">
          <div className="flex flex-wrap gap-2">{project.technologies.map((tech) => <span key={tech} className="border hairline px-2.5 py-1.5 font-mono text-[10px]">{tech}</span>)}</div>
          <div className="flex gap-2">{project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 border hairline px-4 font-mono text-[10px] uppercase"><Github className="h-4 w-4" />GitHub</a>}{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 bg-copy px-4 font-mono text-[10px] uppercase text-page"><ExternalLink className="h-4 w-4" />Live</a>}</div>
        </div>
      </div>
    </div>
  );
}
