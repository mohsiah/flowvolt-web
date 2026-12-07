/** Illustrative building cutaway showing zoned monitoring without presenting live data. */
export function BuildingZonesDiagram() {
  return (
    <figure className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card/80 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-4">
        <span className="label-mono">Building sketch / 02</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Concept diagram</span>
      </div>

      <div className="grid flex-1 items-center gap-6 p-6 sm:grid-cols-[1fr_170px]">
        <svg viewBox="0 0 420 390" className="mx-auto h-auto w-full max-w-[390px]" fill="none" role="img" aria-labelledby="building-diagram-title">
          <title id="building-diagram-title">A building water network divided into three zones, with zone two highlighted for inspection.</title>

          <path d="M210 28V52" stroke="var(--primary)" strokeWidth="2" />
          <path d="M204 42L210 52L216 42" stroke="var(--primary)" strokeWidth="2" />
          <text x="228" y="40" fill="var(--muted-foreground)" fontFamily="JetBrains Mono" fontSize="10" letterSpacing="1.5">WATER IN</text>

          <rect x="62" y="58" width="296" height="284" fill="var(--background)" fillOpacity=".45" stroke="var(--ink)" strokeWidth="1.5" />
          <rect x="63" y="153" width="294" height="94" fill="var(--primary)" fillOpacity=".09" />
          <path d="M62 153H358M62 247H358" stroke="var(--ink)" strokeOpacity=".55" />
          <path d="M62 200H358M62 295H358" stroke="var(--ink)" strokeOpacity=".12" strokeDasharray="3 6" />

          <path d="M210 58V342" stroke="var(--ink)" strokeWidth="9" strokeOpacity=".16" />
          <path d="M210 58V342" stroke="var(--primary)" strokeWidth="2" />
          <path d="M92 105H324M92 200H324M92 295H324" stroke="var(--ink)" strokeWidth="7" strokeOpacity=".12" />
          <path d="M92 105H324M92 200H324M92 295H324" stroke="var(--primary)" strokeWidth="1.5" />

          {[105, 200, 295].map((y) => (
            <g key={y}>
              <rect x="198" y={y - 12} width="24" height="24" rx="4" fill="var(--card)" stroke="var(--ink)" />
              <circle cx="210" cy={y} r="3" fill="var(--primary)" />
              <path d="M198 200" stroke="none" />
            </g>
          ))}

          <path d="M222 200H372L392 180" stroke="var(--signal)" strokeWidth="1.5" strokeDasharray="4 5" />
          <circle cx="222" cy="200" r="4" fill="var(--signal)" />
          <path d="M381 171L392 180L381 189" stroke="var(--signal)" strokeWidth="1.5" />

          <text x="80" y="84" fill="var(--muted-foreground)" fontFamily="JetBrains Mono" fontSize="10" letterSpacing="1.5">ZONE 01</text>
          <text x="80" y="179" fill="var(--primary)" fontFamily="JetBrains Mono" fontSize="10" letterSpacing="1.5">ZONE 02</text>
          <text x="80" y="274" fill="var(--muted-foreground)" fontFamily="JetBrains Mono" fontSize="10" letterSpacing="1.5">ZONE 03</text>
          <text x="278" y="331" fill="var(--muted-foreground)" fontFamily="JetBrains Mono" fontSize="9" letterSpacing="1.2">MAIN RISER</text>
          <path d="M265 326H226" stroke="var(--muted-foreground)" strokeOpacity=".6" />
        </svg>

        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-signal">Zone 02 / Check first</span>
          <h3 className="mt-3 font-display text-2xl font-medium leading-tight tracking-[-0.025em]">One building. A clearer place to start.</h3>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            External sensors sit on accessible pipe sections across the network. When one zone behaves differently, the maintenance team gets a more useful place to begin.
          </p>
          <div className="mt-6 space-y-3 border-t border-border pt-5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
            <div className="flex items-center gap-3"><span className="h-3 w-3 rounded border border-ink bg-card" />External clamp</div>
            <div className="flex items-center gap-3"><span className="h-px w-4 bg-primary" />Pipe network</div>
            <div className="flex items-center gap-3"><span className="h-3 w-3 border border-dashed border-signal" />Zone to inspect</div>
          </div>
        </div>
      </div>
    </figure>
  );
}
