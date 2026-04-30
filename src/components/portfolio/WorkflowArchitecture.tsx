import { motion } from "framer-motion";
import { Bot, FileCode2, GitPullRequest } from "lucide-react";
import { SiFigma } from "react-icons/si";

type Node = {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  Icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
};

const nodes: Node[] = [
  { id: "figma", label: "Figma MCP", sub: "Design specs", x: 20, y: 70, Icon: SiFigma, color: "#F24E1E" },
  { id: "ado", label: "Azure DevOps MCP", sub: "Tickets · AB#…", x: 20, y: 200, Icon: GitPullRequest, color: "#0078D4" },
  { id: "claude", label: "Claude Code", sub: "CLAUDE.md · skills · agents", x: 380, y: 135, Icon: Bot, color: "#facc15" },
  { id: "pr", label: "Production PR", sub: "/pre-pr-review · /ship", x: 740, y: 135, Icon: FileCode2, color: "#10B981" },
];

const edges: { from: string; to: string }[] = [
  { from: "figma", to: "claude" },
  { from: "ado", to: "claude" },
  { from: "claude", to: "pr" },
];

const VIEW_W = 1020;
const VIEW_H = 320;
const NODE_W = 260;
const NODE_H = 80;

const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));

const WorkflowArchitecture = () => {
  return (
    <div className="relative w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="w-full h-auto min-w-[760px]"
        role="img"
        aria-label="AI-augmented engineering workflow: Figma and Azure DevOps MCPs feed Claude Code, which produces production PRs via slash commands"
      >
        <defs>
          <linearGradient id="edge-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.15" />
            <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.6" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.15" />
          </linearGradient>
          <radialGradient id="node-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.25" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Edges */}
        {edges.map((edge, i) => {
          const from = nodeMap[edge.from];
          const to = nodeMap[edge.to];
          const x1 = from.x + NODE_W;
          const y1 = from.y + NODE_H / 2;
          const x2 = to.x;
          const y2 = to.y + NODE_H / 2;
          const midX = (x1 + x2) / 2;
          const path = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
          return (
            <g key={`edge-${i}`}>
              <path
                d={path}
                fill="none"
                stroke="url(#edge-gradient)"
                strokeWidth="1.5"
                strokeDasharray="4 6"
              />
              {/* Flowing particle */}
              <motion.circle
                r="4"
                fill="hsl(var(--primary))"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  delay: i * 0.6,
                  ease: "easeInOut",
                }}
              >
                <animateMotion
                  dur="2.4s"
                  repeatCount="indefinite"
                  begin={`${i * 0.6}s`}
                  path={path}
                />
              </motion.circle>
            </g>
          );
        })}

        {/* Nodes */}
        {nodes.map((n, i) => (
          <motion.g
            key={n.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.5 }}
          >
            {/* Glow */}
            <circle
              cx={n.x + NODE_W / 2}
              cy={n.y + NODE_H / 2}
              r="80"
              fill="url(#node-glow)"
            />
            {/* Card */}
            <rect
              x={n.x}
              y={n.y}
              width={NODE_W}
              height={NODE_H}
              rx="14"
              fill="hsl(var(--card))"
              stroke="hsl(var(--border))"
              strokeWidth="1"
            />
            {/* Icon background */}
            <rect
              x={n.x + 14}
              y={n.y + 16}
              width="48"
              height="48"
              rx="12"
              fill={`${n.color}1f`}
              stroke={`${n.color}66`}
              strokeWidth="1"
            />
            {/* Lucide/Si icon embedded as foreignObject so the same React component renders inside SVG */}
            <foreignObject x={n.x + 14} y={n.y + 16} width="48" height="48">
              <div
                style={{
                  width: 48,
                  height: 48,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <n.Icon className="w-6 h-6" style={{ color: n.color }} />
              </div>
            </foreignObject>
            {/* Label */}
            <text
              x={n.x + 76}
              y={n.y + 34}
              fill="hsl(var(--foreground))"
              fontSize="15"
              fontWeight="600"
              fontFamily="Inter, system-ui, sans-serif"
            >
              {n.label}
            </text>
            {n.sub && (
              <text
                x={n.x + 76}
                y={n.y + 54}
                fill="hsl(var(--muted-foreground))"
                fontSize="11.5"
                fontFamily="Inter, system-ui, sans-serif"
              >
                {n.sub}
              </text>
            )}
          </motion.g>
        ))}
      </svg>
    </div>
  );
};

export default WorkflowArchitecture;
