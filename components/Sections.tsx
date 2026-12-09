import { ArrowRight, BellRing, DoorOpen, Droplets, Gauge, Radar, RadioTower } from 'lucide-react'
import { Dial } from './Dial'
import { Savings } from './Savings'
import { Week } from './Week'

const wrap = 'mx-auto max-w-[1440px] px-5 md:px-10'

function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-semibold tracking-[-0.04em] ${className}`}>
      <svg viewBox="0 0 20 20" className="size-[0.9em]" aria-hidden>
        <path d="M2 4 L10 17 L18 4" fill="none" stroke="currentColor" strokeWidth="3" />
        <rect x="8.5" y="1" width="3" height="3" fill="#2a62ff" />
      </svg>
      varlo
    </span>
  )
}

function Heading({ title, body }: { title: React.ReactNode; body?: string }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
      <h2 className="max-w-2xl text-4xl font-medium leading-[1.02] tracking-[-0.04em] md:text-6xl">{title}</h2>
      {body && <p className="max-w-md text-lg leading-relaxed text-neutral-600 lg:justify-self-end">{body}</p>}
    </div>
  )
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur">
      <div className={`${wrap} flex h-16 items-center justify-between`}>
        <a href="#top" aria-label="Varlo home">
          <Wordmark className="text-2xl" />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 text-sm text-neutral-600 md:flex">
          <a href="#week" className="hover:text-ink">How it works</a>
          <a href="#savings" className="hover:text-ink">Savings</a>
          <a href="#app" className="hover:text-ink">App</a>
          <a href="#specs" className="hover:text-ink">Specs</a>
        </nav>
        <a href="#order" className="bg-ink px-4 py-2.5 text-sm font-medium text-white transition hover:bg-cool">
          Join the waitlist
        </a>
      </div>
    </header>
  )
}

export function Hero() {
  return (
    <section id="top" className="border-b border-line">
      <div className={`${wrap} grid lg:grid-cols-2`}>
        <div className="flex flex-col justify-between gap-14 py-16 md:py-24 lg:border-r lg:border-line lg:pr-14">
          <div>
            <h1 className="text-[clamp(3rem,6.6vw,6.4rem)] font-medium leading-[0.94] tracking-[-0.055em]">
              Cool when you&apos;re home.
              <br />
              <span className="text-neutral-400">Off when you&apos;re not.</span>
            </h1>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-neutral-600">
              Varlo sits on the wall next to your split AC. It learns when the house is full and when it is empty,
              and runs the cooling to match, so your prepaid units last longer.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href="#order" className="group inline-flex items-center gap-3 bg-ink px-6 py-4 font-medium text-white transition hover:bg-cool">
              Join the waitlist
              <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </a>
            <p className="text-sm text-neutral-500">
              <span className="font-mono text-ink">GH₵ 1,450</span> per room, when it launches
            </p>
          </div>
        </div>
        <div className="relative flex items-center justify-center bg-paper px-6 py-16 md:py-24">
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_right,#e7e7e5_1px,transparent_1px),linear-gradient(to_bottom,#e7e7e5_1px,transparent_1px)] bg-[size:48px_48px] opacity-60" />
          <div className="relative w-full max-w-[440px]">
            <Dial />
          </div>
        </div>
      </div>
    </section>
  )
}

export function Facts() {
  const f = [
    ['Learns your week', 'in about seven days, then keeps adjusting'],
    ['Works by infrared', 'with most split units, no rewiring'],
    ['Set up in minutes', 'stick it up, pair your phone, pick your AC'],
    ['Counts in cedis', 'shows what cooling costs you, not just kWh'],
  ]
  return (
    <section aria-label="Key facts" className="border-b border-line">
      <div className={`${wrap} grid grid-cols-2 lg:grid-cols-4`}>
        {f.map(([t, d], i) => (
          <div key={t} className={`py-8 pr-6 ${i % 2 ? 'pl-6 border-l border-line' : ''} ${i > 1 ? 'border-t border-line lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l lg:pl-6' : ''}`}>
            <p className="font-medium">{t}</p>
            <p className="mt-1 text-sm text-neutral-500">{d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function WeekSection() {
  return (
    <section id="week" className="scroll-mt-16 border-b border-line py-24 md:py-32">
      <div className={wrap}>
        <Heading
          title={<>Most AC power is spent on an empty house.</>}
          body="Varlo sees when everyone has left and switches the unit off, then has the room cool again before you walk in. Hover the day to see each hour."
        />
        <div className="mt-14">
          <Week />
        </div>
      </div>
    </section>
  )
}

const FEATURES = [
  { icon: Radar, title: 'Knows when the room is empty', body: 'A presence sensor checks for people, not just movement, so it will not switch off while you sit still and read.' },
  { icon: DoorOpen, title: 'Notices an open door', body: 'If the temperature jumps while the AC runs, Varlo pauses it and tells you a door or window is open.' },
  { icon: Droplets, title: 'Keeps humidity down', body: 'In the rainy season it runs dry mode first, which feels cooler at a higher setting.' },
  { icon: Gauge, title: 'Watches your units', body: 'Enter your meter top-ups and Varlo shows how many days of cooling you have left.' },
  { icon: BellRing, title: 'Ready before you are', body: 'It learns how long your room takes to cool and starts just early enough.' },
  { icon: RadioTower, title: 'Works offline', body: 'Your schedule lives on the device. If the internet goes down, Varlo keeps going.' },
]

export function Features() {
  return (
    <section className="border-b border-line py-24 md:py-32">
      <div className={wrap}>
        <Heading title="Small things that add up." />
        <div className="mt-14 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <div key={title} className="group border-b border-r border-line p-8 transition hover:bg-paper md:p-10">
              <Icon className="size-6 text-cool" strokeWidth={1.6} />
              <h3 className="mt-10 text-xl font-medium tracking-tight">{title}</h3>
              <p className="mt-3 leading-relaxed text-neutral-600">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Phone() {
  const rooms = [
    ['Living room', '24.0°', 'Cooling', true],
    ['Bedroom', '25.0°', 'Starts at 21:30', false],
    ['Office', 'Off', 'Empty since 13:10', false],
  ] as const
  return (
    <div className="w-[300px] border-[10px] border-ink bg-white shadow-[0_50px_80px_-40px_rgba(17,17,17,.5)]">
      <div className="flex items-center justify-between px-5 pt-4 font-mono text-[11px] text-neutral-500">
        <span>9:41</span>
        <span>78%</span>
      </div>
      <div className="px-5 pb-6 pt-5">
        <p className="text-sm text-neutral-500">Good evening</p>
        <p className="mt-1 text-2xl font-medium tracking-tight">Home is cooling</p>

        <div className="mt-5 bg-cool p-4 text-white">
          <p className="text-xs text-white/70">Units left at this rate</p>
          <p className="mt-1 font-mono text-3xl tracking-tight">11 days</p>
          <div className="mt-4 flex h-10 items-end gap-1">
            {[50, 72, 64, 40, 58, 30, 44].map((h, i) => (
              <span key={i} className={`flex-1 ${i === 5 ? 'bg-white' : 'bg-white/35'}`} style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="mt-1.5 flex justify-between font-mono text-[9px] text-white/60">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </div>
        </div>

        <ul className="mt-4 border-t border-line">
          {rooms.map(([name, temp, note, on]) => (
            <li key={name} className="flex items-center justify-between border-b border-line py-3">
              <div>
                <p className="text-sm font-medium">{name}</p>
                <p className="text-xs text-neutral-500">{note}</p>
              </div>
              <span className={`font-mono text-sm ${on ? 'text-cool' : 'text-neutral-400'}`}>{temp}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function AppSection() {
  return (
    <section id="app" className="scroll-mt-16 border-b border-line">
      <div className={`${wrap} grid lg:grid-cols-2`}>
        <div className="py-24 md:py-32 lg:pr-14">
          <h2 className="max-w-lg text-4xl font-medium leading-[1.02] tracking-[-0.04em] md:text-6xl">Every room, one quiet app.</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-neutral-600">
            See which rooms are cooling and why. Change a schedule in two taps. Get one useful message a week,
            not a stream of alerts.
          </p>
          <dl className="mt-12 max-w-md border-t border-line">
            {[
              ['Shared with the house', 'Everyone sees the same rooms. Only you change the schedule.'],
              ['Plain reasons', '"Off since 13:10, nobody home" instead of a silent change.'],
              ['Works on older phones', 'A light app built for Android Go and patchy data.'],
            ].map(([t, d]) => (
              <div key={t} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[180px_1fr] sm:gap-6">
                <dt className="font-medium">{t}</dt>
                <dd className="text-neutral-600">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative flex items-center justify-center overflow-hidden bg-cool py-20">
          <div aria-hidden className="absolute -right-20 -top-20 size-[420px] rounded-full border border-white/20" />
          <div aria-hidden className="absolute -bottom-32 -left-16 size-[520px] rounded-full border border-white/15" />
          <div className="relative">
            <Phone />
          </div>
        </div>
      </div>
    </section>
  )
}

export function SavingsSection() {
  return (
    <section id="savings" className="scroll-mt-16 border-b border-line py-24 md:py-32">
      <div className={wrap}>
        <Heading title="What would it save you?" body="Move the sliders. The numbers update as you go." />
        <div className="mt-14">
          <Savings />
        </div>
      </div>
    </section>
  )
}

const SPECS = [
  ['Size', '86 × 86 × 18 mm, fits a standard switch plate'],
  ['Display', 'Round 2.1 inch screen, readable in daylight'],
  ['Sensors', 'Temperature, humidity, presence, ambient light'],
  ['AC control', 'Infrared, works with most split units sold in Ghana'],
  ['Connection', 'Wi-Fi 2.4 GHz, Bluetooth for setup'],
  ['Power', 'USB-C or 220 V adapter, keeps its schedule through outages'],
]

const FAQ = [
  ['Will it work with my AC?', 'If your unit has a remote control, Varlo can almost certainly learn it. Pick the brand during setup, or point your remote at Varlo and press a few buttons.'],
  ['What happens during a power cut?', 'Varlo keeps its schedule and the time. When power returns it puts your AC back to what it should be doing.'],
  ['Does it need the internet?', 'Only for the app. The schedule and sensing run on the device itself.'],
  ['Can I still use my remote?', 'Yes. Varlo notices the change and treats it as a hint about what you like.'],
]

export function Specs() {
  return (
    <section id="specs" className="scroll-mt-16 border-b border-line py-24 md:py-32">
      <div className={`${wrap} grid gap-16 lg:grid-cols-2`}>
        <div>
          <h2 className="text-4xl font-medium tracking-[-0.04em] md:text-5xl">Specs</h2>
          <dl className="mt-10 border-t border-ink">
            {SPECS.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[120px_1fr] gap-6 border-b border-line py-4">
                <dt className="text-neutral-500">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="text-4xl font-medium tracking-[-0.04em] md:text-5xl">Questions</h2>
          <div className="mt-10 border-t border-ink">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group border-b border-line">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 font-medium">
                  {q}
                  <span aria-hidden className="relative size-3 shrink-0">
                    <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-ink" />
                    <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-ink transition group-open:rotate-90 group-open:opacity-0" />
                  </span>
                </summary>
                <p className="pb-6 pr-10 leading-relaxed text-neutral-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Order() {
  return (
    <section id="order" className="scroll-mt-16 bg-ink text-white">
      <div className={`${wrap} grid gap-12 py-24 md:py-32 lg:grid-cols-[1.2fr_1fr] lg:items-end`}>
        <h2 className="text-[clamp(2.8rem,6vw,5.8rem)] font-medium leading-[0.96] tracking-[-0.05em]">
          Be first when Varlo ships.
        </h2>
        <form className="w-full">
          <label htmlFor="email" className="text-sm text-white/60">
            Your email, and nothing else. One message when it is ready.
          </label>
          <div className="mt-3 flex border border-white/25 focus-within:border-white">
            <input id="email" type="email" required placeholder="you@example.com" className="min-w-0 flex-1 bg-transparent px-4 py-4 outline-none placeholder:text-white/35" />
            <button type="submit" className="bg-white px-6 font-medium text-ink transition hover:bg-cool hover:text-white">
              Join
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="overflow-hidden bg-ink text-white">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-6 text-sm text-white/55`}>
        <span>Varlo is a concept product, designed and built by Kelvin Yeboah.</span>
        <div className="flex gap-6">
          <a href="#week" className="hover:text-white">How it works</a>
          <a href="#savings" className="hover:text-white">Savings</a>
          <a href="#specs" className="hover:text-white">Specs</a>
        </div>
      </div>
      <p aria-hidden className={`${wrap} -mb-[3.5vw] select-none text-[27vw] font-semibold leading-[0.8] tracking-[-0.07em] text-white/[0.07]`}>
        varlo
      </p>
    </footer>
  )
}
