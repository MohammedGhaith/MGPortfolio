import { Section } from "@/components/ui/section";
import { expertise } from "@/content/site";

export function Expertise() {
  return (
    <Section id="expertise" title="Expertise">
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {expertise.map((e) => (
          <li
            key={e.title}
            className="flex flex-col gap-3 rounded-xl border border-line bg-panel p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-lg leading-tight font-semibold">
                {e.title}
              </h3>
              {"emerging" in e && e.emerging ? (
                <span className="rounded-full bg-[var(--dz-bg)] px-2.5 py-0.5 text-[13px] font-semibold text-[var(--dz-ink)]">
                  Emerging
                </span>
              ) : null}
            </div>
            <p className="text-[15px] text-soft">{e.line}</p>
            <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
              {e.tools.map((t) => (
                <li
                  key={t}
                  className="rounded-md border border-line px-2 py-0.5 text-[13px] text-muted"
                >
                  {t}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
