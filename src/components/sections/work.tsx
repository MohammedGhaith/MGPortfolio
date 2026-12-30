import { ProjectDiagram } from "@/components/project-diagram";
import { Section } from "@/components/ui/section";
import { StatusChip } from "@/components/ui/status-chip";
import { projects } from "@/content/site";

export function Work() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);
  return (
    <Section
      id="work"
      title="Selected work"
      intro="Client names are anonymized. Every project carries its real status, so design and research work is never shown as delivered."
    >
      <ul className="grid gap-x-5 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((p) => (
          <li
            key={p.title}
            className="tape relative flex flex-col gap-3 rounded-xl border border-line bg-panel p-5 transition-transform hover:-translate-y-1 motion-reduce:transform-none"
          >
            {p.diagram ? <ProjectDiagram name={p.diagram} /> : null}
            <div className="flex items-start justify-between gap-3 pt-1 text-[13px]">
              <span className="text-muted">{p.client}</span>
              <StatusChip status={p.status} />
            </div>
            <h3 className="font-display text-xl leading-tight font-semibold">
              {p.title}
            </h3>
            <p className="text-[15px] text-soft">{p.outcome}</p>
            {p.metric ? (
              <p className="mt-auto pt-2 font-display text-2xl font-bold text-accent-ink">
                {p.metric}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
      <h3 className="mt-12 mb-4 font-display text-xl font-semibold">
        More projects
      </h3>
      <ul className="divide-y divide-line border-y border-line">
        {more.map((p) => (
          <li
            key={p.title}
            className="grid gap-2 py-4 md:grid-cols-[minmax(0,2fr)_minmax(0,2fr)_auto] md:items-center md:gap-6"
          >
            <span className="font-semibold">{p.title}</span>
            <span className="text-[15px] text-soft">{p.outcome}</span>
            <StatusChip
              status={p.status}
              className="justify-self-start md:justify-self-end"
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
