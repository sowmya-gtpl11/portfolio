import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/** Section heading: a short mono label, a display title, an optional intro. */
export function SectionHeader({
  label,
  title,
  intro,
  align = 'left',
}: {
  label: string
  title: React.ReactNode
  intro?: string
  align?: 'left' | 'center'
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="font-display text-sm font-semibold text-cyan sm:text-base">{label}</p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
        {title}
      </h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-fg-muted sm:text-lg">{intro}</p>}
    </div>
  )
}

/** Fades a block up once as it scrolls into view. */
export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.28, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  )
}

/** Official mark from Simple Icons; falls back to a monogram when a mark is unavailable. */
export function TechLogo({ slug, name, color, size = 22 }: { slug?: string; name: string; color?: string; size?: number }) {
  const [failed, setFailed] = useState(!slug)
  if (failed) {
    return (
      <span
        className="grid place-items-center rounded-md bg-fg/10 font-display text-[10px] font-bold text-fg"
        style={{ width: size + 4, height: size + 4 }}
      >
        {monogram(name)}
      </span>
    )
  }
  return (
    <img
      src={`https://cdn.simpleicons.org/${slug}${color ? `/${color}` : ''}`}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      onError={() => setFailed(true)}
      style={{ width: size, height: size }}
    />
  )
}

function monogram(name: string) {
  const words = name.replace(/[^A-Za-z0-9 ]/g, ' ').split(' ').filter(Boolean)
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase()
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}
