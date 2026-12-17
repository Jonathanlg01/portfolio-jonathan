import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { getPublishedProjects } from "@/data/projects";

export default function HomePage() {
  const publishedProjects = getPublishedProjects();
  const hasProjects = publishedProjects.length > 0;

  return (
    <div
      id="topo"
      className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--ink)]"
    >
      <Header hasProjects={hasProjects} />

      <main id="conteudo-principal" className="flex-1">
        <HeroSection />
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8 lg:px-10">
          <AboutSection />
          <SkillsSection />
          <ProjectsSection projects={publishedProjects} />
          <ContactSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}
