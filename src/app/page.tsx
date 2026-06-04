import FeaturedProjectSection from "@/components/FeaturedProjectSection";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import {
  detailedFeaturedProject,
  showcaseFeaturedProject,
} from "@/data/portfolio";

export default function Home() {
  return (
    <main className="flex-1 bg-zinc-950">
      <Hero />
      {detailedFeaturedProject && (
        <FeaturedProjectSection project={detailedFeaturedProject} />
      )}
      {showcaseFeaturedProject && (
        <FeaturedProjectSection
          project={showcaseFeaturedProject}
          id="featured-project-travel-planner"
        />
      )}
      <Projects />
      <Skills />
      <Contact />
    </main>
  );
}