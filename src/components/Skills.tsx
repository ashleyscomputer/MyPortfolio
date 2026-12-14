import { skillCategories } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" aria-label="Skills and interests" className="grid gap-x-12 gap-y-6 py-6 md:grid-cols-2">
      {skillCategories.map(({ title, description, project, label }) => (
        <article key={title} className="border-l-2 border-cyan-200/30 pl-4">
          <h3 className="font-semibold">{title}</h3>
          <p className="mt-1 max-w-prose text-sm leading-6 text-muted-foreground">{description}</p>
          {project && (
            <a className="mt-2 inline-block text-sm text-cyan-100 hover:underline" href={`/project/${project}`}>
              {label} →
            </a>
          )}
        </article>
      ))}
    </section>
  );
}
