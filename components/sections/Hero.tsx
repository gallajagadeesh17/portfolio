"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { profileData } from "@/content/profile";
import { socialLinks } from "@/content/socials";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { getGSAP, prefersReducedMotion } from "@/lib/gsap";
import { ArrowRight, ArrowDown } from "lucide-react";

interface HeroProps {
  ready?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ ready = true }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const topRuleRef = useRef<HTMLDivElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const { gsap } = getGSAP();
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set("[data-hero-line]", { yPercent: 0 });
        gsap.set("[data-hero-meta], [data-hero-body]", {
          opacity: 1,
          y: 0,
        });
        if (topRuleRef.current) {
          gsap.set(topRuleRef.current, { scaleX: 1 });
        }
        if (portraitRef.current) {
          gsap.set(portraitRef.current, { opacity: 1, scale: 1, y: 0 });
        }
        return;
      }

      if (!ready) {
        gsap.set("[data-hero-line]", { yPercent: 100 });
        gsap.set("[data-hero-meta], [data-hero-body]", {
          opacity: 0,
          y: 16,
        });
        if (topRuleRef.current) {
          gsap.set(topRuleRef.current, { scaleX: 0 });
        }
        if (portraitRef.current) {
          gsap.set(portraitRef.current, { opacity: 0, scale: 0.96 });
        }
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (topRuleRef.current) {
        tl.fromTo(
          topRuleRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.7, ease: "power3.out" },
          0
        );
      }

      tl.fromTo(
        "[data-hero-meta]",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.55, stagger: 0.06 },
        0.04
      );

      tl.fromTo(
        "[data-hero-line]",
        { yPercent: 100 },
        { yPercent: 0, duration: 0.75, stagger: 0.08 },
        0.1
      );

      tl.fromTo(
        "[data-hero-body]",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 },
        0.26
      );

      if (portraitRef.current) {
        tl.fromTo(
          portraitRef.current,
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, duration: 0.75, ease: "power3.out" },
          0.18
        );

        gsap.fromTo(
          portraitRef.current,
          { y: 0 },
          {
            y: -22,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  const scrollToTarget = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="bg-[#F8F7F4] border-b border-zinc-200 text-[#0F1115] min-h-screen flex flex-col justify-between pt-24 pb-10 px-5 sm:px-8 relative overflow-hidden"
    >
      {/* Top Metadata Strip */}
      <div className="max-w-[1200px] mx-auto w-full relative pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.18em]">
          <span data-hero-meta className="text-zinc-500">
            16.3067° N · 80.4365° E · GUNTUR, IN
          </span>
          <span
            data-hero-meta
            className="inline-flex items-center gap-2 text-[#D97706] font-medium"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" />
            AVAILABLE · FULL-STACK · GENAI · APM
          </span>
        </div>

        <div
          ref={topRuleRef}
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-px bg-zinc-200 origin-left"
        />
      </div>

      {/* Center Stage: Balanced 12-Column Layout */}
      <div className="max-w-[1200px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-auto py-8">
        {/* Left: Editorial Display Headline & Actions */}
        <div className="lg:col-span-7 min-w-0">
          <p
            data-hero-meta
            className="font-mono text-xs tracking-[0.2em] uppercase text-[#D97706] mb-5"
          >
            GALLA JAGADEESH — ENGINEER &amp; BUILDER
          </p>

          <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight leading-[1.03] text-[#0F1115]">
            <span className="block overflow-hidden">
              <span data-hero-line className="block">
                Engineering{" "}
                <span className="font-serif italic font-normal text-[#D97706]">
                  production
                </span>
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-hero-line className="block">
                full-stack &amp; AI
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-hero-line className="block">
                systems.
              </span>
            </span>
          </h1>

          <p
            data-hero-body
            className="mt-6 text-base sm:text-lg text-zinc-600 max-w-xl leading-relaxed"
          >
            Designing scalable web applications, agentic workflows, and
            practical AI products.
          </p>

          <div
            data-hero-body
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton>
              <button
                type="button"
                onClick={() => scrollToTarget("work")}
                className="inline-flex items-center gap-2.5 bg-[#0F1115] hover:bg-zinc-800 text-[#F8F7F4] font-mono text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition-colors"
              >
                VIEW WORK
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </MagneticButton>

            <a
              href={socialLinks.resume.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white border border-zinc-300 hover:border-[#D97706] text-[#0F1115] hover:text-[#D97706] font-mono text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition-colors"
            >
              RESUME
              <ArrowDown className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => scrollToTarget("contact")}
              className="font-mono text-xs uppercase tracking-wider text-zinc-600 hover:text-[#D97706] px-3 py-2 transition-colors"
            >
              GET IN TOUCH
            </button>
          </div>
        </div>

        {/* Right: Framed Editorial Portrait */}
        <div className="lg:col-span-5 min-w-0">
          <div
            ref={portraitRef}
            className="rounded-2xl overflow-hidden border border-zinc-200 bg-[#0A0B0D] aspect-[4/5] w-full max-w-[360px] mx-auto lg:ml-auto lg:mr-0 relative"
          >
            <Image
              src="/images/profile.png"
              alt="Galla Jagadeesh portrait"
              fill
              priority
              sizes="(max-width: 1024px) 360px, 360px"
              className="object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A0B0D]/90 via-[#0A0B0D]/45 to-transparent px-5 py-4">
              <p className="font-mono text-[11px] tracking-wider text-[#F4F2EC]">
                Galla Jagadeesh · Full-Stack &amp; AI Engineer
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Direct Links Strip */}
      <div
        data-hero-body
        className="max-w-[1200px] mx-auto w-full pt-4 border-t border-zinc-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs text-zinc-500"
      >
        <div className="flex flex-wrap items-center gap-5">
          <a
            href={socialLinks.email.url}
            className="hover:text-[#0F1115] transition-colors"
          >
            {profileData.email}
          </a>
          <span className="text-zinc-300">·</span>
          <a
            href={socialLinks.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0F1115] transition-colors"
          >
            GitHub
          </a>
          <span className="text-zinc-300">·</span>
          <a
            href={socialLinks.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0F1115] transition-colors"
          >
            LinkedIn
          </a>
        </div>

        <button
          type="button"
          onClick={() => scrollToTarget("about")}
          className="text-left sm:text-right uppercase tracking-widest text-[11px] hover:text-[#D97706] transition-colors"
        >
          SCROLL ↓
        </button>
      </div>
    </section>
  );
};
