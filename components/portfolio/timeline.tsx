'use client'

import { motion } from 'framer-motion'
import { SectionHeading } from './section-heading'

const items = [
  {
    year: '2017',
    title: 'B.Tech, Computer Science',
    org: 'University',
    body: 'Fell in love with systems, networks, and the Linux kernel. Built my first REST API at 2am.',
    tag: 'Education',
  },
  {
    year: '2019',
    title: 'Backend Developer',
    org: 'Early-stage Startup',
    body: 'Owned the Node.js + PostgreSQL core. Scaled from 0 to 100k users and learned what production really means.',
    tag: 'Career',
  },
  {
    year: '2021',
    title: 'Senior Backend Engineer',
    org: 'SaaS Company',
    body: 'Led microservices migration with Kafka & Redis. Cut p99 latency by 62% and built the on-call culture.',
    tag: 'Career',
  },
  {
    year: '2023',
    title: 'System Architect & Freelancer',
    org: 'Independent',
    body: 'Designed multi-tenant ERP and ITSM platforms. Delivered enterprise systems for clients across 3 continents.',
    tag: 'Freelance',
  },
  {
    year: '2025',
    title: 'Founder — Opellix',
    org: 'Startup Journey',
    body: 'Building developer-first infrastructure tooling. Current mission: make backend complexity disappear.',
    tag: 'Startup',
  },
]

export function Timeline() {
  return (
    <section id="timeline" className="w-full px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
      <SectionHeading
        index="02 / Journey"
        title={
          <>
            From first commit to <span className="text-primary">founder</span>.
          </>
        }
        subtitle="A timeline of the systems, teams, and decisions that shaped how I engineer today."
      />

      <div className="relative pl-6 sm:pl-0">
        {/* spine */}
        <div className="absolute left-2 top-0 h-full w-px bg-gradient-to-b from-primary via-secondary to-transparent sm:left-1/2 sm:-translate-x-1/2" />

        <div className="space-y-8 sm:space-y-10">
          {items.map((item, i) => {
            const left = i % 2 === 0
            return (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55 }}
                className={`relative sm:flex sm:items-center sm:gap-8 ${
                  left ? 'sm:flex-row' : 'sm:flex-row-reverse'
                }`}
              >
                {/* dot */}
                <span className="absolute -left-[1.3rem] top-1.5 grid size-3.5 place-items-center rounded-full border border-primary bg-background sm:-left-0 sm:left-1/2 sm:-translate-x-1/2">
                  <span className="size-1.5 rounded-full bg-primary glow-cyan" />
                </span>

                <div className="sm:w-1/2">
                  <div
                    className={`rounded-2xl border border-border glass p-4 transition-colors hover:border-primary/40 sm:p-5 ${
                      left ? 'sm:text-right' : ''
                    }`}
                  >
                    <div
                      className={`mb-2 flex items-center gap-2 ${
                        left ? 'sm:justify-end' : ''
                      }`}
                    >
                      <span className="rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-xs text-primary">
                        {item.year}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="font-heading text-base font-semibold sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="text-sm text-secondary">{item.org}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                  </div>
                </div>
                <div className="hidden sm:block sm:w-1/2" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
    </section>
  )
}
