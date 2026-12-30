import type { ReactNode } from "react";
import type { DiagramKey } from "@/content/site";

// Simplified, sanitized sketches: they show the idea of each project, never a real topology.
const CARD = "var(--panel)";
const HOT = "var(--accent)";

function Box({
  x,
  y,
  w,
  h,
  hot = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  hot?: boolean;
}) {
  return (
    <rect x={x} y={y} width={w} height={h} rx={6} fill={hot ? HOT : CARD} />
  );
}

function Label({
  x,
  y,
  hot = false,
  children,
}: {
  x: number;
  y: number;
  hot?: boolean;
  children: ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fontSize={14}
      fontWeight={600}
      fill={hot ? "#111" : "var(--ink)"}
      stroke="none"
    >
      {children}
    </text>
  );
}

function Rack({ x, hotRow }: { x: number; hotRow?: number }) {
  return [0, 1, 2, 3].map((i) => (
    <g key={i}>
      <Box x={x} y={26 + i * 25} w={78} h={19} hot={i === hotRow} />
      <path
        d={`M${x + 11} ${35.5 + i * 25}h.1M${x + 44} ${35.5 + i * 25}h22`}
      />
    </g>
  ));
}

const diagrams: Record<DiagramKey, ReactNode> = {
  provisioning: (
    <>
      <Box x={30} y={34} w={240} h={34} />
      <Label x={150} y={56}>
        Before: 4 days
      </Label>
      <Box x={30} y={98} w={34} h={34} hot />
      <Label x={132} y={120}>
        After: 1 hour
      </Label>
    </>
  ),
  recovery: (
    <>
      <Rack x={32} />
      <Rack x={190} hotRow={1} />
      <path d="M121 72h56M167 62l11 10-11 10" />
      <Label x={71} y={148}>
        Primary
      </Label>
      <Label x={229} y={148}>
        Recovery
      </Label>
    </>
  ),
  licensing: (
    <>
      <Box x={66} y={24} w={60} h={106} />
      <Box x={174} y={98} w={60} h={32} hot />
      <path d="M40 130h220" />
      <Label x={96} y={152}>
        Before
      </Label>
      <Label x={204} y={152}>
        After
      </Label>
    </>
  ),
  vault: (
    <>
      <Box x={90} y={16} w={120} h={116} />
      <circle cx={150} cy={74} r={35} fill={HOT} />
      <path d="M150 50v48M126 74h48" stroke="#111" />
      <circle cx={150} cy={74} r={8} fill={CARD} />
      <path d="M22 74h36M242 74h36M66 63v22M234 63v22" />
      <Label x={150} y={154}>
        Air-gapped
      </Label>
    </>
  ),
  privateCloud: (
    <>
      <Box x={40} y={18} w={220} h={29} hot />
      <Label x={150} y={38} hot>
        OpenShift
      </Label>
      <Box x={40} y={53} w={106} h={29} />
      <Label x={93} y={73}>
        NSX-T
      </Label>
      <Box x={154} y={53} w={106} h={29} />
      <Label x={207} y={73}>
        vSAN
      </Label>
      <Box x={40} y={88} w={220} h={29} />
      <Label x={150} y={108}>
        vSphere
      </Label>
      <Box x={40} y={123} w={220} h={29} />
      <Label x={150} y={143}>
        VxRail
      </Label>
    </>
  ),
  privateAi: (
    <>
      <rect
        x={82}
        y={18}
        width={192}
        height={118}
        rx={8}
        fill="none"
        strokeDasharray="6 7"
      />
      <circle cx={36} cy={62} r={11} fill={CARD} />
      <path d="M18 98c2-22 34-22 36 0M58 77h38M88 69l9 8-9 8" />
      <Box x={102} y={59} w={64} h={36} hot />
      <Label x={134} y={82} hot>
        LLM
      </Label>
      <path d="M166 70l24-20M166 84l24 20" />
      <Box x={190} y={34} w={68} h={32} />
      <Label x={224} y={55}>
        Data
      </Label>
      <Box x={190} y={88} w={68} h={32} />
      <Label x={224} y={109}>
        GPUs
      </Label>
      <Label x={178} y={156}>
        Private boundary
      </Label>
    </>
  ),
};

export function ProjectDiagram({ name }: { name: DiagramKey }) {
  return (
    <svg
      viewBox="0 0 300 168"
      aria-hidden="true"
      className="dot-grid block h-auto w-full rounded-lg border border-line bg-bg"
      fill="none"
      stroke="var(--diagram)"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {diagrams[name]}
    </svg>
  );
}
