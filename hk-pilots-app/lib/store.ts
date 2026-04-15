import { create } from 'zustand'
import type { Vessel } from './types'

interface PilotsStore {
  selectedVessel: Vessel | null
  setSelectedVessel: (v: Vessel | null) => void
  mapFlyTo: { lat: number; lng: number; vesselId: string } | null
  setMapFlyTo: (pos: { lat: number; lng: number; vesselId: string } | null) => void
}

export const usePilotsStore = create<PilotsStore>((set) => ({
  selectedVessel: null,
  setSelectedVessel: (v) => set({ selectedVessel: v }),
  mapFlyTo: null,
  setMapFlyTo: (pos) => set({ mapFlyTo: pos }),
}))
