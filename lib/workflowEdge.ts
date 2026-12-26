export type WorkflowEdgeState = "waiting" | "running" | "completed" | "failed" | "skipped";

export function workflowEdgeState({
  traversed, sourceDone, targetDone, running, finished, failed,
}: {
  traversed: boolean;
  sourceDone: boolean;
  targetDone: boolean;
  running: boolean;
  finished: boolean;
  failed?: boolean;
}): WorkflowEdgeState {
  if (failed) return "failed";
  if (running) return "running";
  if (traversed && sourceDone && targetDone) return "completed";
  return finished ? "skipped" : "waiting";
}
