import { CINE_FORMATS, STILLS_FORMATS, type FilmFormat, type FormatCategory } from '../engine/formats';
import { useState } from 'react';

interface Props {
  selectedId: string;
  format: FilmFormat;
  onSelect: (id: string) => void;
  onLensPreset: (mm: number) => void;
  focalLengthMm: number;
}

function formatNameLines(name: string): string[] {
  switch (name) {
    case 'Regular 8mm':
      return ['Regular 8mm'];
    case 'Super 8':
      return ['Super 8'];
    case '16mm':
      return ['16mm'];
    case 'Super 16':
      return ['Super 16'];
    case '35mm Academy':
      return ['35mm', 'Academy'];
    case '35mm Anamorphic':
      return ['35mm', 'Anamorphic'];
    case 'Super 35':
      return ['Super 35'];
    case '65mm / IMAX':
      return ['65mm /', 'IMAX'];
    default:
      return [name];
  }
}

function formatNameClass(lines: string[]): string {
  if (lines.length >= 2) return 'text-[13px]';
  if (lines[0]?.length >= 10) return 'text-[13px]';
  return 'text-[15px]';
}

export function FormatSelector({ selectedId, format, onSelect, onLensPreset, focalLengthMm }: Props) {
  const [tab, setTab] = useState<FormatCategory>(format.category);
  const formats = tab === 'cine' ? CINE_FORMATS : STILLS_FORMATS;

  function handleTabChange(cat: FormatCategory) {
    setTab(cat);
    if ((cat === 'cine' && !CINE_FORMATS.find((f) => f.id === selectedId)) ||
        (cat === 'stills' && !STILLS_FORMATS.find((f) => f.id === selectedId))) {
      onSelect(cat === 'cine' ? CINE_FORMATS[0].id : STILLS_FORMATS[0].id);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-5 border-b border-[var(--border-light)] pb-5">
        <div className="space-y-2">
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Film Stock Registry
          </div>
          <div className="inline-flex rounded-[999px] border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
            {(['cine', 'stills'] as FormatCategory[]).map((cat) => (
              <button
                key={cat}
                onClick={() => handleTabChange(cat)}
                className={`min-w-[88px] rounded-[999px] px-6 py-3 text-[12px] font-bold uppercase tracking-[0.1em] transition-all ${
                  tab === cat
                    ? 'bg-[var(--accent)] text-white shadow-[var(--glow-strong)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--accent)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid min-w-[260px] grid-cols-2 gap-px overflow-hidden rounded-[18px] border border-[var(--border)] bg-[var(--border)] text-[10px] uppercase tracking-[0.08em]">
          <div className="bg-[var(--surface)] px-4 py-3 text-[var(--text-muted)]">Circle of confusion</div>
          <div className="bg-[var(--surface-elevated)] px-4 py-3 text-right font-bold text-[var(--text-primary)]">
            {format.cocMm} mm
          </div>
          <div className="bg-[var(--surface)] px-4 py-3 text-[var(--text-muted)]">Gate size</div>
          <div className="bg-[var(--surface-elevated)] px-4 py-3 text-right font-bold text-[var(--text-primary)]">
            {format.gateWidth} x {format.gateHeight} mm
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_290px] gap-5">
        <div>
          <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Format
          </div>
          <div className={`grid gap-3 ${tab === 'cine' ? 'grid-cols-3' : 'grid-cols-4'}`}>
            {formats.map((f) => {
              const lines = formatNameLines(f.name);
              const titleClassName = formatNameClass(lines);

              return (
                <button
                  key={f.id}
                  onClick={() => onSelect(f.id)}
                  className={`min-h-[92px] overflow-hidden border px-4 py-4 text-left transition-all ${
                    f.id === selectedId
                      ? 'bg-[linear-gradient(180deg,rgba(0,123,255,0.14),rgba(0,123,255,0.03))] text-[var(--text-primary)] border-[var(--accent)] shadow-[var(--glow-soft)]'
                      : 'bg-[var(--surface)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <div className="flex h-full flex-col justify-between">
                    <div className="min-h-[36px]">
                      {lines.map((line, index) => (
                        <div
                          key={`${f.id}-${line}-${index}`}
                          className={`${index > 0 ? 'mt-1' : ''} ${titleClassName} font-bold leading-[0.96] tracking-[0.01em]`}
                        >
                          {line}
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 text-[9px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                      {tab === 'cine' ? 'Cine Format' : 'Still Format'}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-[20px] border border-[var(--border)] bg-[var(--surface)] px-4 py-4">
          <div className="mb-4 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Common Lenses
          </div>
          <div className="grid grid-cols-2 gap-3">
            {format.commonLenses.map((lens) => (
              <button
                key={lens}
                onClick={() => onLensPreset(lens)}
                className={`border px-4 py-4 text-center transition-all ${
                  lens === focalLengthMm
                    ? 'bg-[var(--accent)] text-white border-[var(--accent)] shadow-[var(--glow-strong)]'
                    : 'bg-[var(--surface-elevated)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--surface-soft)] hover:text-[var(--accent)]'
                }`}
              >
                <div className="text-[18px] font-bold leading-none">{lens}</div>
                <div className="mt-2 text-[9px] uppercase tracking-[0.12em]">mm</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
