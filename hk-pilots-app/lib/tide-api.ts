import type { TidalPoint } from './types'
import { XMLParser } from 'fast-xml-parser'
import { MOCK_TIDES } from './mock-data'

const STATION_URL =
  'https://rss.weather.gov.hk/rss/TidalPredictions_QuarryBay.xml'

export async function fetchTides(): Promise<TidalPoint[]> {
  try {
    const res = await fetch(STATION_URL, {
      next: { revalidate: 3600 }, // cache 1 hour
    })
    if (!res.ok) throw new Error(`HKO RSS ${res.status}`)

    const xml = await res.text()
    const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '@_' })
    const doc = parser.parse(xml)

    // HKO RSS structure: rss.channel.item[] each with title + description
    // title e.g.: "High Water: 2.3 m at 08:42 HKT on 15 Apr 2026"
    const items: { title: string }[] = doc?.rss?.channel?.item ?? []

    const tides: TidalPoint[] = items
      .map((item) => parseHkoTideItem(item.title))
      .filter(Boolean) as TidalPoint[]

    return tides.length > 0 ? tides : MOCK_TIDES
  } catch {
    // Fall back to mock data if API unavailable
    return MOCK_TIDES
  }
}

function parseHkoTideItem(title: string): TidalPoint | null {
  // Pattern: "High Water: 2.3 m at 08:42 HKT on 15 Apr 2026"
  const match = title.match(
    /(High|Low) Water:\s*([\d.]+)\s*m\s*at\s*(\d{2}:\d{2})\s*HKT\s*on\s*(\d{1,2}\s+\w+\s+\d{4})/i
  )
  if (!match) return null

  const [, type, heightStr, timeStr, dateStr] = match
  const height = parseFloat(heightStr)
  const dateTime = new Date(`${dateStr} ${timeStr} GMT+0800`)

  return {
    time: dateTime.toISOString(),
    height,
    type: type.toLowerCase().startsWith('h') ? 'HW' : 'LW',
    station: 'Quarry Bay',
  }
}
