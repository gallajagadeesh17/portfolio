"use client";

import { useCallback, useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { type Project, projectsData } from "@/content/projects";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { ProjectWorkflow, selectWorkflowEvent, workflowProjects } from "@/components/ui/ProjectWorkflow";

export function ProjectBrowser() {
  const [selected, setSelected] = useState<Project | null>(null);
  const closeSpec = useCallback(() => setSelected(null), []);

  return (
    <div className="mt-12 border-t hairline">
      {projectsData.map((project, index) => (
        <article key={project.id} id={"project-" + project.id} data-motion-row className="relative">
          <span aria-hidden="true" data-project-divider className="absolute bottom-0 left-0 h-px w-full origin-left bg-copy/25" />
          <details className="group">
            <summary className="project-summary grid cursor-pointer grid-cols-[2rem_minmax(0,1fr)_1.5rem] items-center gap-2 py-6 sm:gap-5 lg:py-9">
              <span className="font-mono text-xs accent-text" data-row-number>{project.number}</span>
              <span>
                <span className="mb-2 block font-mono text-xs text-muted">
                  {index === 0 ? "Flagship · " : ""}{project.category} · {project.technologies.slice(0, 2).join(" / ")}
                </span>
                <span data-row-title role="heading" aria-level={3} className={index === 0 ? "project-name project-name-flagship" : "project-name"}>{project.title}</span>
              </span>
              <ArrowDownRight data-row-arrow aria-hidden="true" className="h-5 w-5 transition-transform group-open:rotate-90" />
            </summary>
            <div className="project-detail grid gap-8 pb-8 pl-0 sm:pl-14 lg:grid-cols-2 lg:gap-14">
              <div>
                <p className="text-sm text-muted">{project.role}</p>
                <p className="mt-3 text-xl leading-snug">{project.subtitle}</p>
                <p className="mt-3 leading-relaxed text-muted">{project.shortDescription}</p>
                <ul aria-label="Technology stack" className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => <li key={tech} className="border hairline px-2.5 py-1.5 font-mono text-xs">{tech}</li>)}
                </ul>
              </div>
              <div>
                <h4 className="eyebrow">System architecture</h4>
                <ol className="mt-3 list-decimal space-y-2 border-l hairline pl-8 text-sm">
                  {project.architectureFlow.map((step) => <li key={step}>{step}</li>)}
                </ol>
                <p className="mt-4 text-sm leading-relaxed text-muted">{project.engineeringFocus}</p>
              </div>
            </div>
            <ProjectWorkflow projectId={project.id} />
          </details>
          <div className="flex flex-wrap gap-x-5 px-2 pb-3 sm:pl-14">
            <button onClick={() => setSelected(project)} aria-label={"Inspect spec for " + project.title} className="interactive inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4">
              Inspect Spec <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </button>
            {workflowProjects.some(({ id }) => id === project.id) && (
              <a href="#workflow" onClick={() => window.dispatchEvent(new CustomEvent(selectWorkflowEvent, { detail: project.id }))}
                aria-label={"View Workflow for " + project.title} className="interactive inline-flex min-h-11 items-center gap-2 text-sm font-semibold accent-text">
                View Workflow <ArrowDownRight aria-hidden="true" className="h-4 w-4" />
              </a>
            )}
            {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="interactive inline-flex min-h-11 items-center gap-2 text-sm">Live site <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></a>}
            {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" className="interactive inline-flex min-h-11 items-center gap-2 text-sm">GitHub <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></a>}
          </div>
        </article>
      ))}
      <ProjectModal project={selected} onClose={closeSpec} />
    </div>
  );
}
