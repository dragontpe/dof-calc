import { useState, useEffect } from 'react';
import { calculateDof, distanceToMm, mmToUnit, type DofResult, type DistanceUnit } from '../engine/dofEngine';
import { ALL_FORMATS, STILLS_FORMATS, FSTOPS_FULL, FSTOPS_THIRD, type FilmFormat } from '../engine/formats';

export type FstopMode = 'full' | 'third';

interface DofState {
  formatId: string;
  focalLengthMm: number;
  fstopIndex: number;
  fstopMode: FstopMode;
  subjectDistanceRaw: number;
  unit: DistanceUnit;
  darkMode: boolean;
}

const STORAGE_KEY = 'dof-calc-state';

const DEFAULT_STATE: DofState = {
  formatId: '35s',
  focalLengthMm: 50,
  fstopIndex: 4, // f/4 in full stops
  fstopMode: 'full',
  subjectDistanceRaw: 3,
  unit: 'm',
  darkMode: false,
};

function loadState(): DofState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_STATE, ...parsed };
    }
  } catch {}
  return DEFAULT_STATE;
}

function persistState(state: DofState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

export function useDof() {
  const [state, setState] = useState<DofState>(loadState);

  const format: FilmFormat = ALL_FORMATS.find(f => f.id === state.formatId) ?? STILLS_FORMATS[0];
  const fstopArray = state.fstopMode === 'full' ? FSTOPS_FULL : FSTOPS_THIRD;
  const fstopIndex = Math.min(state.fstopIndex, fstopArray.length - 1);
  const fstop = fstopArray[fstopIndex];
  const subjectDistanceMm = distanceToMm(state.subjectDistanceRaw, state.unit);

  const result: DofResult = calculateDof({
    focalLengthMm: state.focalLengthMm,
    fstop,
    subjectDistanceMm,
    cocMm: format.cocMm,
  });

  useEffect(() => { persistState(state); }, [state]);

  function setFormat(id: string) {
    setState(s => ({ ...s, formatId: id }));
  }

  function setFocalLength(mm: number) {
    setState(s => ({ ...s, focalLengthMm: Math.max(1, mm) }));
  }

  function stepFstop(delta: 1 | -1) {
    setState(s => ({
      ...s,
      fstopIndex: Math.max(0, Math.min(fstopArray.length - 1, s.fstopIndex + delta)),
    }));
  }

  function setFstopByValue(value: number) {
    const idx = fstopArray.reduce((best, val, i) =>
      Math.abs(val - value) < Math.abs(fstopArray[best] - value) ? i : best, 0);
    setState(s => ({ ...s, fstopIndex: idx }));
  }

  function setFstopMode(mode: FstopMode) {
    const currentFstop = fstopArray[fstopIndex];
    const newArray = mode === 'full' ? FSTOPS_FULL : FSTOPS_THIRD;
    const nearestIndex = newArray.reduce((best, val, i) =>
      Math.abs(val - currentFstop) < Math.abs(newArray[best] - currentFstop) ? i : best, 0);
    setState(s => ({ ...s, fstopMode: mode, fstopIndex: nearestIndex }));
  }

  function setSubjectDistance(raw: number) {
    setState(s => ({ ...s, subjectDistanceRaw: Math.max(0.01, raw) }));
  }

  function toggleUnit() {
    setState(s => {
      const newUnit: DistanceUnit = s.unit === 'ft' ? 'm' : 'ft';
      const distMm = distanceToMm(s.subjectDistanceRaw, s.unit);
      const newRaw = mmToUnit(distMm, newUnit);
      return { ...s, unit: newUnit, subjectDistanceRaw: parseFloat(newRaw.toFixed(2)) };
    });
  }

  function setHyperfocalDistance() {
    const hfRaw = mmToUnit(result.hyperfocalMm, state.unit);
    setState(s => ({ ...s, subjectDistanceRaw: parseFloat(hfRaw.toFixed(2)) }));
  }

  function toggleDarkMode() {
    setState(s => ({ ...s, darkMode: !s.darkMode }));
  }

  return {
    state,
    format,
    fstop,
    fstopIndex,
    fstopArray,
    result,
    subjectDistanceMm,
    setFormat,
    setFocalLength,
    stepFstop,
    setFstopByValue,
    setFstopMode,
    setSubjectDistance,
    toggleUnit,
    setHyperfocalDistance,
    toggleDarkMode,
  };
}
