import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Laptop,
  Github,
  Workflow,
  Container,
  Package,
  Boxes,
  Scale,
  Globe,
  Activity,
  FileCode2,
  Cloud,
  Network,
  EyeOff,
  Cpu,
  Database,
  type LucideIcon,
} from 'lucide-react'

import { SectionHeader, Reveal } from './ui'

export function Architecture() {
  return (
    <section id="architecture" className="relative scroll-mt-16 border-t border-edge/60 bg-deep/40 py-20 sm:py-28">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          label="Architecture"
          title="How I Build Production Infrastructure"
          intro="Two flows I run every week. Select any stage to see what happens there and the tools behind it."
        />
        <div className="mt-14 space-y-6">
          <Reveal>
            <FlowPanel title="Delivery pipeline" caption="commit → production" accent="#8B5CF6" stages={delivery} />
          </Reveal>
          <Reveal delay={0.05}>
            <FlowPanel title="Infrastructure provisioning" caption="code → cloud" accent="#06B6D4" stages={provisioning} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function FlowPanel({ title, caption, accent, stages }: { title: string; caption: string; accent: string; stages: Stage[] }) {
  const [active, setActive] = useState(0)
  const stage = stages[active]
  return (
    <div className="glass rounded-3xl p-5 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-xl font-semibold tracking-tight">{title}</h3>
        <p className="font-mono text-xs text-fg-muted">{caption}</p>
      </div>

      <ol className="mt-8 flex flex-col sm:grid sm:grid-cols-3 sm:gap-2 lg:flex lg:flex-row lg:items-start lg:gap-0">
        {stages.map((s, i) => {
          const on = i === active
          const passed = i <= active
          return (
            <React.Fragment key={s.name}>
              <li className="lg:w-0 lg:flex-1">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-pressed={on}
                  className="group flex w-full items-center gap-3 rounded-xl p-1.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-cyan lg:flex-col lg:gap-2.5 lg:text-center"
                >
                  <span
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border transition-[border-color,background-color,box-shadow] duration-200"
                    style={{
                      borderColor: on ? accent : passed ? `${accent}66` : '#26334D',
                      backgroundColor: on ? `${accent}26` : '#101729',
                      boxShadow: on ? `0 0 28px -6px ${accent}` : 'none',
                    }}
                  >
                    <s.icon className="h-5 w-5" style={{ color: passed ? accent : '#94A3B8' }} />
                  </span>
                  <span className={`text-sm leading-tight text-balance transition-colors duration-150 ${on ? 'text-fg' : 'text-fg-muted group-hover:text-fg'}`}>
                    {s.name}
                  </span>
                </button>
              </li>
              {i < stages.length - 1 && <Link accent={accent} lit={i < active} />}
            </React.Fragment>
          )
        })}
      </ol>

      <div className="mt-6 min-h-[112px] rounded-2xl border border-edge bg-void/60 p-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={stage.name}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15, ease: [0.23, 1, 0.32, 1] }}
            className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center"
          >
            <div className="min-w-0">
              <p className="font-mono text-xs" style={{ color: accent }}>
                stage {String(active + 1).padStart(2, '0')}/{String(stages.length).padStart(2, '0')}
              </p>
              <p className="mt-1 font-display text-lg font-semibold">{stage.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-fg-muted">{stage.detail}</p>
            </div>
            <div className="flex flex-wrap gap-2 sm:justify-end">
              {stage.tools.map((t) => (
                <span key={t} className="rounded-md border border-edge bg-panel px-2.5 py-1 font-mono text-xs text-fg">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

function Link({ accent, lit }: { accent: string; lit: boolean }) {
  return (
    <li aria-hidden className="flex shrink-0 justify-start pl-[29px] sm:hidden lg:mt-[29px] lg:flex lg:w-6 lg:pl-0 xl:w-8">
      <svg className="h-5 w-2 lg:hidden" viewBox="0 0 8 20">
        <line x1="4" y1="0" x2="4" y2="20" stroke={lit ? accent : '#26334D'} strokeWidth="2" strokeDasharray="4 4" className={lit ? 'animate-flow' : ''} />
      </svg>
      <svg className="hidden h-2 w-full lg:block" viewBox="0 0 32 8" preserveAspectRatio="none">
        <line x1="0" y1="4" x2="32" y2="4" stroke={lit ? accent : '#26334D'} strokeWidth="2" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" className={lit ? 'animate-flow' : ''} />
      </svg>
    </li>
  )
}

type Stage = { name: string; icon: LucideIcon; detail: string; tools: string[] }

const delivery: Stage[] = [
  { name: 'Developer', icon: Laptop, detail: 'Backend and frontend teams commit application changes; I partner with them to get each service production-ready.', tools: ['Git', 'Dockerfile'] },
  { name: 'GitHub', icon: Github, detail: 'Every push and pull request is the trigger for the pipeline — no manual release steps.', tools: ['GitHub'] },
  { name: 'GitHub Actions', icon: Workflow, detail: 'Workflows build, tag and ship each service automatically, lifting deployment efficiency by 40%.', tools: ['GitHub Actions'] },
  { name: 'Docker Build', icon: Container, detail: 'Each of the 17 services is built into its own container image.', tools: ['Docker'] },
  { name: 'Registry', icon: Package, detail: 'Images are pushed to a private registry, versioned and ready to deploy.', tools: ['Amazon ECR', 'Artifact Registry'] },
  { name: 'Kubernetes / ECS', icon: Boxes, detail: 'Services run on ECS Fargate or GKE with tuned CPU/memory, scaling, IAM task roles and Cloud Map discovery.', tools: ['ECS Fargate', 'GKE', 'Cloud Run'] },
  { name: 'Load Balancer', icon: Scale, detail: 'Traffic enters through load balancers with TLS from ACM, and APISIX routes requests to the right microservice.', tools: ['ALB', 'ACM', 'APISIX'] },
  { name: 'Production', icon: Globe, detail: 'The live fintech application, kept at 99.9% availability.', tools: ['99.9% uptime'] },
  { name: 'Monitoring', icon: Activity, detail: 'Logs and metrics surface failures, bad deploys and OOM errors; 9–15 incidents resolved each month.', tools: ['Cloud Logging', 'Cloud Monitoring'] },
]

const provisioning: Stage[] = [
  { name: 'Terraform', icon: FileCode2, detail: 'Every environment is described in version-controlled Terraform, saving 4 hours a week of manual setup.', tools: ['Terraform'] },
  { name: 'AWS / GCP / Hetzner', icon: Cloud, detail: 'The same workflow provisions all three clouds, across 12 environments for MVBooks.', tools: ['AWS', 'GCP', 'Hetzner'] },
  { name: 'VPC', icon: Network, detail: 'Multi-AZ VPCs with public and private subnets, NAT Gateways, and firewall rules.', tools: ['VPC', 'NAT Gateway', 'Firewall rules'] },
  { name: 'Private Networks', icon: EyeOff, detail: 'Workloads sit in private subnets, isolated behind security groups and IAM roles.', tools: ['Security Groups', 'IAM', 'Secrets'] },
  { name: 'Compute', icon: Cpu, detail: 'EC2, Compute Engine and Hetzner servers, right-sized to cut hosting costs by 35%.', tools: ['EC2', 'Compute Engine', 'Hetzner'] },
  { name: 'Containers', icon: Container, detail: 'Container platforms for the microservices: ECS Fargate, GKE and Cloud Run.', tools: ['ECS Fargate', 'GKE', 'Cloud Run'] },
  { name: 'Databases', icon: Database, detail: 'Managed and self-hosted data services the applications depend on.', tools: ['Cloud SQL', 'PostgreSQL', 'Redis', 'Kafka'] },
  { name: 'Monitoring', icon: Activity, detail: 'Observability wired in from day one, so issues show up before users notice.', tools: ['Cloud Monitoring', 'Cloud Logging'] },
]
