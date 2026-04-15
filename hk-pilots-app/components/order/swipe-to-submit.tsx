'use client'

import { useRef, useState } from 'react'

interface Props {
  onSubmit: () => void
  disabled?: boolean
  label?: string
}

export default function SwipeToSubmit({ onSubmit, disabled = false, label = 'Swipe to Submit' }: Props) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [dragging, setDragging] = useState(false)
  const [offset, setOffset] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  const THUMB_SIZE = 52
  const THRESHOLD = 0.8

  function getTrackWidth() {
    return (trackRef.current?.clientWidth ?? 300) - THUMB_SIZE
  }

  function clamp(val: number, min: number, max: number) {
    return Math.max(min, Math.min(max, val))
  }

  function startDrag(clientX: number) {
    if (disabled || submitted) return
    setDragging(true)
    const startX = clientX

    function move(e: MouseEvent | TouchEvent) {
      const x = 'touches' in e ? e.touches[0].clientX : e.clientX
      const delta = x - startX
      setOffset(clamp(delta, 0, getTrackWidth()))
    }

    function end(e: MouseEvent | TouchEvent) {
      const x = 'changedTouches' in e ? e.changedTouches[0].clientX : (e as MouseEvent).clientX
      const delta = x - startX
      const ratio = clamp(delta, 0, getTrackWidth()) / getTrackWidth()
      setDragging(false)

      if (ratio >= THRESHOLD) {
        setOffset(getTrackWidth())
        setSubmitted(true)
        onSubmit()
      } else {
        setOffset(0)
      }

      window.removeEventListener('mousemove', move)
      window.removeEventListener('touchmove', move)
      window.removeEventListener('mouseup', end)
      window.removeEventListener('touchend', end)
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('touchmove', move, { passive: true })
    window.addEventListener('mouseup', end)
    window.addEventListener('touchend', end)
  }

  const progress = getTrackWidth() > 0 ? offset / getTrackWidth() : 0

  return (
    <div
      ref={trackRef}
      style={{
        position: 'relative',
        height: THUMB_SIZE,
        borderRadius: THUMB_SIZE / 2,
        background: submitted ? 'rgba(34,197,94,0.2)' : 'var(--card)',
        border: `1.5px solid ${submitted ? '#22c55e' : disabled ? 'var(--border)' : '#06b6d4'}`,
        overflow: 'hidden',
        cursor: disabled || submitted ? 'default' : 'grab',
        transition: dragging ? 'none' : 'border-color 0.3s',
      }}
    >
      {/* Progress fill */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: offset + THUMB_SIZE,
          background: submitted ? 'rgba(34,197,94,0.15)' : 'rgba(6,182,212,0.1)',
          borderRadius: THUMB_SIZE / 2,
          transition: dragging ? 'none' : 'width 0.3s ease',
        }}
      />

      {/* Label */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 14,
          fontWeight: 600,
          color: submitted ? '#22c55e' : disabled ? '#475569' : `rgba(6,182,212,${1 - progress * 0.8})`,
          userSelect: 'none',
          transition: 'color 0.2s',
        }}
      >
        {submitted ? '✓ Submitted' : disabled ? 'Sign first' : label}
      </div>

      {/* Thumb */}
      {!submitted && (
        <div
          onMouseDown={(e) => startDrag(e.clientX)}
          onTouchStart={(e) => startDrag(e.touches[0].clientX)}
          style={{
            position: 'absolute',
            left: offset,
            top: 0,
            width: THUMB_SIZE,
            height: THUMB_SIZE,
            borderRadius: '50%',
            background: disabled ? '#334155' : '#06b6d4',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: disabled ? 'not-allowed' : 'grab',
            boxShadow: dragging ? '0 0 0 4px rgba(6,182,212,0.25)' : 'none',
            transition: dragging ? 'none' : 'left 0.3s ease, box-shadow 0.2s',
            zIndex: 2,
          }}
        >
          <span style={{ fontSize: 18, color: disabled ? '#475569' : '#0f172a' }}>›</span>
        </div>
      )}
    </div>
  )
}
