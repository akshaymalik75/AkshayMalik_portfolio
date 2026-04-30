import { motion } from "framer-motion";
import { Bot, Code2, Layers, Sparkles, Users, Zap } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "5.5+ Years",
    description: "Building production frontend at enterprise scale",
  },
  {
    icon: Sparkles,
    title: "~3× Faster",
    description: "UI delivery via AI-augmented Claude Code workflow",
  },
  {
    icon: Users,
    title: "8–10 Engineers",
    description: "Led teams across FinTech and IoT SaaS",
  },
  {
    icon: Layers,
    title: "Architecture",
    description: "Owned design systems, conventions & code quality",
  },
  {
    icon: Bot,
    title: "MCP Integrations",
    description: "Azure DevOps + Figma wired into the dev loop",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Smooth UX on 10k+ row datasets",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 lg:py-32 relative">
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
              About Me
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Engineering Excellence at{" "}
              <span className="text-gradient">Scale</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Content */}
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a Senior Frontend Engineer who thrives at the intersection
                of{" "}
                <span className="text-foreground">complex business logic</span>{" "}
                and{" "}
                <span className="text-foreground">elegant user experiences</span>
                . My career has been defined by shipping enterprise-grade
                applications that handle regulated workflows, sensitive
                financial data, and demanding performance requirements.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm currently leading UI development on{" "}
                <span className="text-foreground">Deltek Cobra</span>, an
                enterprise project cost & earned-value platform — and I've
                pioneered an{" "}
                <span className="text-primary">AI-augmented engineering</span>{" "}
                workflow that's accelerated frontend delivery roughly{" "}
                <span className="text-primary">3×</span> versus the team's
                previous baseline. Custom Claude Code skills, agents, MCP
                integrations to Azure DevOps and Figma, and slash commands like{" "}
                <code className="text-primary text-sm">/pre-pr-review</code> and{" "}
                <code className="text-primary text-sm">/ship</code> codify the
                team's quality bar.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Before Cobra, I led frontend for{" "}
                <span className="text-foreground">CollectLogic</span> (FinTech)
                and <span className="text-foreground">DeviceThread</span>{" "}
                (IoT/Smart Property), owning architecture, mentoring engineers,
                and taking codebases from legacy to modern. I write code other
                engineers love to work with — and I build the tooling that
                raises the floor for the whole team.
              </p>
            </div>

            {/* Highlights grid — with 3D tilt */}
            <div className="grid grid-cols-2 gap-4 perspective-1000">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="tilt-card relative card-gradient p-6 rounded-2xl border border-border/50 hover:border-primary/40 transition-all duration-300 group overflow-hidden"
                >
                  <span className="tilt-shine" />
                  <div className="relative w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="relative font-semibold text-lg mb-1">
                    {item.title}
                  </h3>
                  <p className="relative text-sm text-muted-foreground">
                    {item.description}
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

export default AboutSection;
