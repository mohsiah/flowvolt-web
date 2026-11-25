/** Annotated pipe + clamp diagram (illustrative). */
export function HeroSchematic() {
  return (
    <div className="relative aspect-[4/3] w-full">
      <svg viewBox="0 0 600 450" className="absolute inset-0 h-full w-full" fill="none">
        <g stroke="var(--ink)" strokeWidth="1.2">
          <path d="M0 230H600M0 270H600" />
          <path d="M0 238H600M0 262H600" strokeOpacity=".25" strokeDasharray="2 6" />
        </g>
        {/* flow particles */}
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} r="2.5" cy="250" fill="var(--primary)">
            <animate attributeName="cx" from="-20" to="620" dur="3.6s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
          </circle>
        ))}
        {/* clamp */}
        <g>
          <rect x="250" y="196" width="100" height="108" rx="6" fill="var(--background)" stroke="var(--ink)" strokeWidth="1.5" />
          <rect x="262" y="208" width="76" height="22" fill="var(--ink)" />
          <circle cx="300" cy="275" r="8" stroke="var(--primary)" strokeWidth="1.5" />
          <circle cx="300" cy="275" r="2.5" fill="var(--primary)">
            <animate attributeName="opacity" values="1;.2;1" dur="1.4s" repeatCount="indefinite" />
          </circle>
          <circle cx="300" cy="250" r="90" stroke="var(--primary)" strokeOpacity=".35" strokeDasharray="3 5">
            <animateTransform attributeName="transform" type="rotate" from="0 300 250" to="360 300 250" dur="30s" repeatCount="indefinite" />
          </circle>
        </g>
        {/* leader lines */}
        <g stroke="var(--ink)" strokeWidth="1">
          <path d="M262 208L170 90H40" /><circle cx="262" cy="208" r="3" fill="var(--ink)" />
          <path d="M120 250V350H40" strokeDasharray="3 3" /><circle cx="120" cy="250" r="3" fill="var(--ink)" />
        </g>
      </svg>
      <div className="absolute top-[6%] left-[4%] w-[34%] border border-ink bg-background p-2 font-mono text-[10px] leading-snug uppercase">
        <div className="flex justify-between bg-ink px-1 text-background"><span>FV-01</span><span>CLAMP</span></div>
        <p className="mt-1">Non-invasive<br />external mount</p>
      </div>
      <div className="absolute bottom-[14%] left-[4%] font-mono text-[10px] uppercase text-muted-foreground">Ø 32mm · Riser 02</div>
    </div>
  );
}
