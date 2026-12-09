'use client'

import { useCallback, useRef, useState } from 'react'

const MIN = 16
const MAX = 30
const ROOM = 29
const C = 150
const R = 118
const TICKS = 61

const toAngle = (v: number) => -135 + ((v - MIN) / (MAX - MIN)) * 270
function point(r: number, deg: number) {
  const a = ((deg - 90) * Math.PI) / 180
  const round = (n: number) => Math.round(n * 100) / 100
  return [round(C + r * Math.cos(a)), round(C + r * Math.sin(a))] as const
}
function arc(r: number, a0: number, a1: number) {
  const [x0, y0] = point(r, a0)
  const [x1, y1] = point(r, a1)
  return `M ${x0} ${y0} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`
}

export function Dial() {
  const [value, setValue] = useState(24)
  const svg = useRef<SVGSVGElement>(null)
  const dragging = useRef(false)

  const fromPointer = useCallback((e: React.PointerEvent) => {
    const r = svg.current!.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * 300 - C
    const y = ((e.clientY - r.top) / r.height) * 300 - C
    let deg = (Math.atan2(x, -y) * 180) / Math.PI
    deg = Math.max(-135, Math.min(135, deg))
    const v = MIN + ((deg + 135) / 270) * (MAX - MIN)
    setValue(Math.round(v * 2) / 2)
  }, [])

  const onKey = (e: React.KeyboardEvent) => {
    const step = { ArrowUp: 0.5, ArrowRight: 0.5, ArrowDown: -0.5, ArrowLeft: -0.5, PageUp: 2, PageDown: -2 }[e.key]
    if (e.key === 'Home') setValue(MIN)
    else if (e.key === 'End') setValue(MAX)
    else if (step) setValue((v) => Math.min(MAX, Math.max(MIN, v + step)))
    else return
    e.preventDefault()
  }

  const cooling = value < ROOM
  const t = (value - MIN) / (MAX - MIN)
  const angle = toAngle(value)
  const [kx, ky] = point(R, angle)
  const status = cooling ? `Cooling to ${value.toFixed(1)}°` : 'Fan only'

  return (
    <div className="w-full max-w-[420px] select-none">
      <div className="relative aspect-square border border-line bg-white shadow-[0_40px_80px_-40px_rgba(17,17,17,.35)]">
        <div
          aria-hidden
          className="absolute inset-[14%] rounded-full transition-[opacity] duration-500"
          style={{
            background: 'radial-gradient(circle, rgba(42,98,255,.22), rgba(42,98,255,0) 70%)',
            opacity: cooling ? 0.25 + (1 - t) * 0.75 : 0,
          }}
        />
        <svg
          ref={svg}
          viewBox="0 0 300 300"
          className="absolute inset-0 h-full w-full touch-none"
          onPointerDown={(e) => {
            dragging.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
            fromPointer(e)
          }}
          onPointerMove={(e) => dragging.current && fromPointer(e)}
          onPointerUp={() => (dragging.current = false)}
        >
          {Array.from({ length: TICKS }, (_, i) => {
            const a = -135 + (i / (TICKS - 1)) * 270
            const on = a <= angle
            const major = i % 10 === 0
            const [x0, y0] = point(major ? 136 : 139, a)
            const [x1, y1] = point(146, a)
            return (
              <line
                key={i}
                x1={x0}
                y1={y0}
                x2={x1}
                y2={y1}
                stroke={on ? '#2a62ff' : '#d4d4d1'}
                strokeWidth={major ? 2 : 1.2}
              />
            )
          })}
          <path d={arc(R, -135, 135)} fill="none" stroke="#efefed" strokeWidth="10" />
          <path d={arc(R, -135, Math.max(-134.9, angle))} fill="none" stroke="#2a62ff" strokeWidth="10" />
          <g
            role="slider"
            tabIndex={0}
            aria-label="Target temperature"
            aria-valuemin={MIN}
            aria-valuemax={MAX}
            aria-valuenow={value}
            aria-valuetext={`${value.toFixed(1)} degrees. ${status}`}
            onKeyDown={onKey}
            className="cursor-grab outline-none active:cursor-grabbing [&:focus-visible>circle:first-child]:stroke-ink"
          >
            <circle cx={kx} cy={ky} r="16" fill="#fff" stroke="#2a62ff" strokeWidth="2" />
            <circle cx={kx} cy={ky} r="5" fill="#2a62ff" />
          </g>
        </svg>

        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="text-center">
            <p className="text-sm text-neutral-500">{status}</p>
            <p className="mt-1 font-mono text-[clamp(48px,15vw,72px)] font-medium leading-none tracking-[-0.06em] tabular-nums">
              {value.toFixed(1)}
              <span className="align-top text-3xl text-neutral-400">°</span>
            </p>
            <p className="mt-3 flex items-center justify-center gap-2 text-sm text-neutral-500">
              <span className="inline-block size-1.5 bg-heat" />
              Room {ROOM}°
            </p>
          </div>
        </div>
      </div>
      <div className="flex border-x border-b border-line text-sm">
        <button
          type="button"
          onClick={() => setValue((v) => Math.max(MIN, v - 0.5))}
          aria-label="Lower target by half a degree"
          className="flex-1 py-3 transition hover:bg-paper"
        >
          −
        </button>
        <p className="flex flex-[2] items-center justify-center border-x border-line text-neutral-500">Drag the ring or use arrow keys</p>
        <button
          type="button"
          onClick={() => setValue((v) => Math.min(MAX, v + 0.5))}
          aria-label="Raise target by half a degree"
          className="flex-1 py-3 transition hover:bg-paper"
        >
          +
        </button>
      </div>
    </div>
  )
}
