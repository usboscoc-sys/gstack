'use client'

import { useEffect, useState } from 'react'

type Status = 'live' | 'delayed' | 'offline'

export default function StatusIndicator() {
  const [status, setStatus] = useState<Status>('live')
  const [lastUpdate, setLastUpdate] = useState(new Date())

  useEffect(() => {
    // Simulate real-time status — in production this checks AIS feed freshness
    const interval = setInterval(() => {
      const ageMs = Date.now() - lastUpdate.getTime()
      if (ageMs < 5 * 60_000) setStatus('live')
      else if (ageMs < 30 * 60_000) setStatus('delayed')
      else setStatus('offline')
    }, 5000)
    return () => clearInterval(interval)
  }, [lastUpdate])

  const config = {
    live: { color: '#22c55e', label: 'AIS Live', pulse: true },
    delayed: { color: '#f59e0b', label: 'Delayed', pulse: false },
    offline: { color: '#ef4444', label: 'Offline', pulse: false },
  }[status]

  return (
    <div className="flex items-center gap-2">
      <div style={{ position: 'relative', width: 10, height: 10 }}>
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            background: config.color,
            position: 'absolute',
          }}
        />
        {config.pulse && (
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: config.color,
              position: 'absolute',
              animation: 'ping 1.5s cubic-bezier(0,0,0.2,1) infinite',
              opacity: 0.75,
            }}
          />
        )}
      </div>
      <span style={{ fontSize: 12, color: config.color, fontWeight: 600 }}>{config.label}</span>
      <style>{`
        @keyframes ping {
          75%, 100% { transform: scale(2); opacity: 0; }
        }
      `}</style>
    </div>
  )
}
