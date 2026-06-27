'use client'

import { useEffect, useState } from 'react'
import { Heart } from 'lucide-react'

export function SiteFooter() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
      )
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <footer className="relative border-t border-border">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-4 grid-cols-2 sm:grid-cols-2 lg:grid-cols-4">
          <StatusItem
            label="system status"
            value="all systems operational"
            ok
          />
          <StatusItem label="local time" value={time || '--:--:--'} mono />
          <StatusItem label="last deployment" value="2 hours ago" mono />
          <StatusItem label="build version" value="v3.0.0" mono />
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 sm:flex-row">
          <p className="font-mono text-xs text-muted-foreground">
            © {new Date().getFullYear()} ankush_os — all systems engineered.
          </p>
          <p className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            Made with <Heart className="size-3 fill-destructive text-destructive" />{' '}
            by Ankush
          </p>
        </div>
      </div>
    </footer>
  )
}

function StatusItem({
  label,
  value,
  ok,
  mono,
}: {
  label: string
  value: string
  ok?: boolean
  mono?: boolean
}) {
  return (
    <div className="rounded-xl border border-border glass p-4">
      <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
      <div
        className={`flex items-center gap-2 text-sm ${mono ? 'font-mono' : ''} ${
          ok ? 'text-accent' : 'text-foreground'
        }`}
      >
        {ok ? <span className="size-2 animate-pulse rounded-full bg-accent" /> : null}
        {value}
      </div>
    </div>
  )
}
