'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Cpu, GitBranch, Rocket, ShieldCheck, Target, Zap } from 'lucide-react'
import Image from 'next/image'
import { SectionHeading } from './section-heading'

const stats = [
  { label: 'Years Experience', value: 8, suffix: '+' },
  { label: 'Projects Shipped', value: 120, suffix: '+' },
  { label: 'Production Releases', value: 640, suffix: '' },
  { label: 'Open Source PRs', value: 230, suffix: '+' },
  { label: 'Late-night Deploys', value: 410, suffix: '' },
  { label: 'Cups of Coffee', value: 9800, suffix: '+' },
]

const principles = [
  {
    icon: Target,
    title: 'Mission',
    body: 'Build backend systems that stay invisible — fast, reliable, and quietly handling scale.',
  },
  {
    icon: Cpu,
    title: 'Engineering Philosophy',
    body: 'Simplicity over cleverness. Boring, observable architecture beats fragile magic.',
  },
  {
    icon: ShieldCheck,
    title: 'Work Ethics',
    body: 'Ship with tests, monitoring, and rollbacks. If it is not measurable, it is not done.',
  },
  {
    icon: Zap,
    title: 'Problem Solving',
    body: 'Profile first, optimize second. Every millisecond and every query budget counts.',
  },
]

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    let raf = 0
    const start = performance.now()
    const dur = 1400
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(Math.round(eased * value))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <span ref={ref}>
      {n.toLocaleString()}
      {suffix}
    </span>
  )
}

export function About() {
  return (
    <section id="about" className="w-full px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
      <SectionHeading
        index="01 / Profile"
        title={
          <>
            An <span className="text-primary">AI profile</span> of how I build.
          </>
        }
        subtitle="Not a résumé — an operating manual. Here is the philosophy, the numbers, and the principles that drive every system I ship."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-2">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="rounded-2xl border border-border glass p-4 sm:p-5"
            >
              <div className="font-heading text-xl font-bold text-primary sm:text-2xl lg:text-3xl">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-[11px] text-muted-foreground sm:text-xs lg:text-sm">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl border border-border glass p-6"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-primary/10 to-transparent" />

          {/* Photo + status row */}
          <div className="mb-4 flex items-center gap-3">
            <div
              className="relative size-12 shrink-0 overflow-hidden rounded-full border-2 border-primary/50"
              style={{ boxShadow: '0 0 16px -4px rgba(0,245,255,0.4)' }}
            >
              <Image
                src="/photoprofile.png"
                alt="Ankush"
                fill
                sizes="48px"
                className="object-cover object-top"
              />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-heading text-sm font-semibold">Ankush</span>
              <div className="flex items-center gap-1.5 font-mono text-xs text-primary">
                <GitBranch className="size-3" /> status: shipping
              </div>
            </div>
          </div>

          <p className="text-pretty leading-relaxed text-muted-foreground">
            Currently architecting distributed systems and developer tooling.
            Obsessed with throughput, observability, and the art of making
            complex infrastructure feel effortless.
          </p>
          <div className="mt-6 flex items-center gap-2 text-sm">
            <Rocket className="size-4 text-accent" />
            <span className="text-accent">Future: founder-grade products.</span>
          </div>
        </motion.div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group rounded-2xl border border-border glass p-5 transition-colors hover:border-primary/40"
          >
            <span className="mb-4 grid size-10 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-transform group-hover:scale-110">
              <p.icon className="size-5" />
            </span>
            <h3 className="font-heading text-lg font-semibold">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {p.body}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
    </section>
  )
}
