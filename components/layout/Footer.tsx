"use client";

import React from "react";
import { socialLinks } from "@/content/socials";
import { scrollToTop } from "@/lib/gsap";
import { ArrowUp } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-white/10 bg-[#0A0B0D] py-8 px-6 sm:px-10 z-10 relative">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-primary-muted">
        <div className="flex items-center gap-2.5 tracking-widest uppercase">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToTop();
            }}
            className="font-bold text-primary hover:text-[#F59E0B] transition-colors"
          >
            GALLA JAGADEESH
          </a>
          <span className="text-white/20">·</span>
          <span>© 2026</span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={socialLinks.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            GitHub
          </a>
          <a
            href={socialLinks.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={socialLinks.email.url}
            className="hover:text-primary transition-colors"
          >
            Email
          </a>
          <a
            href={socialLinks.resume.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            Resume
          </a>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="px-3 py-1.5 rounded-md border border-white/10 hover:border-white/25 text-primary transition-colors inline-flex items-center gap-1.5 font-semibold"
          data-cursor="expand"
        >
          <span>TOP</span>
          <ArrowUp className="w-3.5 h-3.5 text-[#F59E0B]" />
        </button>
      </div>
    </footer>
  );
};
