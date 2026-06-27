'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Gauge, Shield, Layers } from 'lucide-react'
import { GithubIcon } from './brand-icons'
import { SectionHeading } from './section-heading'

const projects = [
  {
    name: 'Opellix',
    tagline: 'Developer infrastructure platform',
    desc: 'A multi-tenant platform that turns backend complexity into a few API calls. Event-driven core with Kafka, Redis caching, and zero-downtime deploys.',
    stack: ['Node.js', 'Kafka', 'PostgreSQL', 'Kubernetes'],
    metrics: [
      { icon: Gauge, label: 'p99 latency', value: '42ms' },
      { icon: Layers, label: 'services', value: '24' },
      { icon: Shield, label: 'uptime', value: '99.98%' },
    ],
    accent: 'primary',
  },
  {
    name: 'PrepMaster',
    tagline: 'AI exam-prep SaaS',
    desc: 'Adaptive learning engine serving personalized question sets. Handles 50k concurrent learners with smart caching and queue-based grading.',
    stack: ['Laravel', 'Redis', 'MySQL', 'AWS'],
    metrics: [
      { icon: Gauge, label: 'requests/day', value: '4.2M' },
      { icon: Layers, label: 'users', value: '180k' },
      { icon: Shield, label: 'uptime', value: '99.95%' },
    ],
    accent: 'secondary',
  },
  {
    name: 'Lab SaaS',
    tagline: 'Diagnostics management cloud',
    desc: 'End-to-end lab operations: sample tracking, billing, and reporting. HIPAA-aware data handling with full audit trails.',
    stack: ['NestJS', 'PostgreSQL', 'Docker', 'AWS'],
    metrics: [
      { icon: Gauge, label: 'reports/mo', value: '320k' },
      { icon: Layers, label: 'labs', value: '90+' },
      { icon: Shield, label: 'compliance', value: 'HIPAA' },
    ],
    accent: 'accent',
  },
  {
    name: 'Enterprise ERP',
    tagline: 'Modular business operating system',
    desc: 'Inventory, HR, finance, and CRM in one composable platform. Built for white-label deployment across 3 continents.',
    stack: ['Laravel', 'Vue', 'Redis', 'MySQL'],
    metrics: [
      { icon: Gauge, label: 'modules', value: '12' },
      { icon: Layers, label: 'tenants', value: '60+' },
      { icon: Shield, label: 'SLA', value: '99.9%' },
    ],
    accent: 'primary',
  },
]

const accentMap: Record<string, string> = {
  primary: 'from-primary/20',
  secondary: 'from-secondary/20',
  accent: 'from-accent/20',
}

export function Projects() {
  return (
    <section id="projects" className="w-full px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
      <SectionHeading
        index="04 / Builds"
        title={
          <>
            Products shipped like <span className="text-primary">launches</span>.
          </>
        }
        subtitle="Each project is a production system with real architecture, real metrics, and real users."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article
            key={p.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: (i % 2) * 0.1 }}
            className="group relative overflow-hidden rounded-3xl border border-border glass p-6 transition-all hover:-translate-y-1 hover:border-primary/50"
          >
            <div
              className={`pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-gradient-to-br ${
                accentMap[p.accent]
              } to-transparent blur-2xl`}
            />
            <div className="relative">
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-heading text-2xl font-bold">{p.name}</h3>
                  <p className="font-mono text-xs text-secondary">{p.tagline}</p>
                </div>
                <div className="flex gap-2">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${p.name} source`}
                    className="grid size-9 place-items-center rounded-lg border border-border transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <GithubIcon className="size-4" />
                  </a>
                  <a
                    href="#contact"
                    aria-label={`${p.name} live`}
                    className="grid size-9 place-items-center rounded-lg border border-border transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {p.desc}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-border bg-white/5 px-2 py-1 font-mono text-[11px] text-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                {p.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-border bg-white/5 p-3 text-center"
                  >
                    <m.icon className="mx-auto mb-1 size-4 text-primary" />
                    <div className="font-heading text-sm font-bold">{m.value}</div>
                    <div className="text-[10px] text-muted-foreground">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
    </section>
  )
}
