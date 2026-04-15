import { MOCK_VESSELS } from '@/lib/mock-data'
import TrafficListClient from '@/components/traffic/traffic-list-client'

interface Props {
  searchParams: Promise<{ filter?: string }>
}

export default async function TrafficPage({ searchParams }: Props) {
  const params = await searchParams
  const initialFilter = (['all', 'inbound', 'outbound', 'urgent'] as const).find(
    (f) => f === params.filter
  ) ?? 'all'

  return (
    <div>
      {/* Header */}
      <div
        style={{
          padding: '16px 16px 0',
          position: 'sticky',
          top: 0,
          zIndex: 10,
          background: 'var(--background)',
          paddingBottom: 0,
        }}
      >
        <h1 style={{ fontSize: 20, fontWeight: 700, color: '#e2e8f0', marginBottom: 12 }}>
          Traffic
        </h1>
      </div>
      <TrafficListClient vessels={MOCK_VESSELS} initialFilter={initialFilter} />
    </div>
  )
}
