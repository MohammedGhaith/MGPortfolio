import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  title,
  intro,
  children,
  className,
}: {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("py-16 md:py-24", className)}
    >
      <div className="mb-10 flex flex-col gap-3">
        <h2
          id={`${id}-title`}
          className="font-display text-3xl font-bold tracking-tight md:text-4xl"
        >
          {title}
        </h2>
        {intro ? <p className="max-w-2xl text-lg text-soft">{intro}</p> : null}
      </div>
      {children}
    </section>
  );
}
