import React from 'react'
import { Cloud, GitBranch, Gauge, Coins } from 'lucide-react'

import { SectionHeader, Reveal } from './ui'

export function About() {
  return (
    <section id="about" className="relative scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
        <Reveal className="relative order-2 min-w-0 lg:order-1">
          <div className="relative overflow-hidden rounded-2xl border border-edge">
            <img
              src="https://cdn.magicpatterns.com/patterns/generated-images/6ec62b4c-2afd-4957-b2bf-96a6b534ad64.jpg"
              alt="Abstract render of stacked glass network layers linked by points of light"
              width={928}
              height={1152}
              className="aspect-[16/10] h-auto w-full object-cover object-[50%_55%] sm:aspect-[16/9] lg:aspect-[4/5]"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-void via-void/70 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 font-mono text-xs leading-relaxed text-fg-muted">
              <p>
                <span className="text-lime">$</span> whoami
              </p>
              <p className="text-fg">devops-engineer · bengaluru · 3y+</p>
            </div>
          </div>
        </Reveal>

        <Reveal className="order-1 min-w-0 lg:order-2" delay={0.05}>
          <SectionHeader label="About" title="Engineering Reliable Infrastructure for the Digital World" />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-fg-muted sm:text-lg">
            <p>
              I am a DevOps and Cloud Engineer passionate about building reliable, scalable, and secure
              infrastructure. I work across AWS, Google Cloud, and Hetzner Cloud, focusing on
              infrastructure automation, container orchestration, CI/CD pipelines, cloud networking, and
              production operations.
            </p>
            <p>
              I enjoy solving complex infrastructure challenges, improving deployment efficiency,
              optimizing cloud costs, and building highly available systems.
            </p>
          </div>
          <ul className="mt-8 grid gap-x-6 gap-y-4 border-t border-edge pt-8 sm:grid-cols-2">
            {focus.map((f) => (
              <li key={f.title} className="flex gap-3">
                <f.icon className="mt-0.5 h-5 w-5 shrink-0 text-cyan" />
                <div>
                  <p className="font-medium text-fg">{f.title}</p>
                  <p className="text-sm text-fg-muted">{f.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

const focus = [
  { icon: Cloud, title: 'Multi-cloud', body: 'AWS, GCP and Hetzner, one Terraform workflow' },
  { icon: GitBranch, title: 'Automated delivery', body: 'Commit-to-production pipelines' },
  { icon: Gauge, title: 'High availability', body: 'Monitored, tuned, kept at 99.9%' },
  { icon: Coins, title: 'Cost-aware', body: 'Right-sized resources, 35% lower bills' },
]
