'use client'

import { useEffect, useRef } from 'react'
import type { Vessel } from '@/lib/types'
import { usePilotsStore } from '@/lib/store'
import { etaLabel } from '@/lib/utils'

interface Props {
  vessels: Vessel[]
}

// We use dynamic import inside useEffect to keep Leaflet out of SSR bundles
export default function MarineMap({ vessels }: Props) {
  const mapRef = useRef<HTMLDivElement>(null)
  // Store map and markers as any to avoid Leaflet SSR type issues
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapInstanceRef = useRef<any>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const markersRef = useRef<Map<string, any>>(new Map())
  const { mapFlyTo, setMapFlyTo } = usePilotsStore()

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return

    async function initMap() {
      const L = await import('leaflet')

      // Fix leaflet default icon paths (webpack issue)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (L.Icon.Default.prototype as any)._getIconUrl
      L.Icon.Default.mergeOptions({
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      })

      // Import leaflet CSS dynamically
      if (!document.querySelector('link[data-leaflet]')) {
        const link = document.createElement('link')
        link.rel = 'stylesheet'
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
        link.setAttribute('data-leaflet', '1')
        document.head.appendChild(link)
      }

      const map = L.map(mapRef.current!, {
        center: [22.29, 114.14],
        zoom: 12,
        zoomControl: false,
      })

      // Base: OpenStreetMap
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap',
        maxZoom: 19,
      }).addTo(map)

      // Overlay: OpenSeaMap marine chart
      L.tileLayer('https://tiles.openseamap.org/seamark/{z}/{x}/{y}.png', {
        maxZoom: 18,
        opacity: 0.85,
      }).addTo(map)

      // Zoom control bottom-right
      L.control.zoom({ position: 'bottomright' }).addTo(map)

      mapInstanceRef.current = map

      // Add vessel markers
      for (const vessel of vessels) {
        if (!vessel.position) continue

        const color = vessel.isMyOrder
          ? '#22c55e'
          : vessel.priority === 'special'
          ? '#06b6d4'
          : '#94a3b8'
        const heading = vessel.position.heading

        const svgIcon = `
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
            <g transform="rotate(${heading}, 14, 14)">
              <polygon points="14,2 20,26 14,22 8,26" fill="${color}" stroke="#0f172a" stroke-width="1.5"/>
            </g>
          </svg>
        `

        const icon = L.divIcon({
          html: svgIcon,
          className: '',
          iconSize: [28, 28],
          iconAnchor: [14, 14],
        })

        const marker = L.marker([vessel.position.lat, vessel.position.lng], { icon })

        const pos = vessel.position
        const popupHtml = `
          <div style="background:#1e293b;border:1px solid #334155;border-radius:10px;padding:12px;color:#e2e8f0;font-family:sans-serif">
            <p style="font-size:15px;font-weight:700;margin:0 0 4px">${vessel.name}</p>
            <p style="font-size:11px;color:#64748b;margin:0 0 8px">${vessel.mmsi} · ${vessel.flag}</p>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px">
              <div><p style="font-size:9px;color:#475569;margin:0">SPEED</p><p style="font-size:13px;font-weight:600;color:#06b6d4;margin:0">${pos.speed} kn</p></div>
              <div><p style="font-size:9px;color:#475569;margin:0">HEADING</p><p style="font-size:13px;font-weight:600;color:#06b6d4;margin:0">${pos.heading}°</p></div>
            </div>
            <p style="font-size:11px;color:#64748b;margin:0">${vessel.route.from} → ${vessel.route.to} · ETA ${etaLabel(vessel.eta)}</p>
            <a href="/order/${vessel.id}" style="display:block;margin-top:8px;text-align:center;padding:6px;background:#06b6d4;color:#0f172a;border-radius:6px;font-size:12px;font-weight:600;text-decoration:none">View Order</a>
          </div>
        `

        const popup = L.popup({ className: 'pilots-popup', maxWidth: 220 }).setContent(popupHtml)
        marker.bindPopup(popup).addTo(map)
        markersRef.current.set(vessel.id, marker)
      }
    }

    initMap()

    return () => {
      mapInstanceRef.current?.remove()
      mapInstanceRef.current = null
      markersRef.current.clear()
    }
  }, [vessels])

  // Fly to vessel when mapFlyTo changes
  useEffect(() => {
    if (!mapFlyTo || !mapInstanceRef.current) return
    mapInstanceRef.current.flyTo([mapFlyTo.lat, mapFlyTo.lng], 14, { animate: true, duration: 1.2 })
    const marker = markersRef.current.get(mapFlyTo.vesselId)
    if (marker) setTimeout(() => marker.openPopup(), 1300)
    setMapFlyTo(null)
  }, [mapFlyTo, setMapFlyTo])

  return (
    <>
      <div
        ref={mapRef}
        style={{ width: '100%', height: 'calc(100vh - 120px)', background: '#0d1b2a' }}
      />
      <style>{`
        .leaflet-popup-content-wrapper,
        .leaflet-popup-tip {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          padding: 0 !important;
        }
        .leaflet-popup-content {
          margin: 0 !important;
        }
      `}</style>
    </>
  )
}
