'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Terminal, ArrowUpRight } from 'lucide-react'

const links = [
  { label: 'Home',     href: '/#home',    index: '01' },
  { label: 'About',    href: '/#about',   index: '02' },
  { label: 'Timeline', href: '/#timeline',index: '03' },
  { label: 'Stack',    href: '/#stack',   index: '04' },
  { label: 'Projects', href: '/#projects',index: '05' },
  { label: 'Terminal', href: '/#terminal',index: '06' },
  { label: 'Blog',     href: '/blog',     index: '07' },
  { label: 'Contact',  href: '/#contact', index: '08' },
]

/** Renders children directly into document.body, escaping all stacking contexts */
function Portal({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null
  return createPortal(children, document.body)
}

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      {/* ── Navbar ─────────────────────────────────────── */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4"
      >
        <nav
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-300 sm:px-6 ${
            scrolled
              ? 'border-border glass shadow-[0_8px_40px_-12px_rgba(0,245,255,0.25)]'
              : 'border-white/5 bg-[rgba(5,7,13,0.6)] backdrop-blur-md'
          }`}
        >
          <a href="#home" className="flex items-center gap-2 font-heading font-bold">
            <span className="grid size-8 place-items-center rounded-lg border border-primary/40 bg-primary/10 text-primary">
              <Terminal className="size-4" />
            </span>
            <span className="tracking-tight">ankush.dev</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="hidden rounded-lg border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/20 md:inline-block"
          >
            Let&apos;s talk
          </a>

          {/* Hamburger — always on top via Portal z-index */}
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
            className="grid size-9 place-items-center rounded-lg border border-border text-foreground md:hidden"
            style={{ backgroundColor: 'rgb(5,7,13)', position: 'relative', zIndex: 9999 }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span key="x"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="absolute inset-0 grid place-items-center"
                >
                  <X className="size-5" />
                </motion.span>
              ) : (
                <motion.span key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="absolute inset-0 grid place-items-center"
                >
                  <Menu className="size-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </nav>
      </motion.header>

      {/* ── Mobile menu — portalled into body ──────────── */}
      <Portal>
        <AnimatePresence>
          {open && (
            <motion.div
              key="nav-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 9000,
                display: 'flex',
                flexDirection: 'column',
                backgroundColor: 'rgb(5, 7, 13)',
                fontFamily: 'inherit',
              }}
            >
              {/* Cyan glow — top left */}
              <div style={{
                position: 'absolute', top: 0, left: 0,
                width: 300, height: 300, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(0,245,255,0.12) 0%, transparent 70%)',
                transform: 'translate(-40%,-40%)',
                pointerEvents: 'none',
              }} />
              {/* Purple glow — bottom right */}
              <div style={{
                position: 'absolute', bottom: 0, right: 0,
                width: 280, height: 280, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(123,97,255,0.14) 0%, transparent 70%)',
                transform: 'translate(40%,40%)',
                pointerEvents: 'none',
              }} />
              {/* Grid texture */}
              <div style={{
                position: 'absolute', inset: 0, pointerEvents: 'none',
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }} />

              {/* ── Content layer ── */}
              <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>

                {/* Header row */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px 16px' }}>
                  <a href="#home" onClick={() => setOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
                    <span style={{
                      display: 'grid', placeItems: 'center', width: 32, height: 32,
                      borderRadius: 8, border: '1px solid rgba(0,245,255,0.3)',
                      backgroundColor: 'rgba(0,245,255,0.08)', color: '#00f5ff',
                    }}>
                      <Terminal size={14} />
                    </span>
                    <span style={{ color: '#e8edf7', fontWeight: 700, fontSize: 15, letterSpacing: '-0.02em' }}>
                      ankush.dev
                    </span>
                  </a>
                  <button
                    onClick={() => setOpen(false)}
                    style={{
                      display: 'grid', placeItems: 'center', width: 36, height: 36,
                      borderRadius: 8, border: '1px solid rgba(255,255,255,0.12)',
                      backgroundColor: 'rgba(255,255,255,0.05)', color: '#e8edf7', cursor: 'pointer',
                    }}
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Cyan separator line */}
                <div style={{ margin: '0 24px', height: 1, background: 'linear-gradient(to right, rgba(0,245,255,0.4), rgba(123,97,255,0.2), transparent)' }} />

                {/* Status chip */}
                <div style={{ padding: '16px 24px 0' }}>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    border: '1px solid rgba(0,245,255,0.18)', borderRadius: 99,
                    padding: '5px 12px', fontSize: 11,
                    backgroundColor: 'rgba(0,245,255,0.04)', color: 'rgba(0,245,255,0.65)',
                    fontFamily: 'var(--font-jetbrains-mono), monospace',
                  }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#00ffa3', animation: 'pulse 2s infinite' }} />
                    available for enterprise systems
                  </span>
                </div>

                {/* Nav links */}
                <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '8px 24px' }}>
                  <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                    {links.map((l, i) => (
                      <motion.li
                        key={l.href}
                        initial={{ opacity: 0, x: -24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + i * 0.05, duration: 0.3, ease: 'easeOut' }}
                        style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
                      >
                        <a
                          href={l.href}
                          onClick={() => setOpen(false)}
                          style={{
                            display: 'flex', alignItems: 'center', gap: 14,
                            padding: '10px 0', textDecoration: 'none',
                          }}
                        >
                          <span style={{ width: 28, fontFamily: 'var(--font-jetbrains-mono), monospace', fontSize: 11, color: 'rgba(0,245,255,0.4)', flexShrink: 0 }}>
                            {l.index}
                          </span>
                          <span style={{ flex: 1, fontSize: 20, fontWeight: 700, color: 'rgba(232,237,247,0.88)', letterSpacing: '-0.02em', fontFamily: 'var(--font-space-grotesk), sans-serif' }}>
                            {l.label}
                          </span>
                          <span style={{
                            display: 'grid', placeItems: 'center', width: 30, height: 30,
                            borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)',
                            color: 'rgba(255,255,255,0.25)', flexShrink: 0,
                          }}>
                            <ArrowUpRight size={13} />
                          </span>
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                {/* CTA + footer */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.3 }}
                  style={{ padding: '8px 24px 40px' }}
                >
                  <a
                    href="#contact"
                    onClick={() => setOpen(false)}
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                      width: '100%', padding: '16px 0', borderRadius: 16,
                      backgroundColor: '#00f5ff', color: '#05070d',
                      fontWeight: 700, fontSize: 14, textDecoration: 'none',
                      boxShadow: '0 0 40px -6px rgba(0,245,255,0.55)',
                    }}
                  >
                    Start a project
                    <ArrowUpRight size={16} />
                  </a>
                  <p style={{ textAlign: 'center', marginTop: 14, fontFamily: 'var(--font-jetbrains-mono), monospace', fontSize: 10, color: 'rgba(139,151,173,0.35)' }}>
                    ankush_os v3.0 — all systems operational
                  </p>
                </motion.div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Portal>
    </>
  )
}
