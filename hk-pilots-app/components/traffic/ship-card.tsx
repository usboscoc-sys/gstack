'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useRef } from 'react'
import type { Vessel } from '@/lib/types'
import { etaLabel } from '@/lib/utils'
import { usePilotsStore } from '@/lib/store'

interface Props {
  vessel: Vessel
}

export default function ShipCard({ vessel: v }: Props) {
  const router = useRouter()
  const { setSelectedVessel, setMapFlyTo } = usePilotsStore()
  const pressTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const borderColor = v.isMyOrder
    ? '#22c55e'
    : v.priority === 'special'
    ? '#06b6d4'
    : v.priority === 'urgent'
    ? '#ef4444'
    : '#334155'

  const badgeConfig: { label: string; color: string; bg: string } | null =
    v.priority === 'urgent'
      ? { label: 'URGENT', color: '#ef4444', bg: 'rgba(239,68,68,0.15)' }
      : v.priority === 'special'
      ? { label: 'SPECIAL', color: '#06b6d4', bg: 'rgba(6,182,212,0.15)' }
      : v.isMyOrder
      ? { label: 'MY ORDER', color: '#22c55e', bg: 'rgba(34,197,94,0.15)' }
      : null

  const directionIcon = v.direction === 'inbound' ? '↘' : '↗'
  const directionColor = v.direction === 'inbound' ? '#06b6d4' : '#a78bfa'

  // Long-press → fly to on map
  const handlePressStart = () => {
    pressTimer.current = setTimeout(() => {
      if (v.position) {
        setSelectedVessel(v)
        setMapFlyTo({ lat: v.position.lat, lng: v.position.lng, vesselId: v.id })
        router.push('/map')
      }
    }, 600)
  }

  const handlePressEnd = () => {
    if (pressTimer.current) clearTimeout(pressTimer.current)
  }

  return (
    <Link
      href={`/order/${v.id}`}
      style={{ textDecoration: 'none', display: 'block' }}
      onMouseDown={handlePressStart}
      onMouseUp={handlePressEnd}
      onTouchStart={handlePressStart}
      onTouchEnd={handlePressEnd}
    >
      <div
        className="rounded-xl p-3 active:opacity-70 transition-opacity"
        style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
          borderLeft: `3px solid ${borderColor}`,
          marginBottom: 8,
        }}
      >
        <div className="flex justify-between items-start mb-1.5">
          <div className="flex items-center gap-2">
            <span style={{ fontSize: 16, fontWeight: 700, color: '#e2e8f0' }}>{v.name}</span>
            <span style={{ fontSize: 16, color: directionColor, fontWeight: 700 }}>{directionIcon}</span>
          </div>
          {badgeConfig && (
            <span
              className="px-1.5 py-0.5 rounded text-xs font-bold"
              style={{ background: badgeConfig.bg, color: badgeConfig.color, border: `1px solid ${badgeConfig.color}33` }}
            >
              {badgeConfig.label}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 mb-1.5">
          <span style={{ fontSize: 12, color: '#06b6d4', fontWeight: 600 }}>
            {v.route.from} → {v.route.to}
          </span>
          <span style={{ fontSize: 11, color: '#64748b' }}>·</span>
          <span style={{ fontSize: 11, color: '#64748b' }}>ETA {etaLabel(v.eta)}</span>
        </div>

        <div className="flex gap-3">
          <span style={{ fontSize: 11, color: '#64748b' }}>{v.flag}</span>
          <span style={{ fontSize: 11, color: '#475569' }}>·</span>
          <span style={{ fontSize: 11, color: '#64748b' }}>LOA {v.specs.loa}m</span>
          <span style={{ fontSize: 11, color: '#475569' }}>·</span>
          <span style={{ fontSize: 11, color: '#64748b' }}>Draft {v.specs.draft_aft}m</span>
        </div>

        {v.position && (
          <div className="flex gap-1 mt-1.5 items-center">
            <span style={{ fontSize: 9, color: '#475569' }}>●</span>
            <span style={{ fontSize: 11, color: '#475569' }}>
              {v.position.speed} kn · {v.position.heading}° · Hold to track
            </span>
          </div>
        )}
      </div>
    </Link>
  )
}
