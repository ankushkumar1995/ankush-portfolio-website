'use client'

import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Download, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { GithubIcon } from './brand-icons'

const roles = [
  'Backend Engineer',
  'Node.js Expert',
  'Laravel Developer',
  'PHP Developer',
  'System Architect',
  'Full Stack Developer',
  'API Engineer',
  'DevOps Practitioner',
  'Database Engineer',
  'Microservices Expert',
  'Open Source Contributor',
  'Startup Founder',
]

const orbitTech = [
  'Node.js', 'Laravel', 'MongoDB', 'Docker', 'Redis', 'AWS',
  'TypeScript', 'Kafka', 'Kubernetes', 'PostgreSQL', 'Next.js', 'NestJS',
]

function useTypewriter(words: string[]) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) {
      const t = setTimeout(() => {
        setIsPaused(false)
        setDeleting(true)
      }, 1200)
      return () => clearTimeout(t)
    }

    const current = words[index % words.length]

    if (!deleting) {
      if (text === current) {
        // Fully typed — pause before deleting
        setIsPaused(true)
        return
      }
      const t = setTimeout(() => {
        setText(current.slice(0, text.length + 1))
      }, 90)
      return () => clearTimeout(t)
    } else {
      if (text === '') {
        // Fully deleted — move to next word
        setDeleting(false)
        setIndex((i) => (i + 1) % words.length)
        return
      }
      const t = setTimeout(() => {
        setText(text.slice(0, -1))
      }, 45)
      return () => clearTimeout(t)
    }
  }, [text, deleting, index, isPaused, words])

  return text
}

export function Hero() {
  const typed = useTypewriter(roles)
  const orbits = useMemo(() => {
    const ring1 = orbitTech.slice(0, 6)
    const ring2 = orbitTech.slice(6)
    return { ring1, ring2 }
  }, [])

  return (
    <section
      id="home"
      className="relative w-full flex min-h-screen flex-col justify-center overflow-hidden px-4 pb-16 pt-24 sm:px-6 sm:pt-28 md:pt-32"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">

          {/* ── Left: text ── */}
          <div className="w-full text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-border glass px-3 py-1.5 font-mono text-xs text-muted-foreground"
            >
              <span className="size-2 animate-pulse rounded-full bg-accent" />
              Available for enterprise systems
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Hi, I'm Ankush
              <span className="block bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent">
                Full Stack Developer.
              </span>
            </motion.h1>

            <div className="mt-5 flex h-8 items-center justify-center font-mono text-base text-primary sm:text-lg lg:justify-start lg:text-xl">
              <span className="text-muted-foreground">{'> '}</span>
              <span className="text-glow-cyan">{typed}</span>
              <span className="ml-1 inline-block h-5 w-2 animate-pulse bg-primary" />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mx-auto mt-6 max-w-lg text-pretty leading-relaxed text-muted-foreground lg:mx-0"
            >
              I design and ship enterprise-grade backend architecture — scalable
              APIs, distributed systems, and resilient infrastructure that quietly
              powers products used by thousands. Clean code, ruthless reliability.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 glow-cyan"
              >
                <Sparkles className="size-4" /> View Projects
              </a>
              <a
                href="/ANKUSH KUMAR SDE 2 02-06-2026.pdf"
                download="Ankush_Kumar_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-border glass px-5 py-3 text-sm font-medium transition-colors hover:border-primary/50"
              >
                <Download className="size-4" /> Resume
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border glass px-5 py-3 text-sm font-medium transition-colors hover:border-primary/50"
              >
                <GithubIcon className="size-4" /> GitHub
              </a>
            </motion.div>
          </div>

          {/* ── Right: photo + orbital rings (desktop only) ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto hidden aspect-square w-full max-w-[380px] items-center justify-center lg:flex xl:max-w-[420px]"
          >
            {/* Decorative rings */}
            <div className="absolute inset-0 rounded-full border border-primary/20" />
            <div className="absolute inset-[12%] rounded-full border border-secondary/20" />
            <div className="absolute inset-[26%] rounded-full border border-white/10" />

            {/* Photo in the core */}
            <div
              className="relative z-10 size-32 overflow-hidden rounded-full border-2 border-primary/60 xl:size-40"
              style={{ boxShadow: '0 0 40px -6px rgba(0,245,255,0.5), 0 0 80px -20px rgba(0,245,255,0.25)' }}
            >
              <span
                className="absolute inset-0 z-10 rounded-full border-2 border-primary/20"
                style={{ animation: 'pulse-ring 3s ease-in-out infinite' }}
              />
              <Image
                src="/photoprofile.png"
                alt="Ankush — Backend Engineer"
                fill
                sizes="(max-width: 768px) 112px, (max-width: 1024px) 160px, 320px"
                className="object-cover object-top"
                priority
              />
            </div>

            {/* Orbit ring 1 */}
            <div
              className="absolute inset-0"
              style={{ animation: 'spin-slow 28s linear infinite' }}
            >
              {orbits.ring1.map((t, i) => {
                const angle = (i / orbits.ring1.length) * Math.PI * 2
                const r = 46
                const x = 50 + Math.cos(angle) * r
                const y = 50 + Math.sin(angle) * r
                return (
                  <span
                    key={t}
                    className="absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border border-border glass px-2 py-1 font-mono text-[10px] text-foreground xl:text-xs"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      animation: 'spin-slow 28s linear infinite reverse',
                    }}
                  >
                    {t}
                  </span>
                )
              })}
            </div>

            {/* Orbit ring 2 */}
            <div
              className="absolute inset-[14%]"
              style={{ animation: 'spin-slow 40s linear infinite reverse' }}
            >
              {orbits.ring2.map((t, i) => {
                const angle =
                  (i / orbits.ring2.length) * Math.PI * 2 +
                  Math.PI / orbits.ring2.length
                const r = 49
                const x = 50 + Math.cos(angle) * r
                const y = 50 + Math.sin(angle) * r
                return (
                  <span
                    key={t}
                    className="absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border border-secondary/30 bg-secondary/10 px-2 py-1 font-mono text-[10px] text-secondary-foreground xl:text-xs"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      animation: 'spin-slow 40s linear infinite',
                    }}
                  >
                    {t}
                  </span>
                )
              })}
            </div>
          </motion.div>

          {/* ── Mobile: photo + tech badges ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col items-center gap-5 lg:hidden"
          >
            {/* Circular photo */}
            <div
              className="relative size-28 overflow-hidden rounded-full border-2 border-primary/60 sm:size-32"
              style={{ boxShadow: '0 0 32px -6px rgba(0,245,255,0.5)' }}
            >
              <Image
                src="/photoprofile.png"
                alt="Ankush — Backend Engineer"
                fill
                sizes="112px"
                className="object-cover object-top"
                priority
              />
            </div>

            {/* Tech badges */}
            <div className="flex flex-wrap justify-center gap-2">
              {orbitTech.map((t) => (
                <span
                  key={t}
                  className="rounded-lg border border-border glass px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

        </div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mx-auto mt-10 inline-flex flex-col items-center gap-2 font-mono text-xs text-muted-foreground sm:mt-12"
        >
          scroll to explore
          <ArrowDown className="size-4 animate-bounce text-primary" />
        </motion.a>
      </div>
    </section>
  )
}
