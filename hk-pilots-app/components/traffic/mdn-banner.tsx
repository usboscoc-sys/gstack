'use client'

import { useState } from 'react'

interface Props {
  mdn: string
}

export default function MdnBanner({ mdn }: Props) {
  const [dismissed, setDismissed] = useState(false)
  if (dismissed) return null

  return (
    <div
      className="flex items-start gap-3 p-3 mx-0"
      style={{
        background: 'rgba(239,68,68,0.15)',
        borderBottom: '1px solid rgba(239,68,68,0.3)',
      }}
    >
      <span style={{ fontSize: 16, flexShrink: 0, marginTop: 1 }}>🚨</span>
      <p style={{ fontSize: 12, color: '#fca5a5', lineHeight: 1.5, flex: 1 }}>{mdn}</p>
      <button
        onClick={() => setDismissed(true)}
        style={{
          color: '#f87171',
          fontSize: 18,
          lineHeight: 1,
          flexShrink: 0,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '0 4px',
        }}
      >
        ×
      </button>
    </div>
  )
}
