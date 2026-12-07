import { useEffect, useRef, useState } from "react";

const STEPS = [
  { k: "01", title: "It clips on. No pipe cutting.", body: "FlowVolt attaches to the outside of existing water pipes, so there is no need to cut them open." },
  { k: "02", title: "It notices patterns that don’t look right.", body: "It observes water-related signals and looks for persistent abnormal behaviour - such as unexpected flow after a valve is closed, or a sudden change that may point to a serious problem." },
  { k: "03", title: "It tells the team where to start.", body: "When it detects an unusual pattern, FlowVolt is designed to send a clear alert with the affected zone, supporting evidence, confidence level and recommended next action." },
];

const N = 6;
const SIZE = 420;
const tiles = Array.from({ length: N * N }, (_, i) => {
  const r = Math.floor(i / N), c = i % N;
  const a = Math.sin(i * 12.9898) * 43758.5453;
  const rnd = a - Math.floor(a);
  const b = Math.sin(i * 78.233) * 12543.123;
  const rnd2 = b - Math.floor(b);
  const cx = c - (N - 1) / 2, cy = r - (N - 1) / 2;
  return { r, c, vx: cx * 70 + (rnd - 0.5) * 160, vy: cy * 70 + (rnd2 - 0.5) * 160, rot: (rnd - 0.5) * 90, delay: rnd2 * 0.25 };
});

function Placeholder({ view }: { view: number }) {
  return (
    <svg viewBox="0 0 420 420" width={SIZE} height={SIZE} className="block">
      <defs>
        <pattern id={`g${view}`} width="21" height="21" patternUnits="userSpaceOnUse">
          <path d="M21 0H0V21" fill="none" stroke="var(--border)" />
        </pattern>
        <linearGradient id={`p${view}`} x1="0" x2="1">
          <stop offset="0" stopColor="var(--primary)" stopOpacity=".15" />
          <stop offset=".5" stopColor="var(--primary)" stopOpacity=".55" />
          <stop offset="1" stopColor="var(--primary)" stopOpacity=".15" />
        </linearGradient>
      </defs>
      <rect width="420" height="420" fill="var(--background)" stroke="var(--ink)" />
      <rect width="420" height="420" fill={`url(#g${view})`} />
      <rect x="0" y="180" width="420" height="60" fill={`url(#p${view})`} />
      <rect x="140" y="150" width="140" height="120" rx="10" fill="var(--ink)" stroke="var(--ink)" strokeWidth="1.5" />
      <circle cx="210" cy="210" r="22" fill="none" stroke="var(--primary)" strokeDasharray="4 4" />
      <circle cx="210" cy="210" r="4" fill="var(--primary)" />
      <path d="M160 168h30M230 252h30" stroke="var(--primary)" strokeOpacity=".6" />
      <text x="20" y="34" fill="var(--primary)" fontFamily="JetBrains Mono" fontSize="11" letterSpacing="2">FLOWVOLT // VIEW {`0${view + 1}`}</text>
      <text x="20" y="400" fill="var(--muted-foreground)" fontFamily="JetBrains Mono" fontSize="10" letterSpacing="2">PRODUCT IMAGE - COMING SOON</text>
      <text x="400" y="400" textAnchor="end" fill="var(--muted-foreground)" fontFamily="JetBrains Mono" fontSize="10">420×420</text>
    </svg>
  );
}

/** Sticky scroll sequence: the product image breaks apart and reassembles between steps. */
export function ProductAssemble() {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      setP(Math.min(1, Math.max(0, -rect.top / total)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  const seg = p * STEPS.length;
  const idx = Math.min(STEPS.length - 1, Math.floor(seg));
  const local = seg - idx; // 0..1 within step
  // assembled through the middle of each step, scattered near transitions
  const edge = (x: number) => Math.max(0, Math.min(1, x));
  const scatterIn = idx === 0 ? 0 : edge(1 - local / 0.3);
  const scatterOut = idx === STEPS.length - 1 ? 0 : edge((local - 0.7) / 0.3);
  const scatter = Math.max(scatterIn, scatterOut);
  const ts = SIZE / N;

  return (
    <div ref={ref} className="relative" style={{ height: `${STEPS.length * 110}vh` }}>
      <div className="sticky top-0 flex h-screen items-center">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 md:grid-cols-[1fr_auto]">
          <div className="relative min-h-[380px]">
            {STEPS.map((s, i) => (
              <div
                key={s.k}
                className="absolute inset-0 transition-all duration-300"
                style={{ opacity: i === idx ? 1 - scatter * 0.9 : 0, transform: `translateY(${i === idx ? scatter * 16 : i < idx ? -24 : 24}px)` }}
                aria-hidden={i !== idx}
              >
                <p className="font-display text-8xl font-medium tracking-[-0.05em] text-primary">{s.k}<span className="text-2xl text-muted-foreground"> / 03</span></p>
                <h3 className="mt-4 font-display text-3xl font-medium tracking-[-0.03em] md:text-5xl">{s.title}</h3>
                <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            ))}
            <div className="absolute -bottom-6 left-0 flex gap-2">
              {STEPS.map((s, i) => (
                <span key={s.k} className={`h-px w-10 transition-colors ${i === idx ? "bg-primary" : "bg-line"}`} />
              ))}
            </div>
          </div>

          <div className="relative mx-auto origin-center scale-[0.72] sm:scale-90 lg:scale-100" style={{ width: SIZE, height: SIZE }}>
            <div className="hud absolute -inset-4 bg-transparent" style={{ opacity: 1 - scatter }} />
            {tiles.map((t, i) => {
              const s = edge((scatter - t.delay) / (1 - t.delay)) ;
              const e = s * s * (3 - 2 * s);
              return (
                <div
                  key={i}
                  className="absolute overflow-hidden"
                  style={{
                    width: ts, height: ts, left: t.c * ts, top: t.r * ts,
                    transform: `translate(${t.vx * e}px, ${t.vy * e}px) rotate(${t.rot * e}deg) scale(${1 - e * 0.35})`,
                    opacity: 1 - e * 0.85,
                    outline: e > 0.02 ? "1px solid var(--line)" : "none",
                  }}
                >
                  <div style={{ position: "absolute", left: -t.c * ts, top: -t.r * ts }}>
                    <Placeholder view={idx} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
