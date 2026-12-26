const nodes = {
  chatTrigger: ["chat-trigger", "currentColor"],
  manualTrigger: ["manual-trigger", "currentColor"],
  formTrigger: ["form-trigger", "#008c83"],
  webhook: ["webhook", "#c13a89"],
  respondToWebhook: ["respond-to-webhook", "#c13a89"],
  agent: ["ai-agent", "currentColor"],
  chainLlm: ["basic-llm-chain", "currentColor"],
  memoryBufferWindow: ["simple-memory", "currentColor"],
  httpRequest: ["http-request", "#5273e0"],
  code: ["code", "#d98500"],
  set: ["edit-fields", "#5273e0"],
  switch: ["switch", "#438ce6"],
  if: ["if", "#32954f"],
  wait: ["wait", "#d32c63"],
  filter: ["filter", "#438ce6"],
  merge: ["merge", "#1688b8"],
  gmail: ["gmail"],
  linkedIn: ["linkedin"],
  googleSheets: ["google-sheets"],
  lmChatGoogleGemini: ["gemini"],
} satisfies Record<string, [string, string?]>;

export function n8nNodeIcon(kind: string) {
  if (!kind.startsWith("n8n-") && !kind.startsWith("@n8n/")) return;
  const key = kind.split(".").pop() as keyof typeof nodes;
  const icon = nodes[key];
  if (!icon) return;
  const [file, color] = icon;
  return { url: "/icons/n8n/" + file + ".svg", color };
}
