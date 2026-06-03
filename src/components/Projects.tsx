import { projectsSection } from "@/data/portfolio";
import ProjectShowcaseCard from "@/components/ProjectShowcaseCard";

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-zinc-800/80 px-6 py-20 sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <p className="mb-3 text-sm font-medium tracking-widest text-zinc-500 uppercase">
          Projects
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
          More work
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-zinc-500">
          Additional applications focused on AI, accessibility, and practical
          software engineering.
        </p>

        <div className="mt-10 flex justify-center sm:justify-start">
          <div className="w-full max-w-xl">
            {projectsSection.map((project) => (
              <ProjectShowcaseCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
