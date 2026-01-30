import ContactSection from "..//components/portfolio/ContactSection";
import ExperienceSection from "..//components/portfolio/ExperienceSection";
import Footer from "..//components/portfolio/Footer";
import HeroSection from "..//components/portfolio/HeroSection";
import LeadershipSection from "..//components/portfolio/LeadershipSection";
import Navigation from "..//components/portfolio/Navigation";
import ProjectsSection from "..//components/portfolio/ProjectsSection";
import SkillsSection from "..//components/portfolio/SkillsSection";
import AboutSection from "../components/portfolio/AboutSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <LeadershipSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
