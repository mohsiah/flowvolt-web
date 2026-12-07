/** A static, illustrative explanation of where non-revenue water sits in a supply system. */
export function WaterPathDiagram() {
  return (
    <figure className="overflow-hidden rounded-3xl border border-border bg-card/80 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-4">
        <span className="label-mono">System sketch / 01</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Illustrative · not live data</span>
      </div>

      <div className="relative min-h-[370px] px-4 py-8 sm:min-h-[300px]">
        <svg viewBox="0 0 800 250" className="mt-24 h-[190px] w-full sm:mt-0 sm:h-[230px]" fill="none" aria-hidden="true">
          <defs>
            <marker id="water-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 0L10 5L0 10Z" fill="var(--primary)" />
            </marker>
            <marker id="loss-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 0L10 5L0 10Z" fill="var(--signal)" />
            </marker>
          </defs>

          <path d="M76 94H724" stroke="var(--ink)" strokeOpacity=".14" strokeWidth="20" strokeLinecap="round" />
          <path d="M76 94H724" stroke="var(--primary)" strokeWidth="2" markerEnd="url(#water-arrow)" />
          <path d="M76 82V106M174 86V102M274 86V102M524 86V102M624 86V102" stroke="var(--ink)" strokeOpacity=".5" />
          <circle cx="400" cy="94" r="12" fill="var(--card)" stroke="var(--primary)" strokeWidth="2" />
          <circle cx="400" cy="94" r="3" fill="var(--primary)" />

          <path d="M400 106V202H592" stroke="var(--signal)" strokeWidth="2" strokeDasharray="5 7" markerEnd="url(#loss-arrow)" />
          <path d="M376 202H360M440 202H424" stroke="var(--signal)" strokeOpacity=".45" />
          <circle cx="76" cy="94" r="7" fill="var(--primary)" />
          <circle cx="724" cy="94" r="7" fill="var(--card)" stroke="var(--primary)" strokeWidth="2" />
        </svg>

        <div className="absolute left-[6%] top-5 max-w-[32%]">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary">01 / Input</span>
          <p className="mt-1 text-sm font-medium sm:text-base">Water enters the system</p>
        </div>
        <div className="absolute right-[5%] top-5 max-w-[34%] text-right">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary">02 / Value</span>
          <p className="mt-1 text-sm font-medium sm:text-base">Water reaches customers</p>
        </div>
        <div className="absolute bottom-3 left-[49%] max-w-[43%] sm:left-[52%]">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-signal">03 / NRW</span>
          <p className="mt-1 text-sm font-medium sm:text-base">Lost, unbilled or unaccounted for</p>
        </div>
      </div>

      <figcaption className="border-t border-border px-6 py-4 text-sm leading-relaxed text-muted-foreground">
        Non-revenue water is not one single kind of loss. It is the gap between water supplied and water that creates value for the customer.
      </figcaption>
    </figure>
  );
}
