"use client";

import React, { useState, useEffect, useRef } from "react";
import { socialLinks } from "@/content/socials";
import { getGSAP, prefersReducedMotion } from "@/lib/gsap";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Toolkit", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

const sectionIds = navItems.map((item) => item.href.substring(1)).reverse();

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !headerRef.current) return;
    const { gsap } = getGSAP();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: -6 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }
      );
    }, headerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    let ticking = false;
    let rafId: number | null = null;

    const updateScroll = () => {
      setScrolled(window.scrollY >= 260);

      let foundActiveSection = "";
      for (const sectionId of sectionIds) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            foundActiveSection = sectionId;
            break;
          }
        }
      }

      setActiveSection(foundActiveSection);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        rafId = window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-out pointer-events-none ${
        scrolled ? "pt-3.5 px-4 sm:px-6" : "pt-0 px-0"
      }`}
    >
      <div
        className={`pointer-events-auto mx-auto flex items-center justify-between transition-all duration-300 ease-out ${
          scrolled
            ? "max-w-4xl rounded-full bg-[#121418]/90 text-[#F4F2EC] backdrop-blur-md border border-white/10 shadow-lg px-5 sm:px-6 py-2.5"
            : "max-w-full rounded-none bg-white/90 text-[#0F1115] backdrop-blur-md border-b border-zinc-200/80 px-6 sm:px-10 py-4"
        }`}
      >
        {/* Brand */}
        <a
          href="#hero"
          className={`font-mono text-xs font-bold tracking-widest uppercase transition-colors shrink-0 ${
            scrolled
              ? "text-[#F4F2EC] hover:text-accent"
              : "text-[#0F1115] hover:text-[#D97706]"
          }`}
          data-cursor="open"
        >
          Galla Jagadeesh
        </a>

        {/* Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden lg:flex items-center font-mono text-[11px] uppercase tracking-wider transition-all duration-300 ${
            scrolled
              ? "gap-4 xl:gap-5 text-primary-muted"
              : "gap-5 xl:gap-7 text-zinc-600"
          }`}
        >
          {navItems.map((item) => {
            const isCurrent = activeSection === item.href.substring(1);
            return (
              <a
                key={item.label}
                href={item.href}
                className={`relative py-1 transition-colors ${
                  scrolled
                    ? isCurrent
                      ? "text-accent font-semibold"
                      : "hover:text-[#F4F2EC]"
                    : isCurrent
                    ? "text-[#D97706] font-semibold"
                    : "hover:text-[#0F1115]"
                }`}
                data-cursor="open"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-px origin-left transition-transform duration-300 ${
                    scrolled ? "bg-accent" : "bg-[#D97706]"
                  } ${isCurrent ? "scale-x-100" : "scale-x-0"}`}
                />
              </a>
            );
          })}
        </nav>

        {/* Single Sharp Resume Action */}
        <a
          href={socialLinks.resume.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`shrink-0 border text-[11px] font-mono uppercase tracking-wider transition-colors ${
            scrolled
              ? "px-3.5 py-1.5 rounded-full border-white/15 hover:border-white/30 text-[#F4F2EC] hover:text-accent"
              : "px-4 py-1.5 rounded-full border-zinc-300 hover:border-zinc-500 text-[#0F1115] hover:text-[#D97706]"
          }`}
          data-cursor="open"
        >
          RESUME ↓
        </a>
      </div>
    </header>
  );
};
