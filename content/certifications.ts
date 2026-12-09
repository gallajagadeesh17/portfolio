export interface Certification {
  id: string;
  title: string;
  issuer: string;
  context: string;
  date: string;
  skillsVerified: string[];
}

export const certificationsData: Certification[] = [
  {
    id: "oracle-genai-2025",
    title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    issuer: "Oracle",
    context: "Professional Certification",
    date: "2025",
    skillsVerified: [
      "Generative AI Architecture",
      "LLM Workflows & RAG",
      "OCI AI Services",
    ],
  },
  {
    id: "tata-genai-analytics-2025",
    title: "GenAI Powered Data Analytics Job Simulation – Tata (2025)",
    issuer: "Tata",
    context: "Job Simulation",
    date: "2025",
    skillsVerified: [
      "GenAI Data Analytics",
      "Exploratory Insights",
      "AI-Assisted Reporting",
    ],
  },
  {
    id: "tcs-ion-career-edge-2025",
    title: "TCS ION Career Edge: Young Professional (2025)",
    issuer: "TCS iON",
    context: "Career Readiness",
    date: "2025",
    skillsVerified: [
      "Enterprise Readiness",
      "Structured Communication",
      "Problem Solving",
    ],
  },
];
