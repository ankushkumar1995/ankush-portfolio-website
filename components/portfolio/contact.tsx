'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import { GithubIcon, LinkedinIcon, TwitterIcon } from './brand-icons'
import { SectionHeading } from './section-heading'

const channels = [
  { icon: Mail, label: 'Email', value: 'ankushdeveloper88@gmail.com', href: 'mailto:ankushdeveloper88@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+91 7417999581', href: 'tel:+917417999581' },
  { icon: LinkedinIcon, label: 'LinkedIn', value: '/in/ankushkumar1995', href: 'https://linkedin.com' },
  { icon: GithubIcon, label: 'GitHub', value: '/ankushkumar1995', href: 'https://github.com' },
  { icon: TwitterIcon, label: 'Twitter', value: '@ankush', href: 'https://twitter.com' },
  { icon: MapPin, label: 'Location', value: 'Remote · Worldwide', href: '#' },
]

export function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section id="contact" className="w-full px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
      <SectionHeading
        index="09 / Mission Control"
        title={
          <>
            Let&apos;s build something <span className="text-primary">enterprise-grade</span>.
          </>
        }
        subtitle="Open a channel. I reply to every serious inquiry within 24 hours."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid gap-3 sm:grid-cols-2"
        >
          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="group flex items-center gap-3 rounded-2xl border border-border glass p-3 transition-colors hover:border-primary/50 sm:p-4"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-transform group-hover:scale-110 sm:size-10">
                <c.icon className="size-4" />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-xs text-muted-foreground">
                  {c.label}
                </span>
                <span className="block truncate text-sm font-medium">
                  {c.value}
                </span>
              </span>
            </a>
          ))}
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onSubmit={(e) => {
            e.preventDefault()
            setSent(true)
          }}
          className="rounded-2xl border border-border glass p-6"
        >
          <div className="mb-4 flex items-center gap-2 font-mono text-xs text-primary">
            <span className="size-2 animate-pulse rounded-full bg-accent" />
            transmission open
          </div>

          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" name="name" placeholder="Jane Doe" />
              <Field label="Email" name="email" type="email" placeholder="jane@company.com" />
            </div>
            <Field label="Subject" name="subject" placeholder="Enterprise backend project" />
            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block font-mono text-xs text-muted-foreground"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder="Tell me about the system you want to build..."
                className="w-full resize-none rounded-xl border border-border bg-white/5 px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/60"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 glow-cyan"
            >
              {sent ? 'Message sent — talk soon!' : 'Send transmission'}
              <Send className="size-4" />
            </button>
          </div>
        </motion.form>
      </div>
    </div>
    </section>
  )
}

function Field({
  label,
  name,
  type = 'text',
  placeholder,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block font-mono text-xs text-muted-foreground"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="w-full rounded-xl border border-border bg-white/5 px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/60"
      />
    </div>
  )
}
