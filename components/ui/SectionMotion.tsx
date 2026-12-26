"use client";

import { useEffect } from "react";
import { getGSAP } from "@/lib/gsap";

export function SectionMotion() {
  useEffect(() => {
    const { gsap, ScrollTrigger } = getGSAP();
    const media = gsap.matchMedia();
    media.add({ motion: "(prefers-reduced-motion: no-preference)", compact: "(max-width: 767px)" }, (context) => {
      if (!context.conditions?.motion) return;
      const compact = context.conditions.compact;
      const scrub = (trigger: Element) => ({ trigger, start: "top 95%", end: "top 58%", scrub: true });
      gsap.utils.toArray<HTMLElement>("[data-skill-group]").forEach((group) => {
        const scene = gsap.timeline({ scrollTrigger: scrub(group), defaults: { immediateRender: false } });
        scene.fromTo(group, { y: compact ? 16 : 28 }, { y: 0, duration: .45, ease: "power2.out" })
          .fromTo(group.querySelector("h3"), { clipPath: "inset(0 0 56% 0)", y: 10 }, { clipPath: "inset(0)", y: 0, duration: .35 }, 0)
          .fromTo(group.querySelectorAll("[data-skill-icon]"), { y: compact ? 9 : 15, opacity: .66 }, {
            y: 0, opacity: 1, stagger: .035, duration: .36, ease: "power2.out",
          }, .1);
      });
      gsap.utils.toArray<HTMLElement>(".section-title").forEach((heading) => {
        const wrapper = heading;
        gsap.fromTo(heading, { y: compact ? 24 : 46, clipPath: "inset(-12% -5% 37% -5%)" }, {
          y: 0, clipPath: "inset(-12% -5% -16% -5%)", immediateRender: false,
          ease: "none", scrollTrigger: scrub(wrapper),
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-motion-row]").forEach((row) => {
        const timeline = gsap.timeline({ scrollTrigger: scrub(row), defaults: { ease: "none", immediateRender: false } });
        timeline.fromTo(row.querySelector("[data-row-number]"), { x: -10, opacity: .65 }, { x: 0, opacity: 1 })
          .fromTo(row.querySelector("[data-row-title]"), { y: compact ? 16 : 32, clipPath: "inset(0 -5% 24% -5%)" }, { y: 0, clipPath: "inset(0 -5% -10% -5%)" }, .12)
          .fromTo(row.querySelectorAll("[data-row-arrow]"), { x: -7 }, { x: 0 }, .32);
      });
      const about = document.querySelector("[data-about-words]");
      if (about) gsap.fromTo(about.children, { "--word-reveal": "0%" }, {
        "--word-reveal": "100%", ease: "none", stagger: { amount: 1 }, immediateRender: true,
        scrollTrigger: { trigger: about, start: "top 86%", end: "bottom 48%", scrub: true },
      });
      gsap.utils.toArray<HTMLElement>("[data-client-feature], [data-contact-field], [data-credential]").forEach((element) => {
        gsap.fromTo(element, { clipPath: "inset(0 0 22% 0)", y: compact ? 8 : 14 }, {
          clipPath: "inset(0)", y: 0, ease: "none", immediateRender: false, scrollTrigger: scrub(element),
        });
      });
      for (const selector of ["[data-tech-node]", "[data-milestone]", "footer .page-container"]) {
        gsap.utils.toArray<HTMLElement>(selector).forEach((element) => {
          gsap.fromTo(element, { y: compact ? 12 : 24, opacity: .72 }, {
            y: 0, opacity: 1, immediateRender: false, ease: "none", scrollTrigger: scrub(element),
          });
        });
      }
      for (const [trigger, selector, axis] of [
        ["#contact", "[data-contact-availability], [data-contact-item], [data-contact-panel]", "y"],
      ] as const) {
        const section = document.querySelector(trigger);
        if (!section) continue;
        gsap.fromTo(document.querySelectorAll(selector), { [axis]: compact ? 10 : 23, opacity: .72 }, {
          [axis]: 0, opacity: 1, stagger: .1, immediateRender: false, ease: "power2.out", scrollTrigger: scrub(section),
        });
      }
      const flow = document.querySelector("[data-flow]");
      if (flow) gsap.fromTo(flow.querySelector("[data-flow-line]"), { strokeDashoffset: 1 }, {
        strokeDashoffset: 0, immediateRender: false, ease: "none", scrollTrigger: scrub(flow),
      });
      const experience = document.querySelector("[data-experience-track]");
      if (experience) gsap.fromTo(experience.querySelector("[data-experience-progress]"), { scaleX: 0 }, {
        scaleX: 1, immediateRender: false, ease: "none", scrollTrigger: scrub(experience),
      });

      gsap.utils.toArray<HTMLElement>("[data-motion-divider], [data-project-divider]").forEach((line) => {
        gsap.fromTo(line, { scaleX: .25 }, {
          scaleX: 1, immediateRender: false, ease: "none",
          scrollTrigger: { trigger: line, start: "top 99%", end: "top 72%", scrub: true },
        });
      });
    });
    media.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (pointer: fine)", () => {
      gsap.to("[data-hero-depth]", {
        y: 38, ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("#hero h1", {
        y: -24, ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true },
      });
    });
    let refreshFrame = 0;
    const refresh = () => {
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    document.addEventListener("toggle", refresh, true);
    let disposed = false;
    void document.fonts.ready.then(() => { if (!disposed) refresh(); });
    const resizeObserver = new ResizeObserver(refresh);
    const page = document.querySelector(".site-shell");
    if (page) resizeObserver.observe(page);
    const themeObserver = new MutationObserver(refresh);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-recruiter"] });
    return () => {
      disposed = true;
      resizeObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("toggle", refresh, true);
      cancelAnimationFrame(refreshFrame);
      media.revert();
    };
  }, []);
  return null;
}
