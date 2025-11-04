/**
 * Calculation input fixtures for testing
 */
export const mockCalculationInputs = {
  location: {
    zip: '30301',
    climateRefId: 'atlanta-ga',
  },
  rooms: [
    {
      id: '1',
      name: 'Living Room',
      area: 200,
      height: 9,
      occupancy: 2,
    },
  ],
  assemblies: {
    walls: [
      {
        id: 'wall-1',
        area: 200,
        rValue: 13,
        orientation: 'N',
      },
    ],
    windows: [
      {
        id: 'window-1',
        area: 20,
        shgc: 0.4,
        orientation: 'S',
      },
    ],
    roof: {
      area: 1000,
      rValue: 30,
    },
  },
  infiltration: {
    class: 'Average',
    airChangesPerHour: 0.5,
  },
  internalGains: {
    occupants: 2,
    lighting: 500,
    appliances: 300,
  },
  setpoints: {
    heating: 70,
    cooling: 75,
  },
}

