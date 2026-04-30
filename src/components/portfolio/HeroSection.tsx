import { motion } from "framer-motion";
import {
  ArrowDown,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react";
import { Button } from "../ui/button";
import Hero3DScene from "./Hero3DScene";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center hero-gradient overflow-hidden pt-24 md:pt-0">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-glow delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/3 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 section-container">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mt-5 lg:text-left"
          >
            {/* Main heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="block text-foreground">Hi, I'm</span>
              <span className="text-gradient">Akshay Malik</span>
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-xl md:text-2xl text-gradient mb-4"
            >
              Senior Frontend Engineer · AI-Augmented Workflows
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg text-muted-foreground/80 mb-6 leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              5.5+ years building enterprise SaaS across{" "}
              <span className="text-primary">FinTech</span>,{" "}
              <span className="text-primary">IoT</span>, and{" "}
              <span className="text-primary">Project Controls</span>. Pioneering
              AI-augmented engineering on Deltek Cobra — custom Claude Code
              skills, MCP integrations, and slash commands that ship UI{" "}
              <span className="text-foreground font-medium">~3× faster</span>.
            </motion.p>

            {/* Status badge + AI workflow callout — single row, never wraps */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="flex flex-nowrap gap-2.5 justify-center lg:justify-start items-center mb-10 overflow-x-auto"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass whitespace-nowrap flex-shrink-0">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm text-muted-foreground">
                  Currently leading UI on{" "}
                  <span className="text-foreground font-medium">
                    Deltek Cobra
                  </span>
                </span>
              </span>

              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20 whitespace-nowrap flex-shrink-0">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">
                  Claude Code · MCP · Azure DevOps · Figma
                </span>
              </span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10"
            >
              <Button variant="hero" size="xl" asChild>
                <a href="#contact">
                  <Mail className="w-5 h-5" />
                  Let's Talk
                </a>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <a href="#projects">View My Work</a>
              </Button>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex flex-wrap gap-3 justify-center lg:justify-start items-center"
            >
              <a
                href="https://www.linkedin.com/in/akshaymalik2"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass hover:border-primary/50 transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/akshaymalik"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass hover:border-primary/50 transition-all duration-300 hover:scale-110"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="mailto:akshaymalik185@gmail.com"
                className="p-3 rounded-xl glass hover:border-primary/50 transition-all duration-300 hover:scale-110"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>

              <Button variant="hero" size="lg" asChild>
                <a
                  href="/Akshay_Malik_Senior_Frontend_Engineer.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-primary"
                >
                  <FileDown className="w-5 h-5" />
                  <span>Download Resume</span>
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Right: 3D scene */}
          <div className="hidden lg:block">
            <Hero3DScene />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <span className="text-sm">Scroll to explore</span>
          <ArrowDown className="w-5 h-5 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
};

export default HeroSection;
