import React from 'react'
import { CheckCircle2 } from 'lucide-react'

import { SectionHeader, Reveal } from './ui'
import { MvbooksDiagram, RagDiagram } from './ProjectDiagrams'

export function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          label="Projects"
          title="Featured projects"
          intro="A production fintech platform and an AI document pipeline: how each is built, and what changed."
        />

        <div className="mt-14 space-y-8">
          {projects.map((p, i) => (
            <Reveal key={p.name}>
              <article className="glass overflow-hidden rounded-3xl">
                <div className={`grid lg:grid-cols-2 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                  <div className="min-w-0 p-6 sm:p-10">
                    <p className="font-mono text-xs text-cyan">{p.kind}</p>
                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">{p.name}</h3>
                    <p className="mt-4 leading-relaxed text-fg-muted">{p.description}</p>

                    <div className="mt-8 flex items-end gap-4 border-y border-edge py-5">
                      <p className={`font-display text-5xl font-bold tracking-tight ${p.metricColor}`}>{p.metric}</p>
                      <p className="pb-1.5 text-sm text-fg-muted">{p.metricLabel}</p>
                    </div>

                    <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                      {p.achievements.map((a) => (
                        <li key={a} className="flex gap-2.5 text-sm leading-relaxed text-fg">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                          {a}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="rounded-md border border-edge bg-void/60 px-2.5 py-1 font-mono text-xs text-fg-muted">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="relative min-w-0 border-t border-edge bg-void/60 p-5 sm:p-8 lg:border-t-0 lg:border-l">
                    <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
                    <div className="relative">{p.diagram}</div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const projects = [
  {
    kind: 'Cloud-native fintech · Production',
    name: 'MVBooks – Cloud-Native Financial Management Platform',
    description:
      'A cloud-native financial management platform with interconnected microservices and integrations, run across AWS, GCP, and Hetzner Cloud.',
    metric: '−60%',
    metricColor: 'text-lime',
    metricLabel: 'deployment time',
    achievements: [
      'Managed infrastructure across AWS, GCP, and Hetzner Cloud',
      'Supported 12 cloud environments',
      'Integrated Zoho, Xero, QuickBooks, and Tally',
      'Improved system performance by 45%',
    ],
    tags: ['AWS', 'GCP', 'Hetzner', 'Terraform', 'Docker', 'Microservices', 'PostgreSQL'],
    diagram: <MvbooksDiagram />,
  },
  {
    kind: 'Retrieval-Augmented Generation · AI',
    name: 'PDF Question-Answering System – RAG',
    description:
      'An intelligent document question-answering platform using Retrieval-Augmented Generation: answers are grounded in the passages it retrieves.',
    metric: '−20%',
    metricColor: 'text-violet',
    metricLabel: 'hallucinations',
    achievements: [
      'PDF text extraction and document processing',
      'Intelligent text chunking and embeddings',
      'Semantic search using vector databases',
      'OpenAI Embeddings API integration',
      'Context-grounded AI responses',
    ],
    tags: ['Python', 'Django', 'OpenAI API', 'RAG', 'Vector Database', 'Embeddings', 'Semantic Search'],
    diagram: <RagDiagram />,
  },
]
