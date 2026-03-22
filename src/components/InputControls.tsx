import type { DistanceUnit } from '../engine/dofEngine';
import type { FstopMode } from '../hooks/useDof';

interface Props {
  focalLength: number;
  fstop: number;
  fstopMode: FstopMode;
  subjectDistance: number;
  unit: DistanceUnit;
  onFocalLengthChange: (mm: number) => void;
  onFstopStep: (delta: 1 | -1) => void;
  onFstopModeChange: (mode: FstopMode) => void;
  onDistanceChange: (raw: number) => void;
  onUnitToggle: () => void;
  onSetHyperfocal: () => void;
}

function formatFstop(f: number): string {
  return `f/${f % 1 === 0 ? f.toFixed(0) : f}`;
}

export function InputControls({
  focalLength, fstop, fstopMode, subjectDistance, unit,
  onFocalLengthChange, onFstopStep, onFstopModeChange,
  onDistanceChange, onUnitToggle, onSetHyperfocal,
}: Props) {
  const fieldClassName =
    'w-full rounded-[20px] border border-[var(--border)] bg-[var(--surface-elevated)] px-5 py-5 transition-all focus-within:border-[var(--accent)] focus-within:shadow-[var(--glow-soft)]';

  return (
    <div className="flex h-full flex-col space-y-5">
      <div className="flex items-center justify-between border-b border-[var(--border-light)] pb-5">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Lens Controls
          </div>
          <div className="mt-1 text-[11px] uppercase tracking-[0.08em] text-[var(--text-secondary)]">
            Live input for focus and aperture
          </div>
        </div>
        <button
          onClick={onSetHyperfocal}
          className="instrument-button px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.12em]"
        >
          Load Hyperfocal
        </button>
      </div>

      <div className="grid flex-1 grid-cols-[minmax(0,0.92fr)_minmax(0,1.1fr)_minmax(0,0.9fr)] gap-5">
        <div className={fieldClassName}>
          <label className="mb-3 block text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Focal Length
          </label>
          <input
            type="number"
            value={focalLength}
            onChange={(e) => onFocalLengthChange(parseFloat(e.target.value) || 1)}
            min={1}
            max={2000}
            className="w-full bg-transparent text-[46px] font-bold leading-none text-[var(--text-primary)] outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />
          <div className="mt-5 border-t border-[var(--border-light)] pt-4 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
            Millimeters
          </div>
        </div>

        <div className={`${fieldClassName} space-y-4`}>
          <label className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Aperture
          </label>
          <div className="flex items-center overflow-hidden rounded-[16px] border border-[var(--border)] bg-[var(--surface)]">
            <button
              onClick={() => onFstopStep(-1)}
              className="instrument-button border-r border-[var(--border)] px-5 py-6 text-lg text-[var(--text-primary)]"
            >
              -
            </button>
            <span className="flex-1 px-4 text-center text-[56px] font-bold leading-none tracking-[0.02em] text-[var(--text-primary)]">
              {formatFstop(fstop)}
            </span>
            <button
              onClick={() => onFstopStep(1)}
              className="instrument-button border-l border-[var(--border)] px-5 py-6 text-lg text-[var(--text-primary)]"
            >
              +
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {(['full', 'third'] as FstopMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => onFstopModeChange(mode)}
                className={`border px-3 py-3 text-[10px] font-bold uppercase tracking-[0.12em] transition-all ${
                  fstopMode === mode
                    ? 'bg-[var(--accent)] text-white border-[var(--accent)] shadow-[var(--glow-strong)]'
                    : 'bg-[var(--surface)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--surface-soft)] hover:text-[var(--accent)]'
                }`}
              >
                {mode === 'full' ? 'Full Stops' : '1/3 Stops'}
              </button>
            ))}
          </div>
        </div>

        <div className={`${fieldClassName} space-y-4`}>
          <div className="flex items-start justify-between gap-3">
            <label className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Subject Distance
            </label>
            <button
              onClick={onUnitToggle}
              className="instrument-button min-w-[64px] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.12em]"
            >
              {unit}
            </button>
          </div>
          <input
            type="number"
            value={subjectDistance}
            onChange={(e) => onDistanceChange(parseFloat(e.target.value) || 0.01)}
            min={0.01}
            step={0.1}
            className="w-full bg-transparent text-[46px] font-bold leading-none text-[var(--text-primary)] outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />
          <div className="mt-auto border-t border-[var(--border-light)] pt-4 text-[10px] uppercase tracking-[0.1em] text-[var(--text-secondary)]">
            Toggle between meters and feet
          </div>
        </div>
      </div>
    </div>
  );
}
