export type SkillDomainFilter =
  | "AI & Automation"
  | "Web & Full-Stack"
  | "APIs & Data"
  | "Product & Docs";

export interface SkillItem {
  name: string;
  appliedIn: string;
}

export interface SkillCategory {
  id: string;
  number: string;
  title: string;
  filterLabel: SkillDomainFilter;
  tagline: string;
  description: string;
  skills: string[];
  skillDetails: SkillItem[];
}

export const skillsData: SkillCategory[] = [
  {
    id: "ai-workflow-automation",
    number: "01",
    title: "AI & Workflow Automation",
    filterLabel: "AI & Automation",
    tagline: "LLM Orchestration & Agentic Pipelines",
    description:
      "Designing multi-step AI agents, prompt workflows, and human-in-the-loop automations.",
    skills: [
      "Google Gemini",
      "AI Agents",
      "n8n",
      "AI Workflow Automation",
      "Prompt Engineering",
      "NLP",
    ],
    skillDetails: [
      {
        name: "Google Gemini",
        appliedIn: "Powers briefing synthesis in Saarthi-AI and post generation in LinkedIn Automation AI.",
      },
      {
        name: "AI Agents",
        appliedIn: "Specialized evaluation and revision agents in Project Archaeologist and LinkedIn Automation AI.",
      },
      {
        name: "n8n",
        appliedIn: "Core workflow engine across LinkedIn Automation AI, Project Archaeologist, and Job Finder.",
      },
      {
        name: "AI Workflow Automation",
        appliedIn: "End-to-end automated research, approval routing, and lead sourcing pipelines.",
      },
      {
        name: "Prompt Engineering",
        appliedIn: "Structured output framing, revision prompts, and multi-source synthesis.",
      },
      {
        name: "NLP",
        appliedIn: "Text preprocessing, feature extraction, and email spam classification.",
      },
    ],
  },
  {
    id: "web-full-stack",
    number: "02",
    title: "Web & Full-Stack",
    filterLabel: "Web & Full-Stack",
    tagline: "Frontend & Backend Engineering",
    description:
      "Building production storefronts, responsive interfaces, and Python web services.",
    skills: [
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Flask",
      "FastAPI",
    ],
    skillDetails: [
      {
        name: "Next.js",
        appliedIn: "Storefront architecture for MAKKMAL and this portfolio application.",
      },
      {
        name: "TypeScript",
        appliedIn: "Typed data models and UI components across web applications.",
      },
      {
        name: "JavaScript",
        appliedIn: "Interactive frontend logic and browser-side integrations.",
      },
      {
        name: "HTML",
        appliedIn: "Semantic, accessible document structure across web interfaces.",
      },
      {
        name: "CSS",
        appliedIn: "Responsive layouts, transitions, and design-system styling.",
      },
      {
        name: "Flask",
        appliedIn: "Backend APIs and auth/dashboard servers for MAKKMAL, Saarthi-AI, and Spam Detector.",
      },
      {
        name: "FastAPI",
        appliedIn: "High-performance Python API prototyping and service endpoints.",
      },
    ],
  },
  {
    id: "apis-data-dev-tools",
    number: "03",
    title: "APIs, Data & Dev Tools",
    filterLabel: "APIs & Data",
    tagline: "Integrations, Databases & Tooling",
    description:
      "Connecting third-party REST APIs, relational databases, and developer workflows.",
    skills: [
      "REST APIs",
      "GitHub API",
      "Bright Data API",
      "Google Sheets API",
      "Gmail API",
      "LinkedIn API",
      "SQL",
      "SQLite",
      "PostgreSQL",
      "Git",
      "GitHub",
      "Google Colab",
    ],
    skillDetails: [
      {
        name: "REST APIs",
        appliedIn: "Service-to-service integrations across MAKKMAL, Saarthi-AI, and n8n workflows.",
      },
      {
        name: "GitHub API",
        appliedIn: "Automated collection of commits, issues, file paths, and READMEs in Project Archaeologist.",
      },
      {
        name: "Bright Data API",
        appliedIn: "LinkedIn dataset extraction and snapshot polling in LinkedIn Job Finder Automation.",
      },
      {
        name: "Google Sheets API",
        appliedIn: "Automated structured job lead persistence in LinkedIn Job Finder Automation.",
      },
      {
        name: "Gmail API",
        appliedIn: "Human-in-the-loop approve/regenerate/reject approval gates in LinkedIn Automation AI.",
      },
      {
        name: "LinkedIn API",
        appliedIn: "Automated publishing and professional workflow integrations.",
      },
      {
        name: "SQL",
        appliedIn: "Relational schema design and structured querying.",
      },
      {
        name: "SQLite",
        appliedIn: "Persistence for briefings, auth, and scan analytics in Saarthi-AI and Spam Detector.",
      },
      {
        name: "PostgreSQL",
        appliedIn: "Production relational database workloads.",
      },
      {
        name: "Git",
        appliedIn: "Version control and branching across all engineering projects.",
      },
      {
        name: "GitHub",
        appliedIn: "Repository hosting, collaboration, and open-source project delivery.",
      },
      {
        name: "Google Colab",
        appliedIn: "ML model experimentation, TF-IDF preprocessing, and Naive Bayes training.",
      },
    ],
  },
  {
    id: "product-documentation",
    number: "04",
    title: "Product & Documentation",
    filterLabel: "Product & Docs",
    tagline: "Product Thinking & Technical Specs",
    description:
      "Translating user problems into clear requirements, workflow designs, and maintainable specs.",
    skills: [
      "Product Thinking",
      "Feature Planning",
      "Requirements Analysis",
      "Workflow Design",
      "User Stories",
      "Functional Requirements",
      "Technical Documentation",
      "Feature Documentation",
    ],
    skillDetails: [
      {
        name: "Product Thinking",
        appliedIn: "Scoping end-to-end user journeys for MAKKMAL checkout and Saarthi-AI briefings.",
      },
      {
        name: "Feature Planning",
        appliedIn: "Breaking down multi-provider OAuth, OTP fallback, and WhatsApp alert milestones.",
      },
      {
        name: "Requirements Analysis",
        appliedIn: "Mapping operational bottlenecks into concrete automation and full-stack specs.",
      },
      {
        name: "Workflow Design",
        appliedIn: "Designing conditional branching, error handling, and human-in-the-loop states.",
      },
      {
        name: "User Stories",
        appliedIn: "Defining clear acceptance criteria for storefront and dashboard features.",
      },
      {
        name: "Functional Requirements",
        appliedIn: "Specifying auth, notification triggers, and data contracts before implementation.",
      },
      {
        name: "Technical Documentation",
        appliedIn: "Documenting API integrations, architecture flows, and system setup.",
      },
      {
        name: "Feature Documentation",
        appliedIn: "Writing clear release notes and capability guides for shipped features.",
      },
    ],
  },
];

export const allSkillsFlat = skillsData.flatMap((cat) => cat.skills);
