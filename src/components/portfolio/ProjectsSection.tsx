import { motion } from "framer-motion";
import { Database, Layers, Lock, Shield, Zap } from "lucide-react";

const projects = [
  {
    title: "CollectLogic FinTech Platform",
    subtitle: "Enterprise Financial SaaS",
    description: "A comprehensive FinTech platform handling sensitive payment data, transaction workflows, and financial dashboards for enterprise clients.",
    problem: "The existing frontend couldn't scale with growing data volumes and lacked consistent component architecture, causing slow feature delivery and maintenance overhead.",
    solution: "Architected a modular React + TypeScript frontend with reusable component systems, integrated ag-Grid for high-performance data handling, and implemented secure payment workflows.",
    techStack: ["React", "TypeScript", "ag-Grid", "RTK Query", "Tailwind CSS"],
    impact: [
      "60-70% reduction in UI code duplication",
      "10k+ row dataset handling with smooth performance",
      "10+ production screens delivered",
      "Secure payment processing workflows"
    ],
    icon: Shield,
    gradient: "from-amber-500/20 to-orange-500/20"
  },
  {
    title: "DeviceThread IoT Platform",
    subtitle: "Smart Property Management",
    description: "An enterprise IoT platform enabling hotels to manage smart locks, Smart TVs, and in-room devices with seamless integration to reservation systems.",
    problem: "Legacy codebase with fragmented architecture, duplicated logic, and poor maintainability was slowing down development and making onboarding new engineers difficult.",
    solution: "Led a complete frontend redesign, replacing fragmented code with reusable components, custom hooks, and shared utilities. Established scalable patterns and clean architecture.",
    techStack: ["React", "TypeScript", "REST APIs", "Custom Hooks", "Material UI"],
    impact: [
      "60% codebase reduction",
      "Dramatically improved developer onboarding",
      "Automated smart-lock access workflows",
      "Enhanced application performance"
    ],
    icon: Lock,
    gradient: "from-blue-500/20 to-cyan-500/20"
  },
  {
    title: "Hartford Claims System",
    subtitle: "Enterprise Claims Management",
    description: "A large-scale claims management system for The Hartford, used by internal business users for processing and managing insurance claims.",
    problem: "Complex enterprise requirements demanded robust, reusable UI components that adhered to strict coding standards and could handle intricate business logic.",
    solution: "Developed and maintained a library of reusable UI components, collaborated across teams, and gained deep experience in enterprise-grade development practices.",
    techStack: ["React", "JavaScript", "Enterprise Patterns", "REST APIs"],
    impact: [
      "Production support workflows",
      "Cross-functional collaboration",
      "Enterprise coding standards",
      "Large-scale system experience"
    ],
    icon: Database,
    gradient: "from-purple-500/20 to-pink-500/20"
  }
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 lg:py-32 relative bg-secondary/30">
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
              Featured Work
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Case <span className="text-gradient">Studies</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Deep dives into the projects where I made the most significant impact
            </p>
          </div>

          {/* Projects */}
          <div className="space-y-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="card-gradient rounded-3xl border border-border/50 overflow-hidden hover:border-primary/30 transition-all duration-500 group"
              >
                <div className="p-8 lg:p-10">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div className="flex items-start gap-4">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${project.gradient} flex items-center justify-center flex-shrink-0`}>
                        <project.icon className="w-7 h-7 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-2xl lg:text-3xl font-bold mb-1">{project.title}</h3>
                        <p className="text-primary font-medium">{project.subtitle}</p>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Problem & Solution */}
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div className="p-5 rounded-xl bg-secondary/50">
                      <h4 className="font-semibold text-destructive/80 mb-2 flex items-center gap-2">
                        <Zap className="w-4 h-4" /> The Challenge
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">{project.problem}</p>
                    </div>
                    <div className="p-5 rounded-xl bg-secondary/50">
                      <h4 className="font-semibold text-primary mb-2 flex items-center gap-2">
                        <Layers className="w-4 h-4" /> The Solution
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">{project.solution}</p>
                    </div>
                  </div>

                  {/* Tech stack */}
                  <div className="mb-8">
                    <h4 className="font-medium text-sm text-muted-foreground mb-3">Tech Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 text-sm bg-primary/10 text-primary rounded-lg font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Impact */}
                  <div>
                    <h4 className="font-medium text-sm text-muted-foreground mb-3">Key Impact</h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {project.impact.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                          <span className="text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
