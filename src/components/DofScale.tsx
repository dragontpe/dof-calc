import type { DofResult as DofResultType, DistanceUnit } from '../engine/dofEngine';
import { mmToUnit } from '../engine/dofEngine';

interface Props {
  result: DofResultType;
  subjectMm: number;
  unit: DistanceUnit;
}

export function DofScale({ result, subjectMm, unit }: Props) {
  if (!result.isValid || result.nearLimitMm <= 0) {
    return (
      <div className="h-20 border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center">
        <span className="text-[10px] text-[var(--text-muted)]">&mdash;</span>
      </div>
    );
  }

  const near = result.nearLimitMm;
  const far = result.farLimitMm;
  const subject = subjectMm;

  const rangeMin = Math.max(near * 0.6, 1);
  const rangeMax = far === null ? subject * 5 : Math.min(far * 1.8, subject * 20);

  const logMin = Math.log(rangeMin);
  const logMax = Math.log(rangeMax);
  const logRange = logMax - logMin;

  function toPercent(mm: number): number {
    if (logRange <= 0) return 50;
    const pct = ((Math.log(Math.max(mm, rangeMin)) - logMin) / logRange) * 100;
    return Math.max(1, Math.min(99, pct));
  }

  const nearPct = toPercent(near);
  const subjectPct = toPercent(subject);
  const farPct = far === null ? 98 : toPercent(far);

  function fmtVal(mm: number): string {
    const v = mmToUnit(mm, unit);
    if (v >= 100) return v.toFixed(0);
    if (v >= 10) return v.toFixed(1);
    return v.toFixed(2);
  }

  const unitLabel = unit === 'ft' ? 'ft' : 'm';

  return (
    <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] px-5 py-5">
      <div className="mb-5 grid grid-cols-3 gap-px overflow-hidden rounded-[16px] border border-[var(--border)] bg-[var(--border)] text-center text-[10px] uppercase tracking-[0.1em]">
        <div className="bg-[var(--surface-elevated)] px-4 py-3 text-[var(--text-muted)]">
          Near
          <div className="mt-2 text-[22px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
            {fmtVal(near)} {unitLabel}
          </div>
        </div>
        <div className="bg-[var(--surface-elevated)] px-4 py-3 text-[var(--text-muted)]">
          Subject
          <div className="mt-2 text-[22px] font-bold tracking-[-0.02em] text-[var(--accent)]">
            {fmtVal(subject)} {unitLabel}
          </div>
        </div>
        <div className="bg-[var(--surface-elevated)] px-4 py-3 text-[var(--text-muted)]">
          Far
          <div className="mt-2 text-[22px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
            {far === null ? '\u221E' : `${fmtVal(far)} ${unitLabel}`}
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[18px] border border-[var(--border)] bg-[linear-gradient(180deg,var(--surface-elevated),var(--surface-soft))] px-6 py-8">
        <div className="absolute left-6 right-6 top-1/2 h-[1px] -translate-y-1/2 bg-[var(--border)]" />
        <div className="absolute left-6 right-6 top-1/2 h-5 -translate-y-1/2 bg-[linear-gradient(90deg,transparent,rgba(0,123,255,0.08),transparent)]" />

        <div
          className="absolute top-1/2 h-[6px] -translate-y-1/2 border border-[var(--accent)] bg-[var(--accent)]"
          style={{
            left: `calc(${nearPct}% - 1px)`,
            width: `${Math.max(farPct - nearPct, 1)}%`,
            boxShadow: 'var(--glow-strong)',
            background: far === null
              ? 'linear-gradient(90deg, var(--accent) 0%, rgba(0,123,255,0.18) 100%)'
              : 'var(--accent)',
          }}
        />

        <div className="relative h-28">
          <div className="absolute bottom-0 text-center" style={{ left: `${nearPct}%`, transform: 'translateX(-50%)' }}>
            <div className="mx-auto h-10 w-px bg-[var(--accent)] shadow-[var(--glow-soft)]" />
            <div className="mt-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--accent)]">Near</div>
          </div>

          <div className="absolute top-0 text-center" style={{ left: `${subjectPct}%`, transform: 'translateX(-50%)' }}>
            <div className="mx-auto mb-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--text-secondary)]">
              Subject
            </div>
            <div className="mx-auto h-4 w-4 border-2 border-[var(--text-primary)] bg-[var(--surface)] shadow-[var(--glow-soft)]" />
            <div className="mx-auto mt-3 h-10 w-px bg-[var(--text-primary)]" />
          </div>

          {far !== null ? (
            <div className="absolute bottom-0 text-center" style={{ left: `${farPct}%`, transform: 'translateX(-50%)' }}>
              <div className="mx-auto h-10 w-px bg-[var(--accent)] shadow-[var(--glow-soft)]" />
              <div className="mt-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--accent)]">Far</div>
            </div>
          ) : (
            <div className="absolute bottom-0 right-0 text-right">
              <div className="ml-auto h-10 w-px bg-[var(--accent)] shadow-[var(--glow-soft)]" />
              <div className="mt-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--accent)]">Infinite</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
