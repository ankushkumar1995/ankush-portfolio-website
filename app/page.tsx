import { AnimatedBackground, CursorGlow } from '@/components/portfolio/animated-background'
import { BootLoader } from '@/components/portfolio/boot-loader'
import { SiteNav } from '@/components/portfolio/site-nav'
import { Hero } from '@/components/portfolio/hero'
import { About } from '@/components/portfolio/about'
import { Timeline } from '@/components/portfolio/timeline'
import { TechStack } from '@/components/portfolio/tech-stack'
import { Projects } from '@/components/portfolio/projects'
import { TerminalSection } from '@/components/portfolio/terminal'
import { GithubDashboard } from '@/components/portfolio/github-dashboard'
import { Experience } from '@/components/portfolio/experience'
import { Testimonials } from '@/components/portfolio/testimonials'
import { Contact } from '@/components/portfolio/contact'
import { SiteFooter } from '@/components/portfolio/site-footer'

export default function Page() {
  return (
    <>
      <BootLoader />
      <AnimatedBackground />
      <CursorGlow />
      <SiteNav />
      <main className="relative w-full overflow-x-hidden">
        <Hero />
        <About />
        <Timeline />
        <TechStack />
        <Projects />
        <TerminalSection />
        <GithubDashboard />
        <Experience />
        <Testimonials />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
