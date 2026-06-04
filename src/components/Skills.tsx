const skillCategories = [
  {
    category: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Backend",
    skills: ["Python", "FastAPI", "Node.js"],
  },
  {
    category: "AI / ML",
    skills: ["LLMs", "RAG", "Vector Databases", "Prompt Engineering"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-zinc-800/80 px-6 py-20 sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <p className="mb-3 text-sm font-medium tracking-widest text-zinc-500 uppercase">
          Skills
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
          Technical toolkit
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-zinc-500">
          Technologies I work with across the full stack, from interfaces to
          intelligent systems.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map(({ category, skills }) => (
            <div
              key={category}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 transition-colors duration-300 hover:border-zinc-700 hover:bg-zinc-900/60"
            >
              <p className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                {category}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-zinc-800 bg-zinc-950/80 px-3 py-1 text-xs font-medium text-zinc-300 transition-colors duration-200 hover:border-zinc-700 hover:text-zinc-100"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}