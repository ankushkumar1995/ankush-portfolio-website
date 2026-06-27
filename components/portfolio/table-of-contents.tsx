'use client'

import { useEffect, useState } from 'react'
import { Hash } from 'lucide-react'
import { motion } from 'framer-motion'

type Heading = { id: string; title: string }

export function TableOfContents({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    headings.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id) },
        { rootMargin: '-20% 0% -70% 0%' }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [headings])

  return (
    <div className="rounded-2xl border border-border glass p-5">
      <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
        <Hash className="size-3" /> Contents
      </p>
      <ol className="space-y-1">
        {headings.map((h, idx) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              className={`group flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition-all ${
                active === h.id
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {active === h.id && (
                <motion.span
                  layoutId="toc-indicator"
                  className="h-3 w-0.5 rounded-full bg-primary"
                />
              )}
              {active !== h.id && <span className="h-3 w-0.5 rounded-full bg-transparent" />}
              <span className="font-mono text-[9px] text-primary/40">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="line-clamp-1 leading-snug">{h.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}
