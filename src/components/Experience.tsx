import { earlierRoles, experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" aria-label="Work experience" className="py-5">
      <ol className="career-path">
        {experiences.map(({ title, company, period, description, link }, index) => (
          <li key={company} style={{ animationDelay: `${index * 260}ms` }} className="relative grid gap-2 pl-6 md:grid-cols-[13rem_1fr] md:gap-6">
            <span className="career-dot" />
            <p className="text-sm leading-6 text-cyan-100">{period}</p>
            <div className="career-entry">
              <h3 className="text-lg font-semibold leading-6">{title}</h3>
              <p className="text-sm leading-6 text-slate-200">{company}</p>
              {description && <p className="mt-1 max-w-prose text-sm leading-6 text-muted-foreground">{description}</p>}
              {link && <a className="mt-2 inline-block text-sm text-cyan-100 underline underline-offset-4" href={link.href} target="_blank" rel="noreferrer">{link.label}</a>}
            </div>
          </li>
        ))}
      </ol>
      <h3 className="mb-4 mt-8 font-semibold">Earlier roles</h3>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {earlierRoles.map(({ title, company, description }) => (
          <div key={company} className="border-t border-white/15 pt-3 text-sm leading-6">
            <h4 className="font-semibold">{title}</h4>
            <p className="text-cyan-100">{company}</p>
            <p className="text-muted-foreground">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

