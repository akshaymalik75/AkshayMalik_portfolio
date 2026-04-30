import { motion } from "framer-motion";
import { Database, Lock, Shield, Sparkles } from "lucide-react";
import ProjectCard from "./ProjectCard";
import type { Project } from "./ProjectCard";

const projects: Project[] = [
  {
    title: "Deltek Cobra",
    subtitle: "Enterprise Project Cost & Earned-Value Platform",
    description:
      "Project cost and earned-value management used in enterprise project controls. I lead UI development and pioneered the team's AI-augmented engineering workflow.",
    problem:
      "Frontend delivery on a regulated, complex enterprise product was bottlenecked by handoffs between design, PM, and engineering — and by inconsistent application of internal standards across the team.",
    solution:
      "Architected a Claude Code workflow with custom skills, agents, and a project CLAUDE.md that encodes Cobra's architecture, design system, and quality bar. Wired Azure DevOps and Figma MCP servers so the AI reads tickets and design specs as the source of truth, and codified the quality bar as /pre-pr-review and /ship slash commands.",
    techStack: [
      "React",
      "TypeScript",
      "Claude Code",
      "MCP",
      "Azure DevOps",
      "Figma",
    ],
    impact: [
      "~3× faster UI delivery vs. baseline",
      "Custom skills + agents library",
      "ADO + Figma MCP integrations",
      "/pre-pr-review and /ship slash commands",
    ],
    icon: Sparkles,
    gradient: "from-amber-500/20 to-yellow-500/20",
    badge: "Current",
  },
  {
    title: "CollectLogic FinTech",
    subtitle: "Enterprise Debt-Collection & FinTech Operations",
    description:
      "An enterprise debt-collection and FinTech operations SaaS handling sensitive payment data, transaction workflows, and financial dashboards.",
    problem:
      "The existing frontend couldn't scale with growing data volumes, table components couldn't handle 10k+ rows, and inconsistent component architecture slowed feature delivery.",
    solution:
      "Designed a reusable React + TypeScript component system, drove an app-wide migration from Fluent UI to ag-Grid across ~90–95 tables, built end-to-end payment workflows, and established server-side pagination patterns. Led a team of 8–10 engineers through the rollout.",
    techStack: [
      "React",
      "TypeScript",
      "ag-Grid",
      "RTK Query",
      "Redux Toolkit",
      "Tailwind",
    ],
    impact: [
      "60–70% UI code duplication reduction",
      "10k+ row dataset handling",
      "~90–95 tables migrated to ag-Grid",
      "End-to-end payment workflows shipped",
    ],
    icon: Shield,
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
  {
    title: "DeviceThread IoT",
    subtitle: "Smart Property Operations SaaS",
    description:
      "Enterprise IoT platform deployed across 8–10 hotels, controlling smart locks, Smart TVs, and in-room devices integrated with hotel reservation systems.",
    problem:
      "Legacy codebase with fragmented architecture, duplicated logic, and poor maintainability slowed development and made onboarding painful.",
    solution:
      "Led a complete frontend redesign — replaced fragmented code with reusable components, custom hooks, and shared utilities. Built UI workflows for automated smart-lock provisioning, Smart TV setup, and smart-remote configuration driven by reservation events.",
    techStack: ["React", "TypeScript", "Custom Hooks", "Material UI", "REST APIs"],
    impact: [
      "~60% codebase reduction",
      "Automated smart-lock provisioning",
      "Eliminated load-time UI glitches",
      "Faster engineer onboarding",
    ],
    icon: Lock,
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "Hartford Claims",
    subtitle: "Enterprise Claims Management",
    description:
      "A large-scale claims management system for The Hartford, used by internal business users for processing and managing insurance claims at production scale.",
    problem:
      "Complex enterprise requirements demanded robust, reusable UI components that adhered to strict coding standards and could handle intricate business logic.",
    solution:
      "Built and maintained reusable UI components within enterprise coding standards, contributing to features used by internal business users at production scale.",
    techStack: ["React", "JavaScript", "Enterprise Patterns", "REST APIs"],
    impact: [
      "Production support workflows",
      "Cross-functional collaboration",
      "Enterprise coding standards",
      "Large-scale system experience",
    ],
    icon: Database,
    gradient: "from-purple-500/20 to-pink-500/20",
  },
];

const ProjectsSection = () => {
  return (
    <section
      id="projects"
      className="py-24 lg:py-32 relative bg-secondary/30 overflow-hidden"
    >
      {/* Floating background blobs */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-blob pointer-events-none" />
      <div
        className="absolute bottom-1/4 -left-20 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl animate-blob pointer-events-none"
        style={{ animationDelay: "8s" }}
      />

      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          {/* Section header */}
          <div className="mb-12 text-center">
            <span className="text-primary font-mono text-lg tracking-wider uppercase mb-4 block">
              Featured Work
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Case <span className="text-gradient">Studies</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hover for 3D tilt. Click any card to flip it and see the
              challenge, solution, and impact.
            </p>
          </div>

          {/* Projects grid */}
          <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
