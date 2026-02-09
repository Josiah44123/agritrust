export interface PriceDataPoint {
  date: string;
  price: number | null;
  forecast?: number | null;
  isForecast: boolean;
  annotation?: string;
}

export interface InventoryItem {
  id: string;
  cropType: string;
  harvestDate: string;
  volume: string;
  qrStatus: 'Generated' | 'Pending' | 'Printed';
}

export interface JourneyStep {
  date: string;
  title: string;
  location: string;
  description?: string;
  iconType: 'harvest' | 'transport' | 'market';
}

export enum ViewMode {
  LANDING = 'LANDING',
  FARMER = 'FARMER',
  CONSUMER = 'CONSUMER',
}