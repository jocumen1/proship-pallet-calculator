
export interface ProductItem {
  id: string;
  name: string;
  unitWeight: number;
  fitPerPallet: number;
}

export interface CalculationResult {
  itemId: string;
  quantity: number;
  totalWeight: number;
  palletsNeeded: number;
}

export interface ShipmentTotals {
  totalWeight: number;
  totalPallets: number;
}
