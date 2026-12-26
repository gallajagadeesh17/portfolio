import { ProjectBrowser } from "@/components/ui/ProjectBrowser";

export function Work() {
  return (
    <section id="work" className="section-pad border-b hairline bg-page">
      <div className="page-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4"><p className="eyebrow text-muted">02 / Selected systems</p></div>
          <div className="lg:col-span-8">
            <h2 className="section-title text-balance">Selected <span className="accent-text font-serif font-normal italic">work.</span></h2>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted">Commerce platforms, AI workflows, and the engineering behind them.</p>
          </div>
        </div>
        <div data-motion-divider aria-hidden="true" className="mt-10 h-px origin-left bg-copy" />
        <ProjectBrowser />
      </div>
    </section>
  );
}
