import type { Shipment } from '@/types/shipment'

export function normalizeCargoDetails(
  cargo: unknown
): Shipment['cargo_details'][] {
  if (!cargo) return []
  if (Array.isArray(cargo)) return cargo as Shipment['cargo_details'][]
  return [cargo as Shipment['cargo_details']]
}