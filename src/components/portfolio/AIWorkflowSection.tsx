import { motion } from "framer-motion";
import {
  Bot,
  CheckCircle2,
  FileCode2,
  GitPullRequest,
  Plug,
  Rocket,
  Sparkles,
  Terminal,
} from "lucide-react";
import AnimatedNumber from "./AnimatedNumber";
import AnimatedTerminal from "./AnimatedTerminal";
import WorkflowArchitecture from "./WorkflowArchitecture";

const skillCards = [
  {
    icon: Sparkles,
    name: "plan-feature",
    type: "Skill",
    description:
      "Generates a structured plan doc for any new component or feature before code is written.",
  },
  {
    icon: FileCode2,
    name: "base-component",
    type: "Skill",
    description:
      "9-step pipeline that auto-fires when scaffolding a new base component — naming, props, tests, stories.",
  },
  {
    icon: CheckCircle2,
    name: "/pre-pr-review",
    type: "Slash Command",
    description:
      "Automated PR review against perf, a11y, and coding-standard checks. Returns a prioritized fix list.",
  },
  {
    icon: Rocket,
    name: "/ship",
    type: "Slash Command",
    description:
      "Full ship workflow: pre-PR review, build verification, screenshot capture, structured PR description.",
  },
  {
    icon: Plug,
    name: "Azure DevOps MCP",
    type: "Integration",
    description:
      "Reads work items (AB#…) directly so generated UI is anchored to ticket acceptance criteria.",
  },
  {
    icon: Plug,
    name: "Figma MCP",
    type: "Integration",
    description:
      "Pulls design context, variables, and screenshots — eliminating design-to-engineering handoff drift.",
  },
];

type Metric =
  | { label: string; kind: "number"; value: number; prefix?: string; suffix?: string; decimals?: number }
  | { label: string; kind: "text"; text: string };

const metrics: Metric[] = [
  { label: "Faster UI delivery", kind: "number", value: 3, prefix: "~", suffix: "×" },
  { label: "Custom skills + agents", kind: "number", value: 10, suffix: "+" },
  { label: "Slash commands", kind: "text", text: "/pre-pr-review · /ship" },
];

const claudeMdSnippet = `# Cobra · Frontend Conventions

## §1 Pre-flight Checklist
1. Does a skill match this request?
   → invoke /plan-feature for new components
2. Does an existing utility already solve this?
   → grep src/components, src/hooks first
3. Which MCP server covers this?
   → Figma for designs, ADO for tickets
4. What's the simplest thing that works?

## §4 React Re-render Discipline
- React.memo on memoized list items
- useCallback on handlers passed to memoized children
- Split context by update frequency
- Never use array index as key for reorderable lists

## §5 Quality Defaults
- No hardcoded UI strings → src/lib/messages.ts
- No comments explaining WHAT (only non-obvious WHY)
- Boundary-only validation`;

const AIWorkflowSection = () => {
  return (
    <section
      id="workflow"
      className="py-24 lg:py-32 relative bg-secondary/20 overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="mb-16 text-center">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs tracking-wider uppercase mb-5">
              <Bot className="w-3.5 h-3.5" />
              AI-Augmented Engineering
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              How I Ship UI{" "}
              <span className="text-gradient">~3× Faster</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              On Deltek Cobra I architected a Claude Code workflow that turns
              the team's standards into executable tooling — custom skills,
              agents, MCP integrations, and slash commands that ship UI faster
              while raising the quality floor for everyone.
            </p>
          </div>

          {/* Metric strip */}
          <div className="grid sm:grid-cols-3 gap-4 mb-14">
            {metrics.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="card-gradient rounded-2xl border border-border/50 p-5 text-center"
              >
                <div className="text-2xl lg:text-3xl font-bold text-gradient mb-1">
                  {m.kind === "number" ? (
                    <AnimatedNumber
                      value={m.value}
                      prefix={m.prefix}
                      suffix={m.suffix}
                      decimals={m.decimals}
                    />
                  ) : (
                    m.text
                  )}
                </div>
                <div className="text-sm text-muted-foreground">{m.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Architecture diagram */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card-gradient rounded-3xl border border-border/50 p-6 lg:p-8 mb-12"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-primary font-mono text-xs tracking-wider uppercase">
                The Architecture
              </span>
            </div>
            <h3 className="text-xl lg:text-2xl font-semibold mb-6">
              Source-of-truth in. Production PR out.
            </h3>
            <WorkflowArchitecture />
            <p className="text-sm text-muted-foreground mt-6 max-w-2xl">
              Designs and tickets feed Claude Code as live context via MCP. The
              project's <code className="text-primary">CLAUDE.md</code>, custom
              skills, and agents shape every output. Slash commands codify the
              quality bar so shipping is one command, not a checklist.
            </p>
          </motion.div>

          {/* Terminal + CLAUDE.md side-by-side */}
          <div className="grid lg:grid-cols-[1.15fr_1fr] gap-6 lg:gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-2 mb-3">
                <Terminal className="w-4 h-4 text-primary" />
                <span className="text-primary font-mono text-xs tracking-wider uppercase">
                  Live Playback
                </span>
              </div>
              <h3 className="text-xl lg:text-2xl font-semibold mb-4">
                Slash commands in action
              </h3>
              <AnimatedTerminal />
              <p className="text-sm text-muted-foreground mt-4">
                Cycles through{" "}
                <code className="text-primary">/pre-pr-review</code> and{" "}
                <code className="text-primary">/ship</code>. Output shown is
                representative.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-2 mb-3">
                <FileCode2 className="w-4 h-4 text-primary" />
                <span className="text-primary font-mono text-xs tracking-wider uppercase">
                  CLAUDE.md
                </span>
              </div>
              <h3 className="text-xl lg:text-2xl font-semibold mb-4">
                The team's standards, executable
              </h3>
              <div className="rounded-2xl overflow-hidden border border-border/50 card-gradient shadow-2xl">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/50 bg-secondary/40">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">
                    CLAUDE.md
                  </span>
                  <span className="w-12" />
                </div>
                <pre className="px-5 py-4 font-mono text-xs leading-relaxed text-muted-foreground bg-[#0a0d12]/60 h-[420px] overflow-auto whitespace-pre">
                  {claudeMdSnippet}
                </pre>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                The same conventions a senior reviewer would enforce — encoded
                once, applied to every change.
              </p>
            </motion.div>
          </div>

          {/* Skills / commands grid */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-primary font-mono text-xs tracking-wider uppercase">
                The Library
              </span>
            </div>
            <h3 className="text-xl lg:text-2xl font-semibold mb-6">
              Custom skills, agents & commands
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 perspective-1000">
              {skillCards.map((card, i) => (
                <motion.div
                  key={card.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  className="tilt-card relative card-gradient p-5 rounded-2xl border border-border/50 hover:border-primary/40 transition-all duration-300 overflow-hidden"
                >
                  <span className="tilt-shine" />
                  <div className="relative flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <card.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground border border-border/60 rounded px-1.5 py-0.5">
                      {card.type}
                    </span>
                  </div>
                  <h4 className="relative font-mono text-base font-semibold mb-1.5 text-foreground">
                    {card.name}
                  </h4>
                  <p className="relative text-sm text-muted-foreground leading-relaxed">
                    {card.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AIWorkflowSection;
