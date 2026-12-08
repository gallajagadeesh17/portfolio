"use client";

import React, { useState, useEffect, useRef } from "react";
import { profileData } from "@/content/profile";
import { socialLinks } from "@/content/socials";
import { getGSAP, prefersReducedMotion, supportsPointerMotion } from "@/lib/gsap";
import {
  Phone,
  MapPin,
  Linkedin,
  Github,
  FileText,
  ArrowRight,
  Copy,
  Check,
} from "lucide-react";

function useMagneticPull<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    if (!supportsPointerMotion(768) || !ref.current) return;
    const el = ref.current;
    const { gsap } = getGSAP();

    const xTo = gsap.quickTo(el, "x", { duration: 0.25, ease: "power2.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.25, ease: "power2.out" });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      xTo(Math.max(-8, Math.min(8, dx * 8)));
      yTo(Math.max(-8, Math.min(8, dy * 8)));
    };

    const onLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.55,
        ease: "elastic.out(1, 0.5)",
        overwrite: "auto",
      });
    };

    el.addEventListener("mousemove", onMove, { passive: true });
    el.addEventListener("mouseleave", onLeave);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return ref;
}

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const emailBtnRef = useMagneticPull<HTMLAnchorElement>();
  const copyBtnRef = useMagneticPull<HTMLButtonElement>();
  const githubBtnRef = useMagneticPull<HTMLAnchorElement>();
  const linkedinBtnRef = useMagneticPull<HTMLAnchorElement>();
  const resumeBtnRef = useMagneticPull<HTMLAnchorElement>();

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
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
        },
        "-=0.2"
      );

      tl.fromTo(
        "[data-contact-text], [data-contact-link]",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.55, stagger: 0.05, ease: "power3.out" },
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

  const handleSpotlightMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--cx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--cy", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="contact"
      className="bg-[#0A0B0D] text-primary py-28 sm:py-36 px-6 sm:px-8 max-w-7xl mx-auto z-10 relative"
    >
      <div
        ref={containerRef}
        onMouseMove={handleSpotlightMove}
        className="group/contact relative rounded-3xl border border-white/10 py-16 sm:py-24 px-6 sm:px-10 text-center overflow-hidden"
      >
        {/* Cursor-Reactive Spotlight Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover/contact:opacity-100 transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(500px circle at var(--cx, 50%) var(--cy, 50%), rgba(245, 158, 11, 0.09), transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <div
            data-contact-label
            className="font-mono text-xs font-bold text-[#F59E0B] tracking-widest uppercase mb-6"
          >
            07 / CONTACT
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-[5.25rem] font-bold text-primary tracking-tight mb-7 leading-[1.03]">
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
            Open to Full-Stack, GenAI, and APM opportunities. Interested in building scalable products or agentic workflows? Let&apos;s connect.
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

          {/* Magnetic Primary Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12 w-full">
            <a
              ref={emailBtnRef}
              data-contact-link
              href={socialLinks.email.url}
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-[#F59E0B] hover:bg-[#F59E0B]/90 text-[#0A0B0D] font-mono text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2 will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
            >
              EMAIL ME <ArrowRight className="w-4 h-4" />
            </a>

            <button
              ref={copyBtnRef}
              type="button"
              data-contact-link
              onClick={handleCopyEmail}
              className="w-full sm:w-auto px-6 py-3.5 rounded-lg border border-white/15 hover:border-amber-500/50 text-primary font-mono text-xs uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2 will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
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

          {/* Magnetic Social & Resume Links */}
          <div
            data-contact-text
            className="flex flex-wrap items-center justify-center gap-4 pt-8 border-t border-white/10 w-full text-xs font-mono text-primary-muted"
          >
            <a
              ref={githubBtnRef}
              href={socialLinks.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-md border border-white/10 hover:border-amber-500/50 hover:text-primary transition-colors inline-flex items-center gap-2 will-change-transform"
            >
              <Github className="w-3.5 h-3.5 text-[#F59E0B]" /> GITHUB
            </a>

            <a
              ref={linkedinBtnRef}
              href={socialLinks.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-md border border-white/10 hover:border-amber-500/50 hover:text-primary transition-colors inline-flex items-center gap-2 will-change-transform"
            >
              <Linkedin className="w-3.5 h-3.5 text-[#F59E0B]" /> LINKEDIN
            </a>

            <a
              ref={resumeBtnRef}
              href={socialLinks.resume.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-md border border-white/10 hover:border-amber-500/50 hover:text-primary transition-colors inline-flex items-center gap-2 will-change-transform"
            >
              <FileText className="w-3.5 h-3.5 text-[#F59E0B]" /> RESUME ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
