import Link from 'next/link'
import { AnimatedBackground } from '@/components/portfolio/animated-background'
import { SiteNav } from '@/components/portfolio/site-nav'
import { SiteFooter } from '@/components/portfolio/site-footer'
import { posts, getAllTags } from '@/lib/blog'
import type { Metadata } from 'next'
import { BlogFilter } from '@/components/portfolio/blog-filter'
import { Rss } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Blog — Ankush',
  description: 'Thoughts on backend engineering, distributed systems, and building products.',
}

export default function BlogPage() {
  const allTags = getAllTags()
  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  return (
    <>
      <AnimatedBackground />
      <SiteNav />

      <main className="relative w-full overflow-x-hidden">

        {/* ── Hero ── */}
        <section className="w-full px-4 pb-12 pt-32 sm:px-6 md:pt-40">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-primary">
                  <span className="h-px w-8 bg-primary/60" />
                  Dev Log
                </div>
                <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
                  Thinking out loud{' '}
                  <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    in public.
                  </span>
                </h1>
                <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
                  Raw notes on backend engineering, architecture decisions, and production war stories.
                  No fluff — just what actually works.
                </p>
              </div>
              <div className="hidden shrink-0 items-center gap-2 rounded-xl border border-primary/30 bg-primary/5 px-4 py-2 lg:flex">
                <Rss className="size-4 text-primary" />
                <span className="font-mono text-xs text-primary">RSS Feed</span>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                { label: 'Articles', value: posts.length },
                { label: 'Categories', value: allTags.length - 1 },
                { label: 'Total read time', value: `${posts.reduce((a, p) => a + parseInt(p.readTime), 0)} min` },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-border glass px-4 py-2 text-sm">
                  <span className="font-heading font-bold text-primary">{s.value}</span>
                  <span className="ml-2 text-muted-foreground">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Content ── */}
        <section className="w-full px-4 pb-28 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 h-px bg-gradient-to-r from-primary/40 via-secondary/20 to-transparent" />
            <BlogFilter posts={sortedPosts} allTags={allTags} />
            <div className="mt-10 rounded-2xl border border-dashed border-border p-8 text-center">
              <span className="font-mono text-xs text-muted-foreground">
                <span className="text-primary">$</span> more posts deploying soon...{' '}
                <span className="inline-block h-3 w-1.5 animate-pulse bg-primary align-middle" />
              </span>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
