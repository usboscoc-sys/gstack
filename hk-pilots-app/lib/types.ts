export type Direction = 'inbound' | 'outbound'
export type Priority = 'normal' | 'urgent' | 'special'
export type OrderStatus = 'pending' | 'signed' | 'submitted'

export interface VesselPosition {
  lat: number
  lng: number
  heading: number   // 0–360°
  speed: number     // knots
  updatedAt: string // ISO timestamp
}

export interface Vessel {
  id: string
  name: string
  mmsi: string
  callSign: string
  flag: string
  direction: Direction
  priority: Priority
  isMyOrder: boolean
  eta: string // ISO timestamp
  route: { from: string; to: string; fromFull: string; toFull: string }
  specs: { loa: number; draft_fwd: number; draft_aft: number; grt: number }
  position?: VesselPosition
  berthCode?: string
  mdn?: string // MDN notice text if any
}

export interface Order {
  id: string
  vessel: Vessel
  pilotName: string
  pilotLicense: string
  scheduledTime: string
  status: OrderStatus
  signatureDataUrl?: string
}

export interface TidalPoint {
  time: string   // ISO timestamp
  height: number // metres above chart datum
  type: 'HW' | 'LW'
  station: string
}
