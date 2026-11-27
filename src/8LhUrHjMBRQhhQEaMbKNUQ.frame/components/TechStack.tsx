import React from 'react'
import {
  Server,
  Network,
  Container,
  Package,
  Scale,
  KeyRound,
  ShieldCheck,
  Router,
  Boxes,
  Rocket,
  Cpu,
  Database,
  ScrollText,
  Activity,
  Waypoints,
  LockKeyhole,
  BrickWall,
  EyeOff,
  type LucideIcon,
} from 'lucide-react'

import { SectionHeader, Reveal, TechLogo } from './ui'

export function TechStack() {
  return (
    <section id="stack" className="relative scroll-mt-16 border-t border-edge/60 bg-deep/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          label="Stack"
          title="The technology ecosystem I work in"
          intro="Three clouds, one workflow: everything provisioned as code, shipped in containers, and watched in production."
        />

        {/* Primary: clouds + core tooling get logo cards */}
        <div className="mt-14 grid gap-5 lg:grid-cols-[1fr_2fr]">
          <Reveal className="glass rounded-2xl p-5 sm:p-6">
            <CategoryTitle>Cloud platforms</CategoryTitle>
            <div className="mt-5 grid gap-3">
              {clouds.map((c) => (
                <LogoRow key={c.name} {...c} />
              ))}
            </div>
          </Reveal>
          <Reveal className="glass rounded-2xl p-5 sm:p-6" delay={0.05}>
            <CategoryTitle>DevOps &amp; infrastructure</CategoryTitle>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {devops.map((t) => (
                <LogoTile key={t.name} {...t} />
              ))}
            </div>
          </Reveal>
        </div>

        {/* Services per cloud */}
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Reveal className="glass rounded-2xl p-5 sm:p-6">
            <ServiceHeader logo={<AwsMark />} title="AWS services" />
            <ChipGrid items={awsServices} accent="text-[#FF9900]" />
          </Reveal>
          <Reveal className="glass rounded-2xl p-5 sm:p-6" delay={0.05}>
            <ServiceHeader logo={<TechLogo slug="googlecloud" name="Google Cloud" />} title="GCP services" />
            <ChipGrid items={gcpServices} accent="text-cyan" />
          </Reveal>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Reveal className="glass rounded-2xl p-5 sm:p-6">
            <CategoryTitle>Networking &amp; security</CategoryTitle>
            <ChipGrid items={networking} accent="text-violet" />
          </Reveal>
          <Reveal className="glass rounded-2xl p-5 sm:p-6" delay={0.05}>
            <CategoryTitle>Programming, databases &amp; storage</CategoryTitle>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {programming.map((p) => (
                <span
                  key={p.name}
                  className="inline-flex items-center gap-2 rounded-lg border border-edge bg-void/50 px-3 py-2 text-sm text-fg transition-[border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 hover:border-cyan/50"
                >
                  <TechLogo slug={p.slug} name={p.name} color={p.color} size={18} />
                  {p.name}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function CategoryTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="font-display text-lg font-semibold tracking-tight">{children}</h3>
}

function ServiceHeader({ logo, title }: { logo: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-10 w-10 place-items-center rounded-lg border border-edge bg-void/60">{logo}</span>
      <CategoryTitle>{title}</CategoryTitle>
    </div>
  )
}

function LogoRow({ name, slug, color, note }: Tech) {
  return (
    <div className="group flex items-center gap-4 rounded-xl border border-edge bg-void/50 p-4 transition-[border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 hover:border-violet/50">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-fg/[0.04]">
        {slug === 'aws' ? <AwsMark /> : <TechLogo slug={slug} name={name} color={color} size={24} />}
      </span>
      <div className="min-w-0">
        <p className="font-medium">{name}</p>
        <p className="text-xs text-fg-muted">{note}</p>
      </div>
    </div>
  )
}

function LogoTile({ name, slug, color, note }: Tech) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-edge bg-void/50 p-4 transition-[border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 hover:border-cyan/50">
      <TechLogo slug={slug} name={name} color={color} size={28} />
      <p className="mt-4 font-medium">{name}</p>
      <p className="mt-1 text-xs leading-snug text-fg-muted">{note}</p>
    </div>
  )
}

function ChipGrid({ items, accent }: { items: { name: string; icon: LucideIcon }[]; accent: string }) {
  return (
    <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
      {items.map((s) => (
        <span
          key={s.name}
          className="flex min-w-0 items-center gap-2 rounded-lg border border-edge/70 bg-void/40 px-3 py-2.5 text-sm text-fg transition-colors duration-150 hover:border-edge hover:bg-panel"
        >
          <s.icon className={`h-4 w-4 shrink-0 ${accent}`} />
          <span className="min-w-0 leading-tight">{s.name}</span>
        </span>
      ))}
    </div>
  )
}

/** AWS wordmark is not in Simple Icons, so it is set in type in AWS orange. */
function AwsMark() {
  return <span className="font-display text-[15px] leading-none font-bold tracking-tight text-[#FF9900]">aws</span>
}

type Tech = { name: string; slug?: string; color?: string; note: string }

const clouds: Tech[] = [
  { name: 'Amazon Web Services', slug: 'aws', note: 'Multi-AZ VPCs, ECS Fargate, ALB' },
  { name: 'Google Cloud Platform', slug: 'googlecloud', note: 'GKE, Cloud Run, Cloud SQL' },
  { name: 'Hetzner Cloud', slug: 'hetzner', note: '8 servers, private networks, LBs' },
]

const devops: Tech[] = [
  { name: 'Terraform', slug: 'terraform', note: 'All three clouds, as code' },
  { name: 'Docker', slug: 'docker', note: '17 services containerized' },
  { name: 'Kubernetes', slug: 'kubernetes', note: 'GKE clusters' },
  { name: 'GitHub Actions', slug: 'githubactions', note: 'Build, push to ECR, deploy' },
  { name: 'Linux', slug: 'linux', note: 'Server administration' },
  { name: 'GitHub', slug: 'github', color: 'f8fafc', note: 'Source control, triggers every pipeline' },
]

const awsServices = [
  { name: 'EC2', icon: Server },
  { name: 'VPC', icon: Network },
  { name: 'ECS Fargate', icon: Container },
  { name: 'ECR', icon: Package },
  { name: 'ALB', icon: Scale },
  { name: 'IAM', icon: KeyRound },
  { name: 'ACM', icon: ShieldCheck },
  { name: 'NAT Gateway', icon: Router },
]

const gcpServices = [
  { name: 'GKE', icon: Boxes },
  { name: 'Cloud Run', icon: Rocket },
  { name: 'Compute Engine', icon: Cpu },
  { name: 'Cloud SQL', icon: Database },
  { name: 'Artifact Registry', icon: Package },
  { name: 'Cloud Logging', icon: ScrollText },
  { name: 'Cloud Monitoring', icon: Activity },
]

const networking = [
  { name: 'Apache APISIX', icon: Waypoints },
  { name: 'Load Balancing', icon: Scale },
  { name: 'TLS / SSL', icon: LockKeyhole },
  { name: 'IAM', icon: KeyRound },
  { name: 'Firewalls', icon: BrickWall },
  { name: 'Private Networking', icon: EyeOff },
]

const programming: Tech[] = [
  { name: 'Python', slug: 'python', note: '' },
  { name: 'Django', slug: 'django', color: 'f8fafc', note: '' },
  { name: 'PostgreSQL', slug: 'postgresql', color: '6ba3d6', note: '' },
  { name: 'Redis', slug: 'redis', note: '' },
  { name: 'Apache Kafka', slug: 'apachekafka', color: 'f8fafc', note: '' },
  { name: 'IPFS', slug: 'ipfs', note: '' },
]
