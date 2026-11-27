import React from 'react'
import { Github, Linkedin, Mail } from 'lucide-react'

export function Footer({ githubUrl }: { githubUrl: string }) {
  return (
    <footer className="border-t border-edge/60 bg-void">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <p className="font-display text-lg font-bold tracking-[0.08em]">SANKU LAKSHMI SOWMYA</p>
          <p className="mt-1 font-mono text-xs text-fg-muted">Cloud | DevOps | Infrastructure | Automation</p>
          <p className="mt-4 font-display text-fg-muted italic">"Designed to build. Engineered to scale."</p>
        </div>
        <div className="flex flex-col gap-4 md:items-end">
          <div className="flex gap-1">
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
                className="grid h-10 w-10 place-items-center rounded-lg border border-edge text-fg-muted transition-colors duration-150 hover:border-violet/60 hover:text-fg"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <p className="text-xs text-fg-muted">© 2025 Sanku Lakshmi Sowmya. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
