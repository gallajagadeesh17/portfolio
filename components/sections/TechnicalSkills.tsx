"use client";

import { useState } from "react";
import { ArrowUpRight, BrainCircuit, Braces, BriefcaseBusiness, Database, FolderCode, Workflow } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { siPython, siScikitlearn, siGooglegemini, siNumpy, siPandas, siN8n, siNextdotjs, siReact, siTypescript, siJavascript, siFlask, siHtml5, siCss, siTailwindcss, siPostgresql, siSqlite, siSupabase, siDocker, siVercel, siHostinger, siGit, siGithub } from "simple-icons";
import { skillsData } from "@/content/skills";
import { projectsData } from "@/content/projects";
import { skillEvidence, skillId } from "@/content/skillEvidence";
import { selectWorkflowEvent, workflowProjects } from "@/components/ui/ProjectWorkflow";

const groups = [
  { title: "AI & Machine Learning", icon: BrainCircuit, description: "Language processing, classification, and model integration.", skills: ["Python", "NLP", "TF-IDF", "Scikit-learn", "CNN", "Gemini API", "NumPy", "Pandas"] },
  { title: "Automation & AI Agents", icon: Workflow, description: "Connected workflows with branching and human review.", skills: ["n8n", "AI Agents", "Multi-Agent Systems", "Human-in-the-Loop Automation", "Webhooks", "REST APIs", "Workflow Routing", "Prompt Engineering", "AI Workflow Automation", "Workflow Design"] },
  { title: "Full-Stack Development", icon: Braces, description: "Responsive interfaces backed by application services.", skills: ["Next.js", "React", "TypeScript", "JavaScript", "Flask", "HTML", "CSS", "Tailwind CSS"] },
  { title: "Databases & Cloud", icon: Database, description: "Persistence, deployment, and version control.", skills: ["PostgreSQL", "SQLite", "Supabase", "Docker", "AWS EC2", "Vercel", "Hostinger VPS", "Git and GitHub"] },
  { title: "Product Management & Strategy", icon: BriefcaseBusiness, description: "Product requirements, feature planning and documentation.", skills: skillsData[3].skills.filter((skill) => skill !== "Workflow Design") },
];
const icons = {
  Python: siPython, "Scikit-learn": siScikitlearn, "Gemini API": siGooglegemini, NumPy: siNumpy, Pandas: siPandas, n8n: siN8n,
  "Next.js": siNextdotjs, React: siReact, TypeScript: siTypescript, JavaScript: siJavascript, Flask: siFlask, HTML: siHtml5, CSS: siCss,
  "Tailwind CSS": siTailwindcss, PostgreSQL: siPostgresql, SQLite: siSqlite, Supabase: siSupabase, Docker: siDocker, Vercel: siVercel,
  "Hostinger VPS": siHostinger, "Git and GitHub": siGithub, Git: siGit,
};
const existing = new Set(groups.flatMap((group) => group.skills).concat("Google Gemini", "Git", "GitHub"));
const groupExtras = [
  [],
  skillsData[0].skills,
  skillsData[1].skills,
  skillsData[2].skills,
  [],
];

export function TechnicalSkills() {
  const [chosen, setChosen] = useState<Record<string, string>>({});
  const reduceMotion = useReducedMotion();
  return (
    <section id="skills" aria-labelledby="skills-heading" className="section-pad border-b hairline bg-page">
      <div className="page-container">
        <p className="eyebrow accent-text">Technical Skills</p>
        <h2 id="skills-heading" className="section-title mt-4">Technical <span className="accent-text font-serif font-normal italic">Capabilities</span></h2>
        <div className="mt-10 grid items-start gap-5 md:grid-cols-2">
          {groups.map(({ title, description, icon: Icon, skills }, index) => {
            const selected = chosen[title] ?? skills[0];
            const evidence = (skillEvidence[skillId(selected)] ?? []).flatMap((entry) => {
              const project = projectsData.find(({ id }) => id === entry.projectId);
              const workflow = workflowProjects.find(({ id }) => id === entry.workflowId);
              return [
                ...(project ? [{ ...entry, id: project.id, name: project.title, kind: "project" as const }] : []),
                ...(workflow ? [{ ...entry, id: workflow.id, name: workflow.label, kind: "workflow" as const }] : []),
              ];
            });
            const allSkills = [...skills, ...new Set(groupExtras[index].filter((skill) => !existing.has(skill)))];
            return (
              <article key={title} data-skill-group className="skill-card relative min-w-0 rounded-xl border hairline bg-page p-4 sm:p-6">
                <div className="flex items-center gap-3">
                  <Icon aria-hidden="true" className="accent-text" size={22} />
                  <span className="font-mono text-xs accent-text">0{index + 1}</span>
                  <h3 className="text-xl font-semibold">{title}</h3>
                </div>
                <p className="mt-2 text-sm text-muted">{description}</p>
                <div aria-hidden="true" data-motion-divider className="brand-fill my-4 h-px origin-left" />
                <div className="grid grid-cols-2 gap-2 xl:grid-cols-3" role="group" aria-label={title + " technologies"}>
                  {allSkills.map((skill) => {
                    const mark = icons[skill as keyof typeof icons];
                    return <button key={skill} data-skill-icon aria-pressed={selected === skill} onClick={() => setChosen((previous) => ({ ...previous, [title]: skill }))}
                      className="skill-tech flex min-h-14 min-w-0 items-center gap-2 rounded-md border hairline p-2 text-left text-xs font-medium">
                      {mark ? <svg aria-hidden="true" viewBox="0 0 24 24" className="skill-brand-mark h-4 w-4 shrink-0" style={{color: "#" + mark.hex}} fill="currentColor"><path d={mark.path} /></svg> : <Icon aria-hidden="true" className="accent-text shrink-0" size={16} />}
                      <span className="min-w-0 break-words">{skill}</span>
                    </button>;
                  })}
                </div>
                {index === 1 && <p className="mt-4 text-sm accent-text">n8n: Applied experience · Actively learning advanced workflows.</p>}
                <motion.div layout={reduceMotion ? false : "size"} transition={{ layout: { duration: .22 } }} className="mt-5 min-h-20 border-t hairline pt-3">
                  <p aria-live="polite" className="text-xs font-semibold">{selected} · Related work</p>
                  {evidence.length ? <ul key={selected} className="mt-3 grid gap-2">
                    {evidence.map(({ id, name, kind, source, description }, cardIndex) => {
                      const isWorkflow = kind === "workflow";
                      const EvidenceIcon = isWorkflow ? Workflow : FolderCode;
                      const href = isWorkflow ? "#workflow" : id === "makkmal" ? "#featured-client" : "#project-" + id;
                      return <motion.li key={kind + id} initial={reduceMotion ? false : { opacity: .8, y: 4 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: .18, delay: Math.min(cardIndex, 4) * .035 }} className="min-w-0 rounded-md border hairline bg-surface">
                        <a href={href} onClick={isWorkflow ? () => window.dispatchEvent(new CustomEvent(selectWorkflowEvent, { detail: id })) : undefined}
                          className="skill-evidence-link grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-2 rounded-md p-3 text-sm">
                          <EvidenceIcon aria-hidden="true" size={16} className="accent-text mt-0.5" />
                          <span className="min-w-0">
                            <span className="block text-xs text-muted">{id === "makkmal" ? "Freelance Production Project" : isWorkflow ? "Workflow" : "Project"} · {source.type}</span>
                            <span className="mt-1 block font-semibold">{name}</span>
                            <span className="mt-1 block text-muted">{description}</span>
                          </span>
                          <ArrowUpRight size={15} aria-hidden="true" className="accent-text mt-0.5" />
                        </a>
                        <a href={source.href} aria-label={"Source: " + source.label} className="inline-flex min-h-11 items-center px-3 text-xs text-muted underline underline-offset-4">View source</a>
                      </motion.li>;
                    })}
                  </ul> : <p className="mt-2 text-sm text-muted">Currently developing practical experience.</p>}
                </motion.div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
