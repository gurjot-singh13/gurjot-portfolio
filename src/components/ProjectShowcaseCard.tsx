import Image from "next/image";
import GitHubIcon from "@/components/icons/GitHubIcon";
import type { Project } from "@/data/portfolio";
import { getProjectPreview } from "@/data/portfolio";

type ProjectShowcaseCardProps = {
  project: Project;
};

export default function ProjectShowcaseCard({ project }: ProjectShowcaseCardProps) {
  const preview = getProjectPreview(project);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-900/60 hover:shadow-[0_8px_40px_-12px_rgba(120,119,198,0.25)]">
      {preview && (
        <div className="relative aspect-[16/10] overflow-hidden border-b border-zinc-800 bg-zinc-950">
          <Image
            src={preview.src}
            alt={preview.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 896px"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
      )}

      <div className="flex flex-col p-6 sm:p-7">
        <h3 className="text-lg font-semibold tracking-tight text-zinc-50 sm:text-xl">
          {project.title}
        </h3>

        {project.description && (
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            {project.description}
          </p>
        )}

        {project.problem && (
          <div className="mt-4">
            <p className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
              Problem Solved
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-500">
              {project.problem}
            </p>
          </div>
        )}

        {project.techStack && project.techStack.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-zinc-800 bg-zinc-950/80 px-2.5 py-0.5 text-xs font-medium text-zinc-400 transition-colors duration-200 group-hover:border-zinc-700 group-hover:text-zinc-300"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex h-9 w-fit items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950/50 px-4 text-sm font-medium text-zinc-200 transition-all duration-200 hover:border-zinc-700 hover:bg-zinc-800/80"
          >
            <GitHubIcon />
            GitHub
          </a>
        )}
      </div>
    </article>
  );
}
