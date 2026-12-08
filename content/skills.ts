export type SkillIconName = "Sparkles" | "Code2" | "LineChart" | "Database";

export type SkillDomainFilter =
  | "AI & GenAI"
  | "Full-Stack & Web"
  | "Machine Learning"
  | "Databases & Tools";

export interface SkillCategory {
  id: string;
  number: string;
  title: string;
  filterLabel: SkillDomainFilter;
  tagline: string;
  description: string;
  iconName: SkillIconName;
  skills: string[];
}

export const skillsData: SkillCategory[] = [
  {
    id: "ai-generative-ai",
    number: "01",
    title: "AI & Generative AI",
    filterLabel: "AI & GenAI",
    tagline: "LLM Reasoning & Agent Architecture",
    description:
      "Building AI applications and multi-step agent workflows with prompt engineering and natural language processing.",
    iconName: "Sparkles",
    skills: [
      "Google Gemini",
      "Generative AI",
      "AI Agents",
      "Prompt Engineering",
      "NLP",
    ],
  },
  {
    id: "programming-web-dev",
    number: "02",
    title: "Programming & Web Development",
    filterLabel: "Full-Stack & Web",
    tagline: "Core Software & Web Engineering",
    description:
      "Writing clean backend services, robust APIs, and modern responsive web interfaces across full-stack projects.",
    iconName: "Code2",
    skills: [
      "Python",
      "C",
      "HTML",
      "CSS",
      "JavaScript",
      "Flask",
      "Next.js",
      "TypeScript",
      "FastAPI",
    ],
  },
  {
    id: "machine-learning",
    number: "03",
    title: "Machine Learning",
    filterLabel: "Machine Learning",
    tagline: "Data Processing & Classification",
    description:
      "Preprocessing datasets, feature extraction, and implementing classical machine learning models for classification tasks.",
    iconName: "LineChart",
    skills: [
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "TF-IDF",
      "Multinomial Naive Bayes",
    ],
  },
  {
    id: "databases-dev-tools",
    number: "04",
    title: "Databases & Developer Tools",
    filterLabel: "Databases & Tools",
    tagline: "Data Persistence & Development Environment",
    description:
      "Managing relational data stores, cloud backends, version control, and collaborative prototyping environments.",
    iconName: "Database",
    skills: [
      "SQL",
      "MySQL",
      "SQLite",
      "PostgreSQL",
      "Supabase",
      "Git",
      "GitHub",
      "Google Colab",
    ],
  },
];

export const allSkillsFlat = skillsData.flatMap((cat) => cat.skills);
