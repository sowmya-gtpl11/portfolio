import React from 'react'
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react'

import { Reveal } from './ui'

export function Contact({ githubUrl }: { githubUrl: string }) {
  return (
    <section id="contact" className="relative scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-violet/30 bg-panel">
            <div className="pointer-events-none absolute -top-32 -right-24 h-80 w-[520px] rounded-full bg-violet/25 blur-[110px]" />
            <div className="pointer-events-none absolute -bottom-40 left-10 h-72 w-96 rounded-full bg-cyan/15 blur-[110px]" />
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />

            <div className="relative grid gap-12 p-6 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold text-cyan sm:text-base">Contact</p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl sm:leading-[1.05]">
                  Let's Build Something <span className="text-gradient">Reliable</span> Together.
                </h2>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-fg-muted sm:text-lg">
                  Interested in cloud infrastructure, DevOps automation, or engineering opportunities? Let's connect.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <SecondaryButton href="https://linkedin.com/in/lakshmi-sowmya-3a72681b7" icon={Linkedin} external>
                    LinkedIn
                  </SecondaryButton>
                  <SecondaryButton href={githubUrl} icon={Github} external>
                    GitHub
                  </SecondaryButton>
                  <SecondaryButton href={EMAIL_COMPOSE} icon={Mail} external>
                    Email
                  </SecondaryButton>
                </div>
              </div>

              <dl className="glass min-w-0 divide-y divide-edge rounded-2xl">
                {details.map((d) => (
                  <div key={d.label} className="flex items-center gap-4 px-5 py-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-edge bg-void/60 text-cyan">
                      <d.icon className="h-[18px] w-[18px]" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs text-fg-muted">{d.label}</dt>
                      <dd className="text-fg [overflow-wrap:anywhere]">
                        {d.href ? (
                          <a href={d.href} className="transition-colors duration-150 hover:text-cyan" target={d.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                            {d.value}
                          </a>
                        ) : (
                          d.value
                        )}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function SecondaryButton({
  href,
  icon: Icon,
  external,
  children,
}: {
  href: string
  icon: React.ElementType
  external?: boolean
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-lg border border-edge bg-void/50 px-4 py-3 text-sm font-medium text-fg transition-colors duration-150 hover:border-cyan/60"
    >
      <Icon className="h-4 w-4" /> {children}
    </a>
  )
}

/** Opens a new Gmail message addressed to Sowmya, in a new tab. */
const EMAIL_COMPOSE = 'https://mail.google.com/mail/?view=cm&fs=1&to=sowmyas1117@gmail.com'

const details = [
  { icon: Mail, label: 'Email', value: 'sowmyas1117@gmail.com', href: EMAIL_COMPOSE },
  { icon: Phone, label: 'Phone', value: '+91-9553029940', href: 'tel:+919553029940' },
  { icon: MapPin, label: 'Location', value: 'Bengaluru, India', href: '' },
  { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/lakshmi-sowmya-3a72681b7', href: 'https://linkedin.com/in/lakshmi-sowmya-3a72681b7' },
]
