import { MOCK_VESSELS } from '@/lib/mock-data'
import MapLoader from '@/components/map/map-loader'

export default function MapPage() {
  const vesselsWithPosition = MOCK_VESSELS.filter((v) => v.position)

  return (
    <div>
      <div
        style={{
          padding: '16px 16px 12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'var(--background)',
          position: 'relative',
          zIndex: 10,
        }}
      >
        <h1 style={{ fontSize: 20, fontWeight: 700, color: '#e2e8f0' }}>Live Chart</h1>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e' }} />
            <span style={{ fontSize: 11, color: '#64748b' }}>My order</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#06b6d4' }} />
            <span style={{ fontSize: 11, color: '#64748b' }}>Special</span>
          </div>
        </div>
      </div>

      <div style={{ fontSize: 11, color: '#475569', padding: '0 16px 8px' }}>
        {vesselsWithPosition.length} vessels tracked · Tap marker for details
      </div>

      <MapLoader vessels={MOCK_VESSELS} />
    </div>
  )
}
