"use client";

import { exportedGraphs, type WorkflowGraph } from "@/content/workflowGraphs";
import { ExportWorkflowGraph } from "./ExportWorkflowGraph";

const flows: Record<string, WorkflowGraph> = {
  makkmal: architecture("makkmal", [
    ["Storefront checkout", "diagram.ShoppingCartTrigger"], ["Flask API", "diagram.FlaskConical"],
    ["Payment processing", "diagram.CreditCard"], ["Fulfillment", "diagram.Package"], ["Notification", "diagram.Send"],
  ], "A successful checkout path through the payment and shipping integrations, with WhatsApp and transactional email representing order notifications."),
  "saarthi-ai": architecture("saarthi-ai", [
    ["Google Calendar", "diagram.CalendarDaysTrigger"], ["Workflow intake", "n8n-nodes-base.webhook"],
    ["AI agent", "@n8n/n8n-nodes-langchain.agent"], ["Meeting brief", "diagram.FileText"], ["Dashboard response", "diagram.Send"],
  ], "Meeting context feeds the briefing workflow. Gemini synthesizes research from Tavily and GNews. The Flask app calls a configured n8n webhook.", [
    ["Gemini", "@n8n/n8n-nodes-langchain.lmChatGoogleGemini", "ai_languageModel"],
    ["Tavily + GNews", "diagram.Search", "ai_tool"],
  ]),
  resumeai: architecture("resumeai", [
    ["Résumé upload", "diagram.UploadTrigger"], ["Text extraction", "diagram.FileText"],
    ["TF-IDF", "diagram.Sparkles"], ["Logistic Regression", "diagram.Sparkles"], ["Classification result", "diagram.FileText"],
  ], "Each run illustrates a single sample résumé passing through the classification pipeline."),
};

function architecture(id: string, stages: [string, string][], description: string, tools: [string, string, string][] = []): WorkflowGraph {
  return {
    id, description,
    nodes: [
      ...stages.map(([name, kind], index) => ({ name, kind, position: [index * 230, 0] })),
      ...tools.map(([name, kind], index) => ({ name, kind, position: [380 + index * 170, 165] })),
    ],
    edges: [
      ...stages.slice(1).map(([to], index) => ({ from: stages[index][0], to, branch: 0, channel: "main" })),
      ...tools.map(([from, , channel]) => ({ from, to: stages[2][0], branch: 0, channel })),
    ],
  };
}

export const workflowProjects = [
  { id: "project-archaeologist", label: "Project Archaeologist", repo: "project-archaeologist-n8n" },
  { id: "linkedin-automation-ai", label: "LinkedIn Automation AI", repo: "Linkedin-Automation-AI" },
  { id: "linkedin-job-finder", label: "LinkedIn Job Finder", repo: "LinkedIn-Job-Finder-Automation" },
  { id: "saarthi-ai", label: "Saarthi AI", repo: "Saarthi-AI" },
  { id: "omniagent", label: "OmniAgent", repo: null },
] as const;

export const selectWorkflowEvent = "portfolio:select-workflow";

export function ProjectWorkflow({ projectId }: { projectId: string }) {
  const graph = Object.hasOwn(exportedGraphs, projectId) ? exportedGraphs[projectId] :
    Object.hasOwn(flows, projectId) ? flows[projectId] : undefined;
  const repo = workflowProjects.find((project) => project.id === projectId)?.repo;
  return graph ? <ExportWorkflowGraph key={projectId} graph={graph} source={repo ? "https://github.com/gallajagadeesh17/" + repo : undefined} /> : null;
}
