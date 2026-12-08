"use client";

import React, { useState, useEffect, useRef } from "react";
import { profileData } from "@/content/profile";
import { socialLinks } from "@/content/socials";
import { getGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Phone, MapPin, Linkedin, Github, FileText, ArrowRight, Copy, Check } from "lucide-react";

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;
    const { gsap } = getGSAP();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          once: true,
          toggleActions: "play none none none",
        },
      });

      tl.fromTo(
        "[data-contact-label]",
        { opacity: 0.4, y: -6 },
        { opacity: 1, y: 0, duration: 0.45 }
      );

      tl.fromTo(
        "[data-contact-heading-line]",
        { yPercent: 100, opacity: 0.2 },
        { yPercent: 0, opacity: 1, duration: 0.75, stagger: 0.08, ease: "power3.out" },
        "-=0.2"
      );

      tl.fromTo(
        "[data-contact-text], [data-contact-link]",
        { opacity: 0.4, y: 12 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "power2.out" },
        "-=0.35"
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="contact"
      className="bg-[#0A0B0D] text-primary py-28 sm:py-36 px-6 sm:px-8 max-w-7xl mx-auto z-10 relative"
    >
      <div
        ref={containerRef}
        className="relative py-8 sm:py-12 text-center"
      >
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <div
            data-contact-label
            className="font-mono text-xs font-bold text-[#F59E0B] tracking-widest uppercase mb-6"
          >
            07 / CONTACT
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-primary tracking-tight mb-7 leading-[1.06]">
            <span className="block overflow-hidden">
              <span
                data-contact-heading-line
                className="block will-change-transform"
              >
                Let&apos;s build
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                data-contact-heading-line
                className="block font-serif italic font-normal text-[#F59E0B] will-change-transform"
              >
                something useful.
              </span>
            </span>
          </h2>

          <p
            data-contact-text
            className="text-base sm:text-lg text-primary-muted mb-8 leading-relaxed max-w-2xl"
          >
            Open to immediate-joining Full-Stack, GenAI, and APM roles. Interested in building scalable products or agentic workflows? Let&apos;s connect.
          </p>

          {/* Location & Phone */}
          <div
            data-contact-text
            className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-primary-muted mb-10"
          >
            <span className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
              {profileData.location}
            </span>
            <span className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#F59E0B]" />
              {profileData.phone}
            </span>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12 w-full">
            <a
              data-contact-link
              href={socialLinks.email.url}
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-[#F59E0B] hover:bg-[#F59E0B]/90 text-[#0A0B0D] font-mono text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2"
              data-cursor="open"
            >
              EMAIL ME <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              data-contact-link
              onClick={handleCopyEmail}
              className="w-full sm:w-auto px-6 py-3.5 rounded-lg border border-white/15 hover:border-white/30 text-primary font-mono text-xs uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2"
              data-cursor="open"
            >
              {copied ? (
                <>
                  COPIED <Check className="w-4 h-4 text-emerald-400" />
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#F59E0B]" /> COPY EMAIL
                </>
              )}
            </button>
          </div>

          {/* Clean Bottom Links */}
          <div
            data-contact-text
            className="flex flex-wrap items-center justify-center gap-4 pt-8 border-t border-white/10 w-full text-xs font-mono text-primary-muted"
          >
            <a
              href={socialLinks.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-md border border-white/10 hover:border-white/25 hover:text-primary transition-colors inline-flex items-center gap-2"
              data-cursor="open"
            >
              <Github className="w-3.5 h-3.5 text-[#F59E0B]" /> GITHUB
            </a>

            <a
              href={socialLinks.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-md border border-white/10 hover:border-white/25 hover:text-primary transition-colors inline-flex items-center gap-2"
              data-cursor="open"
            >
              <Linkedin className="w-3.5 h-3.5 text-[#F59E0B]" /> LINKEDIN
            </a>

            <a
              href={socialLinks.resume.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-md border border-white/10 hover:border-white/25 hover:text-primary transition-colors inline-flex items-center gap-2"
              data-cursor="open"
            >
              <FileText className="w-3.5 h-3.5 text-[#F59E0B]" /> RESUME ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
