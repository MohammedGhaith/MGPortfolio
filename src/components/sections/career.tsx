import { Section } from "@/components/ui/section";
import { career } from "@/content/site";

export function Career() {
  return (
    <Section
      id="career"
      title="Career"
      intro="Eight roles across Egypt, the Netherlands and the UAE, in banking, retail and telecom."
    >
      <ol className="relative flex flex-col border-l border-line pl-6 md:pl-8">
        {career.map((c, i) => (
          <li key={`${c.org}-${c.dates}`} className="relative pb-8 last:pb-0">
            <span
              aria-hidden
              className={`absolute top-1.5 -left-[31px] size-3 rounded-full md:-left-[39px] ${i === 0 ? "bg-accent" : "border-2 border-edge bg-bg"}`}
            />
            <div className="grid gap-1 md:grid-cols-[180px_minmax(0,1fr)] md:gap-6">
              <span className="text-[15px] whitespace-nowrap text-muted">
                {c.dates}
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-lg font-semibold">{c.role}</h3>
                <p className="text-[15px] text-muted">
                  {c.org} · {c.place}
                </p>
                <p className="text-soft">{c.impact}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
