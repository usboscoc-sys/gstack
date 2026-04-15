import { MOCK_VESSELS } from '@/lib/mock-data'
import { notFound } from 'next/navigation'
import { formatDateTime } from '@/lib/utils'
import Link from 'next/link'
import OrderClient from './order-client'

interface Props {
  params: Promise<{ id: string }>
}

export default async function OrderPage({ params }: Props) {
  const { id } = await params
  const vessel = MOCK_VESSELS.find((v) => v.id === id)
  if (!vessel) notFound()

  return (
    <div style={{ padding: '16px' }}>
      {/* Back + header */}
      <div className="flex items-center gap-3 mb-4">
        <Link href="/traffic" style={{ textDecoration: 'none' }}>
          <div
            className="flex items-center justify-center rounded-xl"
            style={{ width: 36, height: 36, background: 'var(--card)', border: '1px solid var(--border)' }}
          >
            <span style={{ color: '#94a3b8', fontSize: 18 }}>‹</span>
          </div>
        </Link>
        <div>
          <h1 style={{ fontSize: 18, fontWeight: 700, color: '#e2e8f0' }}>{vessel.name}</h1>
          <p style={{ fontSize: 12, color: '#64748b' }}>
            {vessel.mmsi} · {vessel.callSign} ·{' '}
            <span style={{ color: vessel.direction === 'inbound' ? '#06b6d4' : '#a78bfa' }}>
              {vessel.direction.toUpperCase()}
            </span>
          </p>
        </div>
      </div>

      {/* Pilot info */}
      <div
        className="rounded-xl p-4 mb-4"
        style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
      >
        <div style={{ fontSize: 11, color: '#475569', letterSpacing: '0.08em', fontWeight: 600, marginBottom: 8 }}>
          DUTY PILOT
        </div>
        <div className="flex justify-between">
          <div>
            <p style={{ fontSize: 15, fontWeight: 600, color: '#e2e8f0' }}>Capt. Chan Wai-Ming</p>
            <p style={{ fontSize: 12, color: '#64748b' }}>Licence HKP-2847</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: 12, color: '#94a3b8' }}>ETA</p>
            <p style={{ fontSize: 14, fontWeight: 600, color: '#06b6d4' }}>{formatDateTime(vessel.eta)}</p>
          </div>
        </div>
      </div>

      {/* Route, Specs, Signature, Submit */}
      <OrderClient vessel={vessel} />

      {/* Berthing guidelines link */}
      <a
        href={`https://www.mardep.gov.hk/en/pub_services/facilities.html${vessel.berthCode ? '#' + vessel.berthCode : ''}`}
        target="_blank"
        rel="noopener noreferrer"
        style={{ textDecoration: 'none', display: 'block', marginTop: 12, marginBottom: 24 }}
      >
        <div
          className="rounded-xl p-4 flex items-center justify-between"
          style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
        >
          <div className="flex items-center gap-3">
            <span style={{ fontSize: 20 }}>📋</span>
            <div>
              <p style={{ fontSize: 14, fontWeight: 600, color: '#e2e8f0' }}>Berthing Guidelines</p>
              <p style={{ fontSize: 11, color: '#64748b' }}>
                HK Marine Dept · {vessel.berthCode ?? 'General'}
              </p>
            </div>
          </div>
          <span style={{ color: '#475569', fontSize: 18 }}>›</span>
        </div>
      </a>
    </div>
  )
}
