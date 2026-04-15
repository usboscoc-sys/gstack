import { NextResponse } from 'next/server'
import { fetchTides } from '@/lib/tide-api'

export async function GET() {
  const tides = await fetchTides()
  return NextResponse.json({ tides, updatedAt: new Date().toISOString() })
}
