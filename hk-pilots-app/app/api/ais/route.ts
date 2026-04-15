import { NextResponse } from 'next/server'
import { fetchAisPositions } from '@/lib/ais-api'

export async function GET() {
  const vessels = await fetchAisPositions()
  return NextResponse.json({ vessels, updatedAt: new Date().toISOString() })
}
