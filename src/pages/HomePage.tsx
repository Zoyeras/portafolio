import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import ProjectsSection from "../components/ProjectsSection";
import ContactSection from "../components/ContactSection";
import type { Language } from "../types/language";

const HomePage = ({ language }: { language: Language }) => {
  return (
    <main>
      <HeroSection language={language} />
      <AboutSection language={language} />
      <ProjectsSection language={language} />
      <ContactSection language={language} />
    </main>
  );
};

export default HomePage;
