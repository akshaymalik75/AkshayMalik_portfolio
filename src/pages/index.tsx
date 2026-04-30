import { lazy, Suspense } from "react";
import HeroSection from "../components/portfolio/HeroSection";
import Navigation from "../components/portfolio/Navigation";
import StatsStrip from "../components/portfolio/StatsStrip";

const AboutSection = lazy(() => import("../components/portfolio/AboutSection"));
const SkillsSection = lazy(
  () => import("../components/portfolio/SkillsSection"),
);
const AIWorkflowSection = lazy(
  () => import("../components/portfolio/AIWorkflowSection"),
);
const ExperienceSection = lazy(
  () => import("../components/portfolio/ExperienceSection"),
);
const ProjectsSection = lazy(
  () => import("../components/portfolio/ProjectsSection"),
);
const LeadershipSection = lazy(
  () => import("../components/portfolio/LeadershipSection"),
);
const ContactSection = lazy(
  () => import("../components/portfolio/ContactSection"),
);
const Footer = lazy(() => import("../components/portfolio/Footer"));

const SectionFallback = () => <div className="min-h-[400px]" />;

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />
      <main>
        <HeroSection />
        <StatsStrip />
        <Suspense fallback={<SectionFallback />}>
          <AboutSection />
          <SkillsSection />
          <AIWorkflowSection />
          <ExperienceSection />
          <ProjectsSection />
          <LeadershipSection />
          <ContactSection />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default Index;
