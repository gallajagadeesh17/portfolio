"use client";

import { useEffect } from "react";
import { initSmoothScroll } from "@/lib/gsap";

export const SmoothScroll: React.FC = () => {
  useEffect(() => {
    const cleanup = initSmoothScroll();
    return cleanup;
  }, []);

  return null;
};
