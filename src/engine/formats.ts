export type FormatCategory = 'cine' | 'stills';

export interface FilmFormat {
  id: string;
  name: string;
  category: FormatCategory;
  cocMm: number;
  gateWidth: number;
  gateHeight: number;
  commonLenses: number[];
}

export const CINE_FORMATS: FilmFormat[] = [
  { id: 'r8',  name: 'Regular 8mm',           category: 'cine', cocMm: 0.012, gateWidth: 4.5,   gateHeight: 3.3,   commonLenses: [6, 9, 13, 25] },
  { id: 's8',  name: 'Super 8',               category: 'cine', cocMm: 0.015, gateWidth: 5.79,  gateHeight: 4.01,  commonLenses: [6, 9, 12, 25] },
  { id: '16',  name: '16mm',                  category: 'cine', cocMm: 0.025, gateWidth: 10.26, gateHeight: 7.49,  commonLenses: [10, 16, 25, 50] },
  { id: 's16', name: 'Super 16',              category: 'cine', cocMm: 0.028, gateWidth: 12.52, gateHeight: 7.41,  commonLenses: [10, 16, 25, 50] },
  { id: '35c', name: '35mm Academy',          category: 'cine', cocMm: 0.025, gateWidth: 21.95, gateHeight: 16.00, commonLenses: [18, 25, 35, 50, 75] },
  { id: '35a', name: '35mm Anamorphic',       category: 'cine', cocMm: 0.025, gateWidth: 21.95, gateHeight: 18.60, commonLenses: [35, 50, 75, 100] },
  { id: 's35', name: 'Super 35',              category: 'cine', cocMm: 0.028, gateWidth: 24.89, gateHeight: 18.66, commonLenses: [18, 25, 35, 50, 75] },
  { id: '65',  name: '65mm / IMAX',           category: 'cine', cocMm: 0.045, gateWidth: 52.63, gateHeight: 23.01, commonLenses: [50, 75, 100, 150] },
];

export const STILLS_FORMATS: FilmFormat[] = [
  { id: '35s',  name: '35mm',   category: 'stills', cocMm: 0.029, gateWidth: 36,  gateHeight: 24,   commonLenses: [21, 28, 35, 50, 75, 90, 135] },
  { id: '645',  name: '645',    category: 'stills', cocMm: 0.043, gateWidth: 56,  gateHeight: 41.5, commonLenses: [45, 55, 80, 110, 150] },
  { id: '6x6',  name: '6\u00D76', category: 'stills', cocMm: 0.049, gateWidth: 56,  gateHeight: 56,   commonLenses: [50, 80, 110, 150, 250] },
  { id: '6x7',  name: '6\u00D77', category: 'stills', cocMm: 0.055, gateWidth: 56,  gateHeight: 69.5, commonLenses: [55, 65, 90, 127, 200] },
  { id: '6x9',  name: '6\u00D79', category: 'stills', cocMm: 0.067, gateWidth: 56,  gateHeight: 84,   commonLenses: [65, 90, 105, 135] },
  { id: '4x5',  name: '4\u00D75', category: 'stills', cocMm: 0.110, gateWidth: 121, gateHeight: 97,   commonLenses: [90, 135, 150, 210, 300] },
  { id: '5x7',  name: '5\u00D77', category: 'stills', cocMm: 0.150, gateWidth: 178, gateHeight: 127,  commonLenses: [135, 180, 210, 300] },
  { id: '8x10', name: '8\u00D710',category: 'stills', cocMm: 0.220, gateWidth: 254, gateHeight: 203,  commonLenses: [210, 300, 360, 450, 600] },
];

export const ALL_FORMATS = [...CINE_FORMATS, ...STILLS_FORMATS];

export const FSTOPS_FULL = [1.0, 1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22, 32, 45, 64];

export const FSTOPS_THIRD: number[] = [
  1.0, 1.1, 1.2,
  1.4, 1.6, 1.8,
  2.0, 2.2, 2.5,
  2.8, 3.2, 3.5,
  4.0, 4.5, 5.0,
  5.6, 6.3, 7.1,
  8.0, 9.0, 10,
  11, 13, 14,
  16, 18, 20,
  22, 25, 29,
  32, 36, 40,
  45, 51, 57,
  64,
];
