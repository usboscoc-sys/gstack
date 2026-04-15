'use client'

import { useEffect, useRef } from 'react'
import type { TidalPoint } from '@/lib/types'
import { formatTime } from '@/lib/utils'

interface Props {
  tides: TidalPoint[]
}

export default function TidalBar({ tides }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null)

  // Scroll to current time marker on mount
  useEffect(() => {
    if (scrollRef.current) {
      const nowPercent = getNowPercent()
      const totalWidth = scrollRef.current.scrollWidth
      scrollRef.current.scrollLeft = totalWidth * nowPercent - 100
    }
  }, [])

  const sortedTides = [...tides].sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime())

  // Build 24h window centred around first tide
  const windowStart = sortedTides[0]
    ? new Date(sortedTides[0].time).getTime() - 3 * 3600_000
    : Date.now() - 3 * 3600_000
  const windowEnd = windowStart + 27 * 3600_000 // 27h window
  const windowMs = windowEnd - windowStart

  function toPercent(iso: string) {
    return ((new Date(iso).getTime() - windowStart) / windowMs) * 100
  }

  function getNowPercent() {
    return (Date.now() - windowStart) / windowMs
  }

  const nowPercent = getNowPercent()
  const TOTAL_WIDTH = 700 // px

  return (
    <div
      ref={scrollRef}
      className="scrollbar-hide overflow-x-auto"
      style={{ background: 'var(--card)', borderRadius: 12, padding: '12px 0' }}
    >
      <div style={{ position: 'relative', width: TOTAL_WIDTH, height: 72, marginBottom: 4 }}>
        {/* Baseline */}
        <div
          style={{
            position: 'absolute',
            left: 0, right: 0,
            top: '50%',
            height: 1,
            background: 'var(--border)',
          }}
        />

        {/* Now indicator */}
        {nowPercent >= 0 && nowPercent <= 1 && (
          <div
            style={{
              position: 'absolute',
              left: `${nowPercent * 100}%`,
              top: 0, bottom: 0,
              width: 2,
              background: '#ef4444',
              borderRadius: 1,
            }}
          >
            <span
              style={{
                position: 'absolute',
                top: -18,
                left: '50%',
                transform: 'translateX(-50%)',
                fontSize: 9,
                color: '#ef4444',
                whiteSpace: 'nowrap',
                fontWeight: 600,
              }}
            >
              NOW
            </span>
          </div>
        )}

        {/* Tide points */}
        {sortedTides.map((t) => {
          const pct = toPercent(t.time)
          const isHW = t.type === 'HW'
          const top = isHW ? 8 : 30
          return (
            <div
              key={t.time}
              style={{
                position: 'absolute',
                left: `${pct}%`,
                top,
                transform: 'translateX(-50%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2,
              }}
            >
              {/* Wave icon */}
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  background: isHW ? 'rgba(6,182,212,0.15)' : 'rgba(245,158,11,0.15)',
                  border: `1.5px solid ${isHW ? '#06b6d4' : '#f59e0b'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 12,
                }}
              >
                {isHW ? '▲' : '▼'}
              </div>
              <span style={{ fontSize: 9, color: isHW ? '#06b6d4' : '#f59e0b', fontWeight: 700 }}>
                {t.height}m
              </span>
              <span style={{ fontSize: 9, color: '#94a3b8', whiteSpace: 'nowrap' }}>
                {formatTime(t.time)}
              </span>
            </div>
          )
        })}
      </div>
      {/* Station label */}
      <div style={{ textAlign: 'center', fontSize: 10, color: '#475569', paddingTop: 4 }}>
        {sortedTides[0]?.station ?? 'Quarry Bay'} · Tidal Predictions
      </div>
    </div>
  )
}
