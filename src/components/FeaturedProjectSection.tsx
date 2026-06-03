import type { Project } from "@/data/portfolio";
import ProjectScreenshotGallery from "@/components/ProjectScreenshotGallery";
import ProjectShowcaseCard from "@/components/ProjectShowcaseCard";
import GitHubIcon from "@/components/icons/GitHubIcon";

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
      />
    </svg>
  );
}

function DetailedFeaturedProject({ project }: { project: Project }) {
  if (!project.tagline) {
    return null;
  }

  return (
    <article className="group mt-10 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-900/60 hover:shadow-[0_0_40px_-12px_rgba(120,119,198,0.25)]">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-0">
        <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
          <p className="text-lg font-medium text-violet-300/90 sm:text-xl">
            {project.tagline}
          </p>

          <div className="mt-8 space-y-6">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                Problem
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400 sm:text-base">
                {project.problem}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                Solution
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400 sm:text-base">
                {project.solution}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                Tech Stack
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.techStack?.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-zinc-800 bg-zinc-950/80 px-3 py-1 text-xs font-medium text-zinc-300 transition-colors duration-200 hover:border-zinc-700 hover:text-zinc-100"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                Key Features
              </h3>
              <ul className="mt-3 space-y-2">
                {project.features?.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-zinc-400 sm:text-base"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400/80"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-zinc-50 px-5 text-sm font-medium text-zinc-950 transition-all duration-200 hover:bg-zinc-200 hover:shadow-md"
              >
                <GitHubIcon />
                View GitHub
              </a>
            )}
            {project.learnMore && (
              <a
                href={project.learnMore}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950/50 px-5 text-sm font-medium text-zinc-200 transition-all duration-200 hover:border-zinc-700 hover:bg-zinc-800/80"
              >
                Learn More
                <ArrowIcon />
              </a>
            )}
          </div>
        </div>

        <div className="relative border-t border-zinc-800 lg:border-t-0 lg:border-l">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(120,119,198,0.12),transparent_70%)] opacity-60 transition-opacity duration-300 group-hover:opacity-100" />
          <div className="relative flex items-center justify-center p-8 sm:p-10 lg:p-12">
            {project.screenshots && project.screenshots.length > 0 && (
              <ProjectScreenshotGallery
                screenshots={project.screenshots}
                projectTitle={project.title}
              />
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

type FeaturedProjectSectionProps = {
  project: Project;
  id?: string;
};

export default function FeaturedProjectSection({
  project,
  id,
}: FeaturedProjectSectionProps) {
  const sectionId =
    id ??
    (project.featuredVariant === "showcase"
      ? "featured-project-travel-planner"
      : "featured-project");

  return (
    <section
      id={sectionId}
      className="border-t border-zinc-800/80 px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <p className="mb-3 text-sm font-medium tracking-widest text-zinc-500 uppercase">
          Featured Project
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
          {project.title}
        </h2>

        {project.featuredVariant === "detailed" ? (
          <DetailedFeaturedProject project={project} />
        ) : (
          <div className="mt-10 mx-auto max-w-3xl">
            <ProjectShowcaseCard project={project} />
          </div>
        )}
      </div>
    </section>
  );
}
