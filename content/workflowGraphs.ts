import archaeologist from "@/public/workflows/project-archaeologist.json";
import linkedin from "@/public/workflows/linkedin-automation-ai.json";
import jobs from "@/public/workflows/linkedin-job-finder.json";
import omniagent from "@/public/workflows/omniagent.json";

export type GraphNode = { name: string; kind: string; position: number[] };
export type GraphEdge = { from: string; to: string; channel: string; branch: number };
export type WorkflowGraph = { id: string; nodes: GraphNode[]; edges: GraphEdge[]; description?: string };
export type Decision = "Approve" | "Regenerate" | "Reject";

export const exportedGraphs: Record<string, WorkflowGraph> = {
  [archaeologist.id]: archaeologist,
  [linkedin.id]: linkedin,
  [jobs.id]: jobs,
  [omniagent.id]: omniagent,
};

export const omniSamples = [
  { label: "Sales", request: "Draft a follow-up for a B2B sales lead." },
  { label: "Marketing", request: "Outline a launch campaign for a new app." },
  { label: "Research", request: "Compare three approaches to document search." },
  { label: "Customer Support", request: "Draft a reply to a customer who cannot sign in." },
  { label: "Operations", request: "Create a checklist for onboarding a new teammate." },
  { label: "Analytics", request: "Suggest ways to analyze a drop in conversions." },
  { label: "Knowledge", request: "Explain the difference between embeddings and keywords." },
  { label: "Communication", request: "Write a short internal announcement." },
  { label: "Fallback", request: "Hello, what can you help me with?" },
] as const;

export function simulationOrder(graph: WorkflowGraph, decision: Decision, omniBranch = 0) {
  const main = graph.edges.filter((edge) => edge.channel === "main");
  const first = graph.nodes.find((node) => /trigger$/i.test(node.kind))?.name;
  if (!first) return [];
  const visited = new Set<string>();
  const traversed = new Set<GraphEdge>();
  const queue = [first];
  const events: (string | GraphEdge)[] = [];
  let polled = false;

  while (queue.length) {
    const name = queue.shift()!;
    if (visited.has(name)) continue;
    const incoming = main.filter((edge) => edge.to === name);
    if (graph.id === "project-archaeologist" && incoming.some((edge) => !traversed.has(edge))) continue;
    visited.add(name);
    for (const edge of graph.edges.filter((edge) => edge.channel !== "main" && edge.to === name)) {
      events.push(edge.from, edge);
    }
    events.push(name);
    let outgoing = main.filter((edge) => edge.from === name);
    if (graph.id === omniagent.id && name === "Route to Specialist Agent") {
      outgoing = outgoing.filter((edge) => edge.branch === omniBranch);
    }
    if (name === "Switch") outgoing = outgoing.filter((edge) => edge.branch === ["Approve", "Regenerate", "Reject"].indexOf(decision));
    if (graph.id === "linkedin-automation-ai" && name === "If") outgoing = outgoing.filter((edge) => edge.branch === 0);
    if (name === "Check Final Status") {
      outgoing = outgoing.filter((edge) => edge.branch === (polled ? 0 : 1));
      if (!polled) { visited.delete(name); visited.delete("Check Snapshot Status"); }
      polled = true;
    }
    outgoing.forEach((edge) => {
      events.push(edge);
      traversed.add(edge);
      queue.push(edge.to);
    });
  }
  return events;
}
