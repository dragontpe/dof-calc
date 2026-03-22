import type { DofResult as DofResultType, DistanceUnit } from '../engine/dofEngine';
import { formatDistance } from '../engine/dofEngine';

interface Props {
  result: DofResultType;
  unit: DistanceUnit;
}

export function DofResult({ result, unit }: Props) {
  if (!result.isValid) {
    return (
      <div className="border border-[var(--border)] bg-[var(--surface)] py-6 text-center">
        <span className="text-sm text-[var(--text-muted)]">Enter valid parameters</span>
      </div>
    );
  }

  const decimals = (() => {
    const hfUnit = result.hyperfocalMm / (unit === 'ft' ? 304.8 : 1000);
    return hfUnit > 100 ? 1 : 2;
  })();
  const unitLabel = unit === 'ft' ? 'ft' : 'm';

  return (
    <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)]">
      <div className="grid grid-cols-3 gap-px overflow-hidden rounded-t-[20px] bg-[var(--border)]">
        {[
          { label: 'Near', value: formatDistance(result.nearLimitMm, unit, decimals) },
          { label: 'Depth of Field', value: result.totalDofMm === null ? '\u221E' : formatDistance(result.totalDofMm, unit, decimals), accent: true },
          { label: 'Far', value: formatDistance(result.farLimitMm, unit, decimals) },
        ].map(({ label, value, accent }) => (
          <div key={label} className="bg-[linear-gradient(180deg,var(--surface-elevated),var(--surface-soft))] px-5 py-6 text-center">
            <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--text-muted)]">{label}</div>
            <div className={`flex items-baseline justify-center gap-2 ${accent ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'}`}>
              <span className="text-[56px] font-bold tracking-[-0.05em]">{value.replace(/\s?(m|ft)$/, '')}</span>
              {value !== '\u221E' ? (
                <span className="text-[22px] font-bold uppercase tracking-[0.04em] opacity-90">{unitLabel}</span>
              ) : null}
            </div>
            <div className="mt-2 h-[1px] bg-[var(--border-light)] opacity-60" />
            <div className="mt-2 text-[10px] uppercase tracking-[0.08em] text-[var(--text-muted)]">Calculated</div>
          </div>
        ))}
      </div>

      <div className="mt-px grid grid-cols-[160px_1fr] items-center gap-px overflow-hidden rounded-b-[20px] bg-[var(--border)]">
        <span className="bg-[var(--surface)] px-5 py-4 text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--text-muted)]">
          Hyperfocal
        </span>
        <span className="bg-[var(--surface-elevated)] px-5 py-4 text-right text-[28px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
          {formatDistance(result.hyperfocalMm, unit, decimals)}
        </span>
      </div>
    </div>
  );
}
