import { useEffect, useRef, useState } from "react";

type Line = {
  text: string;
  className?: string;
  delayBefore?: number;
};

type Scene = {
  command: string;
  lines: Line[];
};

const scenes: Scene[] = [
  {
    command: "/pre-pr-review",
    lines: [
      { text: "→ Reading CLAUDE.md and project conventions...", delayBefore: 350 },
      { text: "→ Scanning 8 changed files across 3 modules...", delayBefore: 450 },
      { text: "", delayBefore: 200 },
      { text: "Performance", className: "text-amber-400 font-semibold", delayBefore: 250 },
      { text: "  ⚠  DataGrid: onRowClick recreated each render", className: "text-amber-300/90" },
      { text: "  ⚠  ColumnDefs array not memoized — see grid best-practices", className: "text-amber-300/90" },
      { text: "", delayBefore: 200 },
      { text: "Accessibility", className: "text-emerald-400 font-semibold", delayBefore: 250 },
      { text: "  ✓ All interactive elements labeled", className: "text-emerald-300/90" },
      { text: "  ✓ Color contrast ≥ AA", className: "text-emerald-300/90" },
      { text: "", delayBefore: 200 },
      { text: "Coding Standards", className: "text-emerald-400 font-semibold", delayBefore: 250 },
      { text: "  ✓ All UI strings via Messages helper", className: "text-emerald-300/90" },
      { text: "  ✓ No inline styles, tokens only", className: "text-emerald-300/90" },
      { text: "", delayBefore: 200 },
      { text: "Recommendations (priority order)", className: "text-primary font-semibold", delayBefore: 300 },
      { text: "  1. [HIGH] Wrap onRowClick in useCallback", className: "text-foreground/80" },
      { text: "  2. [MED]  useMemo column definitions", className: "text-foreground/80" },
      { text: "", delayBefore: 200 },
      { text: "✓ Review complete in 12.4s", className: "text-emerald-400 font-semibold", delayBefore: 350 },
    ],
  },
  {
    command: "/ship",
    lines: [
      { text: "→ Running /pre-pr-review...", delayBefore: 350 },
      { text: "  ✓ All checks passed", className: "text-emerald-300/90", delayBefore: 700 },
      { text: "→ npm run typecheck...", delayBefore: 350 },
      { text: "  ✓ 0 errors", className: "text-emerald-300/90", delayBefore: 600 },
      { text: "→ npm run lint...", delayBefore: 300 },
      { text: "  ✓ Clean", className: "text-emerald-300/90", delayBefore: 500 },
      { text: "→ npm run build...", delayBefore: 300 },
      { text: "  ✓ Bundle 487 kB → 154 kB gzipped", className: "text-emerald-300/90", delayBefore: 700 },
      { text: "→ Capturing screenshots for PR description...", delayBefore: 400 },
      { text: "  ✓ 4 screenshots attached", className: "text-emerald-300/90", delayBefore: 500 },
      { text: "→ Reading AB#48217 from Azure DevOps MCP...", delayBefore: 400 },
      { text: "→ Drafting PR title + description...", delayBefore: 400 },
      { text: "", delayBefore: 200 },
      { text: "✓ PR #1247 opened against main", className: "text-emerald-400 font-semibold", delayBefore: 400 },
      { text: "  https://dev.azure.com/.../pullrequest/1247", className: "text-primary underline decoration-dotted" },
    ],
  },
];

const TYPE_SPEED = 38;
const LINE_DELAY = 90;
const HOLD_AFTER_SCENE = 2400;

const AnimatedTerminal = () => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [typedCommand, setTypedCommand] = useState("");
  const [linesRendered, setLinesRendered] = useState(0);
  const [phase, setPhase] = useState<"typing" | "running" | "hold">("typing");
  const scrollRef = useRef<HTMLDivElement>(null);
  const cancelledRef = useRef(false);

  useEffect(() => {
    cancelledRef.current = false;
    const scene = scenes[sceneIdx];

    const run = async () => {
      // Type command char-by-char
      setPhase("typing");
      setTypedCommand("");
      setLinesRendered(0);
      for (let i = 1; i <= scene.command.length; i++) {
        if (cancelledRef.current) return;
        await sleep(TYPE_SPEED);
        setTypedCommand(scene.command.slice(0, i));
      }
      await sleep(420);
      if (cancelledRef.current) return;

      // Stream output lines
      setPhase("running");
      for (let i = 0; i < scene.lines.length; i++) {
        if (cancelledRef.current) return;
        await sleep(scene.lines[i].delayBefore ?? LINE_DELAY);
        setLinesRendered(i + 1);
      }

      // Hold final state, then advance
      setPhase("hold");
      await sleep(HOLD_AFTER_SCENE);
      if (cancelledRef.current) return;
      setSceneIdx((idx) => (idx + 1) % scenes.length);
    };

    run();
    return () => {
      cancelledRef.current = true;
    };
  }, [sceneIdx]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [linesRendered, typedCommand]);

  const scene = scenes[sceneIdx];
  const visibleLines = scene.lines.slice(0, linesRendered);
  const showCaret = phase === "typing" || phase === "running";

  return (
    <div className="relative rounded-2xl overflow-hidden border border-border/50 card-gradient shadow-2xl">
      {/* Title bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/50 bg-secondary/40">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500/80" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <span className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <span className="text-xs font-mono text-muted-foreground">
          claude-code · ~/repos/cobra
        </span>
        <span className="w-12" />
      </div>

      {/* Terminal body */}
      <div
        ref={scrollRef}
        className="px-5 py-4 font-mono text-sm leading-relaxed h-[420px] overflow-hidden bg-[#0a0d12]/60"
      >
        <div className="text-muted-foreground mb-2">
          <span className="text-emerald-400">akshay</span>
          <span className="text-muted-foreground/60">@</span>
          <span className="text-primary">cobra</span>
          <span className="text-muted-foreground/60"> ~ </span>
          <span className="text-foreground/90">$</span>{" "}
          <span className="text-foreground">{typedCommand}</span>
          {phase === "typing" && (
            <span className="inline-block w-2 h-4 ml-0.5 bg-primary align-middle animate-pulse" />
          )}
        </div>

        {visibleLines.map((line, i) => (
          <div
            key={`${sceneIdx}-${i}`}
            className={`whitespace-pre ${line.className ?? "text-muted-foreground"}`}
          >
            {line.text || " "}
          </div>
        ))}

        {phase === "running" && showCaret && (
          <span className="inline-block w-2 h-4 mt-1 bg-primary/80 align-middle animate-pulse" />
        )}
      </div>

      {/* Scene indicator */}
      <div className="absolute top-2.5 right-4 flex gap-1.5">
        {scenes.map((_, i) => (
          <span
            key={i}
            className={`w-1.5 h-1.5 rounded-full transition-colors ${
              i === sceneIdx ? "bg-primary" : "bg-border"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

function sleep(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

export default AnimatedTerminal;
