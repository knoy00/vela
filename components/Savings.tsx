'use client'

import { useState } from 'react'

const PRICE = 1450
const fmt = (n: number) => `GH₵ ${Math.round(n).toLocaleString('en-GH')}`

function Field({
  id,
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
}: {
  id: string
  label: string
  value: number
  display: string
  min: number
  max: number
  step: number
  onChange: (v: number) => void
}) {
  return (
    <div className="border-b border-line py-6 first:pt-0">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm text-neutral-600">
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-lg tabular-nums">
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-4 w-full"
      />
    </div>
  )
}

export function Savings() {
  const [spend, setSpend] = useState(600)
  const [away, setAway] = useState(9)
  const [units, setUnits] = useState(2)

  const share = Math.min(0.55, (away / 24) * (5 / 7) * 0.9 + (3 / 24) * (2 / 7) + 0.04)
  const monthly = spend * share
  const yearly = monthly * 12
  const payback = (PRICE * units) / Math.max(monthly, 1)

  return (
    <div className="grid border border-line lg:grid-cols-2">
      <div className="p-6 md:p-10">
        <Field id="spend" label="What you spend on AC power each month" value={spend} display={fmt(spend)} min={100} max={2500} step={50} onChange={setSpend} />
        <Field id="away" label="Hours the house is empty on a weekday" value={away} display={`${away} h`} min={0} max={14} step={1} onChange={setAway} />
        <Field id="units" label="AC units you would connect" value={units} display={String(units)} min={1} max={5} step={1} onChange={setUnits} />
        <p className="pt-6 text-xs leading-relaxed text-neutral-500">
          An illustrative estimate for a concept product. Real savings depend on your units, your tariff and how you live.
        </p>
      </div>
      <div className="flex flex-col justify-between bg-ink p-6 text-white md:p-10">
        <div>
          <p className="text-sm text-white/60">You could spend about</p>
          <p className="mt-2 font-mono text-5xl tracking-tight tabular-nums md:text-7xl">{fmt(monthly)}</p>
          <p className="mt-2 text-white/60">less each month on cooling</p>
        </div>
        <dl className="mt-12 grid grid-cols-2 border-t border-white/15">
          <div className="border-r border-white/15 pr-4 pt-5">
            <dt className="text-sm text-white/55">In a year</dt>
            <dd className="mt-1 font-mono text-2xl tabular-nums">{fmt(yearly)}</dd>
          </div>
          <div className="pl-5 pt-5">
            <dt className="text-sm text-white/55">Varlo pays for itself in</dt>
            <dd className="mt-1 font-mono text-2xl tabular-nums">
              {payback > 36 ? 'over 3 years' : `${Math.ceil(payback)} months`}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  )
}
