import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

let isRegistered = false;
let activeLenis: Lenis | null = null;

export function getGSAP() {
  if (typeof window !== "undefined" && !isRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    isRegistered = true;
  }
  return { gsap, ScrollTrigger };
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function supportsPointerMotion(minWidth = 768): boolean {
  if (typeof window === "undefined" || prefersReducedMotion()) return false;

  return (
    window.innerWidth >= minWidth &&
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(hover: none)").matches &&
    !("ontouchstart" in window)
  );
}

/**
 * Initialize Lenis smooth scrolling synced with GSAP ScrollTrigger.
 * Active on desktop/non-reduced-motion and triggers ScrollTrigger.update on every frame.
 */
export function initSmoothScroll(): () => void {
  if (typeof window === "undefined" || prefersReducedMotion()) {
    return () => {};
  }

  const { gsap, ScrollTrigger } = getGSAP();

  const lenis = new Lenis({
    duration: 0.85,
    easing: (t) => 1 - Math.pow(1 - t, 3),
    smoothWheel: true,
  });
  activeLenis = lenis;

  const handleScroll = () => {
    ScrollTrigger.update();
  };

  lenis.on("scroll", handleScroll);

  const tick = (time: number) => {
    lenis.raf(time * 1000);
    ScrollTrigger.update();
  };

  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    lenis.off("scroll", handleScroll);
    lenis.destroy();
    if (activeLenis === lenis) {
      activeLenis = null;
    }
  };
}

export function scrollToTop(): void {
  if (typeof window === "undefined") return;
  if (activeLenis) {
    activeLenis.scrollTo(0, { duration: 0.85 });
  } else {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
}

/**
 * Reusable GSAP ScrollTrigger line-mask reveal (`yPercent: 100 -> 0`).
 * Elements should be wrapped in an `overflow-hidden` parent.
 */
export function animateLineMaskReveal(
  triggerElement: HTMLElement,
  selector = "[data-reveal-line]"
) {
  if (prefersReducedMotion() || !triggerElement) return;
  const { gsap } = getGSAP();
  const targets = triggerElement.querySelectorAll(selector);
  if (!targets.length) return;

  gsap.fromTo(
    targets,
    { yPercent: 100, opacity: 0.15 },
    {
      yPercent: 0,
      opacity: 1,
      duration: 0.75,
      stagger: 0.08,
      ease: "power3.out",
      scrollTrigger: {
        trigger: triggerElement,
        start: "top 84%",
        once: true,
        toggleActions: "play none none none",
      },
    }
  );
}

/**
 * Reusable GSAP ScrollTrigger horizontal divider draw (`scaleX: 0 -> 1`).
 */
export function animateDividerDraw(
  triggerElement: HTMLElement,
  selector = "[data-reveal-divider]"
) {
  if (prefersReducedMotion() || !triggerElement) return;
  const { gsap } = getGSAP();
  const targets = triggerElement.querySelectorAll(selector);
  if (!targets.length) return;

  gsap.fromTo(
    targets,
    { scaleX: 0 },
    {
      scaleX: 1,
      transformOrigin: "left center",
      duration: 0.65,
      stagger: 0.1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: triggerElement,
        start: "top 84%",
        once: true,
        toggleActions: "play none none none",
      },
    }
  );
}

/**
 * Safe clip-path mask reveal that NEVER hides content if JS or ScrollTrigger fails.
 */
export function animateClipPathReveal(element: HTMLElement, triggerElement?: HTMLElement) {
  if (prefersReducedMotion() || !element) return;
  const { gsap } = getGSAP();

  gsap.fromTo(
    element,
    { clipPath: "inset(100% 0% 0% 0%)", opacity: 0.8 },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      opacity: 1,
      duration: 0.6,
      ease: "power2.out",
      scrollTrigger: {
        trigger: triggerElement || element,
        start: "top 85%",
        once: true,
        toggleActions: "play none none none",
      },
    }
  );
}

/**
 * Safe staggered reveal scene helper that uses `once: true`.
 */
export function animateStaggeredScene(container: HTMLElement) {
  if (prefersReducedMotion() || !container) return;
  const { gsap } = getGSAP();

  const elements = container.querySelectorAll("[data-animate]");
  if (!elements.length) return;

  gsap.fromTo(
    elements,
    { opacity: 0.2, y: 16 },
    {
      opacity: 1,
      y: 0,
      duration: 0.55,
      stagger: 0.08,
      ease: "power2.out",
      scrollTrigger: {
        trigger: container,
        start: "top 80%",
        once: true,
        toggleActions: "play none none none",
      },
    }
  );
}
