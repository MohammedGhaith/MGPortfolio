import { Section } from "@/components/ui/section";
import { approach, services, site } from "@/content/site";

export function Services() {
  return (
    <Section
      id="services"
      title="Consulting services"
      intro="For organizations modernizing regulated infrastructure, and preparing it for AI."
    >
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <li
            key={s.title}
            className="flex flex-col gap-3 rounded-xl border border-line bg-panel p-6"
          >
            <h3 className="font-display text-lg leading-tight font-semibold">
              {s.title}
            </h3>
            <p className="text-[15px] text-soft">{s.forWhom}</p>
            <p className="text-[15px]">{s.deliverable}</p>
            <a
              href={site.links.booking || "#contact"}
              {...(site.links.booking
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="mt-auto pt-2 font-semibold text-accent-ink hover:underline"
            >
              Book a discovery call
            </a>
          </li>
        ))}
        <li className="flex flex-col gap-3 rounded-xl border border-dashed border-edge p-6">
          <h3 className="font-display text-lg leading-tight font-semibold">
            How I work
          </h3>
          <ol
            className="flex flex-col gap-2 text-[15px]"
            aria-label="How I work"
          >
            {approach.map((a, i) => (
              <li key={a} className="flex gap-3">
                <span className="font-display font-bold text-accent-ink">
                  {i + 1}
                </span>
                <span>{a}</span>
              </li>
            ))}
          </ol>
        </li>
      </ul>
    </Section>
  );
}
