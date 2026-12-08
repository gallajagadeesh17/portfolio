export type ProjectFilterCategory =
  | "Full-Stack"
  | "AI Agents"
  | "Automation"
  | "Machine Learning";

export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  keyPoints: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  image: string;
  category: string;
  filterTags: ProjectFilterCategory[];
}

export const projectsData: Project[] = [
  {
    id: "makkmal",
    number: "01",
    title: "MAKKMAL",
    subtitle: "End-to-End Full-Stack E-Commerce Platform",
    shortDescription:
      "Architected and built the end-to-end Next.js/React and Python/Flask e-commerce platform as Technical Department Head & Lead Full-Stack Developer, integrating multi-provider OAuth, WhatsApp order alerts, transactional emails, and shipping/payment flows.",
    keyPoints: [
      "Led technical architecture and full-stack delivery using Next.js/React on the frontend and Python/Flask APIs on the backend.",
      "Implemented multi-provider OAuth (Google, Facebook, Amazon) with a 6-digit email OTP verification fallback.",
      "Integrated Meta WhatsApp Cloud API for real-time order alerts and status notifications.",
      "Built Hostinger transactional email workflows for account verification, order confirmations, and dispatch updates.",
      "Connected shipping and payment gateway integrations for reliable end-to-end checkout and fulfillment.",
    ],
    technologies: [
      "Next.js",
      "React",
      "Python",
      "Flask",
      "OAuth 2.0",
      "WhatsApp Cloud API",
      "Hostinger SMTP",
    ],
    liveUrl: "https://makkmal.com",
    image: "/images/gallery/makkmall-ui-visual.png",
    category: "Full-Stack Commerce",
    filterTags: ["Full-Stack", "Automation"],
  },
  {
    id: "saarthi-ai",
    number: "02",
    title: "Saarthi-AI",
    subtitle: "AI Sales Intelligence Platform",
    shortDescription:
      "An AI-powered sales intelligence platform that automates company research and generates contextual pre-meeting briefings for sales representatives.",
    keyPoints: [
      "Developed an AI-powered sales intelligence platform.",
      "Built a full-stack Flask application.",
      "Implemented secure authentication and integrated SQLite database.",
      "Created a responsive dashboard for meeting and briefing management.",
      "Integrated n8n workflows for automated company research and news collection.",
      "Generated AI-powered company insights including overviews, key products, and suggested talking points.",
    ],
    technologies: ["Flask", "SQLite", "n8n", "AI Automation"],
    githubUrl: "https://github.com/gallajagadeesh17/Saarthi-AI",
    liveUrl: "https://saarthi-ai-flame.vercel.app",
    image: "/images/projects/saarthi-ai.png",
    category: "AI & Full-Stack",
    filterTags: ["Full-Stack", "AI Agents"],
  },
  {
    id: "linkedin-automation-ai",
    number: "03",
    title: "LinkedIn Automation AI",
    subtitle: "Human-in-the-Loop AI Content Pipeline",
    shortDescription:
      "An n8n-based AI content automation workflow that converts user topics into structured LinkedIn posts using Google Gemini.",
    keyPoints: [
      "Built and iterated on an n8n-based AI content automation workflow.",
      "Used Google Gemini for intelligent content generation.",
      "Implemented human-in-the-loop Gmail approval with approve, regenerate, and reject paths.",
      "Designed a feedback-driven revision agent to refine content based on user feedback.",
      "Automatically routed approved drafts for publishing.",
    ],
    technologies: ["n8n", "Google Gemini", "Gmail API", "AI Agents", "LLM Workflows"],
    githubUrl: "https://github.com/gallajagadeesh17/Linkedin-Automation-AI",
    image: "/images/projects/linkedin-automation.png",
    category: "AI Workflow",
    filterTags: ["AI Agents", "Automation"],
  },
  {
    id: "project-archaeologist",
    number: "04",
    title: "Project Archaeologist",
    subtitle: "Multi-Agent GitHub Revival Analyzer",
    shortDescription:
      "A multi-agent n8n workflow that analyzes public GitHub repositories and reconstructs project history, architecture signals, documentation quality, and incomplete features.",
    keyPoints: [
      "Built a multi-agent n8n workflow using specialized AI agents.",
      "Analyzed project history, code health, documentation quality, and detected incomplete features.",
      "Generated revival planning insights.",
      "Integrated GitHub APIs to collect repository metadata, commits, issues, file paths, and README content as structured evidence.",
    ],
    technologies: ["n8n", "AI Agents", "GitHub API", "LLM Workflows", "Automation"],
    githubUrl: "https://github.com/gallajagadeesh17/project-archaeologist-n8n",
    image: "/images/projects/project-archaeologist.png",
    category: "Multi-Agent Systems",
    filterTags: ["AI Agents"],
  },
  {
    id: "linkedin-job-finder",
    number: "05",
    title: "LinkedIn Job Finder Automation",
    subtitle: "Automated Job Sourcing Pipeline",
    shortDescription:
      "An n8n-powered job discovery automation that converts search criteria into structured LinkedIn job leads using the Bright Data LinkedIn dataset API.",
    keyPoints: [
      "Built an n8n-powered job discovery automation.",
      "Integrated Bright Data LinkedIn dataset API.",
      "Implemented automated snapshot polling, retrieved and filtered results.",
      "Stored structured job data directly in Google Sheets.",
      "Integrated n8n Form Trigger, HTTP Request, IF, Filter, and Wait nodes for an end-to-end pipeline.",
    ],
    technologies: ["n8n", "Bright Data API", "Google Sheets API", "HTTP APIs", "Automation"],
    githubUrl: "https://github.com/gallajagadeesh17/LinkedIn-Job-Finder-Automation",
    image: "/images/projects/linkedin-job-finder.png",
    category: "Workflow Automation",
    filterTags: ["Automation"],
  },
  {
    id: "ai-spam-email-detection",
    number: "06",
    title: "AI Spam Email Detection System",
    subtitle: "Machine Learning Email Classifier",
    shortDescription:
      "A full-stack spam detection application using TF-IDF vectorization and Multinomial Naive Bayes for real-time email classification.",
    keyPoints: [
      "Built a full-stack spam detection application.",
      "Used TF-IDF vectorization and Multinomial Naive Bayes algorithm.",
      "Implemented real-time email classification.",
      "Developed an admin dashboard with scan history and analytics.",
      "Applied text preprocessing and feature engineering.",
    ],
    technologies: ["Python", "Scikit-learn", "TF-IDF", "Multinomial Naive Bayes", "NLP"],
    githubUrl: "https://github.com/gallajagadeesh17/Spam-Detector",
    liveUrl: "https://spam-detector-mf42.onrender.com",
    image: "/images/projects/spam-detection.png",
    category: "Machine Learning",
    filterTags: ["Machine Learning"],
  },
];
