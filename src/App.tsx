import { useEffect } from "react";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SkillsSection } from "@/components/SkillsSection";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

export default function App() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
    document.documentElement.lang = "en";
    document.title = `${portfolio.nameLatin} — ${portfolio.title}`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", portfolio.tagline);
  }, []);

  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
