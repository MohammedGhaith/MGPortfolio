"use client";

import { motion, useReducedMotion } from "motion/react";
import { platformStack, site } from "@/content/site";

// Isometric slab geometry: 2:1 projection, drawn bottom slab first.
const CX = 300;
const HALF_W = 220;
const HALF_D = 110;
const THICK = 34;
const STEP = 58;
const TOP = 300;
// Portrait cut-out: rises out of the top slab, clipped to its front edges.
const PORTRAIT_W = 440;
const PORTRAIT_H = 557;
const PORTRAIT_Y = TOP + 2 * HALF_D + 56 - PORTRAIT_H;

export function PlatformStack() {
  const reduce = useReducedMotion();
  const layers = [...platformStack].reverse(); // bottom first
  const n = layers.length;
  return (
    <div className="max-sm:overflow-hidden">
      <svg
        viewBox="0 0 840 792"
        role="img"
        aria-label={`${site.name} rising from a platform stack, from ${platformStack[platformStack.length - 1].label.toLowerCase()} up to ${platformStack[0].label}`}
        className="block h-auto w-full max-sm:w-[140%] max-sm:max-w-none"
      >
        <defs>
          <clipPath id="portrait-clip">
            <polygon
              points={`${CX - HALF_W},0 ${CX + HALF_W},0 ${CX + HALF_W},${TOP + HALF_D} ${CX},${TOP + 2 * HALF_D} ${CX - HALF_W},${TOP + HALF_D}`}
            />
          </clipPath>
        </defs>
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
        <motion.g
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <image
            href="/portrait.webp"
            x={CX - HALF_W}
            y={PORTRAIT_Y}
            width={PORTRAIT_W}
            height={PORTRAIT_H}
            clipPath="url(#portrait-clip)"
          />
        </motion.g>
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
