import { InventoryItem, JourneyStep, PriceDataPoint } from './types';

export const INVENTORY_DATA: InventoryItem[] = [
  { id: 'BATCH-2023-88A', cropType: 'Cabbage - Rare Ball', harvestDate: 'Oct 24, 2023', volume: '500kg', qrStatus: 'Generated' },
  { id: 'BATCH-2023-89B', cropType: 'Wong Bok (Chinese Cabbage)', harvestDate: 'Oct 25, 2023', volume: '350kg', qrStatus: 'Pending' },
  { id: 'BATCH-2023-90C', cropType: 'Broccoli - Highland', harvestDate: 'Oct 26, 2023', volume: '200kg', qrStatus: 'Generated' },
];

export const JOURNEY_DATA: JourneyStep[] = [
  {
    date: 'Oct 10, 8:00 AM',
    title: 'Harvested',
    location: 'La Trinidad, Benguet',
    description: 'Harvested by Farmer Jose. Quality Grade A.',
    iconType: 'harvest'
  },
  {
    date: 'Oct 11, 5:30 AM',
    title: 'Transported',
    location: 'Halsema Highway',
    description: 'Loaded onto Cool-Chain Truck 102. Temp: 4°C.',
    iconType: 'transport'
  },
  {
    date: 'Oct 12, 3:00 AM',
    title: 'Received',
    location: 'Balintawak Trading Post',
    description: 'Verified reception by Stall #45.',
    iconType: 'market'
  }
];

// Helper to generate chart data
export const generateChartData = (isTyphoon: boolean): PriceDataPoint[] => {
  const data: PriceDataPoint[] = [];
  
  // Historical (Last 30 days roughly - condensed for chart readability)
  let basePrice = 38;
  for (let i = 1; i <= 20; i++) {
    const change = Math.random() * 4 - 2;
    basePrice += change;
    data.push({
      date: `Oct ${i}`,
      price: parseFloat(basePrice.toFixed(2)),
      forecast: null,
      isForecast: false
    });
  }

  // The "Present" connection point
  const lastPrice = data[data.length - 1].price as number;
  data[data.length - 1].forecast = lastPrice; // Connect the lines

  // Forecast (Next 7 days)
  let forecastPrice = lastPrice;
  for (let i = 1; i <= 7; i++) {
    // Typhoon scenario: sharp increase. Normal scenario: slight fluctuation.
    const change = isTyphoon ? (Math.random() * 2 + 3) : (Math.random() * 2 - 0.5); 
    forecastPrice += change;
    
    data.push({
      date: `Oct ${20 + i}`,
      price: null,
      forecast: parseFloat(forecastPrice.toFixed(2)),
      isForecast: true,
      annotation: isTyphoon && i === 3 ? 'Typhoon Signal' : undefined
    });
  }

  return data;
};