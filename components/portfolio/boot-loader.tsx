'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const steps = [
  'Initializing Developer Core...',
  'Loading Experience Modules...',
  'Connecting to GitHub...',
  'Compiling Skills...',
  'Loading AI Modules...',
  'Deploying Portfolio...',
  'Access Granted.',
]

export function BootLoader() {
  const [done, setDone] = useState(false)
  const [line, setLine] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const lineTimer = setInterval(() => {
      setLine((l) => Math.min(l + 1, steps.length - 1))
    }, 360)
    const progTimer = setInterval(() => {
      setProgress((p) => Math.min(p + Math.random() * 9 + 3, 100))
    }, 110)
    const endTimer = setTimeout(() => {
      setDone(true)
      document.body.style.overflow = ''
    }, 2900)
    document.body.style.overflow = 'hidden'
    return () => {
      clearInterval(lineTimer)
      clearInterval(progTimer)
      clearTimeout(endTimer)
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <AnimatePresence>
      {!done ? (
        <motion.div
          exit={{ opacity: 0, filter: 'blur(8px)' }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background px-6"
        >
          <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative w-full max-w-md">
            <div className="mb-6 flex items-center gap-3">
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
                className="grid size-10 place-items-center rounded-xl border border-primary/40 text-primary"
              >
                <span className="size-3 rounded-full bg-primary glow-cyan" />
              </motion.span>
              <div className="font-mono text-sm text-muted-foreground">
                ankush_os <span className="text-primary">v3.0</span>
              </div>
            </div>

            <div className="min-h-[160px] space-y-1.5 font-mono text-sm">
              {steps.slice(0, line + 1).map((s, i) => (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2"
                >
                  <span
                    className={
                      i === steps.length - 1 ? 'text-accent' : 'text-primary'
                    }
                  >
                    {i === steps.length - 1 ? '✓' : '›'}
                  </span>
                  <span
                    className={
                      i === steps.length - 1
                        ? 'text-accent'
                        : 'text-muted-foreground'
                    }
                  >
                    {s}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-6">
              <div className="mb-2 flex justify-between font-mono text-xs text-muted-foreground">
                <span>boot sequence</span>
                <span className="text-primary">{Math.round(progress)}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
