"use client";

import React, { useEffect, useRef } from "react";
import { getGSAP, prefersReducedMotion } from "@/lib/gsap";

interface WelcomeSignatureProps {
  onComplete: () => void;
}

export const WelcomeSignature: React.FC<WelcomeSignatureProps> = ({
  onComplete,
}) => {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const nameRef = useRef<HTMLSpanElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const hasExitedRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      onComplete();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const { gsap } = getGSAP();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (!hasExitedRef.current) {
            hasExitedRef.current = true;
            document.body.style.overflow = previousOverflow;
            onComplete();
          }
        },
      });

      timelineRef.current = tl;

      // Step 1: Clean blank screen (0.3s hold)
      // Step 2: True pen-writing left-to-right clipPath reveal (1.1s), then hold (0.4s)
      if (nameRef.current) {
        tl.fromTo(
          nameRef.current,
          {
            clipPath: "inset(0 100% 0 0)",
            opacity: 0.4,
            scale: 0.98,
          },
          {
            clipPath: "inset(0 0% 0 0)",
            opacity: 1,
            scale: 1,
            duration: 1.1,
            ease: "power2.inOut",
          },
          0.3
        );
      }

      // Step 3: Smoothly dissolve overlay (0.6s) after 0.4s hold
      if (overlayRef.current) {
        tl.to(
          overlayRef.current,
          {
            opacity: 0,
            duration: 0.6,
            ease: "power2.inOut",
          },
          "+=0.4"
        );
      }
    }, overlayRef);

    return () => {
      document.body.style.overflow = previousOverflow;
      ctx.revert();
    };
  }, [onComplete]);

  const handleSkip = () => {
    if (hasExitedRef.current) return;
    hasExitedRef.current = true;
    timelineRef.current?.kill();

    const { gsap } = getGSAP();
    if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: "power2.out",
        onComplete: () => {
          document.body.style.overflow = "";
          onComplete();
        },
      });
    } else {
      document.body.style.overflow = "";
      onComplete();
    }
  };

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Welcome — Galla Jagadeesh"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0B0D] text-[#F4F2EC] px-6 select-none"
    >
      <button
        type="button"
        onClick={handleSkip}
        className="absolute top-6 right-6 sm:top-8 sm:right-10 px-3.5 py-1.5 rounded-md border border-white/10 hover:border-white/25 font-mono text-[11px] uppercase tracking-widest text-primary-muted hover:text-primary transition-colors"
      >
        SKIP
      </button>

      <span
        ref={nameRef}
        className="font-signature text-[clamp(52px,9vw,116px)] leading-[1.15] text-[#F4F2EC] text-center px-3 will-change-transform"
        style={{ clipPath: "inset(0 100% 0 0)" }}
      >
        Galla Jagadeesh
      </span>
    </div>
  );
};
