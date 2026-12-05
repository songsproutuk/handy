export type Unit = {
  id: string;
  label: string;
  toBase: (value: number) => number;
  fromBase: (value: number) => number;
};

const scale = (factor: number) => ({
  toBase: (value: number) => value * factor,
  fromBase: (value: number) => value / factor,
});

export const lengthUnits: Unit[] = [
  { id: "mm", label: "Millimetres", ...scale(0.001) },
  { id: "cm", label: "Centimetres", ...scale(0.01) },
  { id: "m", label: "Metres", ...scale(1) },
  { id: "km", label: "Kilometres", ...scale(1000) },
  { id: "in", label: "Inches", ...scale(0.0254) },
  { id: "ft", label: "Feet", ...scale(0.3048) },
  { id: "yd", label: "Yards", ...scale(0.9144) },
  { id: "mi", label: "Miles", ...scale(1609.344) },
];

export const KG_PER_LB = 0.45359237;

export const weightUnits: Unit[] = [
  { id: "g", label: "Grams", ...scale(0.001) },
  { id: "kg", label: "Kilograms", ...scale(1) },
  { id: "oz", label: "Ounces", ...scale(KG_PER_LB / 16) },
  { id: "lb", label: "Pounds", ...scale(KG_PER_LB) },
  { id: "st", label: "Stone", ...scale(KG_PER_LB * 14) },
];

export function kgToStonePounds(kg: number): { stone: number; pounds: number } {
  const totalPounds = kg / KG_PER_LB;
  const stone = Math.floor(totalPounds / 14);
  return { stone, pounds: totalPounds - stone * 14 };
}

export const temperatureUnits: Unit[] = [
  { id: "c", label: "Celsius", toBase: (value) => value, fromBase: (value) => value },
  { id: "f", label: "Fahrenheit", toBase: (value) => (value - 32) * 5 / 9, fromBase: (value) => value * 9 / 5 + 32 },
  { id: "k", label: "Kelvin", toBase: (value) => value - 273.15, fromBase: (value) => value + 273.15 },
];

export const volumeUnits: Unit[] = [
  { id: "ml", label: "Millilitres", ...scale(1) },
  { id: "l", label: "Litres", ...scale(1000) },
  { id: "tsp", label: "Teaspoons (5 ml)", ...scale(5) },
  { id: "tbsp", label: "Tablespoons (15 ml)", ...scale(15) },
  { id: "cup", label: "Metric cups (250 ml)", ...scale(250) },
  { id: "floz", label: "UK fluid ounces", ...scale(28.4130625) },
  { id: "pt", label: "UK pints", ...scale(568.26125) },
  { id: "gal", label: "UK gallons", ...scale(4546.09) },
  { id: "usfloz", label: "US fluid ounces", ...scale(29.5735295625) },
  { id: "uscup", label: "US cups", ...scale(236.5882365) },
];

export const speedUnits: Unit[] = [
  { id: "kmh", label: "Kilometres per hour", ...scale(1) },
  { id: "mph", label: "Miles per hour", ...scale(1.609344) },
  { id: "ms", label: "Metres per second", ...scale(3.6) },
  { id: "kn", label: "Knots", ...scale(1.852) },
];

const UK_GALLON_LITRES = 4.54609;
const US_GALLON_LITRES = 3.785411784;
const MILE_KM = 1.609344;

export function mpgUkToLitres(mpg: number): number {
  return (UK_GALLON_LITRES * 100) / (mpg * MILE_KM);
}

export function litresToMpgUk(litres: number): number {
  return (UK_GALLON_LITRES * 100) / (litres * MILE_KM);
}

export function mpgUsToLitres(mpg: number): number {
  return (US_GALLON_LITRES * 100) / (mpg * MILE_KM);
}

export function litresToMpgUs(litres: number): number {
  return (US_GALLON_LITRES * 100) / (litres * MILE_KM);
}

export const gasMarks = [
  { mark: "¼", c: 110, fan: 90, f: 225 },
  { mark: "½", c: 120, fan: 100, f: 250 },
  { mark: "1", c: 140, fan: 120, f: 275 },
  { mark: "2", c: 150, fan: 130, f: 300 },
  { mark: "3", c: 160, fan: 140, f: 325 },
  { mark: "4", c: 180, fan: 160, f: 350 },
  { mark: "5", c: 190, fan: 170, f: 375 },
  { mark: "6", c: 200, fan: 180, f: 400 },
  { mark: "7", c: 220, fan: 200, f: 425 },
  { mark: "8", c: 230, fan: 210, f: 450 },
  { mark: "9", c: 240, fan: 220, f: 475 },
] as const;

/** A rough adult conversion used by many UK shops. Brands still differ. */
export const shoeSizes = [
  { uk: "2", eu: "35", usMen: "3", usWomen: "4" },
  { uk: "3", eu: "35.5", usMen: "4", usWomen: "5" },
  { uk: "4", eu: "37", usMen: "5", usWomen: "6.5" },
  { uk: "5", eu: "38", usMen: "6", usWomen: "7.5" },
  { uk: "6", eu: "39", usMen: "7", usWomen: "8.5" },
  { uk: "7", eu: "40.5", usMen: "8", usWomen: "9.5" },
  { uk: "8", eu: "42", usMen: "9", usWomen: "10.5" },
  { uk: "9", eu: "43", usMen: "10", usWomen: "11.5" },
  { uk: "10", eu: "44.5", usMen: "11", usWomen: "12.5" },
  { uk: "11", eu: "46", usMen: "12", usWomen: "13.5" },
  { uk: "12", eu: "47", usMen: "13", usWomen: "14.5" },
] as const;

export function convert(value: number, from: Unit, to: Unit): number {
  return to.fromBase(from.toBase(value));
}
