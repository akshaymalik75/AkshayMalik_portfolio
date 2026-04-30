import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Bot, Layers, Zap } from "lucide-react";
import { useState } from "react";
import { useMouseTilt } from "../../hooks/use-mouse-tilt";

export type Project = {
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  solution: string;
  techStack: string[];
  impact: string[];
  icon: React.ComponentType<{ className?: string }>;
  gradient: string;
  badge?: string;
};

type Props = {
  project: Project;
};

const ProjectCard = ({ project }: Props) => {
  const [flipped, setFlipped] = useState(false);
  const tilt = useMouseTilt({ intensity: 7, scale: 1.015 });

  const Icon = project.icon;

  return (
    <div
      style={{ perspective: `${tilt.perspective}px` }}
      className="relative min-h-[560px] sm:min-h-[540px] h-[560px] sm:h-[540px]"
    >
      <motion.div
        ref={tilt.ref}
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        style={{
          rotateX: tilt.rotateX,
          rotateY: tilt.rotateY,
          scale: tilt.scale,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.75, ease: [0.23, 1, 0.32, 1] }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative w-full h-full"
        >
          {/* FRONT */}
          <div
            className="absolute inset-0 backface-hidden card-gradient rounded-3xl border-2 border-border hover:border-primary/50 transition-colors duration-300 p-7 lg:p-8 flex flex-col shadow-2xl"
            style={{ backfaceVisibility: "hidden" }}
          >
            {/* Header */}
            <div className="flex items-start gap-4 mb-5">
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${project.gradient} flex items-center justify-center flex-shrink-0`}
              >
                <Icon className="w-7 h-7 text-primary" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h3 className="text-xl lg:text-2xl font-bold leading-tight">
                    {project.title}
                  </h3>
                  {project.badge && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded-md bg-primary/15 text-primary border border-primary/30">
                      <Bot className="w-3 h-3" />
                      {project.badge}
                    </span>
                  )}
                </div>
                <p className="text-primary text-sm font-medium">
                  {project.subtitle}
                </p>
              </div>
            </div>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">
              {project.description}
            </p>

            {/* Tech stack */}
            <div className="mb-6">
              <h4 className="font-medium text-xs text-muted-foreground mb-2 uppercase tracking-wider">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs bg-primary/10 text-primary rounded-md font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Flip CTA */}
            <button
              onClick={() => setFlipped(true)}
              className="group flex items-center justify-between w-full px-4 py-3 rounded-xl bg-secondary/60 hover:bg-secondary border border-border/50 hover:border-primary/40 transition-all"
              type="button"
            >
              <span className="text-sm font-medium text-foreground/90">
                See challenge & impact
              </span>
              <ArrowRight className="w-4 h-4 text-primary transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* BACK */}
          <div
            className="absolute inset-0 backface-hidden card-gradient rounded-3xl border-2 border-primary/40 p-7 lg:p-8 flex flex-col shadow-2xl"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            {/* Title strip */}
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-border/40">
              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center flex-shrink-0`}
              >
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-bold truncate">{project.title}</h3>
            </div>

            <div className="flex-grow space-y-4 overflow-y-auto pr-1">
              {/* Challenge */}
              <div>
                <h4 className="font-semibold text-destructive/90 text-xs uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" /> The Challenge
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.problem}
                </p>
              </div>

              {/* Solution */}
              <div>
                <h4 className="font-semibold text-primary text-xs uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" /> The Solution
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.solution}
                </p>
              </div>

              {/* Impact */}
              <div>
                <h4 className="font-semibold text-emerald-400/90 text-xs uppercase tracking-wider mb-1.5">
                  Key Impact
                </h4>
                <ul className="space-y-1.5">
                  {project.impact.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-foreground/85"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Flip back CTA */}
            <button
              onClick={() => setFlipped(false)}
              className="group mt-5 flex items-center justify-between w-full px-4 py-3 rounded-xl bg-secondary/60 hover:bg-secondary border border-border/50 hover:border-primary/40 transition-all"
              type="button"
            >
              <ArrowLeft className="w-4 h-4 text-primary transition-transform group-hover:-translate-x-1" />
              <span className="text-sm font-medium text-foreground/90">
                Back to summary
              </span>
              <span className="w-4" />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ProjectCard;
