import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { RippleField } from "@/components/RippleField";
import { HudCursor } from "@/components/HudCursor";
import { HeroSchematic } from "@/components/HeroSchematic";
import { ProductAssemble } from "@/components/ProductAssemble";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "YOUVA FlowVolt — Early warning for building water networks" },
      { name: "description", content: "FlowVolt is a non-invasive water-network monitoring system that clips onto pipes and tells maintenance teams which zone to inspect first." },
      { property: "og:title", content: "YOUVA FlowVolt" },
      { property: "og:description", content: "Notice abnormal water before it becomes major damage." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  ["#why", "Why it matters"],
  ["#flowvolt", "FlowVolt"],
  ["#about", "About YOUVA"],
  ["#team", "Team"],
  ["#goal", "Final Goal"],
  ["#sources", "Sources"],
] as const;

const SOURCES = [
  ["World Bank: Performance-based contracts offer a pathway to efficient water management", "https://blogs.worldbank.org/en/ppps/performance-based-contracts-offer-a-pathway-to-efficient-water-m"],
  ["World Bank: Contracting tools for non-revenue water reduction", "https://ppp.worldbank.org/water-and-sanitation/contracting-tools-non-revenue-water-reduction"],
  ["World Bank: De-energizing water in Europe and Central Asia", "https://documents1.worldbank.org/curated/en/099121125174518076/pdf/P180278-aae03e2e-cc19-4dae-a9cf-1660560ecf49.pdf"],
  ["World Bank: Continental Drying, a threat to our common future", "https://www.worldbank.org/en/publication/continental-drying-a-threat-to-our-common-future"],
] as const;

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setIn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setIn(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} data-in={inView} className={`reveal ${className}`}>{children}</div>;
}

function SectionHead({ id, tag, title }: { id: string; tag: string; title: string }) {
  return (
    <Reveal className="grid gap-6 border-t border-ink pt-6 md:grid-cols-[180px_1fr]">
      <div className="font-mono text-[11px] uppercase tracking-[0.18em]">
        <span className="block font-display text-5xl font-medium tracking-tight text-primary">{id}</span>
        <span className="mt-2 block text-muted-foreground">{tag}</span>
      </div>
      <h2 className="max-w-4xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.03em] md:text-6xl">{title}</h2>
    </Reveal>
  );
}

function Ticker() {
  const items = ["Non-invasive", "Clip-on install", "Zone-level alerts", "Persistent-anomaly detection", "Built for managed buildings", "Evidence + confidence", "Student-led · YOUVA"];
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-ink bg-ink py-3 text-background">
      <div className="marquee flex w-max gap-10 font-mono text-xs uppercase tracking-[0.2em]">
        {row.map((t, i) => <span key={i} className="flex items-center gap-10">{t}<span className="text-primary">✦</span></span>)}
      </div>
    </div>
  );
}

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div aria-hidden className="bg-grid pointer-events-none fixed inset-0 -z-20" />
      <RippleField />
      <HudCursor />

      <header className="sticky top-0 z-30 border-b border-ink bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
          <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold tracking-[0.2em]"><span className="grid h-6 w-6 place-items-center bg-ink text-[10px] text-background">Y</span>YOUVA</a>
          <nav className="flex gap-1 overflow-x-auto whitespace-nowrap">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} className="px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-primary">{label}</a>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="mx-auto max-w-[1400px] px-6 pt-10">
        <div className="flex justify-between border-b border-ink pb-3 font-mono text-[11px] uppercase tracking-[0.18em]">
          <span>YOUVA / Project 01<span className="caret">_</span></span>
          <span className="hidden md:inline">Water-network monitoring</span>
          <span>Est. 2026</span>
        </div>
        <div className="grid items-center gap-10 py-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="font-display text-3xl font-medium leading-[1.05] tracking-[-0.03em] md:text-5xl">
              Notice abnormal water <span className="text-primary">before it becomes major damage.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              A non-invasive water-network monitoring system for apartment buildings, housing societies and managed properties. It clips on from the outside and tells your maintenance team which zone to inspect first.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#flowvolt" className="group inline-flex h-12 items-center gap-3 bg-ink px-6 font-mono text-xs uppercase tracking-[0.16em] text-background transition hover:bg-primary">How FlowVolt works <span className="transition group-hover:translate-x-1">→</span></a>
              <a href="#about" className="inline-flex h-12 items-center border border-ink px-6 font-mono text-xs uppercase tracking-[0.16em] transition hover:bg-ink hover:text-background">About YOUVA</a>
            </div>
          </div>
          <HeroSchematic />
        </div>
        <h1 className="flex items-end justify-between border-t border-ink pt-4 font-display text-[19vw] leading-[0.78] font-bold tracking-[-0.06em] lg:text-[16.5rem]">
          <span>Flow<span className="text-stroke">Volt</span></span>
        </h1>
        <p className="mt-4 pb-10 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">↳ Move your cursor — the water responds. Click to make a splash.</p>
      </section>
      <Ticker />

      {/* Why */}
      <section id="why" className="mx-auto max-w-6xl px-6 py-28">
        <SectionHead id="001" tag="Why it matters" title="Why this matters: non-revenue water" />
        <div className="mt-12 grid gap-10 md:grid-cols-[180px_1.2fr_1fr]"><div />
          <Reveal className="space-y-5 leading-relaxed text-muted-foreground">
            <p>One reason this work matters is non-revenue water, or NRW: water that enters a supply system but is lost, unbilled, or otherwise unaccounted for before it creates value for the customer. The World Bank reports that around 40% of water in urban water supply systems is lost as non-revenue water. Globally, this represents roughly US$14 billion in lost annual revenue for utilities.</p>
            <p>NRW is not only a financial problem. Water that leaks still requires treatment, pumping, and distribution. In the Europe and Central Asia region, the World Bank reports that water-service energy intensity increases by about 1.5–3% for every 1% of water lost as NRW. Reducing avoidable losses can therefore support water security, utility finances, service reliability, and energy efficiency at the same time.</p>
            <p>YOUVA is not claiming that FlowVolt can solve NRW on its own. Our contribution is more focused: FlowVolt is being developed to help managed buildings notice abnormal water behaviour earlier, identify the zone that should be inspected, and give maintenance teams clearer evidence before a small problem becomes a major loss. Earlier information can support faster investigation, reduce unnecessary disruption, and help building operators manage water more responsibly.</p>
            <p>The wider water challenge is also growing. A 2025 World Bank report estimated that the world is losing 324 billion cubic metres of freshwater stored in land systems every year—enough to meet the annual needs of approximately 280 million people. This figure is broader than NRW and should not be presented as a FlowVolt-specific impact claim; it shows why better water management and practical monitoring deserve attention.</p>
          </Reveal>
          <div className="space-y-4">
            {[
              ["~40%", "of water in urban water supply systems is lost as non-revenue water.", "World Bank, 2024", SOURCES[0][1]],
              ["US$14B", "lost in annual revenue by utilities, globally.", "World Bank, NRW tools", SOURCES[1][1]],
              ["1.5–3%", "more energy per unit of water for every 1% lost as NRW, in Europe and Central Asia.", "World Bank, 2025", SOURCES[2][1]],
            ].map(([n, t, src, href], i) => (
              <Reveal key={n}>
                <div className="border border-ink bg-background p-6 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_var(--ink)]">
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-5xl font-semibold text-primary">{n}</span>
                    <span className="font-mono text-[10px] text-muted-foreground">0{i + 1}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed">{t}</p>
                  <a href={href} target="_blank" rel="noreferrer" className="mt-3 inline-block font-mono text-[11px] uppercase tracking-widest text-muted-foreground hover:text-primary">↗ {src}</a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FlowVolt */}
      <section id="flowvolt" className="pt-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHead id="002" tag="FlowVolt" title="Early warning for the water inside your building." />
          <Reveal>
            <p className="mt-8 max-w-2xl leading-relaxed text-muted-foreground">
              FlowVolt is YOUVA’s first project—a non-invasive water-network monitoring system designed for apartment buildings, housing societies, commercial buildings, and managed properties. <a href="#how" className="text-primary underline-offset-4 hover:underline">Read more about FlowVolt and how it works.</a>
            </p>
          </Reveal>
        </div>
        <div id="how"><ProductAssemble /></div>
        <div className="mx-auto grid max-w-6xl gap-8 px-6 pb-28 md:grid-cols-2">
          <Reveal className="border border-ink bg-background p-8">
            <h3 className="font-display text-2xl font-semibold">Why we are building FlowVolt</h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">Hidden leaks can remain unnoticed until they cause high water bills, dampness, property damage, pressure problems, or expensive emergency repairs. Existing monitoring solutions can be costly, difficult to install, designed for individual homes, or dependent on specialist equipment.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">FlowVolt is being developed as a practical alternative for multi-zone buildings: an external, low-disruption monitoring system that can be installed across several pipe sections and used by ordinary building maintenance teams.</p>
          </Reveal>
          <Reveal className="border border-dashed border-ink bg-background/70 p-8">
            <span className="label-mono text-destructive">! What FlowVolt does not do</span>
            <p className="mt-4 leading-relaxed">FlowVolt is not intended to replace a professional inspection or claim an exact leak location. Its purpose is to provide an early warning and help maintenance teams know where to begin investigating.</p>
            <ul className="mt-6 space-y-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {["No exact leak location", "Not a replacement for inspection", "Not an NRW fix on its own"].map((x) => (
                <li key={x} className="flex gap-3"><span className="text-destructive">×</span>{x}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-28">
        <SectionHead id="003" tag="About YOUVA" title="Practical solutions for smarter, more sustainable buildings." />
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <Reveal className="space-y-5 leading-relaxed text-muted-foreground">
            <p className="text-foreground">YOUVA is an emerging technology company developing practical solutions for smarter, more sustainable buildings.</p>
            <p>Our strength lies in connecting dots that others may not see, revealing underlying patterns and possibilities. We believe in playing to win—with integrity and dignity. While a scoreline does not define a person’s absolute value, victory still matters: it reflects preparation, teamwork, discipline, and the courage to pursue excellence. We want young people to embrace this mindset by competing wholeheartedly, respecting others, and measuring success not only by the outcome, but also by how they achieve it.</p>
          </Reveal>
          <Reveal className="space-y-5 leading-relaxed text-muted-foreground">
            <p className="font-display text-5xl font-bold tracking-[-0.04em] text-primary">LETSSSSS GOOOOO with us.</p>
            <p>No one is born with a guide; everything has a first time. We can help you try your first time, or even your second or third. Only passion, aptitude, and persistent commitment matter here.</p>
            <p>YOUVA’s first project focuses on water monitoring. By helping buildings notice abnormal water behaviour before it becomes major damage, we aim to reduce water loss, emergency repair effort, and unnecessary disruption.</p>
          </Reveal>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="mx-auto max-w-6xl px-6 py-28">
        <SectionHead id="004" tag="Team YOUVA" title="A student-led team solving practical problems." />
        <div className="mt-12 grid gap-px border border-ink bg-ink md:grid-cols-2">
          {[
            "Team YOUVA is a student-led innovation team focused on solving practical problems through technology, research, and thoughtful design. In the future, it will expand into economics, STEM, and entrepreneurship, becoming a launchpad for millions of dreams.",
            "We believe that the best ideas are not always the most complicated. They are the ones that understand a real problem, use evidence carefully, and create solutions that people can actually use.",
            "Our goal is not only to make a difference, but to build something sustainable enough to reach the people who need it. Even the strongest idea has limited value if it cannot attract a paying client or create a viable path forward. That is what we train ourselves for: turning meaningful ideas into solutions that people trust, use, and are willing to support.",
            "As a team, we combine curiosity, engineering, research, creativity, and persistence. We are learning by building, testing, questioning our assumptions, and improving our ideas step by step.",
          ].map((t, i) => (
            <Reveal key={i} className="bg-background p-8 transition hover:bg-accent">
              <span className="font-mono text-[11px] text-primary">0{i + 1}</span>
              <p className="mt-3 leading-relaxed text-muted-foreground">{t}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Goal */}
      <section id="goal" className="mx-auto max-w-6xl px-6 py-28">
        <Reveal className="bg-ink p-10 text-background md:p-16">
          <span className="label-mono text-background/60">// Final Goal</span>
          <p className="mt-6 font-display text-2xl font-medium leading-snug md:text-4xl">Our final goal is to make practical innovation reachable: to build sustainable technology that helps people protect essential resources, improves the way buildings are managed, and gives young people a launchpad for turning meaningful ideas into real ventures.</p>
          <p className="mt-8 max-w-2xl leading-relaxed text-background/70">FlowVolt is our first step toward that goal. Through YOUVA, we are building technology that is practical enough to use, intelligent enough to help, and honest enough to earn trust.</p>
        </Reveal>
      </section>

      {/* Sources */}
      <section id="sources" className="mx-auto max-w-6xl px-6 py-28">
        <SectionHead id="005" tag="Sources" title="Where the figures come from." />
        <ol className="mt-10 divide-y divide-ink border-y border-ink">
          {SOURCES.map(([label, href], i) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noreferrer" className="group flex items-center gap-6 py-5 transition-colors hover:text-primary">
                <span className="font-mono text-xs text-muted-foreground">[{i + 1}]</span>
                <span className="flex-1">{label}</span>
                <span className="font-mono text-xs opacity-50 transition group-hover:translate-x-1 group-hover:opacity-100">↗</span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      <footer className="border-t border-ink bg-background">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-8 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          <span>YOUVA · FlowVolt</span>
          <span>The illustrations on this page are examples, not live data.</span>
        </div>
      </footer>
    </div>
  );
}
