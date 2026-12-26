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
  role: string;
  shortDescription: string;
  engineeringFocus: string;
  architectureFlow: string[];
  keyPoints: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  category: string;
  filterTags: ProjectFilterCategory[];
  image?: string;
}

export const projectsData: Project[] = [
  {
    id: "makkmal",
    number: "01",
    title: "MAKKMAL",
    subtitle: "End-to-End Full-Stack E-Commerce Platform",
    role: "Technical Department Head & Lead Full-Stack Developer",
    shortDescription:
      "Production Next.js/React and Python/Flask e-commerce platform with multi-provider OAuth, 6-digit email OTP fallback, Meta WhatsApp Cloud API order alerts, and shipping/payment workflows.",
    engineeringFocus:
      "Unified multi-provider OAuth (Google, Facebook, Amazon) with a 6-digit email OTP fallback and event-driven WhatsApp + Hostinger SMTP order notifications.",
    architectureFlow: [
      "Next.js / React Storefront",
      "Python / Flask API",
      "OAuth 2.0 + 6-Digit Email OTP",
      "Meta WhatsApp Cloud API & Shipping",
    ],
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
      "TypeScript",
      "PostgreSQL",
      "Gemini",
      "Razorpay",
      "Docker",
      "Hostinger VPS",
    ],
    liveUrl: "https://www.makkmal.com/",
    category: "Full-Stack Commerce",
    filterTags: ["Full-Stack", "Automation"],
  },
  {
    id: "saarthi-ai",
    number: "02",
    title: "Saarthi-AI",
    subtitle: "Agentic Sales Intelligence Platform",
    role: "Full-Stack & AI Systems Developer",
    shortDescription:
      "Agentic sales intelligence platform using Flask, SQLite, Make.com/n8n, Tavily, GNews, and Google Gemini API to automate company research and generate pre-meeting briefs.",
    engineeringFocus:
      "Orchestrates multi-source live research (Tavily + GNews) through Make.com/n8n into Google Gemini to synthesize structured pre-meeting briefs persisted in SQLite.",
    architectureFlow: [
      "Flask Dashboard & Auth",
      "SQLite Persistence",
      "Make.com / n8n + Tavily & GNews",
      "Google Gemini Briefing Synthesis",
    ],
    keyPoints: [
      "Built a full-stack Flask application with secure authentication and SQLite persistence.",
      "Orchestrated automated company research and news collection via Make.com/n8n, Tavily, and GNews.",
      "Synthesized structured pre-meeting briefings, product summaries, and talking points using Google Gemini API.",
      "Created a responsive dashboard for managing upcoming meetings and generated intelligence briefs.",
    ],
    technologies: [
      "Flask",
      "SQLite",
      "Google Gemini API",
      "n8n / Make.com",
      "Tavily",
      "GNews",
    ],
    githubUrl: "https://github.com/gallajagadeesh17/Saarthi-AI",
    liveUrl: "https://saarthi-ai-flame.vercel.app",
    category: "AI & Full-Stack",
    filterTags: ["Full-Stack", "AI Agents"],
    image: "/images/projects/saarthi-ai.png",
  },
  {
    id: "linkedin-automation-ai",
    number: "03",
    title: "LinkedIn Automation AI",
    subtitle: "Human-in-the-Loop Content & Publishing Pipeline",
    role: "AI Workflow Engineer",
    shortDescription:
      "n8n-based AI content automation converting user topics into structured LinkedIn posts using Google Gemini, with Gmail human-in-the-loop approval (approve, regenerate, reject).",
    engineeringFocus:
      "Stateful Gmail human-in-the-loop approval gate (approve, regenerate, reject) paired with a feedback-driven revision agent before automated publishing.",
    architectureFlow: [
      "Topic Trigger",
      "Google Gemini Draft Agent",
      "Gmail Approval (Approve / Regenerate / Reject)",
      "Revision Agent / Publish Route",
    ],
    keyPoints: [
      "Built an n8n-based AI content automation workflow powered by Google Gemini.",
      "Implemented human-in-the-loop Gmail approval with approve, regenerate, and reject paths.",
      "Designed a feedback-driven revision agent to refine drafts based on reviewer comments.",
      "Automatically routed approved drafts for publishing.",
    ],
    technologies: [
      "n8n",
      "Google Gemini API",
      "Gmail API",
      "AI Agents",
      "LLM Workflows",
    ],
    githubUrl: "https://github.com/gallajagadeesh17/Linkedin-Automation-AI",
    category: "AI Workflow",
    filterTags: ["AI Agents", "Automation"],
    image: "/images/projects/linkedin-automation.png",
  },
  {
    id: "project-archaeologist",
    number: "04",
    title: "Project Archaeologist",
    subtitle: "Multi-Agent Codebase & Repository Analyzer",
    role: "Multi-Agent Systems Builder",
    shortDescription:
      "Multi-agent n8n workflow analyzing public GitHub repositories—metadata, commits, issues, file paths, and READMEs—as structured evidence for revival planning.",
    engineeringFocus:
      "Specialized AI agents cross-reference commit history, open issues, file paths, and README content via GitHub APIs as structured evidence for code health and revival insights.",
    architectureFlow: [
      "GitHub REST API Collector",
      "Commit & File-Tree Parser",
      "Multi-Agent Evaluation",
      "Revival Plan & Health Report",
    ],
    keyPoints: [
      "Built a multi-agent n8n workflow using specialized AI agents for repository archaeology.",
      "Analyzed project history, code health, documentation quality, and incomplete features.",
      "Integrated GitHub APIs to collect repository metadata, commits, issues, file paths, and README content as structured evidence.",
    ],
    technologies: ["n8n", "AI Agents", "GitHub API", "LLM Workflows"],
    githubUrl: "https://github.com/gallajagadeesh17/project-archaeologist-n8n",
    category: "Multi-Agent Systems",
    filterTags: ["AI Agents"],
    image: "/images/projects/project-archaeologist.png",
  },
  {
    id: "linkedin-job-finder",
    number: "05",
    title: "LinkedIn Job Finder Automation",
    subtitle: "Automated Job Discovery & Matching Pipeline",
    role: "Automation Engineer",
    shortDescription:
      "n8n job discovery pipeline using Form Trigger, HTTP Request, IF, Filter, and Wait nodes with Bright Data LinkedIn dataset API snapshot polling and Google Sheets sync.",
    engineeringFocus:
      "End-to-end n8n orchestration (Form Trigger, HTTP Request, IF, Filter, Wait) with automated Bright Data snapshot polling into structured Google Sheets rows.",
    architectureFlow: [
      "n8n Form Trigger",
      "HTTP Request (Bright Data API)",
      "Wait & IF / Filter Polling",
      "Google Sheets Sync",
    ],
    keyPoints: [
      "Built an n8n-powered job discovery pipeline integrated with the Bright Data LinkedIn dataset API.",
      "Implemented automated snapshot polling, retrieval, and criteria-based filtering.",
      "Stored structured job leads directly in Google Sheets using Form Trigger, HTTP Request, IF, Filter, and Wait nodes.",
    ],
    technologies: [
      "n8n",
      "Bright Data API",
      "Google Sheets API",
      "HTTP APIs",
    ],
    githubUrl:
      "https://github.com/gallajagadeesh17/LinkedIn-Job-Finder-Automation",
    category: "Workflow Automation",
    filterTags: ["Automation"],
    image: "/images/projects/linkedin-job-finder.png",
  },
  {
    id: "ai-spam-email-detection",
    number: "06",
    title: "AI Spam Email Detection System",
    subtitle: "ML Email Classification Pipeline",
    role: "ML & Full-Stack Developer",
    shortDescription:
      "Full-stack Flask, SQLite, and Scikit-learn classification pipeline using TF-IDF vectorization and Multinomial Naive Bayes for real-time email spam detection.",
    engineeringFocus:
      "Low-latency text preprocessing and TF-IDF + Multinomial Naive Bayes inference paired with SQLite scan history and admin analytics.",
    architectureFlow: [
      "Flask Web Interface",
      "Text Preprocessing",
      "TF-IDF + Naive Bayes Model",
      "SQLite Scan Analytics",
    ],
    keyPoints: [
      "Built a full-stack spam detection application with Flask and SQLite.",
      "Implemented TF-IDF vectorization and Multinomial Naive Bayes for real-time email classification.",
      "Developed an admin dashboard with scan history and classification analytics.",
    ],
    technologies: [
      "Python",
      "Flask",
      "SQLite",
      "Scikit-learn",
      "TF-IDF",
      "Naive Bayes",
    ],
    githubUrl: "https://github.com/gallajagadeesh17/Spam-Detector",
    liveUrl: "https://spam-detector-mf42.onrender.com",
    category: "Machine Learning",
    filterTags: ["Machine Learning"],
    image: "/images/projects/spam-detection.png",
  },
];

projectsData.push({
  id: "resumeai",
  number: "07",
  title: "ResumeAI",
  subtitle: "Résumé classification pipeline",
  role: "Project architecture",
  shortDescription: "A Flask application that extracts résumé text and predicts candidate categories.",
  engineeringFocus: "Extracted résumé text becomes TF-IDF features for a Logistic Regression classifier.",
  architectureFlow: ["Résumé upload", "Text extraction", "TF-IDF", "Logistic Regression", "Classification result"],
  keyPoints: ["Processes PDF, DOCX, or pasted text and stores analysis history in SQLite."],
  technologies: ["Flask", "TF-IDF", "Scikit-learn", "Logistic Regression", "SQLite"],
  githubUrl: "https://github.com/gallajagadeesh17/Resume-Category-Classification",
  category: "Machine Learning",
  filterTags: ["Machine Learning"],
});
