"use client";

import React from "react";
import { socialLinks } from "@/content/socials";
import { scrollToTop } from "@/lib/gsap";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-white/10 bg-[#0A0B0D] py-8 text-[#A1A1AA] relative z-10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
        <div className="flex items-center gap-2.5 tracking-widest uppercase">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToTop();
            }}
            className="font-semibold text-[#F4F4F5] hover:text-[#F59E0B] transition-colors"
          >
            GALLA JAGADEESH
          </a>
          <span className="text-white/20">·</span>
          <span>© 2026</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <a
            href={socialLinks.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F4F4F5] transition-colors"
          >
            GitHub
          </a>
          <a
            href={socialLinks.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F4F4F5] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={socialLinks.email.url}
            className="hover:text-[#F4F4F5] transition-colors"
          >
            Email
          </a>
          <a
            href={socialLinks.resume.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F4F4F5] transition-colors"
          >
            Resume
          </a>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="px-3.5 py-1.5 rounded-lg border border-white/10 hover:border-[#F59E0B]/50 text-[#F4F4F5] hover:text-[#F59E0B] transition-colors uppercase tracking-wider font-semibold"
        >
          BACK TO TOP ↑
        </button>
      </div>
    </footer>
  );
};
