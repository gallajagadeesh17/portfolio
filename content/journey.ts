export interface JourneyItem {
  id: string;
  year: string;
  title: string;
  organization: string;
  type: string;
  description: string;
  highlights: string[];
}

export const journeyData: JourneyItem[] = [
  {
    id: "btech-ai",
    year: "2023 — 2027",
    title: "B.Tech, Computer Engineering (Artificial Intelligence)",
    organization: "Undergraduate Specialization · Artificial Intelligence",
    type: "Academic Track",
    description:
      "Pursuing an undergraduate degree in Computer Engineering with specialization in Artificial Intelligence, grounded in core computer science and applied machine learning.",
    highlights: [
      "AI & Machine Learning",
      "Data Structures & Algorithms",
      "NLP Fundamentals",
      "Python, C & SQL",
    ],
  },
  {
    id: "ai-automation-focus",
    year: "2024 — Present",
    title: "AI Applications & Workflow Automation",
    organization: "Applied Engineering Focus",
    type: "Applied AI",
    description:
      "Designing agentic workflows and human-in-the-loop automation pipelines that connect LLMs with external APIs and structured data stores.",
    highlights: [
      "Agentic orchestration with Google Gemini, n8n, and REST APIs",
      "Human-in-the-loop approval pipelines via Gmail and Google Sheets",
      "NLP text classification and GitHub repository intelligence",
    ],
  },
  {
    id: "fullstack-product-engineering",
    year: "2025 — Present",
    title: "Full-Stack & Product Systems Engineering",
    organization: "Production Architecture",
    type: "Product & Systems",
    description:
      "Shipping end-to-end web applications from functional requirements and workflow design through frontend, backend, database, and third-party integrations.",
    highlights: [
      "Full-stack architecture using Next.js, React, Python, and Flask",
      "Authentication, checkout, order, and transactional messaging flows",
      "Requirements analysis, user stories, and technical documentation",
    ],
  },
];
