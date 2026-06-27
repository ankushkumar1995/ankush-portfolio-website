'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, useInView, useAnimation, AnimatePresence } from 'framer-motion'
import {
  Mail, ExternalLink, Terminal,
  Cpu, MemoryStick, Shield, GitBranch, Rocket, Globe,
  Clock, Zap, Activity, Database, Server, Cloud, Code2,
  ChevronRight, Download, Calendar, MessageSquare, Star,
  Coffee, Moon, Users, Package, Radio, Wifi, Bot, Lock,
  CheckCircle2, AlertCircle, Building2, MapPin, Timer,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon, TwitterIcon } from '@/components/portfolio/brand-icons'

// ─── Types ────────────────────────────────────────────────────────────────────
interface Particle { id: number; x: number; y: number; vx: number; vy: number; size: number; opacity: number; color: string }
interface NetworkNode { id: string; label: string; angle: number; radius: number; color: string }

// ─── Constants ────────────────────────────────────────────────────────────────
const METRICS = [
  { label: 'Years of Experience', value: 5, suffix: '+', icon: Star },
  { label: 'Projects Delivered', value: 40, suffix: '+', icon: Package },
  { label: 'APIs Built', value: 120, suffix: '+', icon: Radio },
  { label: 'Deployments Completed', value: 300, suffix: '+', icon: Rocket },
  { label: 'Git Commits', value: 4200, suffix: '+', icon: GitBranch },
  { label: 'Production Releases', value: 80, suffix: '+', icon: Zap },
  { label: 'Users Impacted', value: 50000, suffix: '+', icon: Users },
  { label: 'Coffee Consumed ☕', value: 999, suffix: '+', icon: Coffee },
  { label: 'Late Night Sessions 🌙', value: 200, suffix: '+', icon: Moon },
  { label: 'System Uptime', value: 99.9, suffix: '%', icon: Activity },
]

const NETWORK_NODES: NetworkNode[] = [
  { id: 'nodejs',     label: 'Node.js',    angle: 0,   radius: 130, color: '#68a063' },
  { id: 'laravel',    label: 'Laravel',    angle: 30,  radius: 148, color: '#ff2d20' },
  { id: 'redis',      label: 'Redis',      angle: 60,  radius: 118, color: '#dc382d' },
  { id: 'docker',     label: 'Docker',     angle: 90,  radius: 138, color: '#2496ed' },
  { id: 'mongodb',    label: 'MongoDB',    angle: 120, radius: 128, color: '#47a248' },
  { id: 'aws',        label: 'AWS',        angle: 150, radius: 152, color: '#ff9900' },
  { id: 'linux',      label: 'Linux',      angle: 180, radius: 120, color: '#fcc624' },
  { id: 'react',      label: 'React',      angle: 210, radius: 142, color: '#61dafb' },
  { id: 'nextjs',     label: 'Next.js',    angle: 240, radius: 132, color: '#ffffff' },
  { id: 'typescript', label: 'TypeScript', angle: 270, radius: 126, color: '#3178c6' },
  { id: 'rabbitmq',   label: 'RabbitMQ',  angle: 300, radius: 144, color: '#ff6600' },
  { id: 'kafka',      label: 'Kafka',      angle: 330, radius: 135, color: '#a0a0a0' },
]

const STATUS_CARDS = [
  { icon: '🟢', title: 'System Status', value: 'All Systems Operational', color: '#00ffa3' },
  { icon: '🚀', title: 'Current Mission', value: 'Building Scalable SaaS Products', color: '#00f5ff' },
  { icon: '💻', title: 'Current Role', value: 'Senior Backend Engineer', color: '#7b61ff' },
  { icon: '🏢', title: 'Founder', value: 'Opellix', color: '#ff9900' },
  { icon: '🌍', title: 'Availability', value: 'Open for Global Opportunities', color: '#00ffa3' },
  { icon: '⚡', title: 'Response Time', value: 'Usually within 24 Hours', color: '#00f5ff' },
]

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'GitHub', href: 'https://github.com/ankushseal', external: true },
  { label: 'Blog', href: '/blog' },
  { label: 'Resume', href: '/ANKUSH KUMAR SDE 2 02-06-2026.pdf', external: true },
  { label: 'Terminal', href: '#terminal' },
  { label: 'Contact', href: '#contact' },
]

const TERMINAL_LOGS = [
  { text: '> Connecting to GitHub...', status: 'SUCCESS' },
  { text: '> Loading Projects...', status: 'SUCCESS' },
  { text: '> Monitoring APIs...', status: 'ONLINE' },
  { text: '> Docker Containers...', status: 'RUNNING' },
  { text: '> Security Scan...', status: 'PASSED' },
]

const QUOTE_WORDS = ['Great', 'software', "isn't", 'just', 'written.', 'It', 'is', 'engineered,', 'scaled,', 'monitored,', 'and', 'continuously', 'improved.']

const AI_QA: Record<string, string> = {
  experience: "I have 5+ years of experience building enterprise-grade backend systems, SaaS platforms, and distributed architectures.",
  projects: "I've delivered 40+ projects including scalable APIs, microservices, real-time systems, and full-stack SaaS products.",
  skills: "Expert in Node.js, Laravel, TypeScript, Redis, Docker, AWS, MongoDB, RabbitMQ, Kafka, and Next.js.",
  resume: "You can download my latest resume from the footer's CTA section or visit /ANKUSH KUMAR SDE 2 02-06-2026.pdf",
  availability: "Currently open for global remote opportunities. Response time is usually within 24 hours.",
  default: "I'm Ankush's AI assistant. Ask me about his experience, projects, skills, resume, or availability.",
}

// ─── Animated Counter ─────────────────────────────────────────────────────────
function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  useEffect(() => {
    if (!inView) return
    const duration = 2000
    const steps = 60
    const increment = value / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= value) { setCount(value); clearInterval(timer) }
      else setCount(Math.floor(current * 10) / 10)
    }, duration / steps)
    return () => clearInterval(timer)
  }, [inView, value])

  return (
    <span ref={ref}>
      {value % 1 !== 0 ? count.toFixed(1) : Math.floor(count).toLocaleString()}{suffix}
    </span>
  )
}

// ─── Particle Canvas ─────────────────────────────────────────────────────────
function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    const particles: Particle[] = []
    const colors = ['#00f5ff', '#7b61ff', '#00ffa3', '#ffffff']

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    for (let i = 0; i < 60; i++) {
      particles.push({
        id: i,
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.6 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.color + Math.floor(p.opacity * 255).toString(16).padStart(2, '0')
        ctx.fill()
      })
      // neural connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 100) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(0,245,255,${0.08 * (1 - dist / 100)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }
      animId = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
}

// ─── Network Map Canvas ───────────────────────────────────────────────────────
function NetworkMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const angleOffsetRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let animId: number
    const SIZE = 320
    canvas.width = SIZE; canvas.height = SIZE

    const draw = () => {
      ctx.clearRect(0, 0, SIZE, SIZE)
      const cx = SIZE / 2; const cy = SIZE / 2
      angleOffsetRef.current += 0.003

      // center glow
      const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, 32)
      grd.addColorStop(0, 'rgba(0,245,255,0.5)')
      grd.addColorStop(1, 'rgba(0,245,255,0)')
      ctx.beginPath(); ctx.arc(cx, cy, 32, 0, Math.PI * 2)
      ctx.fillStyle = grd; ctx.fill()

      // center text
      ctx.font = 'bold 11px monospace'
      ctx.fillStyle = '#ffffff'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('ANKUSH', cx, cy)

      NETWORK_NODES.forEach(node => {
        const rad = (node.angle * Math.PI / 180) + angleOffsetRef.current
        const nx = cx + node.radius * Math.cos(rad)
        const ny = cy + node.radius * Math.sin(rad)

        // connection line
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(nx, ny)
        const pulse = 0.3 + 0.2 * Math.sin(Date.now() * 0.002 + node.angle)
        ctx.strokeStyle = node.color + Math.floor(pulse * 255).toString(16).padStart(2, '0')
        ctx.lineWidth = 0.8; ctx.stroke()

        // node glow
        const ng = ctx.createRadialGradient(nx, ny, 0, nx, ny, 14)
        ng.addColorStop(0, node.color + 'cc')
        ng.addColorStop(1, node.color + '00')
        ctx.beginPath(); ctx.arc(nx, ny, 14, 0, Math.PI * 2)
        ctx.fillStyle = ng; ctx.fill()

        // node dot
        ctx.beginPath(); ctx.arc(nx, ny, 5, 0, Math.PI * 2)
        ctx.fillStyle = node.color; ctx.fill()

        // label
        ctx.font = '9px monospace'
        ctx.fillStyle = node.color
        ctx.textAlign = 'center'
        ctx.fillText(node.label, nx, ny + 18)
      })

      animId = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(animId)
  }, [])

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <div className="absolute inset-0 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,245,255,0.05) 0%, transparent 70%)' }} />
        <canvas ref={canvasRef} className="rounded-full" style={{ width: 320, height: 320 }} />
      </div>
    </div>
  )
}

// ─── Server Health Dashboard ──────────────────────────────────────────────────
function ServerHealth() {
  const [bars, setBars] = useState({ cpu: 62, ram: 38 })
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setBars({ cpu: 55 + Math.floor(Math.random() * 20), ram: 30 + Math.floor(Math.random() * 20) })
      setTick(t => t + 1)
    }, 3000)
    return () => clearInterval(id)
  }, [])

  const services = [
    { label: 'API Gateway', status: 'ONLINE', color: '#00ffa3' },
    { label: 'Redis', status: 'CONNECTED', color: '#00ffa3' },
    { label: 'Docker', status: 'RUNNING', color: '#00f5ff' },
    { label: 'Database', status: 'OPTIMIZED', color: '#00ffa3' },
    { label: 'Cloud', status: 'HEALTHY', color: '#00ffa3' },
    { label: 'CI/CD', status: 'ACTIVE', color: '#00f5ff' },
    { label: 'Security', status: 'PROTECTED', color: '#00ffa3' },
    { label: 'Git Branch', status: 'production', color: '#7b61ff' },
    { label: 'Deployment', status: 'SUCCESSFUL', color: '#00ffa3' },
  ]

  return (
    <div className="glass rounded-2xl border border-white/10 p-5 space-y-4"
      style={{ boxShadow: '0 0 30px rgba(0,245,255,0.06)' }}>
      <div className="flex items-center gap-2 mb-2">
        <div className="w-2 h-2 rounded-full bg-[#00ffa3] animate-pulse" />
        <span className="font-mono text-xs text-[#00ffa3] tracking-widest uppercase">Server Health Dashboard</span>
      </div>

      {/* CPU */}
      <div className="space-y-1">
        <div className="flex justify-between font-mono text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Cpu className="w-3 h-3" /> CPU Usage</span>
          <span className="text-[#00f5ff]">{bars.cpu}%</span>
        </div>
        <div className="h-2 rounded-full bg-white/5 overflow-hidden">
          <motion.div className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg,#00f5ff,#7b61ff)' }}
            animate={{ width: `${bars.cpu}%` }} transition={{ duration: 1, ease: 'easeInOut' }} />
        </div>
      </div>

      {/* RAM */}
      <div className="space-y-1">
        <div className="flex justify-between font-mono text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><MemoryStick className="w-3 h-3" /> RAM Usage</span>
          <span className="text-[#7b61ff]">{bars.ram}%</span>
        </div>
        <div className="h-2 rounded-full bg-white/5 overflow-hidden">
          <motion.div className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg,#7b61ff,#00ffa3)' }}
            animate={{ width: `${bars.ram}%` }} transition={{ duration: 1, ease: 'easeInOut' }} />
        </div>
      </div>

      {/* Services grid */}
      <div className="grid grid-cols-2 gap-2 pt-1">
        {services.map((s, i) => (
          <motion.div key={s.label}
            className="flex items-center justify-between glass rounded-lg px-3 py-1.5 border border-white/5"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2 + (i % 3), repeat: Infinity, delay: i * 0.2 }}>
            <span className="font-mono text-[10px] text-muted-foreground">{s.label}</span>
            <span className="font-mono text-[9px] font-bold" style={{ color: s.color }}>{s.status}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// ─── Terminal Window ──────────────────────────────────────────────────────────
function TerminalWindow() {
  const [visibleLines, setVisibleLines] = useState(0)
  const [blink, setBlink] = useState(true)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let i = 0
    const id = setInterval(() => {
      i++; setVisibleLines(i)
      if (i >= TERMINAL_LOGS.length) clearInterval(id)
    }, 500)
    return () => clearInterval(id)
  }, [inView])

  useEffect(() => {
    const id = setInterval(() => setBlink(b => !b), 530)
    return () => clearInterval(id)
  }, [])

  const statusColor = (s: string) => {
    if (s === 'SUCCESS' || s === 'PASSED') return '#00ffa3'
    if (s === 'ONLINE') return '#00f5ff'
    if (s === 'RUNNING') return '#7b61ff'
    return '#ff9900'
  }

  return (
    <div ref={ref} className="glass rounded-2xl border border-white/10 overflow-hidden"
      style={{ boxShadow: '0 0 30px rgba(0,245,255,0.06)' }}>
      {/* title bar */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5 bg-white/[0.02]">
        <div className="w-2.5 h-2.5 rounded-full bg-[#ff4d6d]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#ff9900]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#00ffa3]" />
        <span className="ml-2 font-mono text-[10px] text-muted-foreground">ankush@mission-control ~ %</span>
      </div>
      <div className="p-4 space-y-2 min-h-[150px]">
        {TERMINAL_LOGS.slice(0, visibleLines).map((log, i) => (
          <motion.div key={i} className="flex items-center justify-between"
            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
            <span className="font-mono text-xs text-[#8b97ad]">{log.text}</span>
            <span className="font-mono text-[10px] font-bold ml-3" style={{ color: statusColor(log.status) }}>
              [{log.status}]
            </span>
          </motion.div>
        ))}
        {visibleLines >= TERMINAL_LOGS.length && (
          <div className="flex items-center gap-1">
            <span className="font-mono text-xs text-[#00f5ff]">{'> '}</span>
            <span className={`w-2 h-4 bg-[#00f5ff] ${blink ? 'opacity-100' : 'opacity-0'} transition-opacity`} />
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Live Clock ───────────────────────────────────────────────────────────────
function LiveClock() {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    setNow(new Date())
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const hour = now ? now.getHours() : 10
  const working = hour >= 9 && hour < 23

  return (
    <div className="glass rounded-2xl border border-white/10 p-5 space-y-3"
      style={{ boxShadow: '0 0 30px rgba(0,245,255,0.06)' }}>
      <div className="flex items-center gap-2">
        <Clock className="w-4 h-4 text-[#00f5ff]" />
        <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Local Time</span>
      </div>
      <div className="font-mono text-3xl font-bold text-[#00f5ff] tabular-nums"
        style={{ textShadow: '0 0 20px rgba(0,245,255,0.5)' }}>
        {now
          ? now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
          : '--:--:--'}
      </div>
      <div className="font-mono text-xs text-muted-foreground">
        {now
          ? now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
          : '...'}
      </div>
      <div className="font-mono text-xs text-muted-foreground">Timezone: IST (UTC+5:30)</div>
      <div className="flex items-center gap-2 pt-1">
        <div className={`w-2 h-2 rounded-full ${working ? 'bg-[#00ffa3] animate-pulse' : 'bg-[#ff9900]'}`} />
        <span className="font-mono text-xs" style={{ color: working ? '#00ffa3' : '#ff9900' }}>
          {working ? 'Available for Collaboration' : 'In Deep Work Mode 🌙'}
        </span>
      </div>
    </div>
  )
}

// ─── AI Assistant ─────────────────────────────────────────────────────────────
function AIAssistant() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: "Hi! I'm Ankush's AI assistant. Ask me about his experience, projects, skills, or availability." }
  ])
  const [idle, setIdle] = useState(false)
  const idleRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const resetIdle = useCallback(() => {
    clearTimeout(idleRef.current)
    setIdle(false)
    idleRef.current = setTimeout(() => setIdle(true), 30000)
  }, [])

  useEffect(() => {
    resetIdle()
    window.addEventListener('mousemove', resetIdle)
    window.addEventListener('keydown', resetIdle)
    return () => {
      clearTimeout(idleRef.current)
      window.removeEventListener('mousemove', resetIdle)
      window.removeEventListener('keydown', resetIdle)
    }
  }, [resetIdle])

  const answer = (q: string) => {
    const lower = q.toLowerCase()
    if (lower.includes('experience') || lower.includes('year')) return AI_QA.experience
    if (lower.includes('project')) return AI_QA.projects
    if (lower.includes('skill') || lower.includes('tech')) return AI_QA.skills
    if (lower.includes('resume') || lower.includes('cv')) return AI_QA.resume
    if (lower.includes('availab') || lower.includes('hire') || lower.includes('contact')) return AI_QA.availability
    return AI_QA.default
  }

  const send = () => {
    if (!input.trim()) return
    const userMsg = input.trim()
    setMessages(m => [...m, { role: 'user', text: userMsg }])
    setInput('')
    setTimeout(() => setMessages(m => [...m, { role: 'ai', text: answer(userMsg) }]), 600)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {idle && !open && (
          <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            className="glass border border-[#00f5ff]/30 rounded-xl px-4 py-2 font-mono text-xs text-[#00f5ff] max-w-[200px] text-center"
            style={{ boxShadow: '0 0 20px rgba(0,245,255,0.2)' }}>
            Still here? Let's build something amazing together. 🚀
          </motion.div>
        )}
        {open && (
          <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="glass border border-[#00f5ff]/30 rounded-2xl w-72 overflow-hidden"
            style={{ boxShadow: '0 0 40px rgba(0,245,255,0.15)' }}>
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
              <Bot className="w-4 h-4 text-[#00f5ff]" />
              <span className="font-mono text-xs text-[#00f5ff]">Ankush AI</span>
              <div className="w-2 h-2 rounded-full bg-[#00ffa3] animate-pulse" />
              <button
                onClick={() => setOpen(false)}
                className="ml-auto w-6 h-6 rounded-md flex items-center justify-center text-muted-foreground hover:text-white hover:bg-white/10 transition-all"
                aria-label="Close"
              >
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
            <div className="flex flex-col gap-2 p-3 max-h-48 overflow-y-auto scrollbar-thin">
              {messages.map((m, i) => (
                <div key={i} className={`text-xs font-mono rounded-lg px-3 py-2 max-w-[90%] ${
                  m.role === 'ai' ? 'bg-white/5 text-[#e8edf7] self-start' : 'bg-[#00f5ff]/10 text-[#00f5ff] self-end text-right'
                }`}>{m.text}</div>
              ))}
            </div>
            <div className="flex gap-2 p-3 border-t border-white/5">
              <input value={input} onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && send()}
                placeholder="Ask anything..."
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs font-mono text-foreground outline-none focus:border-[#00f5ff]/50 placeholder:text-muted-foreground" />
              <button onClick={send}
                className="px-3 py-1.5 rounded-lg bg-[#00f5ff]/10 border border-[#00f5ff]/30 text-[#00f5ff] text-xs font-mono hover:bg-[#00f5ff]/20 transition-colors">
                Send
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button onClick={() => setOpen(o => !o)} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full flex items-center justify-center relative"
        style={{ background: 'linear-gradient(135deg,#00f5ff22,#7b61ff22)', border: '1px solid rgba(0,245,255,0.4)', boxShadow: '0 0 30px rgba(0,245,255,0.3)' }}>
        <Bot className="w-6 h-6 text-[#00f5ff]" />
        <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#00ffa3] border-2 border-[#05070d] animate-pulse" />
      </motion.button>
    </div>
  )
}

// ─── Easter Egg Hook ──────────────────────────────────────────────────────────
function useEasterEggs() {
  const [easterEgg, setEasterEgg] = useState<string | null>(null)
  const [aiMode, setAiMode] = useState(false)
  const [devMode, setDevMode] = useState(false)
  const [logoClicks, setLogoClicks] = useState(0)
  const typedRef = useRef('')

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // CTRL+SHIFT+A
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        setAiMode(true)
        setEasterEgg('ai-mode')
        setTimeout(() => setEasterEgg(null), 4000)
        return
      }
      typedRef.current = (typedRef.current + e.key).slice(-12)
      if (typedRef.current.toLowerCase().includes('hire ankush')) {
        setEasterEgg('hire')
        setTimeout(() => setEasterEgg(null), 4000)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleLogoClick = useCallback(() => {
    setLogoClicks(c => {
      const next = c + 1
      if (next >= 5) { setDevMode(true); setEasterEgg('dev-mode'); setTimeout(() => setEasterEgg(null), 4000); return 0 }
      return next
    })
  }, [])

  return { easterEgg, aiMode, devMode, handleLogoClick }
}

// ─── Magnetic Button ──────────────────────────────────────────────────────────
function MagneticButton({ children, className, style, onClick, href, external }:
  { children: React.ReactNode; className?: string; style?: React.CSSProperties; onClick?: () => void; href?: string; external?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const onMouse = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) * 0.25
    const y = (e.clientY - rect.top - rect.height / 2) * 0.25
    setPos({ x, y })
  }

  const content = (
    <motion.div ref={ref} onMouseMove={onMouse} onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={className} style={style} onClick={onClick}>
      {children}
    </motion.div>
  )

  if (href) return external
    ? <a href={href} target="_blank" rel="noopener noreferrer">{content}</a>
    : <a href={href}>{content}</a>
  return content
}

// ─── Mouse Spotlight ──────────────────────────────────────────────────────────
function MouseSpotlight({ containerRef }: { containerRef: React.RefObject<HTMLElement | null> }) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
      setVisible(true)
    }
    const onLeave = () => setVisible(false)
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => { el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave) }
  }, [containerRef])

  if (!visible) return null
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" style={{ zIndex: 1 }}>
      <div style={{
        position: 'absolute', left: pos.x, top: pos.y, transform: 'translate(-50%,-50%)',
        width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,245,255,0.06) 0%, transparent 70%)',
        transition: 'left 0.1s ease, top 0.1s ease',
      }} />
    </div>
  )
}

// ─── Quote Section ────────────────────────────────────────────────────────────
function AnimatedQuote() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <div ref={ref} className="text-center max-w-2xl mx-auto py-8">
      <div className="text-muted-foreground font-mono text-xs tracking-widest uppercase mb-6">— System Philosophy —</div>
      <div className="flex flex-wrap justify-center gap-x-2 gap-y-1 text-lg sm:text-xl font-heading font-semibold leading-relaxed mb-4">
        {QUOTE_WORDS.map((word, i) => (
          <motion.span key={i} initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.06, duration: 0.4 }}
            className={i < 3 ? 'text-[#00f5ff]' : 'text-foreground/90'}>
            {word}
          </motion.span>
        ))}
      </div>
      <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: QUOTE_WORDS.length * 0.06 + 0.2 }}
        className="font-mono text-sm text-muted-foreground">— Ankush</motion.p>
    </div>
  )
}

// ─── Main Footer Component ────────────────────────────────────────────────────
export function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const heroInView = useInView(heroRef, { once: true, margin: '-100px' })
  const { easterEgg, handleLogoClick } = useEasterEggs()

  const socialLinks = [
    { icon: GithubIcon, label: 'GitHub', href: 'https://github.com/ankushseal', color: '#ffffff' },
    { icon: LinkedinIcon, label: 'LinkedIn', href: 'https://linkedin.com/in/ankushseal', color: '#0a66c2' },
    { icon: TwitterIcon, label: 'Twitter', href: 'https://twitter.com/ankushseal', color: '#1d9bf0' },
    { icon: Mail, label: 'Email', href: 'mailto:hello@ankush.dev', color: '#00ffa3' },
    { icon: Globe, label: 'Portfolio', href: '#', color: '#7b61ff' },
  ]

  return (
    <>
      <AIAssistant />

      {/* Easter egg overlay */}
      <AnimatePresence>
        {easterEgg && (
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
            className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none">
            <div className="glass border rounded-3xl px-12 py-8 text-center"
              style={{ borderColor: 'rgba(0,245,255,0.5)', boxShadow: '0 0 80px rgba(0,245,255,0.3)' }}>
              {easterEgg === 'hire' && (
                <>
                  <div className="text-4xl mb-3">🔓</div>
                  <div className="font-mono text-xl text-[#00ffa3] font-bold mb-1">Access Granted</div>
                  <div className="font-mono text-sm text-[#00f5ff]">Welcome Partner.</div>
                </>
              )}
              {easterEgg === 'ai-mode' && (
                <>
                  <div className="text-4xl mb-3">🤖</div>
                  <div className="font-mono text-xl text-[#7b61ff] font-bold mb-1">AI Mode Activated</div>
                  <div className="font-mono text-sm text-muted-foreground">Neural systems online.</div>
                </>
              )}
              {easterEgg === 'dev-mode' && (
                <>
                  <div className="text-4xl mb-3">⚙️</div>
                  <div className="font-mono text-xl text-[#ff9900] font-bold mb-1">Developer Mode</div>
                  <div className="font-mono text-sm text-muted-foreground">You found the secret.</div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer ref={footerRef} className="relative overflow-hidden" style={{ background: '#05070d' }}>
        {/* Background layers */}
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <ParticleField />
        <MouseSpotlight containerRef={footerRef} />

        {/* Aurora gradient top */}
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg,transparent,#00f5ff,#7b61ff,transparent)' }} />
        <div className="absolute top-0 left-1/4 w-1/2 h-64 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at top,rgba(0,245,255,0.04),transparent 70%)' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 space-y-20">

          {/* ── Hero Heading ── */}
          <div ref={heroRef} className="text-center space-y-4">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 glass border border-[#00ffa3]/30 rounded-full px-4 py-1.5 font-mono text-xs text-[#00ffa3] mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-[#00ffa3] animate-pulse" />
              MISSION COMPLETE — ALL SYSTEMS NOMINAL
            </motion.div>
            <motion.h2 initial={{ opacity: 0, y: 20 }} animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold"
              style={{ textShadow: '0 0 40px rgba(0,245,255,0.3)' }}>
              <span style={{ background: 'linear-gradient(135deg,#ffffff,#00f5ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                MISSION COMPLETE.
              </span>
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
              Thanks for exploring my digital command center.
            </motion.p>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="text-base text-[#00f5ff]/70 max-w-lg mx-auto font-mono">
              Let's build the next generation of software together.
            </motion.p>
          </div>

          {/* ── System Status Cards ── */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-2 rounded-full bg-[#00ffa3] animate-pulse" />
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">System Status Panel</span>
              <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {STATUS_CARDS.map((card, i) => (
                <motion.div key={card.title}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.07, duration: 0.5 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="group glass rounded-2xl border border-white/8 p-5 relative overflow-hidden cursor-default"
                  style={{ boxShadow: `0 0 0 1px ${card.color}18` }}>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: `radial-gradient(circle at 50% 0%, ${card.color}08, transparent 70%)` }} />
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{card.icon}</span>
                      <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">{card.title}</span>
                    </div>
                    <motion.div className="w-2 h-2 rounded-full"
                      style={{ background: card.color }}
                      animate={{ opacity: [1, 0.3, 1], scale: [1, 1.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }} />
                  </div>
                  <div className="font-semibold text-sm leading-snug" style={{ color: card.color }}>
                    {card.value}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: `linear-gradient(90deg,transparent,${card.color}60,transparent)` }} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── Metrics ── */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-2 rounded-full bg-[#7b61ff] animate-pulse" />
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Live Developer Metrics</span>
              <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {METRICS.map((m, i) => {
                const Icon = m.icon
                return (
                  <motion.div key={m.label}
                    initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                    whileHover={{ scale: 1.05, y: -3 }}
                    className="glass rounded-2xl border border-white/8 p-4 text-center group cursor-default"
                    style={{ boxShadow: '0 0 0 1px rgba(0,245,255,0.06)' }}>
                    <Icon className="w-5 h-5 mx-auto mb-2 text-[#00f5ff] group-hover:text-[#00ffa3] transition-colors" />
                    <div className="font-mono font-bold text-xl text-[#00f5ff] tabular-nums"
                      style={{ textShadow: '0 0 12px rgba(0,245,255,0.4)' }}>
                      <AnimatedCounter value={m.value} suffix={m.suffix} />
                    </div>
                    <div className="font-mono text-[10px] text-muted-foreground mt-1 leading-tight">{m.label}</div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          

          {/* ── Quote ── */}
          <AnimatedQuote />

          {/* ── Quick Nav ── */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-2 rounded-full bg-[#00f5ff] animate-pulse" />
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Quick Navigation</span>
              <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
              {NAV_LINKS.map((link, i) => (
                <motion.a key={link.label} href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                  whileHover={{ scale: 1.06, y: -3 }}
                  className="group glass rounded-xl border border-white/8 px-3 py-3 text-center font-mono text-xs text-muted-foreground hover:text-[#00f5ff] hover:border-[#00f5ff]/30 transition-all duration-200 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: 'radial-gradient(circle at 50% 50%,rgba(0,245,255,0.05),transparent)' }} />
                  <ChevronRight className="w-3 h-3 mx-auto mb-1 opacity-40 group-hover:opacity-100 group-hover:text-[#00f5ff] transition-all" />
                  {link.label}
                </motion.a>
              ))}
            </div>
          </div>

          {/* ── Social Links ── */}
          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px w-16 bg-gradient-to-r from-transparent to-white/10" />
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Connect</span>
              <div className="flex-1 h-px w-16 bg-gradient-to-l from-transparent to-white/10" />
            </div>
            <div className="flex gap-5">
              {[
                { icon: GithubIcon, label: 'GitHub', href: 'https://github.com/ankushseal', color: '#ffffff' },
                { icon: LinkedinIcon, label: 'LinkedIn', href: 'https://linkedin.com/in/ankushseal', color: '#0a66c2' },
                { icon: TwitterIcon, label: 'Twitter', href: 'https://twitter.com/ankushseal', color: '#1d9bf0' },
                { icon: Mail, label: 'Email', href: 'mailto:hello@ankush.dev', color: '#00ffa3' },
                { icon: Globe, label: 'Portfolio', href: '#', color: '#7b61ff' },
              ].map(({ icon: Icon, label, href, color }) => (
                <motion.a key={label} href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -4 }} whileTap={{ scale: 0.95 }}
                  className="group relative flex items-center justify-center w-12 h-12 rounded-2xl glass border border-white/10 transition-all duration-200"
                  style={{ '--glow-color': color } as React.CSSProperties}
                  title={label}
                  onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => {
                    const el = e.currentTarget
                    el.style.borderColor = color + '60'
                    el.style.boxShadow = `0 0 20px ${color}30`
                  }}
                  onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => {
                    const el = e.currentTarget
                    el.style.borderColor = ''
                    el.style.boxShadow = ''
                  }}>
                  <Icon className="w-5 h-5 transition-colors duration-200" style={{ color: 'rgba(139,151,173,0.8)' }} />
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 font-mono text-[10px] px-2 py-1 rounded glass border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    {label}
                  </span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* ── Final CTA ── */}
          <div className="text-center space-y-6 py-8">
            <div className="relative inline-block">
              <div className="absolute inset-0 rounded-3xl blur-2xl"
                style={{ background: 'radial-gradient(ellipse,rgba(0,245,255,0.08),transparent 70%)' }} />
              <motion.h3 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.6 }}
                className="relative text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-4"
                style={{ background: 'linear-gradient(135deg,#ffffff,#00f5ff 50%,#7b61ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Ready to build something extraordinary?
              </motion.h3>
            </div>
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              transition={{ delay: 0.2 }} className="text-muted-foreground font-mono text-sm">
              Let's create software that scales.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4 justify-center">
              <MagneticButton href="mailto:hello@ankush.dev"
                className="group flex items-center gap-2 px-6 py-3 rounded-xl font-mono text-sm font-semibold text-[#05070d] cursor-pointer transition-all"
                style={{ background: 'linear-gradient(135deg,#00f5ff,#7b61ff)', boxShadow: '0 0 30px rgba(0,245,255,0.3)' } as React.CSSProperties}>
                <Calendar className="w-4 h-4" /> Schedule a Call
              </MagneticButton>
              <MagneticButton href="/ANKUSH KUMAR SDE 2 02-06-2026.pdf" external
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-mono text-sm font-semibold text-[#00f5ff] glass border border-[#00f5ff]/40 cursor-pointer hover:border-[#00f5ff]/70 transition-all"
                style={{ boxShadow: '0 0 20px rgba(0,245,255,0.1)' } as React.CSSProperties}>
                <Download className="w-4 h-4" /> Download Resume
              </MagneticButton>
              <MagneticButton href="https://opellix.com" external
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-mono text-sm font-semibold text-[#ff9900] glass border border-[#ff9900]/40 cursor-pointer hover:border-[#ff9900]/70 transition-all"
                style={{ boxShadow: '0 0 20px rgba(255,153,0,0.1)' } as React.CSSProperties}>
                <Building2 className="w-4 h-4" /> Explore Opellix
              </MagneticButton>
              <MagneticButton href="https://github.com/ankushseal" external
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-mono text-sm font-semibold text-[#7b61ff] glass border border-[#7b61ff]/40 cursor-pointer hover:border-[#7b61ff]/70 transition-all"
                style={{ boxShadow: '0 0 20px rgba(123,97,255,0.1)' } as React.CSSProperties}>
                <GithubIcon className="w-4 h-4" /> View GitHub
              </MagneticButton>
            </motion.div>
          </div>

          

          {/* ── Copyright ── */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/5">
            <motion.button onClick={handleLogoClick}
              className="font-mono text-xs text-muted-foreground hover:text-[#00f5ff] transition-colors cursor-pointer select-none"
              whileTap={{ scale: 0.95 }}>
              Designed & Engineered with ❤️ by <span className="text-[#00f5ff]">Ankush</span>
            </motion.button>
            <div className="font-mono text-[10px] text-muted-foreground/50 text-center">
              Building Enterprise Software • Scalable Systems • SaaS Products
            </div>
            <div className="flex items-center gap-4 font-mono text-[10px] text-muted-foreground">
              <span>v3.0.0</span>
              <span className="opacity-30">|</span>
              <span suppressHydrationWarning>
                Last Deploy: {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
            </div>
          </div>

          {/* ── Easter egg hint ── */}
          <div className="text-center font-mono text-[9px] text-white/10 select-none">
            Try: type "hire ankush" • Ctrl+Shift+A • click logo 5× • stay idle 30s
          </div>

        </div>{/* /inner */}

        {/* bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg,transparent,#7b61ff,#00f5ff,transparent)' }} />
      </footer>
    </>
  )
}
