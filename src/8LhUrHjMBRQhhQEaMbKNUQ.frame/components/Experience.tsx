import React from 'react'
import { Building2, CalendarDays, MapPin, ArrowUpRight } from 'lucide-react'

import { SectionHeader, Reveal } from './ui'

export function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-16 border-t border-edge/60 bg-deep/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          label="Experience"
          title="Professional experience"
          intro="Results from running production infrastructure for a fintech platform."
        />

        <div className="relative mt-14 pl-8 sm:pl-12">
          {/* Timeline rail */}
          <div className="absolute top-2 bottom-0 left-[11px] w-px bg-gradient-to-b from-violet via-cyan/50 to-transparent sm:left-[19px]" />
          <span className="absolute top-1.5 left-[5px] grid h-[13px] w-[13px] place-items-center rounded-full border-2 border-violet bg-void sm:left-[13px]">
            <span className="h-1 w-1 animate-pulse-soft rounded-full bg-lime" />
          </span>

          {/* Role */}
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
              <div className="min-w-0">
                <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">DevOps Engineer</h3>
                <a
                  href="https://gtplind.com"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-fg-muted transition-colors duration-150 hover:text-cyan"
                >
                  <Building2 className="h-4 w-4" />
                  Gowdanar Technosoft Private Limited
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="flex flex-wrap gap-2 text-sm">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-lime/30 bg-lime/10 px-3 py-1 text-lime">
                  <CalendarDays className="h-3.5 w-3.5" /> Sep 2023 – Present
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-edge px-3 py-1 text-fg-muted">
                  <MapPin className="h-3.5 w-3.5" /> Bengaluru, India
                </span>
              </div>
            </div>
          </Reveal>

          {/* Headline outcomes */}
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {headline.map((m, i) => (
              <Reveal key={m.label} delay={i * 0.05} className="h-full">
                <div className="glass flex h-full flex-col rounded-2xl p-6">
                  <p className={`font-display text-5xl font-bold tracking-tight ${m.color}`}>{m.value}</p>
                  <p className="mt-3 font-medium text-fg">{m.label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-fg-muted">{m.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Supporting achievements */}
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {supporting.map((m, i) => (
              <Reveal key={m.label} delay={Math.min(i, 5) * 0.04} className="h-full">
                <div className="flex h-full gap-4 rounded-xl border border-edge bg-panel/50 p-5">
                  <p className="w-[4.25rem] shrink-0 font-display text-2xl font-bold tracking-tight text-fg">{m.value}</p>
                  <div className="min-w-0">
                    <p className="font-medium text-fg">{m.label}</p>
                    <p className="mt-1 text-sm leading-relaxed text-fg-muted">{m.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const headline = [
  {
    value: '99.9%',
    color: 'text-lime',
    label: 'Production availability',
    body: 'Proactive monitoring, troubleshooting, and container resource tuning; 9–15 incidents resolved monthly.',
  },
  {
    value: '−35%',
    color: 'text-cyan',
    label: 'Hosting costs',
    body: 'Optimized cloud resource utilization and server configurations.',
  },
  {
    value: '+40%',
    color: 'text-violet',
    label: 'Deployment efficiency',
    body: 'GitHub Actions workflows that build Docker images, push to ECR, and deploy.',
  },
]

const supporting = [
  { value: '3', label: 'Cloud environments in Terraform', body: 'AWS, GCP and Hetzner, version-controlled; saves 4 hours a week.' },
  { value: '10', label: 'AWS services architected', body: 'Multi-AZ VPCs, NAT Gateways, EC2, ECS Fargate, ALB, ACM.' },
  { value: '3', label: 'GCP environments provisioned', body: 'GKE, Cloud Run, Compute Engine, Cloud SQL, Artifact Registry.' },
  { value: '8', label: 'Hetzner servers automated', body: 'Private networks and load balancers; 50% performance gain.' },
  { value: '17', label: 'Microservices on ECS Fargate', body: 'Scaling, IAM roles, Cloud Map discovery; 20% faster.' },
  { value: '+30%', label: 'API throughput', body: 'Apache APISIX gateway with Kafka and Redis on EC2.' },
]
