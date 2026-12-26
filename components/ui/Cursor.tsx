"use client";

import React, { useEffect, useRef, useState } from "react";
import { getGSAP, prefersReducedMotion, supportsPointerMotion } from "@/lib/gsap";

export const Cursor: React.FC = () => {
  const [cursorText, setCursorText] = useState<string | null>(null);
  const [isPointer, setIsPointer] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !supportsPointerMotion(768)) {
      return;
    }

    const enableFrame = requestAnimationFrame(() => setIsEnabled(true));
    const { gsap } = getGSAP();

    // Direct DOM fast positioning using gsap.quickTo
    let moveDotX: ((val: number) => void) | undefined;
    let moveDotY: ((val: number) => void) | undefined;
    let moveRingX: ((val: number) => void) | undefined;
    let moveRingY: ((val: number) => void) | undefined;
    let moveBadgeX: ((val: number) => void) | undefined;
    let moveBadgeY: ((val: number) => void) | undefined;

    const ctx = gsap.context(() => {
      if (dotRef.current) {
        moveDotX = gsap.quickTo(dotRef.current, "x", { duration: 0.08, ease: "power2.out" });
        moveDotY = gsap.quickTo(dotRef.current, "y", { duration: 0.08, ease: "power2.out" });
      }
      if (ringRef.current) {
        moveRingX = gsap.quickTo(ringRef.current, "x", { duration: 0.22, ease: "power2.out" });
        moveRingY = gsap.quickTo(ringRef.current, "y", { duration: 0.22, ease: "power2.out" });
      }
      if (badgeRef.current) {
        moveBadgeX = gsap.quickTo(badgeRef.current, "x", { duration: 0.12, ease: "power2.out" });
        moveBadgeY = gsap.quickTo(badgeRef.current, "y", { duration: 0.12, ease: "power2.out" });
      }
    });

    let isVisible = false;

    const updatePosition = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;

      if (!isVisible) {
        isVisible = true;
        if (containerRef.current) {
          containerRef.current.style.opacity = "1";
        }
      }

      moveDotX?.(x);
      moveDotY?.(y);
      moveRingX?.(x);
      moveRingY?.(y);
      moveBadgeX?.(x);
      moveBadgeY?.(y);

      // Contextual target hover detection (only updates state on meaningful state transitions)
      const target = e.target as HTMLElement | null;
      if (target) {
        const viewElem = target.closest('[data-cursor="view"]');
        const linkElem = target.closest("a") || target.closest('[data-cursor="expand"]');
        const openElem = target.closest('[data-cursor="open"]') || target.closest("button");

        if (viewElem) {
          setCursorText((prev) => (prev !== "VIEW" ? "VIEW" : prev));
          setIsPointer((prev) => (!prev ? true : prev));
        } else if (linkElem) {
          setCursorText((prev) => (prev !== null ? null : prev));
          setIsPointer((prev) => (!prev ? true : prev));
        } else if (openElem) {
          setCursorText((prev) => (prev !== "OPEN" ? "OPEN" : prev));
          setIsPointer((prev) => (!prev ? true : prev));
        } else {
          setCursorText((prev) => (prev !== null ? null : prev));
          const isClickable = window.getComputedStyle(target).cursor === "pointer";
          setIsPointer((prev) => (prev !== isClickable ? isClickable : prev));
        }
      }
    };

    const handleMouseLeave = () => {
      isVisible = false;
      if (containerRef.current) {
        containerRef.current.style.opacity = "0";
      }
    };

    const handleMouseEnter = () => {
      isVisible = true;
      if (containerRef.current) {
        containerRef.current.style.opacity = "1";
      }
    };

    window.addEventListener("mousemove", updatePosition, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      cancelAnimationFrame(enableFrame);
      window.removeEventListener("mousemove", updatePosition);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      ctx.revert();
    };
  }, []);

  if (!isEnabled) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{ opacity: 0 }}
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden transition-opacity duration-300"
    >
      {/* Contextual Badge (e.g. VIEW / OPEN) */}
      {cursorText ? (
        <div
          ref={badgeRef}
          className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-copy text-page font-mono text-[10px] font-bold tracking-widest px-2.5 py-1.5 shadow-xl flex items-center justify-center will-change-transform scale-110"
        >
          {cursorText}
        </div>
      ) : (
        <>
          {/* Leading Center Dot */}
          <div
            ref={dotRef}
            className={`fixed top-0 left-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-copy transition-transform duration-75 ease-out will-change-transform ${
              isPointer ? "scale-[1.4]" : "scale-100"
            }`}
          />
          {/* Subtle Trailing Border Ring */}
          <div
            ref={ringRef}
            className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-300 ease-out will-change-transform ${
              isPointer
                ? "h-10 w-10 border-copy/60 bg-copy/10"
                : "h-7 w-7 border-copy/40"
            }`}
          />
        </>
      )}
    </div>
  );
};
