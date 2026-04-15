import type { VesselPosition } from './types'

// AISHub free API — register at https://www.aishub.net/
// Bounding box: Hong Kong waters
const AISHUB_USER = process.env.AISHUB_USERNAME ?? ''
const HK_BOUNDS = { latMin: 22.0, latMax: 22.6, lonMin: 113.8, lonMax: 114.5 }

export interface AisVessel {
  mmsi: string
  position: VesselPosition
  name?: string
}

export async function fetchAisPositions(): Promise<AisVessel[]> {
  if (!AISHUB_USER) return []

  try {
    const params = new URLSearchParams({
      username: AISHUB_USER,
      format: '1',        // JSON
      output: 'json',
      compress: '0',
      latmin: String(HK_BOUNDS.latMin),
      latmax: String(HK_BOUNDS.latMax),
      lonmin: String(HK_BOUNDS.lonMin),
      lonmax: String(HK_BOUNDS.lonMax),
    })

    const res = await fetch(`https://data.aishub.net/ws.php?${params}`, {
      next: { revalidate: 30 }, // cache 30 seconds
    })

    if (!res.ok) throw new Error(`AISHub ${res.status}`)

    // AISHub returns array of [metadata, ...vessels]
    const data = await res.json()
    const vessels: AisVessel[] = []

    // First element is metadata, rest are vessel objects
    const rows = Array.isArray(data) ? data.slice(1) : []
    for (const row of rows) {
      if (!row.MMSI || !row.LATITUDE || !row.LONGITUDE) continue
      vessels.push({
        mmsi: String(row.MMSI),
        name: row.NAME,
        position: {
          lat: parseFloat(row.LATITUDE),
          lng: parseFloat(row.LONGITUDE),
          heading: parseInt(row.HEADING ?? row.COG ?? '0', 10),
          speed: parseFloat(row.SOG ?? '0'),
          updatedAt: new Date().toISOString(),
        },
      })
    }

    return vessels
  } catch {
    return []
  }
}
