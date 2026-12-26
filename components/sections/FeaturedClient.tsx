"use client";

import { useCallback, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projectsData } from "@/content/projects";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { ProjectWorkflow } from "@/components/ui/ProjectWorkflow";

export function FeaturedClient() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const project = projectsData[0];

  return (
    <section id="featured-client" className="section-pad border-b hairline bg-page" aria-labelledby="client-heading">
      <div className="page-container">
        <p className="eyebrow accent-text">Featured Client Work</p>
        <h2 id="client-heading" className="section-title mt-4">MAKKMAL</h2>
        <div className="mt-7 grid gap-7 border-t hairline pt-7 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow accent-text">Freelance Client Project</p>
            <p className="mt-3 text-2xl font-semibold">Full-Stack &amp; AI Development</p>
            <p className="mt-2 text-muted">Production E-commerce Platform</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="brand-button interactive inline-flex min-h-11 items-center gap-2 px-4 text-sm font-semibold">Live website <ArrowUpRight size={16} /></a>
              <button onClick={() => setOpen(true)} className="interactive min-h-11 border hairline px-4 text-sm">Inspect Spec</button>
            </div>
          </div>
          <ul className="grid gap-3 text-sm sm:grid-cols-2">
            {["Customer storefront and product catalog", "Cart and checkout", "Admin dashboard and inventory management", "Order management and shipping integration", "AI Room Stylist", "Razorpay payment integration", "Authentication and notifications", "Production deployment"].map((item) => <li key={item} data-client-feature className="border-b hairline pb-3">{item}</li>)}
          </ul>
        </div>
        <p className="mt-6 text-sm text-muted">{project.technologies.join(" · ")}</p>
        <ProjectWorkflow projectId={project.id} />
      </div>
      <ProjectModal project={open ? project : null} onClose={close} />
    </section>
  );
}
