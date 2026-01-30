import { motion } from "framer-motion";
import { Building2, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    company: "Byteridge",
    role: "SDE 2",
    period: "September 2024 - Present",
    location: "India",
    project: "CollectLogic - Enterprise FinTech SaaS Platform",
    highlights: [
      "Leading frontend development for a team of 8–10 engineers, owning architecture, code quality, and delivery",
      "Built enterprise FinTech dashboards handling sensitive financial data across 10+ production screens",
      "Designed reusable React + TypeScript component systems, reducing UI code duplication by 60-70%",
      "Migrated tables from Fluent UI to ag-Grid, enabling handling of 10k+ row datasets",
      "Built end-to-end payment workflows supporting critical FinTech transaction flows"
    ]
  },
  {
    company: "Byteridge",
    role: "SDE 2",
    period: "August 2023 - August 2024",
    location: "India",
    project: "DeviceThread - IoT Operations & Smart Property SaaS",
    highlights: [
      "Led frontend development for an enterprise IoT platform managing smart locks, TVs, and in-room devices",
      "Built UI workflows integrated with hotel reservations for automated smart-lock access",
      "Led complete redesign of legacy frontend architecture with reusable components and custom hooks",
      "Reduced frontend codebase by ~60%, significantly improving maintainability and developer onboarding",
      "Improved application performance by simplifying component logic and standardizing design patterns"
    ]
  },
  {
    company: "Infosys",
    role: "Technology Analyst",
    period: "November 2019 - August 2023",
    location: "India",
    project: "The Hartford – Enterprise Claims Management System",
    highlights: [
      "Contributed to frontend development of an enterprise-scale claims management system",
      "Developed and maintained reusable UI components following enterprise coding standards",
      "Collaborated with cross-functional teams including backend, QA, and business stakeholders",
      "Gained experience on large-scale enterprise systems, release processes, and production support"
    ]
  }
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
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-border" />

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
                  <div className="absolute left-0 md:left-8 top-2 w-3 h-3 -translate-x-1/2 rounded-full bg-primary ring-4 ring-background" />

                  <div className="card-gradient p-6 lg:p-8 rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300">
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-xl lg:text-2xl font-bold mb-1">{exp.role}</h3>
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
                    <p className="text-muted-foreground font-medium mb-4 font-mono text-sm">
                      {exp.project}
                    </p>

                    {/* Highlights */}
                    <ul className="space-y-2">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="flex gap-3 text-muted-foreground">
                          <span className="text-primary mt-1.5 flex-shrink-0">▹</span>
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
