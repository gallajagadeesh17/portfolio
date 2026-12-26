import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { socialLinks } from "@/content/socials";

export function Hero() {
  return (
    <section id="hero" className="border-b hairline pt-[4.5rem]">
      <div className="page-container">
        <div className="flex flex-wrap justify-between gap-2 border-b hairline py-5 text-xs text-muted">
          <span className="inline-flex items-center gap-2"><MapPin aria-hidden="true" className="h-3.5 w-3.5 accent-text" /> Guntur, India</span>
          <span>Available for engineering opportunities</span>
        </div>
        <div className="grid items-center gap-9 py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,.48fr)] md:gap-10 md:py-16 xl:gap-20 xl:py-20">
          <div className="min-w-0">
            <p className="eyebrow mb-5 text-muted">AI Engineering · Full-Stack Development · Intelligent Automation</p>
            <h1 className="hero-title font-bold">
              <span className="reveal-mask block"><span data-entrance="line" className="hero-word">Galla</span></span>{" "}
              <span className="reveal-mask block"><em data-entrance="line" className="hero-word accent-text font-serif font-normal">Jagadeesh</em></span>
            </h1>
            <p data-entrance="description" className="mt-7 max-w-[34rem] text-lg leading-relaxed text-muted md:mt-9 md:text-xl">
              I develop full-stack applications, integrate AI into real-world products and build intelligent automation workflows.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a data-entrance="action" href="#work" className="interactive inline-flex min-h-12 items-center gap-3 brand-button px-5 font-mono text-xs">
                Explore work <ArrowDownRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <a data-entrance="action" href={socialLinks.resume.url} target="_blank" rel="noreferrer" className="interactive inline-flex min-h-12 items-center gap-3 border hairline px-5 font-mono text-xs">
                Résumé <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>
          <figure data-hero-depth className="relative grid grid-cols-[5rem_1fr] items-center gap-4 border-t hairline pt-4 md:block md:border-t-0 md:pt-0">
            <div data-entrance="portrait" className="relative aspect-square overflow-hidden bg-surface md:aspect-[4/5]">
              <Image src="/images/profile.png" alt="Portrait of Galla Jagadeesh" fill priority sizes="(max-width: 767px) 80px, 31vw" className="object-cover object-top grayscale" />
            </div>
            <figcaption className="text-xs leading-relaxed text-muted md:border-b md:py-4 hairline">
              B.Tech Computer Engineering (Artificial Intelligence) · 2027
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
