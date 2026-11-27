import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Download, Github, Linkedin, Mail, Menu, X } from 'lucide-react'

import { TechStack } from './components/TechStack'
import { About } from './components/About'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Architecture } from './components/Architecture'
import { Skills } from './components/Skills'
import { Education } from './components/Education'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

type Props = Partial<typeof args>

export default function Home(props: Props) {
  const { githubUrl, resumeUrl } = { ...args, ...props }
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <div className="relative min-h-full overflow-x-clip bg-void font-sans text-fg">
      {/* Sticky header */}
      <header className="sticky top-0 z-30 border-b border-edge/60 bg-void/75 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5 whitespace-nowrap">
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-violet/40 bg-violet/15 font-display text-sm font-bold text-violet">
              LS
            </span>
            <span className="font-display text-[15px] font-semibold tracking-tight">Lakshmi Sowmya</span>
          </a>
          <div className="hidden items-center gap-7 text-sm text-fg-muted lg:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="transition-colors duration-150 hover:text-fg">
                {n.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="whitespace-nowrap rounded-lg bg-fg px-4 py-2 text-sm font-medium text-void transition-colors duration-150 hover:bg-cyan"
            >
              Hire me
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="grid h-9 w-9 place-items-center rounded-lg border border-edge text-fg transition-colors duration-150 hover:bg-panel lg:hidden"
            >
              {menuOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
            </button>
          </div>
        </nav>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              className="border-t border-edge/60 bg-void/95 lg:hidden"
            >
              <div className="mx-auto grid max-w-7xl grid-cols-2 gap-1 px-5 py-3 sm:grid-cols-3 sm:px-8">
                {nav.map((n) => (
                  <a
                    key={n.href}
                    href={n.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm text-fg-muted transition-colors duration-150 hover:bg-panel hover:text-fg"
                  >
                    {n.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero */}
      <section id="top" className="relative">
        <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_60%_40%,black,transparent)]" />
        <div className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[720px] rounded-full bg-violet/20 blur-[140px]" />
        <div className="pointer-events-none absolute top-40 right-40 h-[360px] w-[420px] rounded-full bg-cyan/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pt-14 pb-16 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pt-20 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="min-w-0"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-[11px] font-medium tracking-[0.14em] text-cyan">
              <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-lime" />
              CLOUD &amp; DEVOPS ENGINEER
            </span>
            <h1 className="mt-6 font-display text-[2.15rem] leading-[1.06] min-[400px]:text-[2.5rem] font-bold tracking-tight sm:text-6xl lg:text-[4.1rem]">
              Building Scalable Cloud Infrastructure.{' '}
              <span className="text-gradient">Automating the Future.</span>
            </h1>
            <p className="mt-6 font-display text-lg font-medium text-fg">Sanku Lakshmi Sowmya</p>
            <p className="mt-2 max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg">
              DevOps and Cloud Engineer with 3+ years of experience designing, automating, deploying,
              and managing scalable cloud infrastructure across AWS, Google Cloud, and Hetzner Cloud.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-violet sm:w-auto px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_30px_-8px_rgb(139_92_246/0.7)] transition-colors duration-150 hover:bg-[#7c4ef0]"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </a>
              <a
                href={resumeUrl}
                download="Lakshmi_Sowmya.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-edge bg-panel/60 px-5 py-3 text-sm font-semibold text-fg transition-colors duration-150 hover:border-cyan/60 sm:w-auto"
              >
                <Download className="h-4 w-4" /> Download Resume
              </a>
              <div className="flex items-center gap-1 sm:ml-2">
                {[
                  { icon: Github, href: githubUrl, label: 'GitHub' },
                  { icon: Linkedin, href: 'https://linkedin.com/in/lakshmi-sowmya-3a72681b7', label: 'LinkedIn' },
                  { icon: Mail, href: 'https://mail.google.com/mail/?view=cm&fs=1&to=sowmyas1117@gmail.com', label: 'Email' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="grid h-11 w-11 place-items-center rounded-lg text-fg-muted transition-colors duration-150 hover:bg-panel hover:text-fg"
                  >
                    <s.icon className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </div>

            {/* Highlights: availability leads */}
            <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-edge bg-edge sm:grid-cols-4">
              {highlights.map((h) => (
                <div key={h.label} className="flex flex-col-reverse bg-deep/95 px-4 py-4">
                  <dt className="mt-1 text-xs leading-snug text-fg-muted">{h.label}</dt>
                  <dd className={`font-display text-2xl font-bold tracking-tight sm:text-[1.7rem] ${h.lead ? 'text-lime' : 'text-fg'}`}>
                    {h.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
            className="relative mx-auto w-full max-w-[340px] sm:max-w-[480px] lg:max-w-[560px]"
          >
            <img
              src="https://cdn.magicpatterns.com/patterns/generated-images/0d515462-3f08-4e5b-bf1e-cd26dd0d7142.jpg"
              width={1024}
              height={1024}
              decoding="async"
              fetchPriority="high"
              alt="Isometric illustration of a cloud platform above a Kubernetes cluster, containers, and server racks linked by data streams"
              className="aspect-square h-auto w-full object-contain [mask-image:radial-gradient(circle_at_50%_50%,black_52%,transparent_72%)]"
            />
            <HeroTag className="top-[14%] left-[2%]" color="bg-violet" label="terraform apply" sub="3 clouds · in sync" />
            <HeroTag className="top-[44%] right-[0%]" color="bg-cyan" label="ecs/fargate" sub="17 services running" />
            <HeroTag className="bottom-[12%] left-[8%]" color="bg-lime" label="uptime" sub="99.9% production" />
          </motion.div>
        </div>
      </section>

      <TechStack />
      <About />
      <Experience />
      <Projects />
      <Architecture />
      <Skills />
      <Education />
      <Contact githubUrl={githubUrl} />
      <Footer githubUrl={githubUrl} />
    </div>
  )
}

function HeroTag({ className, color, label, sub }: { className: string; color: string; label: string; sub: string }) {
  return (
    <div className={`glass absolute hidden rounded-lg px-3 py-2 whitespace-nowrap sm:block ${className}`}>
      <p className="flex items-center gap-1.5 font-mono text-[11px] text-fg">
        <span className={`h-1.5 w-1.5 rounded-full ${color}`} />
        {label}
      </p>
      <p className="mt-0.5 text-[11px] text-fg-muted">{sub}</p>
    </div>
  )
}

export const args = {
  githubUrl: 'https://github.com/sowmya-gtpl11',
  resumeUrl: 'https://drive.google.com/uc?export=download&id=1iMSmlg7V-ViJrn_8uo2-Z5_fLngx8urO',
}

export const argTypes = {
  githubUrl: { control: 'text' },
  resumeUrl: { control: 'text' },
}

const nav = [
  { label: 'Stack', href: '#stack' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Contact', href: '#contact' },
]

const highlights = [
  { value: '99.9%', label: 'Production availability', lead: true },
  { value: '17', label: 'Microservices managed', lead: false },
  { value: '3', label: 'Cloud platforms', lead: false },
  { value: '3+', label: 'Years experience', lead: false },
]
