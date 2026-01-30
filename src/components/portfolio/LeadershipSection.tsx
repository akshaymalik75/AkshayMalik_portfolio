import { motion } from "framer-motion";
import { BookOpen, GitBranch, Rocket, Target, TrendingUp, Users } from "lucide-react";

const leadershipAreas = [
  {
    icon: Users,
    title: "Team Leadership",
    description: "Led frontend teams of 8-10 engineers, mentoring junior developers and establishing best practices that elevated the entire team's output.",
    metric: "8-10 Engineers"
  },
  {
    icon: GitBranch,
    title: "Architecture Ownership",
    description: "Owned frontend architecture decisions, from component design systems to state management patterns, ensuring scalability and maintainability.",
    metric: "Full Ownership"
  },
  {
    icon: BookOpen,
    title: "Code Quality",
    description: "Established coding standards, conducted thorough code reviews, and created documentation that accelerated developer onboarding.",
    metric: "60% Faster Onboarding"
  },
  {
    icon: Rocket,
    title: "Delivery Excellence",
    description: "Consistently delivered complex features on schedule while maintaining high quality, balancing technical debt with business priorities.",
    metric: "10+ Production Screens"
  },
  {
    icon: Target,
    title: "Technical Decision Making",
    description: "Made critical technology choices like migrating from Fluent UI to ag-Grid, evaluating tradeoffs and driving successful implementations.",
    metric: "Strategic Migrations"
  },
  {
    icon: TrendingUp,
    title: "Performance Optimization",
    description: "Identified and resolved performance bottlenecks, from race conditions to inefficient renders, ensuring smooth user experiences at scale.",
    metric: "10k+ Row Handling"
  }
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
              Technical leadership means more than writing code—it's about multiplying 
              your impact through teams, architecture, and strategic decisions
            </p>
          </div>

          {/* Leadership grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {leadershipAreas.map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="card-gradient p-6 rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <area.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded-md">
                    {area.metric}
                  </span>
                </div>
                <h3 className="font-semibold text-lg mb-2">{area.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{area.description}</p>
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
              "The best code is code that other engineers love to work with. I focus on building 
              systems that <span className="text-foreground not-italic">scale with the team</span>, 
              not just the product."
            </blockquote>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default LeadershipSection;
