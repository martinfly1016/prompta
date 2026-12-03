'use client'

import { useId } from 'react'
import {
  STAGE,
  type FigureLayout,
  type StageLayout,
} from '@/lib/height-difference/simulator'

const FIGURE_FILL = { A: '#0284c7', B: '#e11d48' } as const

/** Read-only SVG silhouette shared by the simulator and the free maker page. */
export function SimulatorStage({ layout }: { layout: StageLayout }) {
  const maskId = useId().replace(/:/g, '')
  const { a, b, frame } = layout
  return (
    <svg
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      className="w-full h-auto rounded-lg bg-slate-100"
      role="img"
      data-testid="height-sim-stage"
      data-gap-cm={layout.gapCm}
      aria-label={`${a.label} ${a.heightCm}cm、${b.label} ${b.heightCm}cm、差 ${layout.gapCm}cm`}
    >
      <defs>
        <linearGradient id={`${maskId}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>
        <mask id={maskId}>
          <rect width={layout.width} height={layout.height} fill="white" />
          <rect x={frame.x} y={frame.y} width={frame.w} height={frame.h} fill="black" />
        </mask>
      </defs>
      <rect width={layout.width} height={layout.height} fill={`url(#${maskId}-bg)`} />
      {rulerTicks(layout.floorY).map((tick) => (
        <g key={tick.cm}>
          <line x1={28} y1={tick.y} x2={layout.width - 16} y2={tick.y} stroke="#cbd5e1" strokeDasharray="2 6" />
          <text x={8} y={tick.y + 4} fill="#64748b" fontSize="11">{tick.cm}</text>
        </g>
      ))}
      <line x1={24} y1={layout.floorY} x2={layout.width - 16} y2={layout.floorY} stroke="#334155" strokeWidth="3" />
      <text x={32} y={layout.floorY + 16} fill="#475569" fontSize="11">床</text>
      {layout.wall && <rect x={layout.wall.x} y={layout.wall.y} width={layout.wall.w} height={layout.wall.h} rx="2" fill="#94a3b8" />}
      <Figure fig={a} fill={FIGURE_FILL.A} />
      <Figure fig={b} fill={FIGURE_FILL.B} />
      <rect
        width={layout.width}
        height={layout.height}
        fill="rgba(15,23,42,0.45)"
        mask={`url(#${maskId})`}
      />
      <rect
        x={frame.x}
        y={frame.y}
        width={frame.w}
        height={frame.h}
        fill="none"
        stroke="#0284c7"
        strokeWidth="2"
        data-testid="height-sim-frame"
        data-frame-h={Math.round(frame.h)}
      />
      <HeightLabel fig={a} fill={FIGURE_FILL.A} />
      <HeightLabel fig={b} fill={FIGURE_FILL.B} />
      {layout.gapCm > 0 && (
        <g>
          <line
            x1={layout.width - 30}
            y1={Math.min(a.topY, b.topY)}
            x2={layout.width - 30}
            y2={Math.max(a.topY, b.topY)}
            stroke="#0369a1"
            strokeWidth="2"
          />
          <text x={layout.width - 36} y={(a.topY + b.topY) / 2} textAnchor="end" fill="#0369a1" fontSize="12" fontWeight="700">
            {layout.gapCm}cm
          </text>
        </g>
      )}
    </svg>
  )
}

function rulerTicks(floorY: number) {
  const ticks = []
  for (let cm = 120; cm <= 210; cm += 30) {
    ticks.push({ cm, y: floorY - cm * STAGE.pxPerCm })
  }
  return ticks
}

function Figure({ fig, fill }: { fig: FigureLayout; fill: string }) {
  const hx = fig.cx + fig.headShiftX
  const armWidth = Math.max(7, fig.shoulderHalf * 0.34)
  return (
    <g data-testid={`height-sim-figure-${fig.id.toLowerCase()}`} data-top={Math.round(fig.topY)} data-cx={Math.round(fig.cx)} data-shoulder={Math.round(fig.shoulderHalf)}>
      <ellipse cx={fig.cx} cy={fig.footY + 2} rx={fig.hipHalf + 10} ry="5" fill="rgba(15,23,42,0.12)" />
      <line x1={fig.armL.x1} y1={fig.armL.y1} x2={fig.armL.x2} y2={fig.armL.y2} stroke={fill} strokeWidth={armWidth} strokeLinecap="round" />
      <line x1={fig.armR.x1} y1={fig.armR.y1} x2={fig.armR.x2} y2={fig.armR.y2} stroke={fill} strokeWidth={armWidth} strokeLinecap="round" />
      <path
        d={`M ${fig.cx - fig.hipHalf * 0.85} ${fig.hipY}
            L ${fig.cx - fig.hipHalf * 0.55} ${fig.kneeY}
            L ${fig.cx - fig.hipHalf * 0.35} ${fig.footY}
            L ${fig.cx - 3} ${fig.footY}
            L ${fig.cx - 2} ${fig.kneeY}
            L ${fig.cx - 1} ${fig.hipY} Z`}
        fill={fill}
      />
      <path
        d={`M ${fig.cx + fig.hipHalf * 0.85} ${fig.hipY}
            L ${fig.cx + fig.hipHalf * 0.55} ${fig.kneeY}
            L ${fig.cx + fig.hipHalf * 0.35} ${fig.footY}
            L ${fig.cx + 3} ${fig.footY}
            L ${fig.cx + 2} ${fig.kneeY}
            L ${fig.cx + 1} ${fig.hipY} Z`}
        fill={fill}
      />
      <path
        d={`M ${fig.cx - fig.shoulderHalf} ${fig.shoulderY}
            Q ${fig.cx} ${fig.shoulderY - 8} ${fig.cx + fig.shoulderHalf} ${fig.shoulderY}
            L ${fig.cx + fig.hipHalf} ${fig.hipY}
            Q ${fig.cx} ${fig.hipY + 8} ${fig.cx - fig.hipHalf} ${fig.hipY} Z`}
        fill={fill}
      />
      <rect x={hx - 4} y={fig.headCy + fig.headR - 2} width="8" height="10" rx="2" fill={fill} />
      <circle cx={hx} cy={fig.headCy} r={fig.headR} fill={fill} />
      <circle cx={hx + fig.eyeDx * 0.3} cy={fig.headCy + 1} r={fig.headR * 0.68} fill="#fff7ed" />
      <circle cx={hx + fig.eyeDx - 3} cy={fig.headCy + fig.eyeDy} r="1.4" fill="#0f172a" />
      <circle cx={hx + fig.eyeDx + 3} cy={fig.headCy + fig.eyeDy} r="1.4" fill="#0f172a" />
    </g>
  )
}

function HeightLabel({ fig, fill }: { fig: FigureLayout; fill: string }) {
  const text = `${fig.label.slice(0, 8)} ${fig.heightCm}cm`
  const width = Math.max(74, text.length * 7.2)
  const x = fig.cx - width / 2
  const y = fig.topY - 22
  return (
    <g>
      <rect x={x} y={y} width={width} height="18" rx="9" fill="white" stroke={fill} />
      <text x={fig.cx} y={y + 13} textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="700">{text}</text>
    </g>
  )
}
