'use client'

import { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

export function ReadingProgress() {
  const [progress, setProgress] = useState(0)
  const spring = useSpring(0, { stiffness: 200, damping: 40 })

  useEffect(() => {
    const update = () => {
      const el = document.documentElement
      const scrollTop = el.scrollTop || document.body.scrollTop
      const scrollHeight = el.scrollHeight - el.clientHeight
      const pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0
      setProgress(pct)
      spring.set(pct)
    }
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [spring])

  return (
    <div className="fixed inset-x-0 top-0 z-[200] h-[2px] bg-white/5">
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-primary via-secondary to-accent"
        style={{ scaleX: spring.get() / 100 }}
        animate={{ scaleX: progress / 100 }}
        transition={{ duration: 0.1 }}
      />
    </div>
  )
}
