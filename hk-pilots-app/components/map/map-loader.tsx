'use client'

import dynamic from 'next/dynamic'
import type { Vessel } from '@/lib/types'

const MarineMap = dynamic(() => import('./marine-map'), { ssr: false })

export default function MapLoader({ vessels }: { vessels: Vessel[] }) {
  return <MarineMap vessels={vessels} />
}
