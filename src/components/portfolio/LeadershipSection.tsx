import { motion } from "framer-motion";
import {
  BookOpen,
  Bot,
  GitBranch,
  Rocket,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";

const leadershipAreas = [
  {
    icon: Bot,
    title: "AI-Augmented Engineering",
    description:
      "Pioneered the team's Claude Code workflow — custom skills, agents, MCP integrations, and slash commands that codify the quality bar and automate handoffs.",
    metric: "~3× Faster Delivery",
  },
  {
    icon: Users,
    title: "Team Leadership",
    description:
      "Led frontend teams of 8–10 engineers across CollectLogic and DeviceThread, owning code reviews, mentorship, task allocation, and release quality.",
    metric: "8–10 Engineers",
  },
  {
    icon: GitBranch,
    title: "Architecture Ownership",
    description:
      "Owned frontend architecture decisions — component design systems, state management patterns, and project CLAUDE.md conventions for scalable, AI-readable code.",
    metric: "Full Ownership",
  },
  {
    icon: BookOpen,
    title: "Mentorship",
    description:
      "Paired with two early-career engineers on architecture and code-review feedback until both were shipping at the team's standard.",
    metric: "2 Engineers Leveled Up",
  },
  {
    icon: Rocket,
    title: "Delivery Excellence",
    description:
      "Consistently delivered complex features on schedule across regulated FinTech and project-controls workflows, balancing technical debt with business priorities.",
    metric: "10+ Production Screens",
  },
  {
    icon: Target,
    title: "Strategic Migrations",
    description:
      "Drove application-wide migrations like ~90–95 tables from Fluent UI to ag-Grid, evaluating tradeoffs and executing rollouts without regressions.",
    metric: "~90–95 Tables Migrated",
  },
  {
    icon: TrendingUp,
    title: "Performance Optimization",
    description:
      "Identified and resolved performance bottlenecks — race conditions, inefficient renders, async-state bugs — keeping UI responsive on 10k+ row datasets.",
    metric: "10k+ Row Handling",
  },
];

const LeadershipSection = () => {
  return (
    <section id="leadership" className="py-24 lg:py-32 relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          {/* Section header */}
          <div className="mb-16 text-center">
            <span className="text-primary font-mono text-lg tracking-wider uppercase mb-4 block">
              Beyond Code
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Leadership & <span className="text-gradient">Impact</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Technical leadership means more than writing code — it's about
              multiplying your impact through teams, architecture, and the
              tooling that raises the floor for everyone.
            </p>
          </div>

          {/* Leadership grid with 3D tilt */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1000">
            {leadershipAreas.map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="tilt-card relative card-gradient p-6 rounded-2xl border border-border/50 hover:border-primary/40 transition-all duration-300 group overflow-hidden"
              >
                <span className="tilt-shine" />
                <div className="relative flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <area.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded-md border border-primary/20">
                    {area.metric}
                  </span>
                </div>
                <h3 className="relative font-semibold text-lg mb-2">
                  {area.title}
                </h3>
                <p className="relative text-sm text-muted-foreground leading-relaxed">
                  {area.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-16 text-center"
          >
            <blockquote className="text-xl lg:text-2xl text-muted-foreground italic max-w-3xl mx-auto">
              "I write code other engineers love to work with — and I build the
              tooling that{" "}
              <span className="text-foreground not-italic">
                raises the floor for the whole team
              </span>
              ."
            </blockquote>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default LeadershipSection;
