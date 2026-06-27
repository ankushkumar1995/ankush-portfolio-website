'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionHeading } from './section-heading'

type Tech = {
  name: string
  category: string
  years: number
  projects: number
  confidence: number
  desc: string
}

const stack: Tech[] = [
  { name: 'Node.js', category: 'Backend', years: 8, projects: 90, confidence: 98, desc: 'Event-driven APIs, streams, and high-throughput services.' },
  { name: 'Laravel', category: 'Backend', years: 6, projects: 60, confidence: 95, desc: 'Elegant PHP architecture for complex business logic.' },
  { name: 'NestJS', category: 'Backend', years: 4, projects: 30, confidence: 90, desc: 'Modular, testable enterprise service architecture.' },
  { name: 'PostgreSQL', category: 'Database', years: 7, projects: 80, confidence: 94, desc: 'Indexing, partitioning, and query optimization at scale.' },
  { name: 'MongoDB', category: 'Database', years: 6, projects: 55, confidence: 88, desc: 'Flexible document modeling for fast-moving products.' },
  { name: 'Redis', category: 'Database', years: 6, projects: 70, confidence: 92, desc: 'Caching, rate limiting, queues, and real-time state.' },
  { name: 'AWS', category: 'Cloud', years: 6, projects: 65, confidence: 90, desc: 'EC2, S3, Lambda, RDS, and cost-aware architecture.' },
  { name: 'Docker', category: 'DevOps', years: 7, projects: 85, confidence: 95, desc: 'Reproducible builds and containerized deployments.' },
  { name: 'Kubernetes', category: 'DevOps', years: 4, projects: 25, confidence: 84, desc: 'Orchestration, autoscaling, and zero-downtime rollouts.' },
  { name: 'Kafka', category: 'Architecture', years: 4, projects: 22, confidence: 86, desc: 'Event streaming backbones for distributed systems.' },
  { name: 'Next.js', category: 'Frontend', years: 5, projects: 40, confidence: 88, desc: 'Full-stack React with server components and edge.' },
  { name: 'TypeScript', category: 'Frontend', years: 6, projects: 95, confidence: 96, desc: 'Type-safe systems from database to UI.' },
]

const categories = ['All', 'Backend', 'Database', 'Cloud', 'DevOps', 'Architecture', 'Frontend']

export function TechStack() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? stack : stack.filter((t) => t.category === active)

  return (
    <section id="stack" className="w-full px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
      <SectionHeading
        index="03 / Arsenal"
        title={
          <>
            The <span className="text-primary">tech stack</span> behind the systems.
          </>
        }
        subtitle="Holographic capability cards — experience, project count, and confidence per technology."
      />

      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            className={`rounded-full border px-3 py-1.5 font-mono text-xs transition-colors sm:px-4 ${
              active === c
                ? 'border-primary bg-primary/15 text-primary'
                : 'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((t) => (
            <motion.div
              layout
              key={t.name}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.35 }}
              className="group relative overflow-hidden rounded-2xl border border-border glass p-5 transition-colors hover:border-primary/50"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 size-24 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-100" />
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-heading text-lg font-semibold">{t.name}</h3>
                  <span className="font-mono text-xs text-secondary">{t.category}</span>
                </div>
                <span className="flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[10px] text-accent">
                  <span className="size-1.5 animate-pulse rounded-full bg-accent" /> live
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {t.desc}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="rounded-lg border border-border bg-white/5 p-2">
                  <div className="text-primary">{t.years}y</div>
                  <div className="text-muted-foreground">experience</div>
                </div>
                <div className="rounded-lg border border-border bg-white/5 p-2">
                  <div className="text-primary">{t.projects}</div>
                  <div className="text-muted-foreground">projects</div>
                </div>
              </div>

              <div className="mt-4">
                <div className="mb-1 flex justify-between font-mono text-xs text-muted-foreground">
                  <span>confidence</span>
                  <span className="text-primary">{t.confidence}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${t.confidence}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
    </section>
  )
}
