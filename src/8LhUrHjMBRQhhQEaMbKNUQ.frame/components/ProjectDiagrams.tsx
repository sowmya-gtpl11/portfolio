import React from 'react'
import {
  Users,
  Waypoints,
  Database,
  Zap,
  Radio,
  FileText,
  ScanText,
  Scissors,
  Binary,
  DatabaseZap,
  Search,
  Sparkles,
  MessageSquareText,
  ArrowRight,
} from 'lucide-react'

import { TechLogo } from './ui'

/** MVBooks: integrations → gateway → 17 services → data → three clouds. */
export function MvbooksDiagram() {
  return (
    <div className="flex flex-col items-stretch">
      <Layer label="Clients & integrations">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Node icon={Users} tone="fg">Web clients</Node>
          {['Zoho', 'Xero', 'QuickBooks', 'Tally'].map((n) => (
            <span key={n} className="rounded-md border border-edge bg-panel px-2.5 py-1.5 text-xs text-fg-muted">
              {n}
            </span>
          ))}
        </div>
      </Layer>
      <VLink color="#8B5CF6" />
      <Layer label="Edge">
        <div className="flex justify-center">
          <Node icon={Waypoints} tone="violet">Load balancer · API gateway</Node>
        </div>
      </Layer>
      <VLink color="#06B6D4" />
      <Layer label="Microservices · containerized">
        <div className="mx-auto grid max-w-[340px] grid-cols-9 gap-1.5">
          {Array.from({ length: 17 }).map((_, i) => (
            <span
              key={i}
              className="aspect-square rounded-[4px] border border-cyan/40 bg-cyan/15"
              style={{ animation: `pulse-soft 2.4s ease-in-out ${(i % 6) * 0.3}s infinite` }}
            />
          ))}
          <span className="col-span-1 grid aspect-square place-items-center font-mono text-[10px] text-cyan">17</span>
        </div>
      </Layer>
      <VLink color="#A3E635" />
      <Layer label="Data">
        <div className="flex flex-wrap justify-center gap-2">
          <Node icon={Database} tone="lime">PostgreSQL</Node>
          <Node icon={Zap} tone="lime">Redis</Node>
          <Node icon={Radio} tone="lime">Kafka</Node>
        </div>
      </Layer>
      <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-dashed border-edge p-2.5">
        <Cloud name="AWS" mark={<span className="font-display text-xs font-bold text-[#FF9900]">aws</span>} />
        <Cloud name="GCP" mark={<TechLogo slug="googlecloud" name="GCP" size={14} />} />
        <Cloud name="Hetzner" mark={<TechLogo slug="hetzner" name="Hetzner" size={14} />} />
      </div>
      <p className="mt-2 text-center font-mono text-[11px] text-fg-muted">12 environments · provisioned with Terraform</p>
    </div>
  )
}

/** RAG: ingestion row, then the query path that grounds the answer. */
export function RagDiagram() {
  return (
    <div className="space-y-5">
      <Layer label="Ingestion pipeline">
        <Flow
          steps={[
            { icon: FileText, label: 'PDF' },
            { icon: ScanText, label: 'Extract' },
            { icon: Scissors, label: 'Chunk' },
            { icon: Binary, label: 'Embed' },
          ]}
          tone="cyan"
        />
      </Layer>
      <div className="flex justify-center">
        <div className="flex items-center gap-3 rounded-xl border border-violet/50 bg-violet/10 px-4 py-3 shadow-[0_0_40px_-12px_rgb(139_92_246/0.8)]">
          <DatabaseZap className="h-5 w-5 text-violet" />
          <div>
            <p className="text-sm font-medium text-fg">Vector database</p>
            <p className="font-mono text-[11px] text-fg-muted">OpenAI embeddings</p>
          </div>
        </div>
      </div>
      <Layer label="Question → answer">
        <Flow
          steps={[
            { icon: MessageSquareText, label: 'Question' },
            { icon: Search, label: 'Retrieve' },
            { icon: Sparkles, label: 'LLM' },
            { icon: CheckMark, label: 'Answer' },
          ]}
          tone="lime"
        />
      </Layer>
      <div className="rounded-xl border border-edge bg-panel/70 p-4 font-mono text-[11px] leading-relaxed sm:text-xs">
        <p className="mb-2 text-[10px] tracking-wider text-fg-muted/70 uppercase">Example query</p>
        <p className="text-fg-muted">
          <span className="text-cyan">q:</span> What is the refund window in section 4?
        </p>
        <p className="mt-1.5 text-fg">
          <span className="text-lime">a:</span> 30 days from delivery.{' '}
          <span className="text-fg-muted">[source: p.12, chunk 41]</span>
        </p>
      </div>
    </div>
  )
}

function Layer({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2 text-center font-mono text-[10px] tracking-wider text-fg-muted uppercase">{label}</p>
      {children}
    </div>
  )
}

const tones = {
  fg: 'border-edge bg-panel text-fg [&>svg]:text-fg-muted',
  violet: 'border-violet/50 bg-violet/10 text-fg [&>svg]:text-violet',
  cyan: 'border-cyan/40 bg-cyan/10 text-fg [&>svg]:text-cyan',
  lime: 'border-lime/30 bg-lime/10 text-fg [&>svg]:text-lime',
}

function Node({ icon: Icon, tone, children }: { icon: React.ElementType; tone: keyof typeof tones; children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium whitespace-nowrap sm:text-sm ${tones[tone]}`}>
      <Icon className="h-4 w-4" />
      {children}
    </span>
  )
}

function VLink({ color }: { color: string }) {
  return (
    <svg className="mx-auto my-1 block h-7 w-2" viewBox="0 0 8 28" aria-hidden>
      <line x1="4" y1="0" x2="4" y2="28" stroke={color} strokeOpacity="0.25" strokeWidth="2" />
      <line x1="4" y1="0" x2="4" y2="28" stroke={color} strokeWidth="2" strokeDasharray="4 4" className="animate-flow" />
    </svg>
  )
}

function Flow({ steps, tone }: { steps: { icon: React.ElementType; label: string }[]; tone: 'cyan' | 'lime' }) {
  const color = tone === 'cyan' ? 'text-cyan' : 'text-lime'
  return (
    <div className="flex items-center justify-between gap-1">
      {steps.map((s, i) => (
        <React.Fragment key={s.label}>
          <div className="flex min-w-0 flex-col items-center gap-1.5">
            <span className="grid h-11 w-11 place-items-center rounded-xl border border-edge bg-panel sm:h-12 sm:w-12">
              <s.icon className={`h-5 w-5 ${color}`} />
            </span>
            <span className="text-[11px] text-fg-muted sm:text-xs">{s.label}</span>
          </div>
          {i < steps.length - 1 && (
            <div className="relative mb-5 flex flex-1 items-center">
              <svg className="h-2 w-full" preserveAspectRatio="none" viewBox="0 0 100 8" aria-hidden>
                <line x1="0" y1="4" x2="100" y2="4" stroke="currentColor" className={`${color} opacity-25`} strokeWidth="2" vectorEffect="non-scaling-stroke" />
                <line x1="0" y1="4" x2="100" y2="4" stroke="currentColor" className={`${color} animate-flow`} strokeWidth="2" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
              </svg>
              <ArrowRight className={`absolute -right-1 h-3 w-3 ${color}`} />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  )
}

function Cloud({ name, mark }: { name: string; mark: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-2 rounded-lg bg-panel/80 py-2 text-xs text-fg">
      {mark}
      {name}
    </div>
  )
}

function CheckMark(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}
