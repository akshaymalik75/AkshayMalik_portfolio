import { motion } from "framer-motion";
import { Building2, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    company: "Byteridge (Vendor at Deltek)",
    role: "SDE 2 / Senior Frontend Engineer",
    period: "Nov 2025 – Present",
    location: "India",
    project: "Deltek Cobra — Enterprise Project Cost Management Platform",
    highlights: [
      "Architected an AI-augmented frontend development workflow using Claude Code that has accelerated UI delivery roughly 3x versus the team's previous baseline",
      "Built and maintained a library of custom Claude Code skills, agents, and a project CLAUDE.md encoding Cobra's architectural conventions, design system rules, and coding standards",
      "Integrated Azure DevOps and Figma MCP servers so Claude Code reads tickets and fetches design specs directly — eliminating handoff friction between design, PM, and engineering",
      "Designed /pre-pr-review (automated PR review against perf, a11y, and coding-standard checks) and /ship (full ship workflow: pre-PR review, build verification, screenshot capture, PR creation)",
      "Continue to deliver production frontend features alongside the tooling work, owning the full quality bar from design fidelity to merge",
    ],
  },
  {
    company: "Byteridge",
    role: "SDE 2 / Senior Frontend Engineer",
    period: "Nov 2024 – Nov 2025",
    location: "India",
    project: "CollectLogic — Enterprise FinTech SaaS Platform",
    highlights: [
      "Led a frontend team of 8–10 engineers — owning code reviews, task allocation, mentorship, and release quality across the SaaS suite",
      "Designed a reusable React + TypeScript component system that reduced UI code duplication by an estimated 60–70% across 10+ production screens handling sensitive financial data",
      "Drove an application-wide migration of ~90–95 tables from Fluent UI to ag-Grid, unlocking advanced filtering, sorting, and high-volume dataset handling (10k+ rows)",
      "Built end-to-end payment workflows — payment creation, multiple payment-method support, and processing flows — through tightly coordinated API integration",
      "Implemented server-side pagination, search, and sorting patterns; resolved race conditions and async-state bugs across high-interaction workflows",
      "Mentored two early-career engineers struggling with delivery quality until both were shipping at the team's standard",
    ],
  },
  {
    company: "Byteridge",
    role: "SDE 2 / Senior Frontend Engineer",
    period: "Aug 2023 – Aug 2024",
    location: "India",
    project: "DeviceThread — IoT Operations & Smart Property SaaS",
    highlights: [
      "Led frontend for an enterprise IoT platform deployed across 8–10 hotels, controlling smart locks, Smart TVs, and in-room devices integrated with hotel reservation systems",
      "Owned UI workflows for automated smart-lock provisioning, Smart TV setup, and smart-remote configuration, all driven by hotel reservation events",
      "Led a full frontend redesign of the legacy codebase, replacing fragmented code with reusable components, custom hooks, and shared utilities",
      "Reduced the frontend codebase by an estimated ~60%, improving maintainability and onboarding time for new engineers",
      "Eliminated UI glitches during data load and reduced API calls through better caching and state design",
    ],
  },
  {
    company: "Infosys",
    role: "Technology Analyst",
    period: "Nov 2019 – Aug 2023",
    location: "India",
    project: "The Hartford — Enterprise Claims Management",
    highlights: [
      "Frontend engineer on a large-scale claims management system used by internal business users at production scale",
      "Built and maintained reusable UI components within enterprise coding standards",
      "Gained foundational experience in release processes, production support, and cross-functional delivery",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 lg:py-32 relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          {/* Section header */}
          <div className="mb-16">
            <span className="text-primary font-mono text-lg tracking-wider uppercase mb-4 block">
              Career Journey
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Work <span className="text-gradient">Experience</span>
            </h2>
          </div>

          {/* Timeline */}
          <div className="relative perspective-1000">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-border to-transparent" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={`${exp.company}-${exp.period}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  className="relative pl-8 md:pl-20"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-8 top-2 w-3 h-3 -translate-x-1/2 rounded-full bg-primary ring-4 ring-background shadow-[0_0_20px_hsl(var(--primary))]" />

                  <div className="tilt-card relative card-gradient p-6 lg:p-8 rounded-2xl border border-border/50 hover:border-primary/40 transition-all duration-300 overflow-hidden">
                    <span className="tilt-shine" />
                    {/* Header */}
                    <div className="relative flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-xl lg:text-2xl font-bold mb-1">
                          {exp.role}
                        </h3>
                        <div className="flex items-center gap-2 text-primary">
                          <Building2 className="w-4 h-4" />
                          <span className="font-medium">{exp.company}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Project name */}
                    <p className="relative text-muted-foreground font-medium mb-4 font-mono text-sm">
                      {exp.project}
                    </p>

                    {/* Highlights */}
                    <ul className="relative space-y-2">
                      {exp.highlights.map((highlight, i) => (
                        <li
                          key={i}
                          className="flex gap-3 text-muted-foreground"
                        >
                          <span className="text-primary mt-1.5 flex-shrink-0">
                            ▹
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
