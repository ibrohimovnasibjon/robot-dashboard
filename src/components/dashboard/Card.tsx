import type { ReactNode } from 'react'
export const Card = ({ title, children, className = '' }: { title?: string; children: ReactNode; className?: string }) => (
  <section className={`rounded-lg border border-line bg-card p-4 ${className}`}>
    {title && <h2 className="mb-3 text-sm font-medium text-slate-400">{title}</h2>}{children}
  </section>
)
