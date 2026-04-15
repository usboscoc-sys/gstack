import TidalBar from '@/components/home/tidal-bar'
import StatusIndicator from '@/components/home/status-indicator'
import { MOCK_VESSELS, ACTIVE_MDN } from '@/lib/mock-data'
import { fetchTides } from '@/lib/tide-api'
import { etaLabel } from '@/lib/utils'
import Link from 'next/link'

export default async function HomePage() {
  const tides = await fetchTides()
  const myOrders = MOCK_VESSELS.filter((v) => v.isMyOrder)
  const urgentCount = MOCK_VESSELS.filter((v) => v.priority === 'urgent').length
  const nextTide = [...tides]
    .filter((t) => new Date(t.time) > new Date())
    .sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime())[0]

  return (
    <div style={{ padding: '16px 16px 8px' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#e2e8f0' }}>HK Pilots</h1>
          <p style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>
            {new Date().toLocaleDateString('en-HK', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              timeZone: 'Asia/Hong_Kong',
            })}
          </p>
        </div>
        <StatusIndicator />
      </div>

      {/* MDN Banner */}
      {ACTIVE_MDN && (
        <div
          className="mb-4 p-3 rounded-xl flex gap-3 items-start"
          style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)' }}
        >
          <span style={{ fontSize: 16, flexShrink: 0 }}>⚠️</span>
          <p style={{ fontSize: 12, color: '#fca5a5', lineHeight: 1.5 }}>{ACTIVE_MDN}</p>
        </div>
      )}

      {/* Tidal Bar */}
      <div className="mb-4">
        <h2 style={{ fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 8, letterSpacing: '0.05em' }}>
          TIDAL PREDICTIONS · QUARRY BAY
        </h2>
        <TidalBar tides={tides} />
      </div>

      {/* Stats cards */}
      <h2 style={{ fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 8, letterSpacing: '0.05em' }}>
        TODAY
      </h2>
      <div className="grid grid-cols-3 gap-3 mb-5">
        {/* My Orders */}
        <Link href="/traffic" style={{ textDecoration: 'none' }}>
          <div
            className="rounded-xl p-3 flex flex-col gap-1 active:opacity-70 transition-opacity"
            style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
          >
            <span style={{ fontSize: 24, fontWeight: 700, color: '#22c55e' }}>{myOrders.length}</span>
            <span style={{ fontSize: 11, color: '#64748b', lineHeight: 1.3 }}>My Orders</span>
          </div>
        </Link>

        {/* Urgent */}
        <Link href="/traffic?filter=urgent" style={{ textDecoration: 'none' }}>
          <div
            className="rounded-xl p-3 flex flex-col gap-1 active:opacity-70 transition-opacity"
            style={{
              background: 'var(--card)',
              border: `1px solid ${urgentCount > 0 ? 'rgba(239,68,68,0.5)' : 'var(--border)'}`,
            }}
          >
            <span style={{ fontSize: 24, fontWeight: 700, color: '#ef4444' }}>{urgentCount}</span>
            <span style={{ fontSize: 11, color: '#64748b', lineHeight: 1.3 }}>Urgent</span>
          </div>
        </Link>

        {/* Next Tide */}
        <div
          className="rounded-xl p-3 flex flex-col gap-1"
          style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
        >
          <span style={{ fontSize: 18, fontWeight: 700, color: '#06b6d4' }}>
            {nextTide ? nextTide.type : '—'}
          </span>
          <span style={{ fontSize: 11, color: '#64748b', lineHeight: 1.3 }}>
            {nextTide ? `${nextTide.height}m · ${etaLabel(nextTide.time)}` : 'No data'}
          </span>
        </div>
      </div>

      {/* My current orders */}
      {myOrders.length > 0 && (
        <>
          <h2 style={{ fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 8, letterSpacing: '0.05em' }}>
            MY ORDERS
          </h2>
          {myOrders.map((v) => (
            <Link key={v.id} href={`/order/${v.id}`} style={{ textDecoration: 'none', display: 'block', marginBottom: 12 }}>
              <div
                className="rounded-xl p-4 active:opacity-70 transition-opacity"
                style={{
                  background: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderLeft: '3px solid #22c55e',
                }}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p style={{ fontSize: 16, fontWeight: 700, color: '#e2e8f0' }}>{v.name}</p>
                    <p style={{ fontSize: 12, color: '#64748b' }}>{v.callSign} · {v.flag}</p>
                  </div>
                  <div
                    className="px-2 py-1 rounded-lg"
                    style={{ background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)' }}
                  >
                    <span style={{ fontSize: 11, color: '#22c55e', fontWeight: 600 }}>MY ORDER</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span style={{ fontSize: 13, color: '#06b6d4', fontWeight: 600 }}>
                    {v.route.from} → {v.route.to}
                  </span>
                  <span style={{ fontSize: 11, color: '#64748b' }}>· ETA {etaLabel(v.eta)}</span>
                </div>
                <div className="flex gap-4 mt-2">
                  <span style={{ fontSize: 11, color: '#94a3b8' }}>LOA {v.specs.loa}m</span>
                  <span style={{ fontSize: 11, color: '#94a3b8' }}>Draft {v.specs.draft_aft}m</span>
                  <span style={{ fontSize: 11, color: '#94a3b8' }}>GRT {v.specs.grt.toLocaleString()}</span>
                </div>
              </div>
            </Link>
          ))}
        </>
      )}
    </div>
  )
}
