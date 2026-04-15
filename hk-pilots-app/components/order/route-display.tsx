interface Props {
  from: string
  to: string
  fromFull: string
  toFull: string
  direction: 'inbound' | 'outbound'
}

export default function RouteDisplay({ from, to, fromFull, toFull, direction }: Props) {
  const arrowColor = direction === 'inbound' ? '#06b6d4' : '#a78bfa'

  return (
    <div
      className="rounded-xl p-4"
      style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
    >
      <div style={{ fontSize: 11, color: '#475569', marginBottom: 12, letterSpacing: '0.08em', fontWeight: 600 }}>
        ROUTE
      </div>
      <div className="flex items-center gap-3">
        {/* FROM */}
        <div className="flex flex-col items-center flex-1">
          <div
            className="px-3 py-2 rounded-lg w-full text-center"
            style={{ background: 'rgba(15,23,42,0.6)', border: '1px solid var(--border)' }}
          >
            <p style={{ fontSize: 18, fontWeight: 700, color: '#e2e8f0', fontFamily: 'monospace' }}>{from}</p>
          </div>
          <p style={{ fontSize: 10, color: '#64748b', marginTop: 4, textAlign: 'center', maxWidth: 100 }}>{fromFull}</p>
        </div>

        {/* Arrow */}
        <div className="flex flex-col items-center">
          <div
            style={{
              fontSize: 22,
              color: arrowColor,
              lineHeight: 1,
            }}
          >
            →
          </div>
          <div
            className="mt-1 px-2 py-0.5 rounded text-center"
            style={{ background: `${arrowColor}20`, fontSize: 9, color: arrowColor, fontWeight: 700, letterSpacing: '0.05em' }}
          >
            {direction.toUpperCase()}
          </div>
        </div>

        {/* TO */}
        <div className="flex flex-col items-center flex-1">
          <div
            className="px-3 py-2 rounded-lg w-full text-center"
            style={{ background: 'rgba(15,23,42,0.6)', border: '1px solid var(--border)' }}
          >
            <p style={{ fontSize: 18, fontWeight: 700, color: '#e2e8f0', fontFamily: 'monospace' }}>{to}</p>
          </div>
          <p style={{ fontSize: 10, color: '#64748b', marginTop: 4, textAlign: 'center', maxWidth: 100 }}>{toFull}</p>
        </div>
      </div>
    </div>
  )
}
