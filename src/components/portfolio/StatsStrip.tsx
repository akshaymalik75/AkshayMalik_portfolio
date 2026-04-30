import { motion } from "framer-motion";
import {
  Bot,
  Database,
  GitPullRequest,
  Rocket,
  Sparkles,
  Users,
} from "lucide-react";
import AnimatedNumber from "./AnimatedNumber";

type Stat =
  | {
      icon: React.ComponentType<{ className?: string }>;
      label: string;
      kind: "number";
      value: number;
      prefix?: string;
      suffix?: string;
      decimals?: number;
    }
  | {
      icon: React.ComponentType<{ className?: string }>;
      label: string;
      kind: "range";
      from: number;
      to: number;
      suffix?: string;
    };

const stats: Stat[] = [
  {
    icon: Rocket,
    kind: "number",
    value: 3,
    prefix: "~",
    suffix: "×",
    label: "Faster UI delivery",
  },
  {
    icon: Sparkles,
    kind: "number",
    value: 5.5,
    suffix: "+ yrs",
    decimals: 1,
    label: "Frontend engineering",
  },
  {
    icon: Users,
    kind: "range",
    from: 8,
    to: 10,
    label: "Engineers led",
  },
  {
    icon: Database,
    kind: "range",
    from: 60,
    to: 70,
    suffix: "%",
    label: "Code-duplication cut",
  },
  {
    icon: GitPullRequest,
    kind: "range",
    from: 90,
    to: 95,
    label: "Tables migrated to ag-Grid",
  },
  {
    icon: Bot,
    kind: "number",
    value: 10,
    suffix: "k+",
    label: "Row dataset performance",
  },
];

const StatsStrip = () => {
  return (
    <section className="relative py-14 lg:py-20 border-y border-border/50 bg-secondary/20 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container relative">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="text-center"
            >
              <div className="w-10 h-10 mx-auto mb-3 rounded-xl bg-primary/10 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
              <div className="text-2xl lg:text-3xl font-bold text-gradient mb-1 leading-none">
                {stat.kind === "number" ? (
                  <AnimatedNumber
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                ) : (
                  <>
                    <AnimatedNumber value={stat.from} />
                    <span className="text-foreground/60 mx-0.5">–</span>
                    <AnimatedNumber value={stat.to} suffix={stat.suffix} />
                  </>
                )}
              </div>
              <div className="text-xs lg:text-sm text-muted-foreground leading-tight">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsStrip;
