"use client";

import React, { useEffect, useRef, useState } from "react";
import { experienceData } from "@/content/experience";
import {
  getGSAP,
  prefersReducedMotion,
  animateLineMaskReveal,
  animateDividerDraw,
} from "@/lib/gsap";
import { CheckCircle2, Globe } from "lucide-react";

type WorkflowLens =
  | "All"
  | "Storefront & Cart"
  | "Checkout & Orders"
  | "Admin & Systems"
  | "AI & Automation";

const lensOptions: WorkflowLens[] = [
  "All",
  "Storefront & Cart",
  "Checkout & Orders",
  "Admin & Systems",
  "AI & Automation",
];

interface MakkmalWorkflowModule {
  id: string;
  title: string;
  lens: Exclude<WorkflowLens, "All" | "AI & Automation">;
  summary: string;
  stack: string[];
}

const makkmalWorkflows: MakkmalWorkflowModule[] = [
  {
    id: "auth",
    title: "User Authentication",
    lens: "Storefront & Cart",
    summary:
      "Multi-provider OAuth (Google, Facebook, Amazon) with a 6-digit email OTP verification fallback and session security.",
    stack: ["OAuth 2.0", "Email OTP", "Flask Sessions"],
  },
  {
    id: "cart",
    title: "Shopping Cart",
    lens: "Storefront & Cart",
    summary:
      "Responsive Next.js/React cart state, variant/quantity updates, and synchronized backend validation.",
    stack: ["Next.js", "React", "REST APIs"],
  },
  {
    id: "checkout",
    title: "Checkout & Payments",
    lens: "Checkout & Orders",
    summary:
      "End-to-end checkout flow with payment gateway integration, address validation, and transactional confirmation.",
    stack: ["Flask", "Payment Gateway", "Hostinger SMTP"],
  },
  {
    id: "orders",
    title: "Order Management",
    lens: "Checkout & Orders",
    summary:
      "Real-time Meta WhatsApp Cloud API order alerts, status tracking, and shipping/fulfillment integration.",
    stack: ["WhatsApp Cloud API", "Shipping API", "SQL"],
  },
  {
    id: "admin",
    title: "Admin & Integrations",
    lens: "Admin & Systems",
    summary:
      "Operational admin workflows alongside frontend, backend, database, and API reliability improvements.",
    stack: ["Python", "Flask", "Database Optimization"],
  },
];

export const Experience: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const lensStageRef = useRef<HTMLDivElement | null>(null);
  const [activeLens, setActiveLens] = useState<WorkflowLens>("All");

  const primaryRole = experienceData[0];
  const appliedEntries = experienceData.slice(1);

  const showMakkmal = activeLens !== "AI & Automation";
  const showApplied = activeLens === "All" || activeLens === "AI & Automation";

  const visibleMakkmalModules =
    activeLens === "All"
      ? makkmalWorkflows
      : makkmalWorkflows.filter((m) => m.lens === activeLens);

  // ScrollTrigger section reveal
  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;
    const { gsap } = getGSAP();

    const ctx = gsap.context(() => {
      animateLineMaskReveal(containerRef.current!);
      animateDividerDraw(containerRef.current!);

      gsap.fromTo(
        "[data-exp-reveal]",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 82%",
            once: true,
            toggleActions: "play none none none",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Smooth GSAP transition on Workflow Lens change
  useEffect(() => {
    const { gsap, ScrollTrigger } = getGSAP();

    if (!prefersReducedMotion() && lensStageRef.current) {
      gsap.fromTo(
        lensStageRef.current,
        { opacity: 0.35, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "power2.out",
          overwrite: "auto",
        }
      );
    }

    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [activeLens]);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="bg-[#0A0B0D] text-primary py-24 sm:py-32 px-6 sm:px-8 max-w-7xl mx-auto z-10 relative border-t border-white/10"
    >
      {/* Header */}
      <div className="mb-10 sm:mb-12">
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs mb-3">
          <span className="font-bold text-[#F59E0B] tracking-widest uppercase">
            05 / BUILDING EXPERIENCE
          </span>
          <span className="text-primary-muted uppercase tracking-widest">
            WORKFLOW LENS INSPECTOR
          </span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-primary tracking-tight leading-tight mt-1">
          <span className="block overflow-hidden">
            <span data-reveal-line className="block will-change-transform">
              Experience through{" "}
              <span className="font-serif italic font-normal text-[#F59E0B]">
                building.
              </span>
            </span>
          </span>
        </h2>

        <p className="text-sm sm:text-base text-primary-muted mt-3 max-w-2xl leading-relaxed">
          Inspect production e-commerce workflows shipped at MAKKMAL alongside applied AI, LLM orchestration, and API integration work.
        </p>

        <div data-reveal-divider className="w-full h-px bg-white/10 mt-8" />
      </div>

      {/* Interactive Workflow Lens Filter Chips */}
      <div
        data-exp-reveal
        role="tablist"
        aria-label="Filter experience by workflow lens"
        className="flex flex-wrap items-center gap-2 mb-10"
      >
        {lensOptions.map((lens) => {
          const isActive = activeLens === lens;
          return (
            <button
              key={lens}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveLens(lens)}
              className={`px-3.5 py-1.5 rounded-md font-mono text-xs transition-colors duration-200 border ${
                isActive
                  ? "bg-[#F59E0B] text-[#0A0B0D] border-[#F59E0B] font-bold"
                  : "bg-[#121418] text-primary-muted border-white/10 hover:border-white/25 hover:text-primary"
              }`}
            >
              {lens}
            </button>
          );
        })}
      </div>

      {/* Lens Stage */}
      <div ref={lensStageRef} className="space-y-8 will-change-transform">
        {/* Primary Interactive Dossier: MAKKMAL */}
        {showMakkmal && primaryRole && (
          <div
            data-exp-reveal
            className="rounded-2xl bg-[#121418] border border-white/10 p-6 sm:p-8"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs mb-2">
                  <span className="px-2.5 py-0.5 rounded bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#F59E0B] font-bold">
                    PRIMARY ROLE
                  </span>
                  <a
                    href="https://makkmal.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-primary hover:text-[#F59E0B] transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5 text-[#F59E0B]" />
                    <span>{primaryRole.organization}</span>
                  </a>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-primary">
                  {primaryRole.role}
                </h3>
              </div>

              <span className="font-mono text-xs text-[#F59E0B] font-semibold shrink-0">
                {primaryRole.period}
              </span>
            </div>

            <p className="text-sm sm:text-base text-primary-muted leading-relaxed mb-6 max-w-3xl">
              {primaryRole.description}
            </p>

            {/* Interactive MAKKMAL Workflow Modules */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleMakkmalModules.map((mod, idx) => (
                <div
                  key={mod.id}
                  className="p-5 rounded-xl bg-[#0A0B0D] border border-white/10 hover:border-amber-500/40 transition-colors duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2 font-mono text-[11px]">
                      <span className="text-[#F59E0B] font-bold">
                        0{idx + 1}
                      </span>
                      <span className="text-primary-muted uppercase tracking-wider">
                        {mod.lens}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-primary mb-2">
                      {mod.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-primary-muted leading-relaxed mb-4">
                      {mod.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                    {mod.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-[#121418] border border-white/10 font-mono text-[11px] text-primary-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Additional Experience Entries from content/experience.ts */}
        {showApplied && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {appliedEntries.map((entry, idx) => (
              <div
                key={entry.id}
                data-exp-reveal
                className="rounded-2xl bg-[#121418] border border-white/10 hover:border-amber-500/40 p-6 transition-colors duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3 font-mono text-xs">
                    <span className="text-[#F59E0B] font-bold">
                      0{idx + 2}
                    </span>
                    <span className="text-primary-muted uppercase tracking-wider text-[11px]">
                      {entry.type}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-primary mb-1">
                    {entry.role}
                  </h3>
                  <p className="font-mono text-[11px] text-primary-muted mb-3">
                    {entry.organization} · {entry.period}
                  </p>

                  <p className="text-xs sm:text-sm text-primary-muted leading-relaxed mb-5">
                    {entry.description}
                  </p>
                </div>

                <ul className="space-y-2 pt-4 border-t border-white/10">
                  {entry.keyPoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-xs text-primary-muted"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
