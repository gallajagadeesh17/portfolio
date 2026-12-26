import { ArrowDownRight, Boxes, Braces, Database, GitBranch, Workflow } from "lucide-react";
import { profileData } from "@/content/profile";
import { journeyData } from "@/content/journey";
import { experienceData } from "@/content/experience";

export function EditorialSections({ variant }: { variant: "intro" | "systems" }) {
  if (variant === "intro") {
    return (
      <>
        <section id="about" className="section-pad border-b hairline bg-page">
          <div className="page-container grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4"><p className="eyebrow text-muted">01 / Perspective</p></div>
            <div className="lg:col-span-8">
              <h2 className="section-title text-balance">From web products to <span className="accent-text font-serif font-normal italic">AI workflows.</span></h2>
              <div className="mt-12 grid gap-8 border-t hairline pt-8 sm:grid-cols-2">
                <p className="text-lg leading-relaxed" data-about-words>{profileData.aboutText.paragraph1.split(/(\s+)/).map((part, index) =>
                  /^\s+$/.test(part) ? part : <span key={index}>{part}</span>
                )}</p>
                <p className="leading-relaxed text-muted">{profileData.aboutText.paragraph2}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="building" className="border-b hairline bg-surface text-copy">
          <div className="page-container grid lg:grid-cols-12">
            <div className="border-x hairline px-5 py-14 sm:px-8 lg:col-span-4 lg:py-20">
              <p className="eyebrow accent-text">Currently building</p>
            </div>
            <div className="border-r hairline px-5 py-14 sm:px-8 lg:col-span-8 lg:py-20">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <h3 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">MAKKMAL platform improvements</h3>
                  <p className="mt-5 max-w-2xl leading-relaxed text-muted">Continuing full-stack work across authentication, commerce workflows, operational tooling, and third-party integrations.</p>
                </div>
                <ArrowDownRight className="hidden h-8 w-8 text-copy sm:block" />
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  const role = experienceData[0];
  const nodes = [
    { icon: Braces, title: "Interfaces", text: "Next.js · React · TypeScript" },
    { icon: Boxes, title: "Services", text: "Python · Flask · FastAPI" },
    { icon: Workflow, title: "Intelligence", text: "Gemini · Agents · n8n" },
    { icon: Database, title: "Data", text: "PostgreSQL · SQLite · APIs" },
  ];

  return (
    <section id="systems" className="section-pad border-b hairline bg-page">
      <div className="page-container">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><p className="eyebrow text-muted">03 / Engineering ecosystem</p></div>
          <div className="lg:col-span-8"><h2 className="section-title text-balance">How the <span className="accent-text font-serif font-normal italic">stack</span> fits together.</h2></div>
        </div>

        <svg data-flow aria-hidden="true" viewBox="0 0 400 26" preserveAspectRatio="none" className="accent-text mt-12 h-7 w-full">
          <path d="M3 13H397" stroke="currentColor" strokeOpacity=".25" />
          <path data-flow-line pathLength="1" strokeDasharray="1" d="M3 13H397" stroke="currentColor" strokeWidth="2" />
          {[3, 134, 266, 397].map((point) => <circle key={point} cx={point} cy="13" r="3" fill="currentColor" />)}
        </svg>
        <div className="grid border-l border-t hairline sm:grid-cols-2 lg:grid-cols-4">
          {nodes.map(({ icon: Icon, title, text }, index) => (
            <article data-tech-node key={title} className="group min-h-64 border-b border-r hairline p-6 transition-colors hover:bg-surface">
              <div className="flex items-center justify-between"><span className="font-mono text-xs">0{index + 1}</span><Icon className="h-5 w-5" /></div>
              <div className="mt-24"><h3 className="text-2xl font-semibold">{title}</h3><p className="mt-2 font-mono text-xs text-muted ">{text}</p></div>
            </article>
          ))}
        </div>

        <div className="mt-24 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-muted">Experience / trajectory</p>
            <div className="mt-6 flex items-center gap-3 font-mono text-xs"><GitBranch className="h-4 w-4 text-copy" /> 2023 → Present</div>
          </div>
          <div className="lg:col-span-8">
            <article className="border-y hairline py-7">
              <div className="flex flex-wrap justify-between gap-3"><div><p className="eyebrow accent-text">{role.period}</p><h3 className="mt-3 text-3xl font-semibold tracking-tight">{role.role}</h3></div><p className="font-mono text-xs text-muted">{role.organization}</p></div>
              <p className="mt-6 max-w-3xl leading-relaxed text-muted">{role.description}</p>
              <ul className="mt-6 grid gap-3">{role.keyPoints.map((point) => <li key={point} className="border-l-2 border-l-copy pl-4 text-sm leading-relaxed">{point}</li>)}</ul>
            </article>
            <div data-experience-track className="relative grid border-t hairline sm:grid-cols-3"><span data-experience-progress aria-hidden="true" className="brand-fill absolute left-0 top-0 h-0.5 w-full origin-left" />
              {journeyData.map((item) => <article data-milestone key={item.id} className="border-b border-r hairline py-7 pr-6 sm:pl-5 first:pl-0"><p className="eyebrow text-muted">{item.year}</p><h3 className="mt-3 font-semibold">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p></article>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
