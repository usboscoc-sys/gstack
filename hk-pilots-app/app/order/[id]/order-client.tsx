'use client'

import { useState } from 'react'
import type { Vessel } from '@/lib/types'
import RouteDisplay from '@/components/order/route-display'
import SpecGrid from '@/components/order/spec-grid'
import SignatureCanvas from '@/components/order/signature-canvas'
import SwipeToSubmit from '@/components/order/swipe-to-submit'

interface Props {
  vessel: Vessel
}

export default function OrderClient({ vessel }: Props) {
  const [signatureUrl, setSignatureUrl] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    // In production: POST /api/orders with signatureUrl
    setSubmitted(true)
  }

  return (
    <div className="flex flex-col gap-4">
      <RouteDisplay
        from={vessel.route.from}
        to={vessel.route.to}
        fromFull={vessel.route.fromFull}
        toFull={vessel.route.toFull}
        direction={vessel.direction}
      />

      <SpecGrid
        specs={vessel.specs}
        flag={vessel.flag}
        callSign={vessel.callSign}
      />

      {!submitted && (
        <SignatureCanvas
          onSign={(url) => setSignatureUrl(url)}
          onClear={() => setSignatureUrl(null)}
          disabled={submitted}
        />
      )}

      {submitted && (
        <div
          className="rounded-xl p-4 flex items-center gap-3"
          style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)' }}
        >
          <span style={{ fontSize: 20 }}>✅</span>
          <div>
            <p style={{ fontSize: 14, fontWeight: 600, color: '#22c55e' }}>Order Submitted</p>
            <p style={{ fontSize: 12, color: '#64748b' }}>Signature recorded and confirmed</p>
          </div>
        </div>
      )}

      {!submitted && (
        <SwipeToSubmit
          onSubmit={handleSubmit}
          disabled={!signatureUrl}
          label="Swipe to Submit Order"
        />
      )}
    </div>
  )
}
