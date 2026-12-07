import { stats } from "@/content/site";

export function ProofStrip() {
  return (
    <section aria-label="Key achievements">
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
        {stats.map((s) => (
          <li key={s.label} className="flex flex-col gap-1 bg-panel p-5">
            <span className="font-display text-[clamp(1.5rem,2.4vw,1.9rem)] font-bold whitespace-nowrap">
              {s.value}
            </span>
            <span className="text-sm font-medium">{s.label}</span>
            <span className="text-[13px] text-muted">{s.context}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
