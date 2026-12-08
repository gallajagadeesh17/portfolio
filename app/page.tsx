"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Work } from "@/components/sections/Work";
import { Skills } from "@/components/sections/Skills";
import { Journey } from "@/components/sections/Journey";
import { Experience } from "@/components/sections/Experience";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import { WelcomeSignature } from "@/components/ui/WelcomeSignature";
import { getGSAP } from "@/lib/gsap";

export default function Home() {
  const [welcomeComplete, setWelcomeComplete] = useState(false);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      const { ScrollTrigger } = getGSAP();
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleWelcomeComplete = useCallback(() => {
    setWelcomeComplete(true);
    requestAnimationFrame(() => {
      const { ScrollTrigger } = getGSAP();
      ScrollTrigger.refresh();
    });
  }, []);

  return (
    <main className="relative min-h-screen bg-background">
      {!welcomeComplete && (
        <WelcomeSignature onComplete={handleWelcomeComplete} />
      )}

      <Navbar />

      <div className="relative">
        <Hero ready={welcomeComplete} />
        <About />
        <Work />
        <Skills />
        <Journey />
        <Experience />
        <Certifications />
        <Contact />
      </div>

      <Footer />
    </main>
  );
}
