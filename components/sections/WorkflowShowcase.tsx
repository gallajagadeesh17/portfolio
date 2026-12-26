"use client";

import { useEffect, useState } from "react";
import { ProjectWorkflow, selectWorkflowEvent, workflowProjects } from "@/components/ui/ProjectWorkflow";

export function WorkflowShowcase() {
  const [selected, setSelected] = useState<(typeof workflowProjects)[number]["id"]>("project-archaeologist");
  const [highlight, setHighlight] = useState(0);

  useEffect(() => {
    function select(event: Event) {
      if (!(event instanceof CustomEvent)) return;
      const match = workflowProjects.find((project) => project.id === event.detail);
      if (match) {
        setSelected(match.id);
        setHighlight((value) => value + 1);
      }
    }
    window.addEventListener(selectWorkflowEvent, select);
    return () => window.removeEventListener(selectWorkflowEvent, select);
  }, []);

  return (
    <section id="workflow" aria-labelledby="workflow-heading" className="section-pad border-b hairline bg-page">
      <div className="page-container">
        <h2 id="workflow-heading" className="section-title">Workflow <span className="accent-text font-serif font-normal italic">Showcase</span></h2>
        <p className="mt-5 max-w-prose leading-relaxed text-muted">Explore how each project moves data from input to result. Executions are visual simulations with sample data.</p>
        <div role="group" aria-label="Choose a project workflow" className="mt-7 flex flex-wrap gap-2">
          {workflowProjects.map((project) => (
            <button key={project.id + (selected === project.id ? "-" + highlight : "")} type="button" aria-pressed={selected === project.id} onClick={() => setSelected(project.id)}
              className={"interactive min-h-11 rounded-md border hairline px-4 text-sm font-semibold " + (selected === project.id ? "brand-button" + (highlight ? " workflow-highlight" : "") : "bg-page hover:bg-surface")}>
              {project.label}
            </button>
          ))}
        </div>
        <ProjectWorkflow projectId={selected} />
      </div>
    </section>
  );
}
