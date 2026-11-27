import React from 'react'
import {
  Cloud,
  FileCode2,
  Boxes,
  Workflow,
  Network,
  ShieldCheck,
  Activity,
  Wrench,
  Database,
} from 'lucide-react'

import { SectionHeader, Reveal } from './ui'

export function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader label="Skills" title="Skills & expertise" intro="What I do day to day, and the tools I do it with." />
        <div className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => (
            <Reveal key={s.title} delay={Math.min(i, 5) * 0.04} className="h-full">
              <div className="flex h-full gap-4 border-t border-edge py-7">
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-edge bg-panel ${s.color}`}>
                  <s.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{s.items}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const skills = [
  { icon: Cloud, color: 'text-violet', title: 'Cloud Infrastructure', items: 'AWS, Google Cloud Platform, Hetzner Cloud; multi-environment setups' },
  { icon: FileCode2, color: 'text-violet', title: 'Infrastructure as Code', items: 'Terraform, provisioning automation, configuration management' },
  { icon: Boxes, color: 'text-cyan', title: 'Containerization & Orchestration', items: 'Docker, Kubernetes, GKE, Amazon ECS, ECS Fargate, Cloud Run' },
  { icon: Workflow, color: 'text-cyan', title: 'CI/CD Automation', items: 'GitHub Actions, Docker builds, Amazon ECR, release automation' },
  { icon: Network, color: 'text-cyan', title: 'Cloud Networking', items: 'VPCs, public/private subnets, NAT Gateways, load balancers, Apache APISIX' },
  { icon: ShieldCheck, color: 'text-lime', title: 'Security & IAM', items: 'IAM roles, security groups, firewalls, TLS/SSL, network isolation, secrets management' },
  { icon: Activity, color: 'text-lime', title: 'Monitoring & Observability', items: 'Cloud Monitoring, Cloud Logging, container monitoring' },
  { icon: Wrench, color: 'text-lime', title: 'Production Troubleshooting', items: 'Incident resolution, failed deploys, OOM errors, resource optimization' },
  { icon: Database, color: 'text-violet', title: 'Backend & Databases', items: 'Python, Django, PostgreSQL, Redis, Apache Kafka, IPFS' },
]
