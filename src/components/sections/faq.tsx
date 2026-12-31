import { Plus } from "lucide-react";
import { Section } from "@/components/ui/section";
import { faq } from "@/content/site";

export function Faq() {
  return (
    <Section id="faq" title="Straight answers">
      <div className="flex flex-col gap-3">
        {faq.map((item, i) => (
          <details
            key={item.question}
            open={i === 0}
            className="group rounded-xl border border-line bg-panel"
          >
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {item.question}
              <span className="grid size-7 shrink-0 place-items-center rounded-md bg-accent text-[#111]">
                <Plus
                  className="size-4 transition-transform group-open:rotate-45 motion-reduce:transition-none"
                  aria-hidden
                />
              </span>
            </summary>
            <p className="max-w-3xl px-5 pb-5 text-soft">{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
