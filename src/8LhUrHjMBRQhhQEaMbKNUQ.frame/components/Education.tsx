import React from 'react'
import { GraduationCap, Presentation } from 'lucide-react'

import { SectionHeader, Reveal } from './ui'

export function Education() {
  return (
    <section className="relative border-t border-edge/60 bg-deep/40 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <Reveal className="min-w-0">
          <SectionHeader label="Education" title="Academic background" />
          <div className="glass mt-10 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-wrap items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-violet/40 bg-violet/10 text-violet">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-xl font-semibold tracking-tight">B.Tech – Computer Science and Engineering</p>
                <p className="mt-1 text-fg-muted">A.G.I.E.T., JNTU</p>
              </div>
              <div className="flex gap-2 font-mono text-sm">
                <span className="rounded-md border border-edge bg-void/60 px-2.5 py-1 text-fg">2022</span>
                <span className="rounded-md border border-edge bg-void/60 px-2.5 py-1 text-fg">CGPA 7.0/10</span>
              </div>
            </div>
            <dl className="mt-8 divide-y divide-edge border-t border-edge">
              {school.map((s) => (
                <div key={s.title} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                  <dt className="text-fg">{s.title}</dt>
                  <dd className="font-mono text-sm text-fg-muted">
                    {s.year} · {s.score}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <Reveal className="min-w-0" delay={0.05}>
          <SectionHeader label="Development" title="Professional development" />
          <div className="mt-10 flex gap-4 rounded-2xl border border-edge p-6 sm:p-8">
            <Presentation className="mt-0.5 h-5 w-5 shrink-0 text-cyan" />
            <p className="leading-relaxed text-fg-muted">
              Participated in technical workshops and hands-on training related to cloud infrastructure,
              Terraform, containerization, and software development practices.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const school = [
  { title: 'Intermediate (12th Standard)', year: '2018', score: '80%' },
  { title: '10th Standard', year: '2016', score: '76%' },
]
