import type { ProjectStatus } from "@/content/site";
import { cn } from "@/lib/utils";

const tone: Record<ProjectStatus, string> = {
  Delivered: "bg-[var(--ok-bg)] text-[var(--ok-ink)]",
  "Delivered (ongoing)": "bg-[var(--ok-bg)] text-[var(--ok-ink)]",
  "In progress": "bg-[var(--rd-bg)] text-[var(--rd-ink)]",
  "Architecture & design": "bg-[var(--dz-bg)] text-[var(--dz-ink)]",
  "Proof of concept": "bg-[var(--dz-bg)] text-[var(--dz-ink)]",
  "Research & development": "bg-[var(--rd-bg)] text-[var(--rd-ink)]",
  "Personal project": "bg-[var(--rd-bg)] text-[var(--rd-ink)]",
};

export function StatusChip({
  status,
  className,
}: {
  status: ProjectStatus;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-0.5 text-[13px] font-semibold whitespace-nowrap",
        tone[status],
        className,
      )}
    >
      {status}
    </span>
  );
}
