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
    id: "ganpat-university",
    year: "2023 — 2027",
    title: "B.Tech, Computer Engineering (Artificial Intelligence)",
    organization: "Ganpat University",
    type: "Education",
    description:
      "Pursuing an undergraduate degree in Computer Engineering with specialization in Artificial Intelligence.",
    highlights: [
      "Artificial Intelligence & Machine Learning core coursework",
      "Programming foundations in Python, C, and SQL",
      "Data structures, algorithms, and NLP fundamentals",
    ],
  },
  {
    id: "ai-automation-focus",
    year: "2024 — Present",
    title: "AI Applications, LLM Workflows & Product Engineering",
    organization: "Applied Engineering Focus",
    type: "Learning Milestone",
    description:
      "Developing full-stack web applications, autonomous n8n/Make.com workflows, and human-in-the-loop AI systems.",
    highlights: [
      "Full-stack development with Next.js, React, Python, and Flask",
      "Workflow orchestration with n8n, Google Gemini, and REST APIs",
      "Product thinking, requirements analysis, and technical documentation",
    ],
  },
];
