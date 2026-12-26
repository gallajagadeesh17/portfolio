"use client";

import { useEffect, useRef } from "react";
import { getGSAP, prefersReducedMotion } from "@/lib/gsap";

export const ScrollProgress: React.FC = () => {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !barRef.current) return;
    const { gsap } = getGSAP();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        barRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[55] h-[2px] pointer-events-none"
    >
      <div
        ref={barRef}
        className="h-full w-full brand-fill origin-left scale-x-0 will-change-transform"
      />
    </div>
  );
};
