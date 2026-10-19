"use client";

import React, { useEffect, useRef } from "react";
import { getGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Sparkles, Code2, LineChart, Database } from "lucide-react";

interface SkillCategory {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  icon: React.ElementType;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    id: "ai-generative-ai",
    number: "01",
    title: "AI & Generative AI",
    tagline: "LLM Reasoning & Agent Architecture",
    description:
      "Building AI applications and multi-step agent workflows with prompt engineering and natural language processing.",
    icon: Sparkles,
    skills: [
      "Google Gemini",
      "Generative AI",
      "AI Agents",
      "Prompt Engineering",
      "NLP",
    ],
  },
  {
    id: "programming-web-dev",
    number: "02",
    title: "Programming & Web Development",
    tagline: "Core Software & Web Engineering",
    description:
      "Writing clean backend services, robust APIs, and modern responsive web interfaces across full-stack projects.",
    icon: Code2,
    skills: [
      "Python",
      "C",
      "HTML",
      "CSS",
      "JavaScript",
      "Flask",
      "Next.js",
      "TypeScript",
      "FastAPI",
    ],
  },
  {
    id: "machine-learning",
    number: "03",
    title: "Machine Learning",
    tagline: "Data Processing & Classification",
    description:
      "Preprocessing datasets, feature extraction, and implementing classical machine learning models for classification tasks.",
    icon: LineChart,
    skills: [
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "TF-IDF",
      "Multinomial Naive Bayes",
    ],
  },
  {
    id: "databases-dev-tools",
    number: "04",
    title: "Databases & Developer Tools",
    tagline: "Data Persistence & Development Environment",
    description:
      "Managing relational data stores, cloud backends, version control, and collaborative prototyping environments.",
    icon: Database,
    skills: [
      "SQL",
      "MySQL",
      "SQLite",
      "PostgreSQL",
      "Supabase",
      "Git",
      "GitHub",
      "Google Colab",
    ],
  },
];

export const Skills: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const totalSkillsCount = skillCategories.reduce(
    (acc, cat) => acc + cat.skills.length,
    0
  );

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;
    const { gsap } = getGSAP();

    const ctx = gsap.context(() => {
      // 1. Horizontal accent line entrance
      gsap.fromTo(
        "[data-skills-divider]",
        { scaleX: 0 },
        {
          scaleX: 1,
          transformOrigin: "left center",
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 78%",
            once: true,
            toggleActions: "play none none none",
          },
        }
      );

      // 2. Skill cards stagger entrance
      gsap.fromTo(
        "[data-skill-card]",
        { opacity: 0.2, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 78%",
            once: true,
            toggleActions: "play none none none",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={containerRef}
      className="py-32 sm:py-40 px-6 sm:px-8 max-w-7xl mx-auto z-10 relative"
    >
      {/* Section Header */}
      <div className="mb-14 sm:mb-16">
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs mb-3">
          <span className="font-bold text-accent tracking-widest uppercase">
            03 / TOOLKIT
          </span>
          <span className="text-slate-400 font-mono tracking-widest uppercase px-3 py-1 rounded-full bg-white/5 border border-white/10">
            {skillCategories.length} CORE DOMAINS · {totalSkillsCount} TECHNOLOGIES
          </span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-primary tracking-tight leading-tight mt-1">
          Technical <span className="font-serif italic font-normal text-accent bg-gradient-to-r from-accent via-purple-300 to-accent-cyan bg-clip-text text-transparent">Capabilities.</span>
        </h2>

        <p className="text-sm sm:text-base text-primary-muted mt-3 max-w-2xl leading-relaxed">
          Technical foundation across generative AI, full-stack software development, machine learning, and database management.
        </p>

        {/* Minimal Horizontal Divider */}
        <div
          data-skills-divider
          className="w-full h-px bg-gradient-to-r from-accent/50 via-white/10 to-transparent mt-8 opacity-100"
        />
      </div>

      {/* Balanced 2x2 Desktop Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {skillCategories.map((category) => {
          const Icon = category.icon;

          return (
            <div
              key={category.id}
              data-skill-card
              className="group relative rounded-2xl bg-surface/80 border border-white/10 hover:border-accent/40 p-6 sm:p-8 backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:shadow-accent/5 hover:-translate-y-1 flex flex-col justify-between opacity-100"
            >
              {/* Card Ambient Glow on Hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div>
                {/* Header: Number, Icon, and Domain Category */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent group-hover:bg-accent/10 group-hover:border-accent/30 transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base sm:text-lg text-primary group-hover:text-white transition-colors">
                        {category.title}
                      </h3>
                      <p className="font-mono text-[11px] text-accent tracking-wide">
                        {category.tagline}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-500 group-hover:text-accent transition-colors">
                    {category.number}
                  </span>
                </div>

                {/* Factual Domain Description */}
                <p className="text-xs sm:text-sm text-primary-muted leading-relaxed mb-6 font-sans">
                  {category.description}
                </p>
              </div>

              {/* Technology Badges */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                    Stack &amp; Tools
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">
                    {category.skills.length} skills
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, idx) => (
                    <div
                      key={idx}
                      tabIndex={0}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono bg-white/[0.03] border border-white/10 text-slate-300 hover:border-accent/60 hover:text-white hover:bg-white/[0.08] transition-all duration-200 cursor-default outline-none focus-visible:ring-1 focus-visible:ring-accent flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent/70 group-hover:bg-accent transition-colors" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
