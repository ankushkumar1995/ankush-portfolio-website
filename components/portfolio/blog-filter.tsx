'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Clock, Tag } from 'lucide-react'
import type { BlogPost } from '@/lib/blog'
import { formatDate } from '@/lib/blog'

const tagColorMap: Record<string, string> = {
  Architecture: 'border-primary/40 bg-primary/10 text-primary',
  Backend:      'border-secondary/40 bg-secondary/10 text-secondary',
  Database:     'border-accent/40 bg-accent/10 text-accent',
  Performance:  'border-yellow-500/40 bg-yellow-500/10 text-yellow-400',
  'Node.js':    'border-secondary/40 bg-secondary/10 text-secondary',
  Kafka:        'border-primary/40 bg-primary/10 text-primary',
  Redis:        'border-destructive/40 bg-destructive/10 text-destructive',
  PostgreSQL:   'border-accent/40 bg-accent/10 text-accent',
}

type Props = {
  posts: BlogPost[]
  allTags: string[]
}

export function BlogFilter({ posts, allTags }: Props) {
  const [active, setActive] = useState('All')

  const filtered = active === 'All'
    ? posts
    : posts.filter((p) => p.tags.includes(active))

  return (
    <>
      {/* Category pills */}
      <div className="mb-8 flex flex-wrap gap-2">
        {allTags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setActive(tag)}
            className={`rounded-full border px-3 py-1.5 font-mono text-xs transition-all ${
              active === tag
                ? 'border-primary bg-primary/15 text-primary'
                : 'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
            }`}
          >
            {tag}
            {tag !== 'All' && (
              <span className="ml-1.5 opacity-60">
                {posts.filter((p) => p.tags.includes(tag)).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Post grid */}
      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((post) => (
            <motion.div
              key={post.slug}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
            >
              <Link
                href={`/blog/${post.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border glass p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_8px_40px_-12px_rgba(0,245,255,0.2)]"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-primary/8 blur-2xl opacity-50 transition-opacity group-hover:opacity-100" />

                {/* Top row */}
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${tagColorMap[post.tag] ?? 'border-border text-muted-foreground'}`}>
                    <Tag className="size-2.5" />
                    {post.tag}
                  </span>
                  <span className="flex items-center gap-1 font-mono text-[10px] text-muted-foreground">
                    <Clock className="size-2.5" />
                    {post.readTime}
                  </span>
                </div>

                {/* Title */}
                <h2 className="flex-1 font-heading text-lg font-bold leading-snug tracking-tight transition-colors group-hover:text-primary">
                  {post.title}
                </h2>

                {/* Excerpt */}
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>

                {/* Tags */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 3).map((t) => (
                    <span key={t} className="rounded-md border border-border bg-white/5 px-1.5 py-0.5 font-mono text-[9px] text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                  <time className="font-mono text-xs text-muted-foreground">
                    {formatDate(post.date)}
                  </time>
                  <span className="flex items-center gap-1 font-mono text-xs text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    Read <ArrowUpRight className="size-3" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  )
}
