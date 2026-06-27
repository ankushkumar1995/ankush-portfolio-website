'use client'

import { motion } from 'framer-motion'
import { Building2, TrendingUp } from 'lucide-react'
import { SectionHeading } from './section-heading'

const roles = [
  {
    company: 'Opellix',
    role: 'Founder & Principal Engineer',
    period: '2025 — Present',
    impact: 'Bootstrapped infra tooling used by early-adopter teams.',
    points: [
      'Designed the event-driven core handling 10M+ events/day',
      'Built CI/CD with zero-downtime blue-green deploys',
    ],
    tech: ['Node.js', 'Kafka', 'Kubernetes', 'PostgreSQL'],
  },
  {
    company: 'SaaS Company',
    role: 'Senior Backend Engineer',
    period: '2021 — 2023',
    impact: 'Cut p99 latency 62% and led the microservices migration.',
    points: [
      'Owned 24 services and the on-call reliability culture',
      'Introduced Redis caching layer saving 40% DB load',
    ],
    tech: ['NestJS', 'Redis', 'AWS', 'Docker'],
  },
  {
    company: 'Early-stage Startup',
    role: 'Backend Developer',
    period: '2019 — 2021',
    impact: 'Scaled the core API from 0 to 100k users.',
    points: [
      'Built the billing, auth, and notification systems',
      'Set up monitoring and the first automated test suite',
    ],
    tech: ['Laravel', 'MySQL', 'Vue', 'AWS'],
  },
]

export function Experience() {
  return (
    <section id="experience" className="w-full px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
      <SectionHeading
        index="07 / Career"
        title={
          <>
            Where I&apos;ve made <span className="text-primary">impact</span>.
          </>
        }
        subtitle="Enterprise dashboard view of roles, responsibilities, and measurable outcomes."
      />

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {roles.map((r, i) => (
          <motion.div
            key={r.company}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: i * 0.1 }}
            className="flex flex-col rounded-2xl border border-border glass p-5 transition-colors hover:border-primary/40"
          >
            <div className="mb-3 flex items-center gap-2">
              <span className="grid size-9 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                <Building2 className="size-4" />
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {r.period}
              </span>
            </div>
            <h3 className="font-heading text-lg font-semibold">{r.role}</h3>
            <p className="text-sm text-secondary">{r.company}</p>

            <div className="mt-3 flex items-start gap-2 rounded-lg border border-accent/20 bg-accent/5 p-2.5 text-xs text-accent">
              <TrendingUp className="mt-0.5 size-3.5 shrink-0" />
              {r.impact}
            </div>

            <ul className="mt-4 flex-1 space-y-2 text-sm text-muted-foreground">
              {r.points.map((p) => (
                <li key={p} className="flex gap-2">
                  <span className="mt-1.5 size-1 shrink-0 rounded-full bg-primary" />
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {r.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-border bg-white/5 px-2 py-0.5 font-mono text-[10px]"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
    </section>
  )
}
