'use client'

import { useState } from 'react'

type Mode = 'home' | 'sleep' | 'away'
const KWH: Record<Mode, number> = { home: 1.2, sleep: 0.9, away: 0 }
const LABEL: Record<Mode, string> = { home: 'Home, 24°', sleep: 'Sleep, 25°', away: 'Away, AC off' }

function build(spans: [number, number, Mode][]): Mode[] {
  const out: Mode[] = []
  spans.forEach(([a, b, m]) => {
    for (let h = a; h < b; h++) out[h] = m
  })
  return out
}

const DAYS = {
  Weekdays: build([[0, 6, 'sleep'], [6, 8, 'home'], [8, 17, 'away'], [17, 22, 'home'], [22, 24, 'sleep']]),
  Weekend: build([[0, 8, 'sleep'], [8, 13, 'home'], [13, 16, 'away'], [16, 23, 'home'], [23, 24, 'sleep']]),
}
type Day = keyof typeof DAYS

export function Week() {
  const [day, setDay] = useState<Day>('Weekdays')
  const [hover, setHover] = useState<number | null>(null)
  const hours = DAYS[day]
  const used = hours.reduce((s, m) => s + KWH[m], 0)
  const without = hours.reduce((s, m) => s + (m === 'away' ? KWH.home : KWH[m]), 0)
  const saving = Math.round((1 - used / without) * 100)

  return (
    <div className="grid border border-line lg:grid-cols-[1fr_300px]">
      <div className="p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div role="tablist" aria-label="Day type" className="flex border border-line">
            {(Object.keys(DAYS) as Day[]).map((d) => (
              <button
                key={d}
                role="tab"
                type="button"
                aria-selected={day === d}
                onClick={() => setDay(d)}
                className={`px-4 py-2 text-sm transition ${day === d ? 'bg-ink text-white' : 'text-neutral-600 hover:bg-paper'}`}
              >
                {d}
              </button>
            ))}
          </div>
          <ul className="flex flex-wrap gap-5 text-sm text-neutral-600">
            <li className="flex items-center gap-2"><i className="size-2.5 bg-cool" />Home</li>
            <li className="flex items-center gap-2"><i className="size-2.5 bg-cool-deep" />Sleep</li>
            <li className="flex items-center gap-2"><i className="size-2.5 border border-dashed border-neutral-400" />Without Varlo</li>
          </ul>
        </div>

        <div className="relative mt-10" onMouseLeave={() => setHover(null)}>
          <div className="flex h-56 items-end gap-[3px]">
            {hours.map((m, h) => (
              <button
                key={h}
                type="button"
                onMouseEnter={() => setHover(h)}
                onFocus={() => setHover(h)}
                onBlur={() => setHover(null)}
                aria-label={`${String(h).padStart(2, '0')}:00, ${LABEL[m]}, ${KWH[m]} kilowatt hours`}
                className="relative flex h-full flex-1 items-end outline-offset-1"
              >
                {m === 'away' && <span className="absolute inset-x-0 bottom-0 h-full border border-dashed border-neutral-300" />}
                <span
                  className={`relative w-full transition-all duration-500 ${m === 'sleep' ? 'bg-cool-deep' : m === 'home' ? 'bg-cool' : ''} ${
                    hover !== null && hover !== h ? 'opacity-40' : ''
                  }`}
                  style={{ height: `${(KWH[m] / 1.2) * 100}%` }}
                />
              </button>
            ))}
          </div>
          {hover !== null && (
            <div
              className="pointer-events-none absolute -top-9 z-10 -translate-x-1/2 whitespace-nowrap bg-ink px-2.5 py-1.5 text-xs text-white"
              style={{ left: `${((hover + 0.5) / 24) * 100}%` }}
            >
              <span className="font-mono">{String(hover).padStart(2, '0')}:00</span> · {LABEL[hours[hover]]}
            </div>
          )}
          <div className="mt-3 flex justify-between font-mono text-xs text-neutral-400">
            {['00:00', '06:00', '12:00', '18:00', '24:00'].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-3 border-t border-line lg:grid-cols-1 lg:border-l lg:border-t-0">
        <div className="border-r border-line p-6 lg:border-b lg:border-r-0 md:p-8">
          <dt className="text-sm text-neutral-500">With Varlo</dt>
          <dd className="mt-2 font-mono text-3xl tracking-tight md:text-4xl">{used.toFixed(1)}<span className="text-base text-neutral-400"> kWh</span></dd>
        </div>
        <div className="border-r border-line p-6 lg:border-b lg:border-r-0 md:p-8">
          <dt className="text-sm text-neutral-500">Left running</dt>
          <dd className="mt-2 font-mono text-3xl tracking-tight text-neutral-400 md:text-4xl">{without.toFixed(1)}<span className="text-base"> kWh</span></dd>
        </div>
        <div className="bg-cool p-6 text-white md:p-8">
          <dt className="text-sm text-white/75">Used less</dt>
          <dd className="mt-2 font-mono text-3xl tracking-tight md:text-4xl">{saving}%</dd>
        </div>
      </dl>
    </div>
  )
}
