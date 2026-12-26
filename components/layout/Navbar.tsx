"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Command, Menu, Moon, Sun, X, BriefcaseBusiness, ArrowUpRight } from "lucide-react";
import { socialLinks } from "@/content/socials";
import { Monogram } from "@/components/ui/Monogram";

const sections = [
  ["Index", "hero"], ["Work", "work"], ["Workflow", "workflow"], ["Skills", "skills"], ["Systems", "systems"], ["Credentials", "certifications"], ["Contact", "contact"],
] as const;

export function Navbar() {
  const [palette, setPalette] = useState(false);
  const [menu, setMenu] = useState(false);
  const [dark, setDark] = useState(false);
  const [recruiter, setRecruiter] = useState(false);
  const [active, setActive] = useState("hero");
  const firstActionRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setDark(document.documentElement.dataset.theme === "dark"));
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setPalette((value) => !value); }
      if (event.key === "Escape") { setPalette(false); setMenu(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("keydown", onKey); };
  }, []);

  useEffect(() => {
    const observers = sections.map(([, id]) => {
      const element = document.getElementById(id);
      if (!element) return null;
      const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setActive(id), { rootMargin: "-35% 0px -55%" });
      observer.observe(element);
      return observer;
    });
    return () => observers.forEach((observer) => observer?.disconnect());
  }, []);

  useEffect(() => {
    document.documentElement.dataset.recruiter = recruiter ? "true" : "false";
    if (recruiter) document.getElementById("work")?.scrollIntoView();
  }, [recruiter]);

  useEffect(() => {
    if (!palette) return;
    const frame = requestAnimationFrame(() => firstActionRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [palette]);

  const actions = useMemo(() => [
    ...sections.map(([label, id]) => ({ label: "Go to " + label, href: "#" + id })),
    { label: "Open résumé", href: socialLinks.resume.url },
    { label: "Open GitHub", href: socialLinks.github.url },
    { label: "Open LinkedIn", href: socialLinks.linkedin.url },
    { label: "Replay Intro", href: "/?replay-intro=1" },
  ], []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    localStorage.setItem("gj-theme", next ? "dark" : "light");
  };

  return (
    <>
      <header data-entrance="nav" className="fixed inset-x-0 top-0 z-50 border-b hairline bg-page/95">
        <div className="page-container flex h-[4.5rem] items-center justify-between">
          <a href="#hero" aria-label="Galla Jagadeesh, home" className="interactive flex min-h-11 items-center gap-3">
            <Monogram className="w-10" />
            <span className="hidden border-l hairline pl-3 text-xs font-semibold sm:inline">Galla Jagadeesh</span>
          </a>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
            {sections.map(([label, id]) => (
              <a key={id} href={"#" + id} className={"relative py-2 font-mono text-[10px] uppercase tracking-[.14em] transition-colors " + (active === id ? "text-copy" : "text-muted hover:text-copy")}>
                {label}<span className={"absolute inset-x-0 -bottom-1 h-px origin-left brand-fill transition-transform " + (active === id ? "scale-x-100" : "scale-x-0")} />
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <button onClick={() => setRecruiter((value) => !value)} aria-pressed={recruiter} className={"hidden min-h-11 items-center gap-2 px-3 font-mono text-[10px] uppercase tracking-wider sm:flex " + (recruiter ? "brand-button" : "text-muted hover:text-copy")}>
              <BriefcaseBusiness className="h-4 w-4" /> Recruiter
            </button>
            <button onClick={toggleTheme} aria-label={"Use " + (dark ? "light" : "dark") + " theme"} className="grid h-11 w-11 place-items-center text-muted hover:text-copy">
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button onClick={() => setPalette(true)} aria-label="Open command palette" className="hidden h-11 items-center gap-2 border-l hairline px-3 font-mono text-[10px] text-muted sm:flex">
              <Command className="h-4 w-4" /> K
            </button>
            <button onClick={() => setMenu((value) => !value)} aria-expanded={menu} aria-label="Toggle navigation" className="grid h-11 w-11 place-items-center lg:hidden">
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menu && <nav className="border-t hairline bg-page p-4 lg:hidden" aria-label="Mobile navigation">
          {sections.map(([label, id]) => <a key={id} href={"#" + id} onClick={() => setMenu(false)} className="flex min-h-12 items-center justify-between border-b hairline font-mono text-xs uppercase"><span>{label}</span><ArrowUpRight className="h-4 w-4" /></a>)}
          <div className="flex flex-wrap gap-3 pt-3 sm:hidden">
            <button className="interactive min-h-11 border hairline px-3 text-sm" aria-pressed={recruiter} onClick={() => { setMenu(false); setRecruiter(!recruiter); }}>Recruiter mode</button>
            <button className="interactive min-h-11 border hairline px-3 text-sm" onClick={() => { setMenu(false); setPalette(true); }}>Quick navigation</button>
          </div>
        </nav>}
      </header>

      {palette && (
        <div className="fixed inset-0 z-[90] flex justify-center bg-black/50 px-4 pt-[12vh] backdrop-blur-md" onMouseDown={() => setPalette(false)}>
          <div role="dialog" aria-modal="true" aria-label="Command palette" className="h-fit max-h-[80dvh] w-full max-w-xl overflow-y-auto border hairline bg-surface p-2 text-copy shadow-2xl" onMouseDown={(event) => event.stopPropagation()}>
            <div className="flex items-center gap-3 border-b hairline px-4 py-4"><Command className="h-4 w-4 accent-text" /><span className="font-mono text-xs uppercase tracking-wider text-muted">Jump to…</span><kbd className="ml-auto font-mono text-[10px]">ESC</kbd></div>
            <div className="p-2">{actions.map((action, index) => <a ref={index === 0 ? firstActionRef : undefined} key={action.label} href={action.href} onClick={() => setPalette(false)} className="flex min-h-12 items-center justify-between px-3 text-sm hover:bg-surface focus:bg-surface"><span>{action.label}</span><ArrowUpRight className="h-4 w-4 text-copy" /></a>)}</div>
          </div>
        </div>
      )}
    </>
  );
}
