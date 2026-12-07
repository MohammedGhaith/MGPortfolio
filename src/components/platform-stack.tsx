"use client";

import { motion, useReducedMotion } from "motion/react";
import { platformStack } from "@/content/site";

// Isometric slab geometry: 2:1 projection, drawn bottom slab first.
const CX = 300;
const HALF_W = 220;
const HALF_D = 110;
const THICK = 34;
const STEP = 70;
const TOP = 40;

export function PlatformStack() {
  const reduce = useReducedMotion();
  const layers = [...platformStack].reverse(); // bottom first
  const n = layers.length;
  return (
    <div>
      <svg
        viewBox="0 0 840 600"
        role="img"
        aria-label={`Platform stack, from ${platformStack[platformStack.length - 1].label.toLowerCase()} up to ${platformStack[0].label}`}
        className="block h-auto w-full"
      >
        {layers.map((layer, i) => {
          const y = TOP + (n - 1 - i) * STEP;
          const accent = "accent" in layer && layer.accent;
          const top = accent
            ? "var(--accent)"
            : `var(--slab-${Math.min(4, i + 1)})`;
          const left = accent
            ? "#B2461A"
            : "color-mix(in srgb, var(--slab-1) 70%, #000)";
          const right = accent
            ? "#D4561F"
            : "color-mix(in srgb, var(--slab-2) 85%, #000)";
          const ly = y + HALF_D + 17;
          return (
            <motion.g
              key={layer.label}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.1 + i * 0.12,
                ease: [0.2, 0.8, 0.2, 1],
              }}
            >
              <polygon
                fill={top}
                points={`${CX},${y} ${CX + HALF_W},${y + HALF_D} ${CX},${y + 2 * HALF_D} ${CX - HALF_W},${y + HALF_D}`}
              />
              <polygon
                fill={left}
                points={`${CX - HALF_W},${y + HALF_D} ${CX},${y + 2 * HALF_D} ${CX},${y + 2 * HALF_D + THICK} ${CX - HALF_W},${y + HALF_D + THICK}`}
              />
              <polygon
                fill={right}
                points={`${CX},${y + 2 * HALF_D} ${CX + HALF_W},${y + HALF_D} ${CX + HALF_W},${y + HALF_D + THICK} ${CX},${y + 2 * HALF_D + THICK}`}
              />
              <line
                className="max-sm:hidden"
                x1={CX + HALF_W + 8}
                y1={ly}
                x2={CX + HALF_W + 52}
                y2={ly}
                stroke={accent ? "var(--accent)" : "var(--edge)"}
              />
              <text
                className="max-sm:hidden"
                x={CX + HALF_W + 60}
                y={ly + 6}
                fill={accent ? "var(--accent-ink)" : "var(--soft)"}
                fontSize="19"
                fontWeight={accent ? 600 : 400}
              >
                {layer.label}
                <tspan
                  fill="var(--muted)"
                  fontWeight={400}
                >{` · ${layer.detail}`}</tspan>
              </text>
            </motion.g>
          );
        })}
      </svg>
      <ul
        className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[14px] text-soft sm:hidden"
        aria-hidden
      >
        {platformStack.map((l) => (
          <li
            key={l.label}
            className={
              "accent" in l && l.accent ? "font-semibold text-accent-ink" : ""
            }
          >
            {l.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
