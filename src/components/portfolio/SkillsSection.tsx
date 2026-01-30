import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Core Technologies",
    skills: ["React", "TypeScript", "JavaScript", "Next.js", "HTML5", "CSS3"]
  },
  {
    title: "Styling & UI",
    skills: ["Tailwind CSS", "Material UI", "Fluent UI", "ag-Grid", "Responsive Design"]
  },
  {
    title: "State & Data",
    skills: ["RTK Query", "Redux", "React Query", "REST APIs", "Server-Side Pagination"]
  },
  {
    title: "Tools & Workflow",
    skills: ["Git", "GitHub", "GitLab", "Jira", "Rally", "Agile/Scrum"]
  },
  {
    title: "Architecture",
    skills: ["Component Systems", "Custom Hooks", "Design Patterns", "Code Review", "Documentation"]
  },
  {
    title: "Domains",
    skills: ["FinTech", "IoT/SaaS", "Enterprise Apps", "Dashboard Design", "Payment Systems"]
  }
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 lg:py-32 relative bg-secondary/30">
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
              Technical Expertise
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Skills & <span className="text-gradient">Tech Stack</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A comprehensive toolkit refined over 5+ years of building enterprise applications
            </p>
          </div>

          {/* Skills grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.1, duration: 0.5 }}
                className="card-gradient p-6 rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300"
              >
                <h3 className="font-semibold text-lg mb-4 text-primary">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm bg-secondary rounded-lg text-foreground/80 hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
