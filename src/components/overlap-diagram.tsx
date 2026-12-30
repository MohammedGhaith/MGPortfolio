import {
  BadgeDollarSign,
  ClipboardCheck,
  Cloud,
  Cpu,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { overlap } from "@/content/site";

const icons: Record<string, LucideIcon> = {
  "Disaster recovery": ShieldCheck,
  "Audit and controls": ClipboardCheck,
  "Budgets and vendors": BadgeDollarSign,
  Automation: Workflow,
  "Hybrid cloud": Cloud,
  "AI infrastructure": Cpu,
};

const sides = [overlap.left, overlap.right];

/** Two overlapping circles on wide screens, two plain lists on phones. */
export function OverlapDiagram() {
  return (
    <div className="mt-16">
      <h3 className="mx-auto mb-8 max-w-2xl text-center font-display text-2xl font-semibold text-balance md:text-3xl">
        {overlap.title}
      </h3>
      <svg
        viewBox="0 0 860 490"
        role="img"
        aria-label={`Two overlapping circles. ${sides
          .map((s) => `${s.name}: ${s.items.join(", ")}`)
          .join(". ")}. Mohammed works where they overlap.`}
        className="mx-auto hidden h-auto w-full max-w-[860px] md:block"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <g stroke="var(--diagram)" strokeWidth="2">
          <circle cx="280" cy="246" r="218" fill="var(--panel)" />
          <circle cx="580" cy="246" r="218" fill="var(--slab-1)" />
          <path
            d="M430 87.800a218 218 0 0 1 0 316.400a218 218 0 0 1 0-316.400z"
            fill="var(--accent)"
          />
        </g>
        {sides.map((side, s) => (
          <g key={side.name}>
            <rect
              x={s ? 500 : 200}
              y="8"
              width="160"
              height="40"
              rx="20"
              fill="var(--bg)"
              stroke="var(--diagram)"
              strokeWidth="2"
            />
            <text
              x={s ? 580 : 280}
              y="35"
              textAnchor="middle"
              fontSize="19"
              fontWeight="700"
              fill="var(--ink)"
            >
              {side.name}
            </text>
            {side.items.map((item, i) => {
              const Icon = icons[item];
              const y = 122 + i * 96;
              const x = s ? 734 : 80;
              return (
                <g key={item}>
                  <rect
                    x={x}
                    y={y}
                    width="46"
                    height="46"
                    rx="10"
                    fill="var(--bg)"
                    stroke="var(--diagram)"
                    strokeWidth="2"
                  />
                  <Icon
                    x={x + 11}
                    y={y + 11}
                    width={24}
                    height={24}
                    color="var(--accent-ink)"
                  />
                  <text
                    x={s ? x - 13 : x + 59}
                    y={y + 30}
                    textAnchor={s ? "end" : "start"}
                    fontSize="18"
                    fontWeight="600"
                    fill="var(--ink)"
                  >
                    {item}
                  </text>
                </g>
              );
            })}
          </g>
        ))}
        <Figure />
      </svg>
      <div className="grid gap-4 md:hidden">
        {sides.map((side) => (
          <div
            key={side.name}
            className="rounded-xl border border-line bg-panel p-5"
          >
            <h4 className="mb-3 font-display text-lg font-semibold">
              {side.name}
            </h4>
            <ul className="flex flex-col gap-3">
              {side.items.map((item) => {
                const Icon = icons[item];
                return (
                  <li key={item} className="flex items-center gap-3">
                    <Icon className="size-5 text-accent-ink" aria-hidden />
                    {item}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-6 max-w-[760px] rounded-xl bg-accent px-6 py-5 text-[#111]">
        <p className="font-display text-lg font-bold">You get</p>
        <ul className="mt-1 flex flex-col gap-x-8 gap-y-1 md:flex-row md:justify-between">
          {overlap.result.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Figure() {
  return (
    <g
      transform="translate(0 -16)"
      stroke="#121315"
      strokeWidth="3"
      fill="#fdfcfa"
    >
      <ellipse cx="430" cy="373" rx="40" ry="6" fill="#b2461a" stroke="none" />
      <path d="M417 300v66M443 300v66" strokeWidth="13" />
      <path d="M401 246c6-14 52-14 58 0l6 48-12 3-3 11h-40l-3-11-12-3z" />
      <path d="M396 188c-9 0-9 17 1 17M464 188c9 0 9 17-1 17" />
      <path d="M396 184c0-46 68-46 68 0v14c0 44-68 44-68 0z" />
      <path
        d="M396 196c8 8 14 8 20 5 9-5 19-5 28 0 6 3 12 3 20-5 1 47-69 47-68 0z"
        fill="#121315"
      />
      <path d="M421 212q9 6 18 0" stroke="#fdfcfa" fill="none" />
      <path
        d="M409 176q6-5 12-1M439 175q6-4 12 1M415 185v2M445 185v2"
        fill="none"
      />
      <path d="M406 372h12M442 372h12" strokeWidth="8" />
    </g>
  );
}
