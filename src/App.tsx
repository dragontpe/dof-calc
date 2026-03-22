import { useDof } from './hooks/useDof';
import { FormatSelector } from './components/FormatSelector';
import { InputControls } from './components/InputControls';
import { DofResult } from './components/DofResult';
import { DofScale } from './components/DofScale';

function App() {
  const dof = useDof();

  return (
    <div className={dof.state.darkMode ? 'dark' : ''}>
      <div className="h-screen bg-[var(--bg)] text-[var(--text-primary)] overflow-hidden select-none">
        <div className="flex h-screen flex-col app-shell px-6 pb-6 pt-5">
          <header className="hero-panel grid grid-cols-[1fr_auto] items-start gap-6 px-6 py-5">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                <span className="h-2 w-2 bg-[var(--accent)] shadow-[0_0_12px_rgba(0,123,255,0.45)]" />
                Precision Focus Instrument
              </div>
              <div className="flex items-end gap-5">
                <div>
                  <h1 className="text-[42px] font-bold uppercase tracking-[0.08em] leading-none text-[var(--text-primary)]">
                    DoF Calc
                  </h1>
                  <p className="mt-2 text-[13px] uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                    Fast depth of field calculations for cine and still formats
                  </p>
                </div>
                <div className="mb-1 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                  <span className="text-[var(--accent)]">16</span> film formats
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-right">
                <div className="text-[9px] font-bold uppercase tracking-[0.1em] text-[var(--text-muted)]">View Mode</div>
                <div className="mt-1 text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--accent)]">
                  {dof.state.darkMode ? 'Night' : 'Day'}
                </div>
              </div>
              <button
                onClick={dof.toggleDarkMode}
                className="instrument-button px-4 py-3 text-[10px] font-bold uppercase tracking-[0.1em]"
              >
                {dof.state.darkMode ? 'Light View' : 'Dark View'}
              </button>
            </div>
          </header>

          <main className="grid flex-1 grid-cols-[minmax(0,1.16fr)_minmax(420px,0.9fr)] gap-6 py-6 content-start">
            <section className="flex min-h-0 flex-col gap-6">
              <div className="app-panel px-5 py-5">
                <FormatSelector
                  selectedId={dof.state.formatId}
                  format={dof.format}
                  onSelect={dof.setFormat}
                  onLensPreset={dof.setFocalLength}
                  focalLengthMm={dof.state.focalLengthMm}
                />
              </div>

              <div className="app-panel flex-1 px-5 py-5">
                <InputControls
                  focalLength={dof.state.focalLengthMm}
                  fstop={dof.fstop}
                  fstopMode={dof.state.fstopMode}
                  subjectDistance={dof.state.subjectDistanceRaw}
                  unit={dof.state.unit}
                  onFocalLengthChange={dof.setFocalLength}
                  onFstopStep={dof.stepFstop}
                  onFstopModeChange={dof.setFstopMode}
                  onDistanceChange={dof.setSubjectDistance}
                  onUnitToggle={dof.toggleUnit}
                  onSetHyperfocal={dof.setHyperfocalDistance}
                />
              </div>
            </section>

            <section className="flex min-h-0 flex-col gap-6">
              <div className="app-panel flex-1 px-5 py-5">
                <div className="mb-5 flex items-center justify-between border-b border-[var(--border-light)] pb-4">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                      Focus Envelope
                    </div>
                    <div className="mt-1 text-[11px] uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                      Real-time depth visualization
                    </div>
                  </div>
                  <div className="border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-3 text-right">
                    <div className="text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">Format</div>
                    <div className="mt-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--text-primary)]">
                      {dof.format.name}
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col gap-5">
                  <DofScale
                    result={dof.result}
                    subjectMm={dof.subjectDistanceMm}
                    unit={dof.state.unit}
                  />
                  <DofResult
                    result={dof.result}
                    unit={dof.state.unit}
                  />
                </div>
              </div>
            </section>
          </main>

          <footer className="mt-1 flex items-center justify-between border-t border-[var(--border)] px-1 pt-4">
            <span className="text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Inspired by Rocket Science Laboratories, 1993
            </span>
            <span className="text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              Cine and stills depth of field calculator
            </span>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;
