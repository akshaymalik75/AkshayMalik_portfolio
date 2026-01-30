import { motion } from "framer-motion";
import {
    Blocks,
    BookOpen,
    Building2,
    CheckCircle,
    Code2,
    CreditCard,
    Database,
    FileCode2, GitBranch,
    Layers,
    LayoutGrid,
    Puzzle,
    Settings, Smartphone,
    Tv,
    Workflow
} from "lucide-react";
import {
    SiCss3,
    SiGit, SiGithub, SiGitlab,
    SiHtml5,
    SiJavascript,
    SiJira,
    SiMui,
    SiNextdotjs,
    SiReact,
    SiRedux,
    SiTailwindcss,
    SiTypescript
} from "react-icons/si";

const skillCategories = [
  {
    title: "Core Technologies",
    skills: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss3, color: "#1572B6" }
    ]
  },
  {
    title: "Styling & UI",
    skills: [
      { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Material UI", icon: SiMui, color: "#007FFF" },
      { name: "Fluent UI", icon: Blocks, color: "#0078D4" },
      { name: "ag-Grid", icon: LayoutGrid, color: "#FF6B00" },
      { name: "Responsive", icon: Smartphone, color: "#10B981" }
    ]
  },
  {
    title: "State & Data",
    skills: [
      { name: "RTK Query", icon: Database, color: "#764ABC" },
      { name: "Redux", icon: SiRedux, color: "#764ABC" },
      { name: "React Query", icon: Layers, color: "#FF4154" },
      { name: "REST APIs", icon: Code2, color: "#10B981" },
      { name: "Pagination", icon: FileCode2, color: "#6366F1" }
    ]
  },
  {
    title: "Tools & Workflow",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
      { name: "GitLab", icon: SiGitlab, color: "#FC6D26" },
      { name: "Jira", icon: SiJira, color: "#0052CC" },
      { name: "Rally", icon: GitBranch, color: "#00A1E0" },
      { name: "Agile", icon: Workflow, color: "#22C55E" }
    ]
  },
  {
    title: "Architecture",
    skills: [
      { name: "Components", icon: Puzzle, color: "#8B5CF6" },
      { name: "Hooks", icon: Settings, color: "#F59E0B" },
      { name: "Patterns", icon: Blocks, color: "#EC4899" },
      { name: "Code Review", icon: CheckCircle, color: "#22C55E" },
      { name: "Docs", icon: BookOpen, color: "#3B82F6" }
    ]
  },
  {
    title: "Domains",
    skills: [
      { name: "FinTech", icon: CreditCard, color: "#10B981" },
      { name: "IoT/SaaS", icon: Tv, color: "#6366F1" },
      { name: "Enterprise", icon: Building2, color: "#8B5CF6" },
      { name: "Dashboards", icon: LayoutGrid, color: "#F59E0B" },
      { name: "Payments", icon: Database, color: "#22C55E" }
    ]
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
            <span className="text-primary font-mono text-sm tracking-wider uppercase mb-4 block">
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
                <h3 className="font-semibold text-lg mb-5 text-primary">{category.title}</h3>
                <div className="flex flex-wrap gap-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05, duration: 0.3 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="flex flex-col items-center gap-2 group"
                    >
                      <div 
                        className="w-12 h-12 flex items-center justify-center bg-secondary/80 rounded-xl transition-all duration-300 group-hover:bg-secondary border border-transparent group-hover:border-border/50"
                        style={{ boxShadow: `0 0 0 0 ${skill.color}00` }}
                      >
                        <skill.icon 
                          className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" 
                          style={{ color: skill.color }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors text-center max-w-[60px] leading-tight">
                        {skill.name}
                      </span>
                    </motion.div>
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
