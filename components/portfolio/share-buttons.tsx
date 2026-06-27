'use client'

import { useState } from 'react'
import { Share2, Link2, Check, ExternalLink } from 'lucide-react'

export function ShareButtons({ title, slug }: { title: string; slug: string }) {
  const [copied, setCopied] = useState(false)

  const url = typeof window !== 'undefined'
    ? `${window.location.origin}/blog/${slug}`
    : `https://ankush.dev/blog/${slug}`

  const copy = async () => {
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const tweet = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`
  const li    = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="font-mono text-xs text-muted-foreground">Share:</span>

      <a href={tweet} target="_blank" rel="noreferrer"
        className="flex items-center gap-1.5 rounded-lg border border-border glass px-3 py-1.5 font-mono text-xs transition-colors hover:border-primary/50 hover:text-primary"
        aria-label="Share on Twitter">
        <ExternalLink className="size-3.5" /> Twitter
      </a>

      <a href={li} target="_blank" rel="noreferrer"
        className="flex items-center gap-1.5 rounded-lg border border-border glass px-3 py-1.5 font-mono text-xs transition-colors hover:border-primary/50 hover:text-primary"
        aria-label="Share on LinkedIn">
        <Share2 className="size-3.5" /> LinkedIn
      </a>

      <button type="button" onClick={copy}
        className="flex items-center gap-2 rounded-lg border border-border glass px-3 py-1.5 font-mono text-xs transition-colors hover:border-primary/50 hover:text-primary"
        aria-label="Copy link">
        {copied
          ? <><Check className="size-3.5 text-accent" /> Copied!</>
          : <><Link2 className="size-3.5" /> Copy link</>
        }
      </button>
    </div>
  )
}
