'use client'

import { useEffect, useRef, useState } from 'react'
import SignaturePad from 'signature_pad'

interface Props {
  onSign: (dataUrl: string) => void
  onClear: () => void
  disabled?: boolean
}

export default function SignatureCanvas({ onSign, onClear, disabled = false }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const padRef = useRef<SignaturePad | null>(null)
  const [isEmpty, setIsEmpty] = useState(true)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // HiDPI scaling
    const ratio = Math.max(window.devicePixelRatio || 1, 1)
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * ratio
    canvas.height = rect.height * ratio
    const ctx = canvas.getContext('2d')
    if (ctx) ctx.scale(ratio, ratio)

    const pad = new SignaturePad(canvas, {
      penColor: '#06b6d4',
      backgroundColor: 'rgba(0,0,0,0)',
      minWidth: 1.5,
      maxWidth: 3,
    })
    padRef.current = pad

    pad.addEventListener('afterUpdateStroke', () => {
      setIsEmpty(pad.isEmpty())
      if (!pad.isEmpty()) {
        onSign(pad.toDataURL('image/png'))
      }
    })

    if (disabled) pad.off()

    return () => {
      pad.off()
    }
  }, [disabled, onSign])

  const handleClear = () => {
    padRef.current?.clear()
    setIsEmpty(true)
    onClear()
  }

  return (
    <div
      className="rounded-xl p-4"
      style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
    >
      <div className="flex justify-between items-center mb-3">
        <div style={{ fontSize: 11, color: '#475569', letterSpacing: '0.08em', fontWeight: 600 }}>
          PILOT SIGNATURE
        </div>
        {!disabled && !isEmpty && (
          <button
            onClick={handleClear}
            style={{
              fontSize: 12,
              color: '#ef4444',
              background: 'none',
              border: '1px solid rgba(239,68,68,0.3)',
              borderRadius: 8,
              padding: '2px 10px',
              cursor: 'pointer',
            }}
          >
            Clear
          </button>
        )}
      </div>

      <div
        style={{
          position: 'relative',
          borderRadius: 10,
          overflow: 'hidden',
          border: `1.5px dashed ${disabled ? 'var(--border)' : isEmpty ? '#334155' : '#06b6d4'}`,
          background: 'rgba(15,23,42,0.4)',
        }}
      >
        <canvas
          ref={canvasRef}
          style={{
            display: 'block',
            width: '100%',
            height: 160,
            touchAction: 'none',
            cursor: disabled ? 'not-allowed' : 'crosshair',
          }}
        />
        {isEmpty && !disabled && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
            }}
          >
            <p style={{ fontSize: 13, color: '#334155' }}>Sign here with finger or mouse</p>
          </div>
        )}
        {disabled && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(15,23,42,0.5)',
            }}
          >
            <p style={{ fontSize: 13, color: '#22c55e', fontWeight: 600 }}>✓ Submitted</p>
          </div>
        )}
      </div>
    </div>
  )
}
