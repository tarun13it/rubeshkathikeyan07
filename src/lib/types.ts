export interface TirePressureData {
  id: 'fl' | 'fr' | 'rl' | 'rr';
  name: string;
  pressure: number;
}

export interface ChargingStation {
  id: number;
  name: string;
  distance: number;
  chargerType: 'AC' | 'DC Fast' | 'Tesla Supercharger';
  connectorTypes: string[];
  availability: {
    available: number;
    total: number;
  };
  price: number;
  hours: string;
  rating: number;
}
