'use client'

import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { GitCommit, Star, Users, GitFork } from 'lucide-react'
import { SectionHeading } from './section-heading'

const stats = [
  { icon: GitCommit, label: 'Commits (yr)', value: '3,482' },
  { icon: Star, label: 'Stars', value: '6.1k' },
  { icon: Users, label: 'Followers', value: '2.4k' },
  { icon: GitFork, label: 'Repositories', value: '128' },
]

const languages = [
  { name: 'TypeScript', pct: 38, color: 'var(--color-neon-cyan)' },
  { name: 'JavaScript', pct: 26, color: 'var(--color-neon-green)' },
  { name: 'PHP', pct: 20, color: 'var(--color-neon-purple)' },
  { name: 'Go', pct: 16, color: 'var(--color-neon-danger)' },
]

const levelColors = [
  'rgba(255,255,255,0.06)',
  'rgba(0,245,255,0.25)',
  'rgba(0,245,255,0.45)',
  'rgba(0,245,255,0.7)',
  'rgba(0,245,255,1)',
]

export function GithubDashboard() {
  // Deterministic pseudo-random so server and client render identically.
  const grid = useMemo(
    () =>
      Array.from({ length: 53 * 7 }, (_, i) => {
        const seed = Math.sin(i * 12.9898 + 78.233) * 43758.5453
        const frac = seed - Math.floor(seed)
        return Math.floor(frac ** 1.6 * 5)
      }),
    [],
  )

  return (
    <section className="w-full px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
      <SectionHeading
        index="06 / Activity"
        title={
          <>
            Live from <span className="text-primary">GitHub</span>.
          </>
        }
        subtitle="Contribution rhythm, language mix, and the numbers that pile up from shipping daily."
      />

      <div className="grid gap-4 grid-cols-2 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="rounded-2xl border border-border glass p-4 sm:p-5"
          >
            <s.icon className="mb-2 size-4 text-primary sm:mb-3 sm:size-5" />
            <div className="font-heading text-xl font-bold sm:text-2xl">{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-border glass p-5 lg:col-span-2"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-mono text-sm text-muted-foreground">
              contribution graph
            </h3>
            <span className="font-mono text-xs text-primary">last 12 months</span>
          </div>
          <div className="scrollbar-thin overflow-x-auto pb-2">
            <div
              className="grid w-max grid-flow-col gap-1"
              style={{ gridTemplateRows: 'repeat(7, minmax(0, 1fr))' }}
            >
              {grid.map((lvl, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: (i % 53) * 0.004 }}
                  className="size-2.5 rounded-[2px] sm:size-3"
                  style={{ backgroundColor: levelColors[lvl] }}
                />
              ))}
            </div>
          </div>
          <div className="mt-3 flex items-center justify-end gap-1 font-mono text-[10px] text-muted-foreground">
            less
            {levelColors.map((c) => (
              <span
                key={c}
                className="size-2.5 rounded-[2px]"
                style={{ backgroundColor: c }}
              />
            ))}
            more
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-border glass p-5"
        >
          <h3 className="mb-4 font-mono text-sm text-muted-foreground">
            top languages
          </h3>
          <div className="space-y-4">
            {languages.map((l) => (
              <div key={l.name}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{l.name}</span>
                  <span className="font-mono text-muted-foreground">{l.pct}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${l.pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: l.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
    </section>
  )
}
