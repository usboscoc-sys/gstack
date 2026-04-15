import type { Vessel, Order, TidalPoint } from './types'

const now = new Date()
const h = (offsetHours: number) =>
  new Date(now.getTime() + offsetHours * 3600_000).toISOString()

export const MOCK_TIDES: TidalPoint[] = [
  { time: h(-3), height: 0.4, type: 'LW', station: 'Quarry Bay' },
  { time: h(0.5), height: 2.3, type: 'HW', station: 'Quarry Bay' },
  { time: h(6.5), height: 0.6, type: 'LW', station: 'Quarry Bay' },
  { time: h(12.8), height: 2.1, type: 'HW', station: 'Quarry Bay' },
  { time: h(19.2), height: 0.5, type: 'LW', station: 'Quarry Bay' },
]

export const MOCK_VESSELS: Vessel[] = [
  {
    id: 'v001',
    name: 'EVER GIVEN',
    mmsi: '353136000',
    callSign: 'A8IG4',
    flag: 'Panama',
    direction: 'inbound',
    priority: 'normal',
    isMyOrder: true,
    eta: h(0.5),
    route: { from: 'SHELL', to: 'KYCA', fromFull: 'Shell Terminal', toFull: 'Kwai Chung Container A' },
    specs: { loa: 399, draft_fwd: 14.5, draft_aft: 15.0, grt: 220940 },
    position: { lat: 22.28, lng: 114.16, heading: 45, speed: 8.2, updatedAt: h(-0.1) },
    berthCode: 'KYCA-3',
  },
  {
    id: 'v002',
    name: 'PACIFIC GLORY',
    mmsi: '477123456',
    callSign: 'VRPQ7',
    flag: 'Hong Kong',
    direction: 'outbound',
    priority: 'special',
    isMyOrder: false,
    eta: h(1.2),
    route: { from: 'KYCT', to: 'SIGNAL', fromFull: 'Kwai Chung Container T', toFull: 'Signal Hill Buoy' },
    specs: { loa: 245, draft_fwd: 12.1, draft_aft: 12.8, grt: 42000 },
    position: { lat: 22.31, lng: 114.13, heading: 210, speed: 5.1, updatedAt: h(-0.05) },
    berthCode: 'KYCT-7',
  },
  {
    id: 'v003',
    name: 'AMBER TIDE',
    mmsi: '563012345',
    callSign: 'S6PW3',
    flag: 'Singapore',
    direction: 'inbound',
    priority: 'urgent',
    isMyOrder: false,
    eta: h(0.2),
    route: { from: 'ANCH', to: 'KEMA', fromFull: 'Outer Anchorage', toFull: 'Kau Yi Chau Marine Area' },
    specs: { loa: 189, draft_fwd: 9.8, draft_aft: 10.2, grt: 28500 },
    position: { lat: 22.22, lng: 114.11, heading: 20, speed: 6.8, updatedAt: h(-0.08) },
    mdn: 'MDN 2026-047: Restricted visibility in Lamma Channel. Vessels >200m to contact VTS before entry.',
  },
  {
    id: 'v004',
    name: 'HONG KONG EXPRESS',
    mmsi: '477654321',
    callSign: 'VRBT2',
    flag: 'Hong Kong',
    direction: 'outbound',
    priority: 'normal',
    isMyOrder: false,
    eta: h(2.5),
    route: { from: 'KYCB', to: 'LGAP', fromFull: 'Kwai Chung Container B', toFull: 'Lamma Gap' },
    specs: { loa: 310, draft_fwd: 13.2, draft_aft: 13.5, grt: 91000 },
    position: { lat: 22.35, lng: 114.17, heading: 185, speed: 3.4, updatedAt: h(-0.15) },
  },
  {
    id: 'v005',
    name: 'OCEAN PEARL',
    mmsi: '566789012',
    callSign: 'S6MB1',
    flag: 'Singapore',
    direction: 'inbound',
    priority: 'normal',
    isMyOrder: false,
    eta: h(4.0),
    route: { from: 'ANCH', to: 'SHELL', fromFull: 'Eastern Anchorage', toFull: 'Shell Terminal' },
    specs: { loa: 274, draft_fwd: 11.5, draft_aft: 11.9, grt: 56000 },
    position: { lat: 22.19, lng: 114.23, heading: 310, speed: 7.1, updatedAt: h(-0.2) },
  },
  {
    id: 'v006',
    name: 'FUJIAN',
    mmsi: '412345678',
    callSign: 'BWXA7',
    flag: 'China',
    direction: 'inbound',
    priority: 'normal',
    isMyOrder: false,
    eta: h(6.5),
    route: { from: 'ANCH', to: 'KYCB', fromFull: 'West Lamma Channel', toFull: 'Kwai Chung Container B' },
    specs: { loa: 323, draft_fwd: 13.8, draft_aft: 14.1, grt: 106000 },
    position: { lat: 22.17, lng: 114.05, heading: 60, speed: 9.0, updatedAt: h(-0.3) },
  },
]

export const MOCK_ORDERS: Order[] = [
  {
    id: 'o001',
    vessel: MOCK_VESSELS[0],
    pilotName: 'Capt. Chan Wai-Ming',
    pilotLicense: 'HKP-2847',
    scheduledTime: h(0.5),
    status: 'pending',
  },
]

export const ACTIVE_MDN =
  'MDN 2026-047: Restricted visibility in Lamma Channel. All vessels >200m contact VTS Ch.12 before entry.'
