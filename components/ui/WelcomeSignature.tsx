"use client";

import { useLayoutEffect, useRef } from "react";
import { getGSAP } from "@/lib/gsap";
import { signatureStrokes } from "./signatureStrokes";

export function WelcomeSignature() {
  const screen = useRef<HTMLDivElement>(null);
  const skipButton = useRef<HTMLButtonElement>(null);
  const skip = useRef<() => void>(() => {});

  useLayoutEffect(() => {
    const root = document.documentElement;
    const page = document.querySelector<HTMLElement>(".site-shell");
    const overlay = screen.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (!page || !overlay || !root.dataset.welcome || reduced.matches) {
      delete root.dataset.welcome;
      return;
    }
    root.dataset.welcome = "playing";
    page.inert = true;
    skipButton.current?.focus({ preventScroll: true });
    const { gsap, ScrollTrigger } = getGSAP();
    const release = () => {
      delete root.dataset.welcome;
      page.inert = false;
      try { sessionStorage.setItem("gj-full-welcome", "1"); } catch {}
      const url = new URL(location.href);
      if (url.searchParams.has("replay-intro")) {
        url.searchParams.delete("replay-intro");
        history.replaceState(history.state, "", url);
      }
      if (overlay.contains(document.activeElement)) {
        page.querySelector<HTMLElement>("header a")?.focus({ preventScroll: true });
      }
      ScrollTrigger.refresh();
    };
    const context = gsap.context(() => {
      const strokes = Array.from(overlay.querySelectorAll<SVGPathElement>("[data-pen-stroke]"));
      const pen = overlay.querySelector<SVGCircleElement>("[data-pen-tip]");
      const timeline = gsap.timeline({ onComplete: () => {
        gsap.set("[data-entrance]", { clearProps: "transform,opacity" });
      } });
      const lengths = strokes.map((path) => path.getTotalLength());
      const total = lengths.reduce((sum, length) => sum + length, 0);
      strokes.forEach((path, index) => {
        const length = lengths[index];
        const head = { distance: 0 };
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length, opacity: 1 });
        const moveTip = () => {
          if (!pen) return;
          const point = path.getPointAtLength(head.distance);
          pen.setAttribute("cx", String(point.x));
          pen.setAttribute("cy", String(point.y));
        };
        timeline.call(() => { moveTip(); if (pen) gsap.set(pen, { opacity: .65 }); }, [], "+=.055");
        timeline.to(head, {
          distance: length, duration: 1.8 * length / total, ease: "sine.inOut",
          onUpdate: () => { path.style.strokeDashoffset = String(length - head.distance); moveTip(); },
        });
        timeline.call(() => { if (pen) gsap.set(pen, { opacity: 0 }); });
      });
      timeline
        .addLabel("exit", "+=.34")
        .to(overlay, { opacity: 0, duration: .42, ease: "power2.inOut" }, "exit")
        .addLabel("home")
        .call(release, [], "home")
        .fromTo("[data-entrance='nav']", { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: .34 }, "home")
        .fromTo("[data-entrance='line']", { yPercent: 105 }, { yPercent: 0, stagger: .11, duration: .52, ease: "power4.out" }, "home+=.12")
        .fromTo("[data-entrance='portrait']", { clipPath: "inset(12% 12% 12% 12%)", scale: .96 }, { clipPath: "inset(0%)", scale: 1, duration: .58, clearProps: "clipPath", ease: "power3.out" }, "home+=.22")
        .fromTo("[data-entrance='description']", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .35 }, "home+=.48")
        .fromTo("[data-entrance='action']", { opacity: 0, y: 12 }, { opacity: 1, y: 0, stagger: .06, duration: .32 }, "home+=.65");
      skip.current = () => timeline.seek("home", false);
    });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && root.dataset.welcome) skip.current();
    };
    const onPreference = () => {
      if (reduced.matches) { context.revert(); release(); }
    };
    const onFocus = (event: FocusEvent) => {
      if (root.dataset.welcome && event.target instanceof Node && !overlay.contains(event.target)) skipButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocus);
    reduced.addEventListener("change", onPreference);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocus);
      reduced.removeEventListener("change", onPreference);
      context.revert();
      if (root.dataset.welcome === "playing") root.dataset.welcome = "pending";
      page.inert = false;
    };
  }, []);

  return (
    <div ref={screen} role="dialog" aria-modal="true" aria-label="Welcome" className="signature-screen fixed inset-0 z-[110] place-items-center bg-white px-3 text-[#0f1115]">
      <button ref={skipButton} onClick={() => skip.current()} className="absolute right-4 top-4 min-h-11 border border-black/30 bg-white px-4 text-sm text-[#0f1115]">Skip intro</button>
      <svg role="img" aria-label="Galla Jagadeesh" viewBox="0 0 674 150" className="h-auto w-full max-w-[52rem]" fill="none">
        {signatureStrokes.map((stroke) => <path key={stroke} data-pen-stroke d={stroke} stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" opacity="0" />)}
        <circle data-pen-tip r="2.8" fill="currentColor" opacity="0" />
      </svg>
    </div>
  );
}
