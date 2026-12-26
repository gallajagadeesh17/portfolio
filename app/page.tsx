import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { EditorialSections } from "@/components/sections/EditorialSections";
import { Work } from "@/components/sections/Work";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { WelcomeSignature } from "@/components/ui/WelcomeSignature";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { SectionMotion } from "@/components/ui/SectionMotion";
import { WorkflowShowcase } from "@/components/sections/WorkflowShowcase";
import { TechnicalSkills } from "@/components/sections/TechnicalSkills";
import { FeaturedClient } from "@/components/sections/FeaturedClient";

export default function Home() {
  return (
    <>
      <WelcomeSignature />
    <main className="site-shell min-h-screen bg-page text-copy">
      <ScrollProgress />
      <SectionMotion />
      <Navbar />
      <Hero />
      <EditorialSections variant="intro" />
      <FeaturedClient />
      <Work />
      <WorkflowShowcase />
      <TechnicalSkills />
      <EditorialSections variant="systems" />
      <Certifications />
      <Contact />
      <Footer />
    </main>
    </>
  );
}
