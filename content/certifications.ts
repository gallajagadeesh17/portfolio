export interface Certification {
  id: string;
  title: string;
  issuer: string;
  context: string;
  issueDate?: string;
  featured?: boolean;
  recognitions?: readonly string[];
  verificationUrl?: `https://${string}`;
  // Supply the original document once available. The legacy PNG placeholders are SVGs.
  document?:
    | { kind: "image"; src: `/${string}`; width: number; height: number; alt: string }
    | { kind: "pdf"; src: `/${string}` };
  skillsVerified: string[];
}

export const certificationsData: Certification[] = [
  {
    id: "product-management-genai",
    title: "Product Management with Generative & Agentic AI",
    issuer: "BITSoM — BITS School of Management",
    context: "Program Completion",
    issueDate: "August 2026",
    featured: true,
    recognitions: ["Consistent live class attendance", "Outstanding evaluation performance"],
    skillsVerified: [
      "Product Management",
      "Generative AI",
      "Agentic AI",
    ],
  },
  {
    id: "oracle-genai-2025",
    title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    issuer: "Oracle",
    context: "Professional Certification",
    issueDate: "October 2025",
    featured: true,
    skillsVerified: [
      "Generative AI Architecture",
      "LLM Workflows & RAG",
      "OCI AI Services",
    ],
  },
  {
    id: "tata-genai-analytics-2025",
    title: "GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata Group / Forage",
    context: "Job Simulation",
    issueDate: "September 2025",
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
    issueDate: "2025",
    skillsVerified: [
      "Enterprise Readiness",
      "Structured Communication",
      "Problem Solving",
    ],
  },
  {
    id: "pwc-product-management-case-study",
    title: "Product Management with Gen and Agentic AI — Case Study Completion",
    issuer: "PwC",
    context: "Case Study Completion",
    skillsVerified: ["Product Management", "Generative AI", "Agentic AI"],
  },
];
