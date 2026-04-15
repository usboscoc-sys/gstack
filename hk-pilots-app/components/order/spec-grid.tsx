interface Specs {
  loa: number
  draft_fwd: number
  draft_aft: number
  grt: number
}

interface Props {
  specs: Specs
  flag: string
  callSign: string
}

function SpecItem({ label, value }: { label: string; value: string }) {
  return (
    <div
      className="rounded-lg p-3"
      style={{ background: 'rgba(15,23,42,0.6)', border: '1px solid var(--border)' }}
    >
      <p style={{ fontSize: 10, color: '#475569', letterSpacing: '0.06em', marginBottom: 4, fontWeight: 600 }}>{label}</p>
      <p style={{ fontSize: 16, fontWeight: 700, color: '#e2e8f0', fontFamily: 'monospace' }}>{value}</p>
    </div>
  )
}

export default function SpecGrid({ specs, flag, callSign }: Props) {
  return (
    <div
      className="rounded-xl p-4"
      style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
    >
      <div style={{ fontSize: 11, color: '#475569', marginBottom: 12, letterSpacing: '0.08em', fontWeight: 600 }}>
        VESSEL SPECS
      </div>
      <div className="grid grid-cols-2 gap-2">
        <SpecItem label="LOA" value={`${specs.loa} m`} />
        <SpecItem label="GRT" value={specs.grt.toLocaleString()} />
        <SpecItem label="DRAFT FWD" value={`${specs.draft_fwd} m`} />
        <SpecItem label="DRAFT AFT" value={`${specs.draft_aft} m`} />
        <SpecItem label="FLAG" value={flag} />
        <SpecItem label="CALL SIGN" value={callSign} />
      </div>
    </div>
  )
}
