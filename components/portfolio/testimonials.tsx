'use client'

import { Quote } from 'lucide-react'
import { SectionHeading } from './section-heading'

const items = [
  {
    quote:
      'Ankush rebuilt our backend and our p99 dropped off a cliff. He thinks in systems, not tickets.',
    name: 'Sarah Chen',
    role: 'CTO, FinScale',
  },
  {
    quote:
      'The most reliable engineer I have worked with. Ships fast, breaks nothing, documents everything.',
    name: 'Marcus Reid',
    role: 'VP Engineering, Larkfield',
  },
  {
    quote:
      'He turned a fragile monolith into a clean event-driven platform. Our scaling problems just vanished.',
    name: 'Priya Nair',
    role: 'Founder, LabOps',
  },
  {
    quote:
      'Rare mix of deep technical skill and product sense. He owns outcomes, not just code.',
    name: 'David Okoro',
    role: 'Head of Product, Opella',
  },
  {
    quote:
      'Our infra costs dropped 40% after his caching redesign. Worth every minute.',
    name: 'Elena Sokolov',
    role: 'Engineering Lead, Streamly',
  },
]

function Card({ q }: { q: (typeof items)[number] }) {
  return (
    <figure className="w-[260px] shrink-0 rounded-2xl border border-border glass p-5 sm:w-[300px] lg:w-[360px]">
      <Quote className="mb-3 size-6 text-primary/60" />
      <blockquote className="text-sm leading-relaxed text-foreground">
        {q.quote}
      </blockquote>
      <figcaption className="mt-4 flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-full border border-primary/30 bg-primary/10 font-heading text-sm font-bold text-primary">
          {q.name.charAt(0)}
        </span>
        <span>
          <span className="block text-sm font-medium">{q.name}</span>
          <span className="block font-mono text-xs text-muted-foreground">
            {q.role}
          </span>
        </span>
      </figcaption>
    </figure>
  )
}

export function Testimonials() {
  const doubled = [...items, ...items]
  return (
    <section className="w-full px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
      <SectionHeading
        index="08 / Signal"
        title={
          <>
            Trusted by <span className="text-primary">teams</span>.
          </>
        }
        subtitle="What founders and engineering leaders say after shipping with me."
      />

      <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max gap-4 [animation:marquee_40s_linear_infinite] group-hover:[animation-play-state:paused]">
          {doubled.map((q, i) => (
            <Card key={i} q={q} />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
      </div>
    </section>
  )
}
