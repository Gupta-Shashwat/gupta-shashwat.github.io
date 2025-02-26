import type { ReactNode } from 'react'

type Props = { id: string; label: string; title?: string; tone?: string; children: ReactNode }

export default function Section({ id, label, title, tone, children }: Props) {
  return (
    <section className={tone ? `wrap c-${tone}` : 'wrap'} id={id}>
      <div className="head"><p className="label">{label}</p>{title && <h2>{title}</h2>}</div>
      {children}
    </section>
  )
}
