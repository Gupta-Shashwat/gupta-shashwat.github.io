'use client'

import { useState } from 'react'
import { email } from '@/data/content'

export default function CopyEmail({ className = 'btn' }: { className?: string }) {
  const [copied, setCopied] = useState(false)

  const copy = () => navigator.clipboard.writeText(email)
    .then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500) })
    .catch(() => { location.href = `mailto:${email}` })

  return <button className={className} type="button" onClick={copy}>{copied ? 'Copied' : 'Copy email'}</button>
}
