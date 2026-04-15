export default function ProfilePage() {
  return (
    <div style={{ padding: '16px' }}>
      <h1 style={{ fontSize: 20, fontWeight: 700, color: '#e2e8f0', marginBottom: 16 }}>Profile</h1>

      {/* Pilot card */}
      <div
        className="rounded-xl p-5 mb-4"
        style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
      >
        <div className="flex items-center gap-4 mb-4">
          <div
            className="flex items-center justify-center rounded-full"
            style={{ width: 56, height: 56, background: 'rgba(6,182,212,0.15)', border: '2px solid #06b6d4' }}
          >
            <span style={{ fontSize: 24 }}>⚓</span>
          </div>
          <div>
            <p style={{ fontSize: 18, fontWeight: 700, color: '#e2e8f0' }}>Capt. Chan Wai-Ming</p>
            <p style={{ fontSize: 13, color: '#64748b' }}>Senior Harbour Pilot</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            ['Licence', 'HKP-2847'],
            ['Grade', 'Grade 1'],
            ['Shift', 'Day Shift'],
            ['Station', 'Quarry Bay'],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-lg p-3"
              style={{ background: 'rgba(15,23,42,0.6)', border: '1px solid var(--border)' }}
            >
              <p style={{ fontSize: 10, color: '#475569', letterSpacing: '0.06em', marginBottom: 2 }}>{label}</p>
              <p style={{ fontSize: 14, fontWeight: 600, color: '#e2e8f0' }}>{value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick links */}
      <div
        className="rounded-xl overflow-hidden"
        style={{ border: '1px solid var(--border)' }}
      >
        {[
          { icon: '📋', label: 'HK Marine Dept', href: 'https://www.mardep.gov.hk' },
          { icon: '🌊', label: 'HK Observatory — Tides', href: 'https://www.hko.gov.hk/en/tide/tidal_predictions.htm' },
          { icon: '📡', label: 'VTS Channel 12', href: '#' },
          { icon: '📖', label: 'Pilotage Rules (Cap. 84)', href: 'https://www.elegislation.gov.hk/hk/cap84' },
        ].map((item, i) => (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '14px 16px',
              textDecoration: 'none',
              borderTop: i > 0 ? '1px solid var(--border)' : 'none',
              background: 'var(--card)',
            }}
          >
            <span style={{ fontSize: 18 }}>{item.icon}</span>
            <span style={{ fontSize: 14, color: '#e2e8f0', flex: 1 }}>{item.label}</span>
            <span style={{ color: '#475569', fontSize: 16 }}>›</span>
          </a>
        ))}
      </div>

      <p style={{ textAlign: 'center', fontSize: 11, color: '#334155', marginTop: 24 }}>
        HK Pilots v1.0.0 · For authorised use only
      </p>
    </div>
  )
}
