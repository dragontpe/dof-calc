export interface DofInput {
  focalLengthMm: number;
  fstop: number;
  subjectDistanceMm: number;
  cocMm: number;
}

export interface DofResult {
  hyperfocalMm: number;
  nearLimitMm: number;
  farLimitMm: number | null;
  totalDofMm: number | null;
  isValid: boolean;
}

export function calculateDof(input: DofInput): DofResult {
  const { focalLengthMm: fl, fstop, subjectDistanceMm: dist, cocMm } = input;

  if (fstop <= 0 || fl <= 0 || dist <= 0 || cocMm <= 0) {
    return { hyperfocalMm: 0, nearLimitMm: 0, farLimitMm: null, totalDofMm: null, isValid: false };
  }

  const hyperfocal = (fl * fl) / (fstop * cocMm);

  const nearDenom = hyperfocal + (dist - fl);
  if (nearDenom <= 0) {
    return { hyperfocalMm: hyperfocal, nearLimitMm: 0, farLimitMm: null, totalDofMm: null, isValid: false };
  }
  const near = (hyperfocal * dist) / nearDenom;

  const farDenom = hyperfocal - (dist - fl);
  let far: number | null;
  if (farDenom <= 0) {
    far = null;
  } else {
    far = (hyperfocal * dist) / farDenom;
  }

  const totalDof = far === null ? null : far - near;

  return {
    hyperfocalMm: hyperfocal,
    nearLimitMm: near,
    farLimitMm: far,
    totalDofMm: totalDof,
    isValid: near > 0,
  };
}

export function mmToFeet(mm: number): number { return mm / 304.8; }
export function mmToMeters(mm: number): number { return mm / 1000; }
export function feetToMm(ft: number): number { return ft * 304.8; }
export function metersToMm(m: number): number { return m * 1000; }

export type DistanceUnit = 'ft' | 'm';

export function formatDistance(mm: number | null, unit: DistanceUnit, decimals = 2): string {
  if (mm === null) return '\u221E';
  if (unit === 'ft') return `${mmToFeet(mm).toFixed(decimals)} ft`;
  return `${mmToMeters(mm).toFixed(decimals)} m`;
}

export function distanceToMm(value: number, unit: DistanceUnit): number {
  return unit === 'ft' ? feetToMm(value) : metersToMm(value);
}

export function mmToUnit(mm: number, unit: DistanceUnit): number {
  return unit === 'ft' ? mmToFeet(mm) : mmToMeters(mm);
}
