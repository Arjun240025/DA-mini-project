export interface EnergyDataPoint {
  country: string;
  year: number;
  coal: number;
  oil: number;
  gas: number;
  renewables: number;
  consumption: number; // Total consumption
}

export const energyData: EnergyDataPoint[] = [
  // USA
  { country: "USA", year: 2015, coal: 501, oil: 820, gas: 740, renewables: 180, consumption: 2241 },
  { country: "USA", year: 2016, coal: 460, oil: 835, gas: 755, renewables: 205, consumption: 2255 },
  { country: "USA", year: 2017, coal: 440, oil: 850, gas: 770, renewables: 230, consumption: 2290 },
  { country: "USA", year: 2018, coal: 410, oil: 870, gas: 810, renewables: 260, consumption: 2350 },
  { country: "USA", year: 2019, coal: 360, oil: 885, gas: 830, renewables: 290, consumption: 2365 },
  { country: "USA", year: 2020, coal: 310, oil: 780, gas: 790, renewables: 320, consumption: 2200 },
  { country: "USA", year: 2021, coal: 335, oil: 840, gas: 815, renewables: 350, consumption: 2340 },
  { country: "USA", year: 2022, coal: 315, oil: 860, gas: 840, renewables: 380, consumption: 2395 },
  { country: "USA", year: 2023, coal: 290, oil: 875, gas: 860, renewables: 410, consumption: 2435 },

  // China
  { country: "China", year: 2015, coal: 2800, oil: 550, gas: 200, renewables: 450, consumption: 4000 },
  { country: "China", year: 2016, coal: 2820, oil: 580, gas: 220, renewables: 510, consumption: 4130 },
  { country: "China", year: 2017, coal: 2850, oil: 610, gas: 260, renewables: 580, consumption: 4300 },
  { country: "China", year: 2018, coal: 2900, oil: 640, gas: 310, renewables: 660, consumption: 4510 },
  { country: "China", year: 2019, coal: 2950, oil: 670, gas: 350, renewables: 750, consumption: 4720 },
  { country: "China", year: 2020, coal: 3000, oil: 690, gas: 380, renewables: 860, consumption: 4930 },
  { country: "China", year: 2021, coal: 3100, oil: 730, gas: 420, renewables: 980, consumption: 5230 },
  { country: "China", year: 2022, coal: 3150, oil: 750, gas: 450, renewables: 1100, consumption: 5450 },
  { country: "China", year: 2023, coal: 3200, oil: 780, gas: 490, renewables: 1250, consumption: 5720 },

  // India
  { country: "India", year: 2015, coal: 400, oil: 180, gas: 50, renewables: 70, consumption: 700 },
  { country: "India", year: 2016, coal: 420, oil: 200, gas: 55, renewables: 85, consumption: 760 },
  { country: "India", year: 2017, coal: 450, oil: 220, gas: 60, renewables: 105, consumption: 835 },
  { country: "India", year: 2018, coal: 480, oil: 240, gas: 65, renewables: 125, consumption: 910 },
  { country: "India", year: 2019, coal: 500, oil: 255, gas: 70, renewables: 150, consumption: 975 },
  { country: "India", year: 2020, coal: 470, oil: 230, gas: 65, renewables: 170, consumption: 935 },
  { country: "India", year: 2021, coal: 520, oil: 260, gas: 75, renewables: 200, consumption: 1055 },
  { country: "India", year: 2022, coal: 550, oil: 280, gas: 80, renewables: 235, consumption: 1145 },
  { country: "India", year: 2023, coal: 590, oil: 310, gas: 90, renewables: 275, consumption: 1265 },

  // Germany
  { country: "Germany", year: 2015, coal: 80, oil: 110, gas: 90, renewables: 60, consumption: 340 },
  { country: "Germany", year: 2016, coal: 75, oil: 112, gas: 95, renewables: 65, consumption: 347 },
  { country: "Germany", year: 2017, coal: 70, oil: 115, gas: 98, renewables: 75, consumption: 358 },
  { country: "Germany", year: 2018, coal: 65, oil: 110, gas: 95, renewables: 85, consumption: 355 },
  { country: "Germany", year: 2019, coal: 55, oil: 108, gas: 92, renewables: 95, consumption: 350 },
  { country: "Germany", year: 2020, coal: 45, oil: 95, gas: 85, renewables: 105, consumption: 330 },
  { country: "Germany", year: 2021, coal: 50, oil: 100, gas: 90, renewables: 115, consumption: 355 },
  { country: "Germany", year: 2022, coal: 52, oil: 95, gas: 82, renewables: 125, consumption: 354 },
  { country: "Germany", year: 2023, coal: 45, oil: 90, gas: 78, renewables: 140, consumption: 353 },

  // Brazil
  { country: "Brazil", year: 2015, coal: 15, oil: 115, gas: 40, renewables: 120, consumption: 290 },
  { country: "Brazil", year: 2016, coal: 14, oil: 110, gas: 38, renewables: 125, consumption: 287 },
  { country: "Brazil", year: 2017, coal: 15, oil: 112, gas: 42, renewables: 135, consumption: 304 },
  { country: "Brazil", year: 2018, coal: 14, oil: 110, gas: 35, renewables: 145, consumption: 304 },
  { country: "Brazil", year: 2019, coal: 13, oil: 112, gas: 38, renewables: 155, consumption: 318 },
  { country: "Brazil", year: 2020, coal: 12, oil: 105, gas: 32, renewables: 165, consumption: 314 },
  { country: "Brazil", year: 2021, coal: 15, oil: 110, gas: 45, renewables: 175, consumption: 345 },
  { country: "Brazil", year: 2022, coal: 13, oil: 115, gas: 40, renewables: 190, consumption: 358 },
  { country: "Brazil", year: 2023, coal: 11, oil: 118, gas: 38, renewables: 210, consumption: 377 },
];
