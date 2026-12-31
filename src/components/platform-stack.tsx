"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { platformStack, site } from "@/content/site";
import { cn } from "@/lib/utils";

const ease = [0.2, 0.8, 0.2, 1] as const;

/** Portrait in front of an isometric block, standing on the platform layers. */
export function PlatformStack() {
  const reduce = useReducedMotion();
  return (
    <div className="mx-auto w-full max-w-[460px] overflow-hidden rounded-2xl border border-line bg-panel lg:mr-0">
      <div className="dot-grid relative aspect-square overflow-hidden">
        <motion.svg
          viewBox="0 0 400 400"
          aria-hidden="true"
          className="absolute inset-0 size-full"
          initial={reduce ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease }}
        >
          <polygon
            fill="var(--accent)"
            points="200,24 356,114 200,204 44,114"
          />
          <polygon fill="#d4561f" points="356,114 356,294 200,384 200,204" />
          <polygon fill="#b2461a" points="44,114 200,204 200,384 44,294" />
        </motion.svg>
        <Image
          src="/portrait.webp"
          alt={`Portrait of ${site.name}`}
          width={720}
          height={912}
          priority
          unoptimized
          className="absolute inset-x-0 top-[5%] h-auto w-full"
        />
      </div>
      <ul aria-label="Platform layers" className="flex flex-col">
        {platformStack.map((layer, i) => {
          const accent = "accent" in layer && layer.accent;
          return (
            <motion.li
              key={layer.label}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 + i * 0.08, ease }}
              className={cn(
                "flex items-center justify-between gap-4 px-5 py-2 text-[15px]",
                accent
                  ? "bg-accent text-[#111]"
                  : "border-t border-line text-ink",
              )}
            >
              <span className="font-semibold">{layer.label}</span>
              <span className={accent ? "" : "text-muted"}>{layer.detail}</span>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
