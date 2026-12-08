"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { profileData } from "@/content/profile";
import { socialLinks } from "@/content/socials";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  getGSAP,
  prefersReducedMotion,
  supportsPointerMotion,
} from "@/lib/gsap";
import { ArrowRight, Github, Linkedin, Mail, FileText } from "lucide-react";

interface HeroProps {
  ready?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ ready = true }) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);
  const profileFrameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;
    const { gsap } = getGSAP();

    const ctx = gsap.context(() => {
      if (!ready) {
        gsap.set("[data-hero-line]", { yPercent: 100 });
        gsap.set("[data-hero-meta], [data-hero-body], [data-hero-actions]", {
          opacity: 0,
          y: 12,
        });
        if (profileFrameRef.current) {
          gsap.set(profileFrameRef.current, {
            clipPath: "inset(100% 0% 0% 0%)",
            opacity: 0.2,
          });
        }
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        "[data-hero-meta]",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.55, stagger: 0.05 },
        0
      );

      tl.fromTo(
        "[data-hero-line]",
        { yPercent: 100 },
        { yPercent: 0, duration: 0.75, ease: "power3.out", stagger: 0.08 },
        0.06
      );

      tl.fromTo(
        "[data-hero-body], [data-hero-actions]",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.55, stagger: 0.06 },
        0.26
      );

      if (profileFrameRef.current) {
        tl.fromTo(
          profileFrameRef.current,
          { clipPath: "inset(100% 0% 0% 0%)", opacity: 0.2 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
          },
          0.14
        );
      }

      if (portraitWrapRef.current) {
        gsap.fromTo(
          portraitWrapRef.current,
          { y: 0, scale: 1 },
          {
            y: -30,
            scale: 1.03,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [ready]);

  // Gentle desktop pointer tilt (±3deg)
  useEffect(() => {
    if (!supportsPointerMotion(1024) || !profileFrameRef.current) return;
    const { gsap } = getGSAP();
    const frame = profileFrameRef.current;

    gsap.set(frame, { transformPerspective: 900, transformStyle: "preserve-3d" });

    const rotateXTo = gsap.quickTo(frame, "rotateX", {
      duration: 0.35,
      ease: "power2.out",
    });
    const rotateYTo = gsap.quickTo(frame, "rotateY", {
      duration: 0.35,
      ease: "power2.out",
    });

    const handlePointerMove = (e: PointerEvent) => {
      const rect = frame.getBoundingClientRect();
      const xRatio = (e.clientX - rect.left) / rect.width - 0.5;
      const yRatio = (e.clientY - rect.top) / rect.height - 0.5;
      rotateYTo(xRatio * 6); // ±3deg
      rotateXTo(-yRatio * 6); // ±3deg
    };

    const handlePointerLeave = () => {
      rotateXTo(0);
      rotateYTo(0);
    };

    frame.addEventListener("pointermove", handlePointerMove, { passive: true });
    frame.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      frame.removeEventListener("pointermove", handlePointerMove);
      frame.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-[92vh] flex flex-col justify-center bg-white text-[#0F1115] border-b border-zinc-200 pt-28 sm:pt-32 pb-16 sm:pb-24 z-10"
    >
      {/* Architectural Hair-Line Container */}
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-8">
        <div className="border border-zinc-200/60 rounded-2xl p-6 sm:p-10 lg:p-12">
          {/* Corner Coordinates Header */}
          <div
            data-hero-meta
            className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-zinc-200/60 font-mono text-[11px] uppercase tracking-widest text-zinc-500"
          >
            <span>16.3067° N, 80.4365° E · GUNTUR, IN</span>
            <span className="text-[#D97706] font-semibold">
              AVAILABLE · 2026
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 xl:gap-16 items-center">
            {/* Left Column (7 Cols) */}
            <div className="lg:col-span-7 flex flex-col items-start min-w-0">
              <p
                data-hero-meta
                className="font-mono text-xs font-semibold tracking-widest uppercase text-zinc-600 mb-6"
              >
                GALLA JAGADEESH — ENGINEER &amp; BUILDER
              </p>

              <h1 className="text-5xl sm:text-6xl lg:text-[4.75rem] xl:text-[5.25rem] leading-[1.03] tracking-tight font-bold text-[#0F1115] mb-6">
                <span className="block overflow-hidden">
                  <span data-hero-line className="block will-change-transform">
                    Engineering
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span
                    data-hero-line
                    className="block font-serif italic font-normal text-[#D97706] will-change-transform"
                  >
                    production
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span data-hero-line className="block will-change-transform">
                    full-stack &amp; AI
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span data-hero-line className="block will-change-transform">
                    systems.
                  </span>
                </span>
              </h1>

              {/* Single Crisp 1-Line Subtitle */}
              <p
                data-hero-body
                className="text-base sm:text-lg text-zinc-600 max-w-xl mb-9 leading-relaxed"
              >
                Designing scalable web applications, agentic workflows, and practical AI products.
              </p>

              {/* Primary Pill Actions */}
              <div
                data-hero-actions
                className="flex flex-wrap items-center gap-4 mb-9 w-full sm:w-auto"
              >
                <MagneticButton
                  onClick={() => {
                    document
                      .getElementById("work")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#0F1115] hover:bg-[#0F1115]/90 text-white font-semibold text-xs font-mono uppercase tracking-wider transition-colors gap-2"
                >
                  VIEW WORK <ArrowRight className="w-4 h-4 text-[#D97706]" />
                </MagneticButton>

                <a
                  href={socialLinks.resume.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white border border-zinc-300 hover:border-zinc-500 text-[#0F1115] font-mono text-xs font-semibold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2"
                  data-cursor="open"
                >
                  <FileText className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>RESUME ↓</span>
                </a>
              </div>

              {/* Clean Inline Contact Links */}
              <div
                data-hero-actions
                className="flex flex-wrap items-center gap-4 pt-5 border-t border-zinc-200/80 w-full sm:w-auto text-xs font-mono text-zinc-600"
              >
                <a
                  href={socialLinks.email.url}
                  className="hover:text-[#0F1115] transition-colors inline-flex items-center gap-2"
                  data-cursor="open"
                >
                  <Mail className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>{profileData.email}</span>
                </a>
                <span className="text-zinc-300">•</span>
                <a
                  href={socialLinks.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="hover:text-[#0F1115] transition-colors inline-flex items-center gap-1.5"
                  data-cursor="open"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={socialLinks.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="hover:text-[#0F1115] transition-colors inline-flex items-center gap-1.5"
                  data-cursor="open"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Right Column: Editorial Portrait Frame (5 Cols) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div
                ref={portraitWrapRef}
                className="relative w-[min(320px,82vw)] aspect-[4/5] sm:w-[360px] lg:w-[340px] xl:w-[380px] will-change-transform"
              >
                <div
                  ref={profileFrameRef}
                  className="relative w-full h-full rounded-xl overflow-hidden border border-zinc-200 bg-zinc-100 will-change-transform"
                >
                  <Image
                    src="/images/profile.png"
                    alt="Galla Jagadeesh"
                    fill
                    priority
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[11px] text-white">
                    <span className="font-semibold">
                      Galla Jagadeesh · B.Tech AI &apos;27
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
