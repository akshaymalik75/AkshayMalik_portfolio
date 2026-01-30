import { motion } from "framer-motion";
import { Code2, Layers, Users, Zap } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "5.5+ Years",
    description: "Building production-grade frontend systems"
  },
  {
    icon: Users,
    title: "Team Leadership",
    description: "Led teams of 8-10 engineers"
  },
  {
    icon: Layers,
    title: "Architecture",
    description: "Owned frontend architecture & code quality"
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Optimized apps handling 10k+ rows"
  }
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
              Engineering Excellence at <span className="text-gradient">Scale</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Content */}
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a Senior Frontend Engineer (SDE-II) who thrives at the intersection of 
                <span className="text-foreground"> complex business logic</span> and 
                <span className="text-foreground"> elegant user experiences</span>. My career 
                has been defined by building enterprise-grade applications that handle sensitive 
                financial data and power mission-critical operations.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From architecting FinTech dashboards processing thousands of transactions to 
                leading the complete redesign of IoT platforms for smart hospitality, I've 
                consistently delivered solutions that are <span className="text-primary">secure, 
                scalable, and maintainable</span>.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I believe in writing code that other engineers love to work with. My approach 
                combines deep technical expertise with a focus on developer experience—creating 
                reusable component systems, eliminating code duplication, and establishing 
                patterns that make teams more productive.
              </p>
            </div>

            {/* Highlights grid */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="card-gradient p-6 rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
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
