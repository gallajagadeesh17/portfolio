type EvidenceType = "Source code" | "Workflow export" | "Project documentation" | "Production case study";

interface EvidenceSource {
  type: EvidenceType;
  label: string;
  href: string;
}

interface SkillEvidence {
  skillId: string;
  projectId?: string;
  workflowId?: string;
  description: string;
  source: EvidenceSource;
}

export function skillId(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
}

const github = "https://github.com/gallajagadeesh17/";
const rows: SkillEvidence[] = [];

function record(names: string[], target: Pick<SkillEvidence, "projectId" | "workflowId">, description: string, source: EvidenceSource) {
  for (const name of names) rows.push({ skillId: skillId(name), ...target, description, source });
}

function project(projectId: string, names: string[], description: string, source: EvidenceSource) {
  record(names, { projectId }, description, source);
}

function workflow(workflowId: string, names: string[], description: string, node: string) {
  record(names, { workflowId }, description, { type: "Workflow export", label: node, href: "/workflows/" + workflowId + ".json" });
}

const mak = { type: "Production case study", label: "MAKKMAL engineering case study", href: "#featured-client" } as const;
const saarthi = { type: "Source code", label: "Saarthi AI · Flask app", href: github + "Saarthi-AI/blob/HEAD/app.py" } as const;
const spamTraining = { type: "Source code", label: "Spam Detector · training pipeline", href: github + "Spam-Detector/blob/HEAD/train_model.py" } as const;
const spamApp = { type: "Source code", label: "Spam Detector · Flask app", href: github + "Spam-Detector/blob/HEAD/app.py" } as const;
const resume = { type: "Project documentation", label: "Resume Classification · README", href: github + "Resume-Category-Classification#readme" } as const;
const saarthiDocs = { type: "Project documentation", label: "Saarthi AI · README", href: github + "Saarthi-AI#readme" } as const;

project("makkmal", ["Next.js", "React", "TypeScript"], "Implemented the production storefront and checkout interface.", mak);
project("makkmal", ["Python", "Flask", "REST APIs"], "Built backend services for storefront authentication, checkout and fulfillment integrations.", mak);
project("makkmal", ["PostgreSQL", "Docker", "Hostinger VPS"], "Part of the documented production commerce stack.", mak);
project("makkmal", ["Product Thinking", "Feature Planning"], "Defined the storefront journey across sign-in, checkout and order notifications.", mak);
project("saarthi-ai", ["Python", "Flask", "SQLite", "SQL"], "Implemented the dashboard and persisted accounts, meetings and briefings.", saarthi);
project("saarthi-ai", ["HTML"], "Rendered role-based dashboard and authentication screens with Flask templates.", {
  type: "Source code", label: "Saarthi AI · templates", href: github + "Saarthi-AI/tree/HEAD/templates",
});
project("saarthi-ai", ["CSS", "JavaScript"], "Styled the dashboard and implemented browser interactions for the AI chat.", {
  type: "Source code", label: "Saarthi AI · CSS and JavaScript assets", href: github + "Saarthi-AI/tree/HEAD/static",
});
project("saarthi-ai", ["REST APIs"], "Connected the dashboard to Google Calendar to retrieve and manage meetings.", saarthi);
record(["Webhooks"], { projectId: "saarthi-ai", workflowId: "saarthi-ai" }, "Flask sends chat and briefing payloads to configured n8n webhook triggers and consumes their responses.", {
  type: "Source code", label: "Saarthi AI · n8n webhook calls", href: saarthi.href + "#L1343-L1531",
});
record(["n8n", "AI Agents", "AI Workflow Automation", "Workflow Design", "Gemini API"], { workflowId: "saarthi-ai" }, "Orchestrated meeting research and Gemini briefing generation through the documented automation pipeline.", saarthiDocs);
project("saarthi-ai", ["Product Thinking", "Feature Documentation"], "Documented the journey from an upcoming meeting to a research briefing.", saarthiDocs);
project("saarthi-ai", ["Vercel"], "Configured the Flask application for Vercel deployment.", { type: "Source code", label: "Vercel deployment configuration", href: github + "Saarthi-AI/blob/HEAD/vercel.json" });
project("ai-spam-email-detection", ["Python", "NLP", "TF-IDF", "Scikit-learn", "Pandas"], "Prepared messages and trained a text classifier using TF-IDF features.", spamTraining);
project("ai-spam-email-detection", ["Flask", "SQLite", "SQL"], "Served predictions and stored scan history in the Flask application.", spamApp);
project("resumeai", ["Python", "NLP", "TF-IDF", "Scikit-learn"], "Trained a Logistic Regression classifier on TF-IDF résumé features.", {
  type: "Source code", label: "ResumeAI · model training", href: github + "Resume-Category-Classification/blob/HEAD/train_model.py",
});
project("resumeai", ["Pandas", "NumPy", "SQLite"], "Used data processing tools and SQLite in the documented résumé classification stack.", resume);
project("resumeai", ["Flask", "REST APIs"], "Exposed résumé predictions through Flask with JSON and document upload inputs.", resume);
project("resumeai", ["Docker", "AWS EC2"], "Packaged the résumé classification service in Docker for the documented EC2 deployment.", resume);
project("resumeai", ["Git and GitHub", "GitHub"], "Versioned the application, model training code and tests in the public repository.", {
  type: "Source code", label: "ResumeAI · repository history", href: github + "Resume-Category-Classification/commits/HEAD/",
});

for (const [id, description, node] of [
  ["omniagent", "Classified chat requests, routed them to specialist branches and formatted responses.", "Gemini - Intent Classifier → Route to Specialist Agent"],
  ["project-archaeologist", "Gathered repository evidence, ran specialized analyses and joined results for a revival plan.", "Build Evidence Pack → Wait for All Agents → Verification and Revival Planner"],
  ["linkedin-automation-ai", "Generated drafts with Gemini and routed reviewer decisions to publishing, revision or rejection.", "AI Agent → Send message and wait for response → Switch"],
] as const) {
  workflow(id, ["n8n", "AI Agents", "AI Workflow Automation", "Workflow Design", "Gemini API"], description, node);
}
workflow("omniagent", ["Multi-Agent Systems", "Workflow Routing"], "Used intent classification to select one of eight specialist branches or the general fallback.", "Parse Agent Route → Route to Specialist Agent");
workflow("omniagent", ["Prompt Engineering"], "Prepared a classification prompt and separate task instructions for each specialist.", "Prepare Classification Prompt and specialist Build Task nodes");
workflow("omniagent", ["REST APIs"], "Called Gemini over HTTP for intent classification and specialist task execution.", "Gemini - Intent Classifier and Gemini Execution HTTP Request nodes");
workflow("omniagent", ["Gmail API"], "Connected formatted specialist responses to a Gmail send step.", "Code in JavaScript → Send a message");
workflow("omniagent", ["JavaScript"], "Used code nodes to validate inputs, parse routes and format specialist responses.", "Validate Request · Parse Agent Route · Code in JavaScript");
workflow("project-archaeologist", ["Multi-Agent Systems", "Workflow Routing"], "Ran four specialized analyses and joined their outputs before verification.", "Project History, Code Health, Documentation and Incomplete Features agents");
workflow("project-archaeologist", ["REST APIs", "GitHub API"], "Fetched repository metadata, commits, issues, file trees and README data through HTTP Request nodes.", "Fetch Repository · Fetch Recent Commits · Fetch Issues · Fetch File Tree · Fetch README");
workflow("project-archaeologist", ["Prompt Engineering"], "Supplied a structured evidence pack to task-specific analysis chains.", "Build Evidence Pack and specialized analysis agents");
workflow("linkedin-automation-ai", ["Human-in-the-Loop Automation", "Workflow Routing", "Gmail API"], "Paused for Gmail reviewer input and branched to approve, regenerate or reject.", "Send message and wait for response → Switch");
workflow("linkedin-automation-ai", ["LinkedIn API"], "Configured LinkedIn publishing nodes on the initial approval and revised approval paths.", "Create a post · Updated post");
workflow("linkedin-automation-ai", ["Prompt Engineering"], "Separated instructions for initial post drafting and revision after reviewer feedback.", "AI Agent · AI Agent1");
workflow("linkedin-job-finder", ["n8n", "Workflow Routing", "Workflow Design"], "Waited and retried pending snapshots, then filtered ready results before storing them.", "Check Final Status → Wait 1 minute → Check Snapshot Status");
workflow("linkedin-job-finder", ["REST APIs", "Bright Data API"], "Created, polled and retrieved Bright Data snapshots through HTTP Request nodes.", "Create Snapshot ID · Check Snapshot Status · Scrape Data from SnapID");
workflow("linkedin-job-finder", ["Google Sheets API"], "Wrote filtered job leads into a Google Sheets spreadsheet.", "Update Job Lists in sheet");

for (const [id, repo, description] of [
  ["project-archaeologist", "project-archaeologist-n8n", "Specified evidence collection, analysis responsibilities and the final reporting requirements."],
  ["linkedin-automation-ai", "Linkedin-Automation-AI", "Specified drafting, review decisions and the revision and publication flows."],
]) {
  project(id, ["Feature Planning", "Requirements Analysis", "Functional Requirements", "Technical Documentation", "Feature Documentation"], description, {
    type: "Project documentation", label: "Product requirements document", href: github + repo + "/blob/HEAD/docs/PRD.md",
  });
}

export const skillEvidence: Readonly<Record<string, readonly SkillEvidence[]>> = rows.reduce<Record<string, SkillEvidence[]>>((index, row) => {
  (index[row.skillId] ??= []).push(row);
  return index;
}, {});
