import { OverlapDiagram } from "@/components/overlap-diagram";
import { Section } from "@/components/ui/section";
import { about, certifications, education, languages } from "@/content/site";

export function About() {
  const [lead, ...rest] = about;
  return (
    <Section id="about" title="About">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="flex flex-col gap-5">
          <p className="font-display text-2xl leading-snug font-semibold text-balance">
            {lead}
          </p>
          {rest.map((p) => (
            <p key={p.slice(0, 24)} className="text-soft">
              {p}
            </p>
          ))}
        </div>
        <aside className="flex flex-col gap-6 rounded-xl border border-line bg-panel p-6">
          <div>
            <h3 className="mb-2 text-sm font-semibold text-muted">
              Certifications and training
            </h3>
            <ul className="flex flex-col gap-1.5 text-[15px]">
              {certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-2 text-sm font-semibold text-muted">Education</h3>
            <p className="text-[15px]">{education}</p>
          </div>
          <div>
            <h3 className="mb-2 text-sm font-semibold text-muted">Languages</h3>
            <p className="text-[15px]">{languages.join(" · ")}</p>
          </div>
        </aside>
      </div>
      <OverlapDiagram />
    </Section>
  );
}
