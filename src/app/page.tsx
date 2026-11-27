import { Suspense } from "react";
import { Achievements } from "@/components/sections/Achievements";
import { ContactForm } from "@/components/sections/ContactForm";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { ImpactStrip } from "@/components/sections/ImpactStrip";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { getPublishedProjects } from "@/lib/projects";

async function ProjectsSection() {
  const projects = await getPublishedProjects();
  return <Projects projects={projects} />;
}

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <ImpactStrip />
        <Experience />
        <Suspense
          fallback={
            <section id="projects" className="border-b border-border/80">
              <div className="mx-auto max-w-6xl px-4 py-14 text-subtle sm:px-8 sm:py-20">
                Loading projects…
              </div>
            </section>
          }
        >
          <ProjectsSection />
        </Suspense>
        <Skills />
        <Achievements />
        <Education />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
