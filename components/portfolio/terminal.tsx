'use client'

import { useEffect, useRef, useState } from 'react'
import { SectionHeading } from './section-heading'

type Line = { type: 'in' | 'out'; text: string }

const commands: Record<string, string[]> = {
  help: [
    'Available commands:',
    '  about       — who I am',
    '  skills      — core technologies',
    '  projects    — featured systems',
    '  experience  — work history',
    '  contact     — get in touch',
    '  resume      — download CV',
    '  github      — open GitHub',
    '  linkedin    — open LinkedIn',
    '  opellix     — about my startup',
    '  clear       — clear the screen',
  ],
  about: [
    'Ankush — Backend Engineer & System Architect.',
    '8+ years building enterprise-grade, distributed systems.',
    'I make backend complexity disappear.',
  ],
  skills: [
    'backend   : Node.js, Laravel, NestJS',
    'database  : PostgreSQL, MongoDB, Redis',
    'cloud     : AWS, Docker, Kubernetes',
    'messaging : Kafka, RabbitMQ, Socket.IO',
  ],
  projects: [
    '› Opellix       — developer infrastructure platform',
    '› PrepMaster    — AI exam-prep SaaS (180k users)',
    '› Lab SaaS      — HIPAA-aware diagnostics cloud',
    '› Enterprise ERP — modular business OS (60+ tenants)',
  ],
  experience: [
    '2025  Founder            @ Opellix',
    '2023  System Architect   @ Independent',
    '2021  Senior Backend Eng @ SaaS Company',
    '2019  Backend Developer  @ Startup',
  ],
  contact: [
    'email    : ankushdeveloper88@gmail.com',
    'linkedin : /in/ankushkumar1995',
    'github   : /ankushkumar1995',
    'location : remote · worldwide',
  ],
  resume: ['Opening resume.pdf ... (hook this up to your file)'],
  github: ['Opening github.com/ankushkumar1995 ...'],
  linkedin: ['Opening linkedin.com/in/ankushkumar1995 ...'],
  opellix: [
    'Opellix — infrastructure tooling for backend teams.',
    'Mission: ship reliable systems without the ops tax.',
  ],
}

const welcome: Line[] = [
  { type: 'out', text: 'ankush_os terminal — type "help" to begin.' },
]

export function TerminalSection() {
  const [lines, setLines] = useState<Line[]>(welcome)
  const [value, setValue] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight })
  }, [lines])

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return
    if (cmd === 'clear') {
      setLines([])
      return
    }
    const out = commands[cmd]
    setLines((prev) => [
      ...prev,
      { type: 'in', text: raw },
      ...(out
        ? out.map((t) => ({ type: 'out' as const, text: t }))
        : [{ type: 'out' as const, text: `command not found: ${cmd}. try "help".` }]),
    ])
  }

  return (
    <section id="terminal" className="w-full px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
      <SectionHeading
        index="05 / Console"
        title={
          <>
            Talk to my <span className="text-primary">terminal</span>.
          </>
        }
        subtitle="A real shell. Type a command and explore the system from the inside."
      />

      <div
        className="overflow-hidden rounded-2xl border border-border bg-[#0a0e18]/90 shadow-[0_20px_80px_-20px_rgba(0,245,255,0.25)]"
        onClick={() => inputRef.current?.focus()}
      >
        <div className="flex items-center gap-2 border-b border-border px-3 py-2.5 sm:px-4 sm:py-3">
          <span className="size-2.5 rounded-full bg-destructive sm:size-3" />
          <span className="size-2.5 rounded-full bg-[#ffbd2e] sm:size-3" />
          <span className="size-2.5 rounded-full bg-accent sm:size-3" />
          <span className="ml-2 font-mono text-[10px] text-muted-foreground sm:ml-3 sm:text-xs">
            ankush@os: ~/portfolio
          </span>
        </div>

        <div
          ref={scrollRef}
          className="scrollbar-thin h-64 overflow-y-auto p-3 font-mono text-xs leading-relaxed sm:h-72 sm:p-4 sm:text-sm lg:h-80"
        >
          {lines.map((l, i) => (
            <div key={i} className="whitespace-pre-wrap break-words">
              {l.type === 'in' ? (
                <span>
                  <span className="text-accent">➜</span>{' '}
                  <span className="text-primary">~</span>{' '}
                  <span className="text-foreground">{l.text}</span>
                </span>
              ) : (
                <span className="text-muted-foreground">{l.text}</span>
              )}
            </div>
          ))}

          <form
            onSubmit={(e) => {
              e.preventDefault()
              run(value)
              setValue('')
            }}
            className="mt-1 flex items-center gap-2"
          >
            <span className="text-accent">➜</span>
            <span className="text-primary">~</span>
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              spellCheck={false}
              autoComplete="off"
              aria-label="Terminal input"
              className="flex-1 bg-transparent text-foreground caret-primary outline-none"
              placeholder="type 'help'"
            />
          </form>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {['help', 'about', 'projects', 'skills', 'contact', 'clear'].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => run(c)}
            className="rounded-full border border-border px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
    </section>
  )
}
