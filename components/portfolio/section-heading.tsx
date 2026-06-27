'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export function SectionHeading({
  index,
  title,
  subtitle,
}: {
  index: string
  title: ReactNode
  subtitle?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className="mb-10 md:mb-16"
    >
      <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-primary">
        <span className="h-px w-8 bg-primary/60" />
        {index}
      </div>
      <h2 className="text-balance text-2xl font-bold leading-tight sm:text-3xl md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  )
}
