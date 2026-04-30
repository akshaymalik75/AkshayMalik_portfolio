import { motion } from "framer-motion";
import { Bot, Sparkles } from "lucide-react";
import {
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const NEXT_COLOR = "var(--icon-contrast)";

const cubeFaces = [
  { icon: SiReact, color: "#61DAFB", transform: "translateZ(80px)" },
  { icon: SiTypescript, color: "#3178C6", transform: "rotateY(180deg) translateZ(80px)" },
  { icon: SiNextdotjs, color: NEXT_COLOR, transform: "rotateY(90deg) translateZ(80px)" },
  { icon: SiTailwindcss, color: "#06B6D4", transform: "rotateY(-90deg) translateZ(80px)" },
  { icon: Bot, color: "#facc15", transform: "rotateX(90deg) translateZ(80px)" },
  { icon: Sparkles, color: "#facc15", transform: "rotateX(-90deg) translateZ(80px)" },
];

const orbitIcons = [
  { Icon: SiReact, color: "#61DAFB", angle: 0 },
  { Icon: SiTypescript, color: "#3178C6", angle: 60 },
  { Icon: SiNextdotjs, color: NEXT_COLOR, angle: 120 },
  { Icon: SiTailwindcss, color: "#06B6D4", angle: 180 },
  { Icon: Bot, color: "#facc15", angle: 240 },
  { Icon: Sparkles, color: "#facc15", angle: 300 },
];

const Hero3DScene = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
      className="relative w-full h-[420px] flex items-center justify-center perspective-1500"
      aria-hidden="true"
    >
      {/* Outer orbit ring of tech icons */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="relative animate-orbit"
          style={{ width: 360, height: 360 }}
        >
          {orbitIcons.map(({ Icon, color, angle }, i) => (
            <div
              key={i}
              className="absolute top-1/2 left-1/2"
              style={{
                transform: `rotateY(${angle}deg) translateZ(180px) translate(-50%, -50%)`,
              }}
            >
              <div className="counter-spin">
                <div
                  className="w-12 h-12 rounded-xl glass flex items-center justify-center shadow-lg"
                  style={{
                    boxShadow: `0 0 20px ${color}30`,
                  }}
                >
                  <Icon className="w-6 h-6" style={{ color }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Inner reverse orbit — subtle ring */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="rounded-full border border-primary/15 animate-orbit-reverse"
          style={{
            width: 240,
            height: 240,
            boxShadow: "0 0 40px hsl(var(--primary) / 0.08) inset",
          }}
        />
      </div>

      {/* Centerpiece floating cube */}
      <div className="relative animate-float-cube">
        <div className="cube" style={{ width: 160, height: 160 }}>
          {cubeFaces.map(({ icon: Icon, color, transform }, i) => (
            <div
              key={i}
              className="cube-face rounded-2xl"
              style={{ transform }}
            >
              <Icon className="w-14 h-14" style={{ color }} />
            </div>
          ))}
        </div>
      </div>

      {/* Ambient glow blobs */}
      <div className="absolute top-10 right-10 w-32 h-32 rounded-full bg-primary/10 blur-3xl animate-blob pointer-events-none" />
      <div
        className="absolute bottom-10 left-10 w-40 h-40 rounded-full bg-amber-500/10 blur-3xl animate-blob pointer-events-none"
        style={{ animationDelay: "6s" }}
      />
    </motion.div>
  );
};

export default Hero3DScene;
