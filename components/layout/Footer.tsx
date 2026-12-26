import { ArrowUpRight } from "lucide-react";
import { socialLinks } from "@/content/socials";
import { Monogram } from "@/components/ui/Monogram";

export function Footer() {
  return (
    <footer className="border-t hairline bg-page text-copy">
      <div className="page-container py-10">
        <Monogram className="w-[clamp(5rem,14vw,13rem)]" />
        <div className="mt-10 grid gap-8 border-t hairline pt-7 sm:grid-cols-3">
          <p className="text-sm text-muted">Next.js · TypeScript · GSAP · Lenis</p>
          <div className="flex flex-wrap gap-5 font-mono text-[10px] uppercase tracking-wider">{[["GitHub", socialLinks.github.url], ["LinkedIn", socialLinks.linkedin.url], ["Résumé", socialLinks.resume.url]].map(([label, href]) => <a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-copy">{label}<ArrowUpRight className="h-3 w-3" /></a>)}</div>
          <div className="sm:text-right"><p className="font-mono text-xs text-muted">© 2027 Galla Jagadeesh</p><a href="#hero" className="inline-flex min-h-11 items-center font-mono text-xs hover:text-copy">Back to index ↑</a></div>
        </div>
      </div>
    </footer>
  );
}
