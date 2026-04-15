'use client'

import { useState, useMemo } from 'react'
import type { Vessel } from '@/lib/types'
import ShipCard from './ship-card'
import MdnBanner from './mdn-banner'
import { ACTIVE_MDN } from '@/lib/mock-data'

type Filter = 'all' | 'inbound' | 'outbound' | 'urgent'

interface Props {
  vessels: Vessel[]
  initialFilter?: Filter
}

function groupByTime(vessels: Vessel[]) {
  const now = Date.now()
  const groups: { label: string; vessels: Vessel[] }[] = [
    { label: 'NOW · < 1 hour', vessels: [] },
    { label: 'NEXT 3 HOURS', vessels: [] },
    { label: 'LATER TODAY', vessels: [] },
    { label: 'TOMORROW +', vessels: [] },
  ]

  for (const v of vessels) {
    const etaMs = new Date(v.eta).getTime() - now
    const etaHours = etaMs / 3_600_000
    if (etaHours < 0) continue // already passed
    if (etaHours < 1) groups[0].vessels.push(v)
    else if (etaHours < 3) groups[1].vessels.push(v)
    else if (etaHours < 12) groups[2].vessels.push(v)
    else groups[3].vessels.push(v)
  }

  return groups.filter((g) => g.vessels.length > 0)
}

export default function TrafficListClient({ vessels, initialFilter = 'all' }: Props) {
  const [filter, setFilter] = useState<Filter>(initialFilter)
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    let list = vessels
    if (filter === 'inbound') list = list.filter((v) => v.direction === 'inbound')
    if (filter === 'outbound') list = list.filter((v) => v.direction === 'outbound')
    if (filter === 'urgent') list = list.filter((v) => v.priority === 'urgent')
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(
        (v) =>
          v.name.toLowerCase().includes(q) ||
          v.mmsi.includes(q) ||
          v.callSign.toLowerCase().includes(q) ||
          v.route.from.toLowerCase().includes(q) ||
          v.route.to.toLowerCase().includes(q)
      )
    }
    return list.sort((a, b) => new Date(a.eta).getTime() - new Date(b.eta).getTime())
  }, [vessels, filter, query])

  const groups = groupByTime(filtered)

  const FILTERS: { key: Filter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'inbound', label: 'Inbound ↘' },
    { key: 'outbound', label: 'Outbound ↗' },
    { key: 'urgent', label: '⚠ Urgent' },
  ]

  return (
    <div>
      <MdnBanner mdn={ACTIVE_MDN} />

      {/* Search */}
      <div style={{ padding: '12px 16px 0' }}>
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-xl"
          style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
        >
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
            <path d="M21 21l-4.35-4.35M17 11A6 6 0 111 11a6 6 0 0116 0z" stroke="#475569" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search vessel, MMSI, route…"
            style={{
              background: 'none',
              border: 'none',
              outline: 'none',
              color: '#e2e8f0',
              fontSize: 14,
              flex: 1,
            }}
          />
          {query && (
            <button onClick={() => setQuery('')} style={{ color: '#475569', background: 'none', border: 'none', cursor: 'pointer' }}>
              ×
            </button>
          )}
        </div>
      </div>

      {/* Filter tabs */}
      <div
        className="flex gap-2 px-4 py-3 scrollbar-hide overflow-x-auto"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
            style={
              filter === f.key
                ? { background: '#06b6d4', color: '#0f172a' }
                : { background: 'var(--card)', color: '#94a3b8', border: '1px solid var(--border)' }
            }
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Results count */}
      <div style={{ padding: '8px 16px 0', fontSize: 11, color: '#475569' }}>
        {filtered.length} vessel{filtered.length !== 1 ? 's' : ''}
      </div>

      {/* Grouped list */}
      <div style={{ padding: '8px 16px' }}>
        {groups.length === 0 ? (
          <div style={{ textAlign: 'center', paddingTop: 60, color: '#475569' }}>
            <p style={{ fontSize: 14 }}>No vessels found</p>
          </div>
        ) : (
          groups.map((group) => (
            <div key={group.label} className="mb-2">
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: '#475569',
                  letterSpacing: '0.1em',
                  paddingBottom: 6,
                  paddingTop: 8,
                }}
              >
                {group.label}
              </div>
              {group.vessels.map((v) => (
                <ShipCard key={v.id} vessel={v} />
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
