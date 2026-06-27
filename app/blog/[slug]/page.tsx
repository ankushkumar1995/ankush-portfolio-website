import { notFound } from 'next/navigation'
import Link from 'next/link'
import { AnimatedBackground } from '@/components/portfolio/animated-background'
import { SiteNav } from '@/components/portfolio/site-nav'
import { SiteFooter } from '@/components/portfolio/site-footer'
import { getPost, getRelatedPosts, getRecentPosts, extractHeadings, formatDate, posts } from '@/lib/blog'
import { ArrowLeft, ArrowUpRight, Clock, Tag, Calendar, BookOpen, Hash } from 'lucide-react'
import { ReadingProgress } from '@/components/portfolio/reading-progress'
import { TableOfContents } from '@/components/portfolio/table-of-contents'
import { ShareButtons } from '@/components/portfolio/share-buttons'
import type { Metadata } from 'next'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  return {
    title: `${post.title} — Ankush`,
    description: post.excerpt,
  }
}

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

/* ─── Inline markdown formatters ─────────────────────────────── */
function inlineFormat(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**'))
      return <strong key={i} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>
    if (part.startsWith('`') && part.endsWith('`'))
      return <code key={i} className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.875em] text-primary">{part.slice(1, -1)}</code>
    return part
  })
}

function renderContent(md: string) {
  const lines = md.split('\n')
  const elements: React.ReactNode[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]

    // Code block
    if (line.startsWith('```')) {
      const lang = line.slice(3).trim()
      const codeLines: string[] = []
      i++
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeLines.push(lines[i])
        i++
      }
      elements.push(
        <div key={`code-${i}`} className="relative my-6 overflow-hidden rounded-xl border border-border bg-[#0a0e18]">
          <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
            <span className="font-mono text-[10px] text-primary/60">{lang || 'code'}</span>
            <div className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-destructive/50" />
              <span className="size-2.5 rounded-full bg-yellow-500/50" />
              <span className="size-2.5 rounded-full bg-accent/50" />
            </div>
          </div>
          <pre className="scrollbar-thin overflow-x-auto p-4">
            <code className="font-mono text-sm leading-relaxed text-foreground/90">
              {codeLines.join('\n')}
            </code>
          </pre>
        </div>
      )
      i++
      continue
    }

    // H2 — add id for TOC anchor
    if (line.startsWith('## ')) {
      const title = line.slice(3).trim()
      const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
      elements.push(
        <h2 key={`h2-${i}`} id={id}
          className="mb-4 mt-10 scroll-mt-24 font-heading text-2xl font-bold tracking-tight text-foreground first:mt-0">
          {title}
        </h2>
      )
      i++
      continue
    }

    // H3
    if (line.startsWith('### ')) {
      const title = line.slice(4).trim()
      const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
      elements.push(
        <h3 key={`h3-${i}`} id={id}
          className="mb-3 mt-8 scroll-mt-24 font-heading text-xl font-semibold text-foreground">
          {title}
        </h3>
      )
      i++
      continue
    }

    // Numbered list
    if (/^\d+\.\s/.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s/, ''))
        i++
      }
      elements.push(
        <ol key={`ol-${i}`} className="my-4 space-y-2 pl-4">
          {items.map((item, idx) => (
            <li key={idx} className="flex gap-2 text-muted-foreground">
              <span className="mt-0.5 font-mono text-xs font-bold text-primary shrink-0">{idx + 1}.</span>
              <span className="leading-relaxed">{inlineFormat(item)}</span>
            </li>
          ))}
        </ol>
      )
      continue
    }

    // Bullet list
    if (line.startsWith('- ')) {
      const items: string[] = []
      while (i < lines.length && lines[i].startsWith('- ')) {
        items.push(lines[i].slice(2))
        i++
      }
      elements.push(
        <ul key={`ul-${i}`} className="my-4 space-y-2">
          {items.map((item, idx) => (
            <li key={idx} className="flex gap-2 text-muted-foreground">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
              <span className="leading-relaxed">{inlineFormat(item)}</span>
            </li>
          ))}
        </ul>
      )
      continue
    }

    // Blockquote
    if (line.startsWith('> ')) {
      elements.push(
        <blockquote key={`bq-${i}`}
          className="my-5 border-l-2 border-primary/50 pl-4 font-medium italic text-muted-foreground">
          {inlineFormat(line.slice(2))}
        </blockquote>
      )
      i++
      continue
    }

    // Empty line
    if (line.trim() === '') { i++; continue }

    // Paragraph
    elements.push(
      <p key={`p-${i}`} className="my-4 leading-relaxed text-muted-foreground">
        {inlineFormat(line)}
      </p>
    )
    i++
  }

  return elements
}

/* ─── Page ────────────────────────────────────────────────────── */
export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const related = getRelatedPosts(post, 3)
  const recent  = getRecentPosts(slug, 4)
  const headings = extractHeadings(post.content)

  return (
    <>
      <AnimatedBackground />
      <ReadingProgress />
      <SiteNav />

      <main className="relative w-full overflow-x-hidden">
        <div className="w-full px-4 pb-28 pt-28 sm:px-6 md:pt-36">
          <div className="mx-auto max-w-6xl">

            {/* Back */}
            <Link href="/blog"
              className="mb-8 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-primary">
              <ArrowLeft className="size-3" /> Back to blog
            </Link>

            <div className="grid gap-10 lg:grid-cols-[1fr_280px]">

              {/* ── Main article ── */}
              <article>
                {/* Meta */}
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  {post.tags.map((t) => (
                    <span key={t}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${tagColorMap[t] ?? 'border-border text-muted-foreground'}`}>
                      <Tag className="size-2.5" /> {t}
                    </span>
                  ))}
                </div>

                <div className="mb-5 flex flex-wrap items-center gap-4 font-mono text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="size-3" /> {formatDate(post.date)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="size-3" /> {post.readTime}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="size-3" /> {post.wordCount} words
                  </span>
                </div>

                {/* Title */}
                <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
                  {post.title}
                </h1>

                {/* Excerpt */}
                <p className="mt-5 text-lg leading-relaxed text-muted-foreground border-l-2 border-primary/40 pl-4">
                  {post.excerpt}
                </p>

                {/* TOC — mobile only */}
                {headings.length > 0 && (
                  <div className="mt-8 rounded-2xl border border-border glass p-5 lg:hidden">
                    <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
                      <Hash className="size-3" /> Contents
                    </p>
                    <ol className="space-y-2">
                      {headings.map((h, idx) => (
                        <li key={h.id}>
                          <a href={`#${h.id}`}
                            className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
                            <span className="font-mono text-[10px] text-primary/50">{String(idx + 1).padStart(2, '0')}</span>
                            {h.title}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Divider */}
                <div className="my-8 h-px bg-gradient-to-r from-primary/40 via-secondary/20 to-transparent" />

                {/* Content */}
                <div>{renderContent(post.content)}</div>

                {/* Divider */}
                <div className="my-10 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

                {/* Share */}
                <ShareButtons title={post.title} slug={post.slug} />

                {/* Author */}
                <div className="mt-8 flex items-center gap-4 rounded-2xl border border-border glass p-5">
                  <div className="grid size-12 shrink-0 place-items-center rounded-full border border-primary/40 bg-primary/10 font-heading text-lg font-bold text-primary">
                    A
                  </div>
                  <div>
                    <p className="font-semibold">Ankush Kumar</p>
                    <p className="font-mono text-xs text-muted-foreground">
                      Backend Engineer · System Architect · Building Opellix
                    </p>
                  </div>
                </div>

                {/* Related posts */}
                {related.length > 0 && (
                  <div className="mt-12">
                    <p className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-primary">
                      <span className="h-px w-6 bg-primary/60" /> Related Posts
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {related.map((p) => (
                        <Link key={p.slug} href={`/blog/${p.slug}`}
                          className="group rounded-2xl border border-border glass p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40">
                          <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[9px] mb-2 ${tagColorMap[p.tag] ?? 'border-border text-muted-foreground'}`}>
                            {p.tag}
                          </span>
                          <h3 className="font-heading text-sm font-semibold leading-snug transition-colors group-hover:text-primary">
                            {p.title}
                          </h3>
                          <div className="mt-2 flex items-center justify-between">
                            <span className="font-mono text-[10px] text-muted-foreground">{p.readTime}</span>
                            <ArrowUpRight className="size-3 text-primary opacity-0 transition-opacity group-hover:opacity-100" />
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </article>

              {/* ── Sticky Sidebar ── */}
              <aside className="hidden lg:block">
                <div className="sticky top-24 space-y-5">

                  {/* Table of Contents */}
                  {headings.length > 0 && (
                    <TableOfContents headings={headings} />
                  )}

                  {/* Recent Posts */}
                  <div className="rounded-2xl border border-border glass p-5">
                    <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
                      <Clock className="size-3" /> Recent
                    </p>
                    <ul className="space-y-4">
                      {recent.map((p) => (
                        <li key={p.slug}>
                          <Link href={`/blog/${p.slug}`}
                            className="group block">
                            <span className={`mb-1 inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 font-mono text-[9px] ${tagColorMap[p.tag] ?? 'border-border text-muted-foreground'}`}>
                              {p.tag}
                            </span>
                            <p className="text-sm font-medium leading-snug transition-colors group-hover:text-primary line-clamp-2">
                              {p.title}
                            </p>
                            <p className="mt-1 font-mono text-[10px] text-muted-foreground">
                              {formatDate(p.date)}
                            </p>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* All Tags */}
                  <div className="rounded-2xl border border-border glass p-5">
                    <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
                      <Tag className="size-3" /> Topics
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {Array.from(new Set(posts.flatMap((p) => p.tags))).map((t) => (
                        <Link key={t} href={`/blog?tag=${t}`}
                          className={`rounded-full border px-2.5 py-1 font-mono text-[10px] transition-colors hover:border-primary/50 hover:text-primary ${tagColorMap[t] ?? 'border-border text-muted-foreground'}`}>
                          {t}
                        </Link>
                      ))}
                    </div>
                  </div>

                </div>
              </aside>

            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  )
}
