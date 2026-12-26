"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Bot, CalendarDays, Check, Code2, CreditCard, Database, FileText, FlaskConical, GitBranch, Globe, Mail, Package, Search, Send, ShoppingCart, Sparkles, Timer, Upload, Zap } from "lucide-react";
import { type Decision, type WorkflowGraph, omniSamples, simulationOrder } from "@/content/workflowGraphs";
import { getGSAP, prefersReducedMotion } from "@/lib/gsap";
import { workflowEdgeState } from "@/lib/workflowEdge";
import { n8nNodeIcon } from "@/content/n8nNodeIcons";

const decisions: Decision[] = ["Approve", "Regenerate", "Reject"];
const control = "min-h-11 rounded-md border hairline bg-page px-3 text-sm";
const schematicIcons = { CalendarDays, CreditCard, FileText, FlaskConical, Package, Search, Send, ShoppingCart, Sparkles, Upload };

function nodePresentation(kind: string) {
  const symbol = schematicIcons[kind.replace(/^diagram\./, "").replace(/Trigger$/, "") as keyof typeof schematicIcons];
  if (symbol) return { Icon: symbol, purpose: "Represents a stage in the documented project architecture." };
  if (/trigger/i.test(kind)) return { Icon: Zap, purpose: "Starts the workflow with a sample input." };
  if (/gmail/i.test(kind)) return { Icon: Mail, purpose: "Represents the email approval or notification step." };
  if (/agent|model|gemini/i.test(kind)) return { Icon: Bot, purpose: "Processes evidence or drafts content with the workflow’s AI configuration." };
  if (/switch|\.if|merge|filter/i.test(kind)) return { Icon: GitBranch, purpose: "Routes, combines, or filters workflow items." };
  if (/wait/i.test(kind)) return { Icon: Timer, purpose: "Waits before the next check or response." };
  if (/sheet|memory/i.test(kind)) return { Icon: Database, purpose: "Supplies memory or stores the selected output." };
  if (/request|linkedin/i.test(kind)) return { Icon: Globe, purpose: "Represents an external service interaction." };
  return { Icon: Code2, purpose: "Transforms data for the next step." };
}

export function ExportWorkflowGraph({ graph, source }: { graph: WorkflowGraph; source?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const sequence = useRef<ReturnType<ReturnType<typeof getGSAP>["gsap"]["timeline"]> | null>(null);
  const autoRan = useRef(false);
  const [decision, setDecision] = useState<Decision>("Approve");
  const [sample, setSample] = useState(0);
  const isOmni = graph.id === "omniagent";
  const [mode, setMode] = useState("Ready");
  const [active, setActive] = useState("");
  const [done, setDone] = useState<Set<string>>(new Set());
  const [visitedEdges, setVisitedEdges] = useState<Set<number>>(new Set());
  const [activeEdge, setActiveEdge] = useState(-1);
  const [selected, setSelected] = useState(graph.nodes[0]);
  const [fit, setFit] = useState(1);
  const [zoom, setZoom] = useState<number | null>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  const touches = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ distance: number; scale: number } | null>(null);

  useEffect(() => {
    const synchronize = () => {
      setFullscreen(document.fullscreenElement === root.current);
      setZoom(null);
      viewport.current?.scrollTo(0, 0);
    };
    document.addEventListener("fullscreenchange", synchronize);
    return () => document.removeEventListener("fullscreenchange", synchronize);
  }, []);

  const layout = useMemo(() => {
    const minX = Math.min(...graph.nodes.map((node) => node.position[0]));
    const minY = Math.min(...graph.nodes.map((node) => node.position[1]));
    const positions = new Map(graph.nodes.map((node) => [node.name, { x: 112 + (node.position[0] - minX) * .68, y: 108 + (node.position[1] - minY) * .8, radius: /\.agent$/i.test(node.kind) ? 44 : 28 }]));
    const bottom = Math.max(...[...positions.values()].map((p) => p.y));
    return { positions, width: Math.max(...[...positions.values()].map((p) => p.x)) + 112, bottom, height: bottom + 130 };
  }, [graph]);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const resize = new ResizeObserver(() => {
      if (element.clientWidth > 4 && element.clientHeight > 4) {
        setFit(Math.min(1, (element.clientWidth - 4) / layout.width, (element.clientHeight - 4) / layout.height));
      }
    });
    resize.observe(element);
    return () => resize.disconnect();
  }, [layout.width, layout.height]);

  const reset = useCallback(() => {
    sequence.current?.revert();
    sequence.current = null;
    setDone(new Set());
    setVisitedEdges(new Set());
    setActiveEdge(-1);
    setActive("");
    setMode("Ready");
  }, []);

  const execute = useCallback((choice: Decision, branch = 0) => {
    const element = root.current;
    if (!element) return;
    autoRan.current = true;
    reset();
    const steps = simulationOrder(graph, choice, branch);
    if (prefersReducedMotion()) {
      setDone(new Set(steps.filter((item): item is string => typeof item === "string")));
      setVisitedEdges(new Set(steps.flatMap((item) => typeof item === "string" ? [] : [graph.edges.indexOf(item)])));
      setMode("Completed");
      return;
    }
    setMode("Running");
    const { gsap } = getGSAP();
    const tl = gsap.timeline({ onComplete: () => { setMode("Completed"); setActive(""); } });
    sequence.current = tl;
    const wires = element.querySelectorAll<SVGPathElement>("[data-graph-edge]");
    const particle = element.querySelector<SVGCircleElement>("[data-graph-particle]");
    steps.forEach((step, index) => {
      const at = index * .23;
      if (typeof step === "string") {
        tl.call(() => setActive(step), [], at);
        tl.call(() => setDone((previous) => new Set(previous).add(step)), [], at + .20);
        return;
      }
      const edgeIndex = graph.edges.indexOf(step);
      const wire = wires[edgeIndex];
      if (!wire || !particle) return;
      const distance = { value: 0 };
      const length = wire.getTotalLength();
      tl.call(() => setActiveEdge(edgeIndex), [], at);
      tl.fromTo(wire, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .21, immediateRender: false }, at);
      tl.set(particle, { opacity: 1 }, at).to(distance, {
        value: length, duration: .21, ease: "none", onUpdate: () => {
          const point = wire.getPointAtLength(distance.value);
          particle.setAttribute("cx", String(point.x));
          particle.setAttribute("cy", String(point.y));
        },
      }, at).set(particle, { opacity: 0 }, at + .21);
      tl.call(() => { setActiveEdge(-1); setVisitedEdges((previous) => new Set(previous).add(edgeIndex)); }, [], at + .21);
    });
  }, [graph, reset]);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const { ScrollTrigger, gsap } = getGSAP();
    const scope = gsap.context(() => {
      ScrollTrigger.create({
        trigger: viewport.current ?? element, start: "top 88%", once: true,
        onEnter: () => {
          if (!prefersReducedMotion()) {
            gsap.fromTo(viewport.current, { clipPath: "inset(0 0 14% 0)" }, { clipPath: "inset(0)", duration: .48, clearProps: "clipPath" });
            gsap.fromTo("[data-export-node]", { opacity: .65, y: 9 }, { opacity: 1, y: 0, stagger: { amount: .4 }, duration: .34 });
          }
          if (!autoRan.current) execute("Approve");
        },
      });
    }, element);
    return () => {
      scope.revert();
      sequence.current?.revert();
      sequence.current = null;
      autoRan.current = false;
    };
  }, [execute]);

  const scale = zoom ?? fit;
  const resetView = () => { setZoom(null); viewport.current?.scrollTo(0, 0); };
  const changeZoom = (value: number) => setZoom(Math.max(fit, Math.min(2, value)));
  const finishPan = (id: number) => {
    touches.current.delete(id);
    pinch.current = null;
    drag.current = null;
  };
  return (
    <div ref={root} className="graph-fullscreen my-6 min-w-0 rounded-xl border hairline bg-surface p-3 sm:p-5">
      <p className="eyebrow accent-text">{graph.description ? "Architecture diagram" : isOmni ? "n8n export" : "Repository workflow"} · Local simulation</p>
      {isOmni && <div className="mt-4">
        <h3 className="text-xl font-semibold">OmniAgent — Universal Multi-Agent Chat (Readable Responses)</h3>
        <label htmlFor="omniagent-sample" className="mt-3 block text-sm font-semibold">Sample request</label>
        <select id="omniagent-sample" className={control + " mt-1 w-full max-w-xl"} value={sample} onChange={(event) => {
          const branch = Number(event.target.value);
          setSample(branch);
          execute(decision, branch);
        }}>
          {omniSamples.map(({ label, request }, branch) => <option key={label} value={branch}>{label} · {request}</option>)}
        </select>
        <p className="mt-2 text-sm text-muted">Sample requests use preset routes. Gemini and Gmail steps run as visual simulations.</p>
        {sample === 8 && <p className="mt-2 text-sm text-muted">The exported fallback ends at General Assistant.</p>}
      </div>}
      <div className="my-4 flex flex-wrap items-center gap-2">
        <button className={"brand-button " + control} onClick={() => execute(decision, sample)}>Execute</button>
        <button className={control} onClick={() => execute(decision, sample)}>Replay</button>
        <button className={control} disabled={!["Running", "Paused"].includes(mode)} onClick={() => {
          if (mode === "Paused") { sequence.current?.resume(); setMode("Running"); }
          else { sequence.current?.pause(); setMode("Paused"); }
        }}>{mode === "Paused" ? "Resume" : "Pause"}</button>
        <button className={control} onClick={reset}>Reset</button>
        <button className={control} onClick={resetView}>Fit to canvas</button>
        <button className={control} onClick={resetView}>Reset view</button>
        <button className={control} aria-label="Zoom out" onClick={() => changeZoom(scale / 1.35)}>−</button>
        <button className={control} aria-label="Zoom in" onClick={() => changeZoom(scale * 1.35)}>+</button>
        <span className="text-sm tabular-nums text-muted">{Math.round(scale * 100)}%</span>
        <button className={control} onClick={() => {
          const change = document.fullscreenElement === root.current ? document.exitFullscreen() : root.current?.requestFullscreen?.();
          void change?.catch(() => setZoom(fit));
        }}>{fullscreen ? "Exit fullscreen" : "Fullscreen"}</button>
      </div>
      {graph.id === "linkedin-automation-ai" && <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="Simulated approval decision">
        {decisions.map((choice) => <button key={choice} aria-pressed={decision === choice} className={control + (choice === decision ? " brand-button" : "")} onClick={() => { setDecision(choice); execute(choice); }}>{choice}</button>)}
      </div>}
      <div ref={viewport} tabIndex={0} aria-label="Workflow canvas, scroll or drag to pan" data-lenis-prevent className="workflow-canvas graph-viewport relative max-w-full overflow-auto rounded-lg border hairline" data-compact={Boolean(graph.description)}
        onPointerDown={(event) => {
          const el = event.currentTarget;
          if (event.pointerType === "touch" && fullscreen) {
            touches.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
            if (touches.current.size === 2) {
              const [a, b] = [...touches.current.values()];
              pinch.current = { scale, distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)) };
            }
          }
          if ((event.target as HTMLElement).closest("button") || event.button !== 0 || (event.pointerType === "touch" && !fullscreen)) return;
          el.setPointerCapture(event.pointerId);
          drag.current = { x: event.clientX, y: event.clientY, left: el.scrollLeft, top: el.scrollTop };
        }}
        onPointerMove={(event) => {
          if (touches.current.has(event.pointerId)) touches.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
          if (pinch.current && touches.current.size === 2) {
            const [a, b] = [...touches.current.values()];
            changeZoom(pinch.current.scale * Math.hypot(a.x - b.x, a.y - b.y) / pinch.current.distance);
          } else if (drag.current) {
            const { x, y, left, top } = drag.current;
            event.currentTarget.scrollTo(left + x - event.clientX, top + y - event.clientY);
          }
        }}
        onPointerUp={(event) => finishPan(event.pointerId)} onPointerCancel={(event) => finishPan(event.pointerId)} onLostPointerCapture={(event) => finishPan(event.pointerId)}>
        <div className="relative mx-auto overflow-hidden" style={{ width: layout.width * scale, height: layout.height * scale }}>
          <div className="absolute origin-top-left" style={{ width: layout.width, height: layout.height, transform: `scale(${scale})` }}>
            <svg aria-hidden="true" className="pointer-events-none absolute inset-0 accent-text" width={layout.width} height={layout.height}>
              {graph.edges.map((edge, index) => {
                const from = layout.positions.get(edge.from)!;
                const to = layout.positions.get(edge.to)!;
                const x = from.x + from.radius, target = to.x - to.radius;
                const bend = Math.max(20, Math.abs(target - x) * .36);
                const returning = edge.channel === "main" && to.x < from.x;
                const model = edge.channel !== "main";
                const lane = layout.bottom + 100;
                const d = returning
                  ? `M ${x} ${from.y} C ${x + 48} ${from.y}, ${x + 44} ${lane}, ${x} ${lane} H ${target} C ${target - 44} ${lane}, ${target - 48} ${to.y}, ${target} ${to.y}`
                  : model
                    ? `M ${from.x} ${from.y - 28} C ${from.x} ${from.y - 70}, ${to.x} ${to.y + 70}, ${to.x} ${to.y + 28}`
                    : `M ${x} ${from.y} C ${x + bend} ${from.y}, ${target - bend} ${to.y}, ${target} ${to.y}`;
                const state = workflowEdgeState({
                  traversed: visitedEdges.has(index), sourceDone: done.has(edge.from), targetDone: done.has(edge.to),
                  running: activeEdge === index, finished: mode === "Completed",
                });
                const label = isOmni && edge.from === "Route to Specialist Agent" ? omniSamples[edge.branch]?.label :
                  edge.from === "Switch" ? decisions[edge.branch] :
                  edge.from === "Check Final Status" ? (edge.branch === 0 ? "Ready" : "Pending") :
                  edge.from === "Wait 1 minute" ? "Check again" :
                  edge.from === "If" ? (edge.branch === 0 ? "True" : "False") : undefined;
                const labelY = returning ? lane - 7 : (from.y + to.y) / 2 - 9;
                return <g key={index} data-edge-state={state}>
                  <path className="workflow-edge-base" d={d} fill="none" strokeDasharray={model && state !== "completed" ? "5 5" : undefined} />
                  <path className="workflow-edge-trace" data-graph-edge d={d} pathLength="1" strokeDasharray="1" strokeDashoffset="1" fill="none" />
                  {!model && (label || state === "completed") && <text x={(x + target) / 2} y={labelY} textAnchor="middle" className="fill-current text-muted" fontSize="11">{[label, state === "completed" && "1 item"].filter(Boolean).join(" · ")}</text>}
                </g>;
              })}
              <circle className="workflow-edge-particle" data-graph-particle r="4" opacity="0" />
            </svg>
            {graph.nodes.map((node) => {
              const { Icon } = nodePresentation(node.kind);
              const officialIcon = n8nNodeIcon(node.kind);
              const position = layout.positions.get(node.name)!;
              return <div key={node.name} data-export-node className="absolute w-32 text-center" style={{ left: position.x - 64, top: position.y - 28 }}>
                <button aria-label={node.name} aria-pressed={selected.name === node.name} onClick={() => setSelected(node)} data-trigger={/trigger|memory|lmChat/i.test(node.kind)} data-state={active === node.name ? "running" : done.has(node.name) ? "completed" : "waiting"} className="project-node mx-auto" style={{ width: position.radius * 2 }}>
                  <span aria-hidden="true" className="absolute -left-1 h-2 w-2 rounded-full border border-current bg-page" />
                  {officialIcon ? <span aria-hidden="true" className="block h-6 w-6 shrink-0" style={officialIcon.color
                    ? { backgroundColor: officialIcon.color, mask: `url(${officialIcon.url}) center / contain no-repeat` }
                    : { background: `url(${officialIcon.url}) center / contain no-repeat` }} /> : <Icon aria-hidden="true" size={22} />}
                  <span aria-hidden="true" className="absolute -right-1 h-2 w-2 rounded-full border border-current bg-page" />
                  {graph.edges.some((edge) => edge.channel !== "main" && edge.from === node.name) && <span aria-hidden="true" className="absolute -top-1 h-2 w-2 rounded-full border border-current bg-page" />}
                  {graph.edges.some((edge) => edge.channel !== "main" && edge.to === node.name) && <span aria-hidden="true" className="absolute -bottom-1 h-2 w-2 rounded-full border border-current bg-page" />}
                  {done.has(node.name) && <Check aria-hidden="true" size={13} className="workflow-complete absolute right-1 top-1" />}
                </button>
                <span className="mt-1 block text-xs font-semibold leading-tight">{node.name}</span>
                <span className="mt-0.5 block text-[9px] leading-tight text-muted">{node.kind.split(".").pop()?.replace(/([a-z])([A-Z])/g, "$1 $2")}</span>
              </div>;
            })}
          </div>
        </div>
      </div>
      <details className="mt-3 text-xs text-muted">
        <summary className="inline-flex min-h-11 cursor-pointer items-center">Minimap</summary>
        <svg role="img" aria-label="Overview of workflow nodes and routes" viewBox={`0 0 ${layout.width} ${layout.height}`} className="block h-28 w-48 max-w-full rounded-md border hairline bg-page">
          {graph.edges.map((edge, index) => {
            const a = layout.positions.get(edge.from)!;
            const b = layout.positions.get(edge.to)!;
            return <line key={index} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="currentColor" strokeWidth={5} />;
          })}
          {[...layout.positions].map(([name, point]) => <circle key={name} cx={point.x} cy={point.y} r={18} fill={done.has(name) ? "#16a34a" : "currentColor"} />)}
        </svg>
      </details>
      <p role="status" className="mt-3 text-sm text-muted">{mode}{active && " · " + active}{mode === "Completed" && " · " + done.size + " nodes completed"}</p>
      <div className="mt-4 border-t hairline pt-4">
        <p className="font-semibold">{selected.name}</p>
        <p className="text-sm text-muted">{nodePresentation(selected.kind).purpose} <code className="break-all">{selected.kind}</code></p>
        <div className="mt-2 flex flex-wrap gap-4 text-sm accent-text">
          {source && <a className="inline-flex min-h-11 items-center underline" href={source} target="_blank" rel="noreferrer">View source repository</a>}
          {!graph.description && <a className="inline-flex min-h-11 items-center underline" href={`/workflows/${graph.id}.json`} target="_blank" rel="noreferrer">View sanitized graph export</a>}
        </div>
        {graph.description && <p className="text-sm text-muted">{graph.description}</p>}
      </div>
    </div>
  );
}
