import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { HeroSchematic } from "@/components/HeroSchematic";
import { ProductAssemble } from "@/components/ProductAssemble";
import { OceanField } from "@/components/OceanField";
import { WaterPathDiagram } from "@/components/WaterPathDiagram";
import { BuildingZonesDiagram } from "@/components/BuildingZonesDiagram";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "YOUVA FlowVolt - Early warning for building water networks" },
      { name: "description", content: "FlowVolt clips onto existing pipes and helps maintenance teams notice unusual water behaviour earlier and know which zone to inspect first." },
      { property: "og:title", content: "YOUVA FlowVolt" },
      { property: "og:description", content: "Notice small changes in your building’s water before they become major damage." },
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

const THEME_KEY = "youva-theme";

/** Light / dark switch. Dark is the default; the choice is remembered. */
function ThemeToggle() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    setDark(localStorage.getItem(THEME_KEY) !== "light");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  }, [dark]);

  return (
    <button
      type="button"
      onClick={() => setDark((d) => !d)}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="shrink-0 rounded-full border border-ink px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-primary"
    >
      {dark ? "Dark" : "Light"}
    </button>
  );
}

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <OceanField />

      <header className="sticky top-0 z-30 border-b border-ink bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
          <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold tracking-[0.2em]"><span className="grid h-6 w-6 place-items-center bg-panel text-[10px] text-panel-foreground">Y</span>YOUVA</a>
          <nav className="flex gap-1 overflow-x-auto whitespace-nowrap">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} className="px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-primary">{label}</a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="mx-auto max-w-[1400px] px-6 pt-10">
        <div className="flex justify-between border-b border-ink pb-3 font-mono text-[11px] uppercase tracking-[0.18em]">
          <span>YOUVA / Project 01</span>
          <span className="hidden md:inline">Water-network monitoring</span>
          <span>Est. 2026</span>
        </div>
        <div className="grid items-center gap-10 py-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="font-display text-3xl font-medium leading-[1.05] tracking-[-0.03em] md:text-5xl">
              Notice small changes in your building’s water <span className="text-primary">before they become major damage.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              FlowVolt is a non-invasive monitoring system for apartment buildings, housing societies and managed properties. It clips onto existing pipes and helps your maintenance team know which zone to check first - without cutting into the plumbing.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#flowvolt" className="group inline-flex h-12 items-center gap-3 rounded-full bg-primary px-7 font-mono text-xs uppercase tracking-[0.16em] text-background transition hover:bg-ink">How FlowVolt works <span className="transition group-hover:translate-x-1">→</span></a>
              <a href="#about" className="inline-flex h-12 items-center rounded-full border border-ink px-7 font-mono text-xs uppercase tracking-[0.16em] transition hover:bg-ink hover:text-background">About YOUVA</a>
            </div>
          </div>
          <HeroSchematic />
        </div>
        <h1 className="flex items-end justify-between border-t border-ink pt-4 pb-10 font-display text-[19vw] leading-[0.78] font-bold tracking-[-0.06em] lg:text-[16.5rem]">
          <span>Flow<span className="text-stroke">Volt</span></span>
        </h1>
      </section>

      {/* Why */}
      <section id="why" className="mx-auto max-w-6xl px-6 py-28">
        <SectionHead id="001" tag="Why it matters" title="Water loss is often hidden. Its impact isn’t." />
        <Reveal className="mt-12"><WaterPathDiagram /></Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-[180px_1.2fr_1fr]"><div />
          <Reveal className="space-y-5 leading-relaxed text-muted-foreground">
            <p>Non-revenue water, or NRW, is water that enters a supply system but is lost, unbilled, or otherwise unaccounted for before it creates value for the customer. The World Bank reports that around 40% of water in urban water supply systems is lost as non-revenue water - roughly US$14 billion in lost annual revenue for utilities worldwide.</p>
            <p>And the cost goes beyond money. Leaked water still needs to be treated, pumped and distributed. In Europe and Central Asia, the World Bank reports that water-service energy intensity increases by about 1.5-3% for every 1% of water lost as NRW. Reducing avoidable losses can support water security, utility finances, reliable service and energy efficiency at the same time.</p>
            <p>FlowVolt cannot solve NRW on its own, and we won’t pretend it can. Our focus is narrower and practical: help managed buildings notice unusual water behaviour earlier, identify the zone to inspect, and give maintenance teams clearer evidence before a small problem becomes a major loss. Better information can lead to faster investigation, less unnecessary disruption and more responsible water management.</p>
            <p>The wider challenge is growing too. A 2025 World Bank report estimated that the world is losing 324 billion cubic metres of freshwater stored in land systems every year - enough to meet the annual needs of approximately 280 million people. This is broader than NRW and is not a FlowVolt-specific impact claim. It is a reminder that better water management and practical monitoring deserve attention.</p>
          </Reveal>
          <div className="space-y-4">
            {[
              ["~40%", "of water in urban water supply systems is lost as non-revenue water.", "World Bank, 2024", SOURCES[0][1]],
              ["US$14B", "lost in annual revenue by utilities, globally.", "World Bank, NRW tools", SOURCES[1][1]],
              ["1.5-3%", "more energy per unit of water for every 1% lost as NRW, in Europe and Central Asia.", "World Bank, 2025", SOURCES[2][1]],
            ].map(([n, t, src, href], i) => (
              <Reveal key={n}>
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-5xl font-semibold text-primary">{n}</span>
                    <span className="font-mono text-[10px] text-muted-foreground dark:text-primary">0{i + 1}</span>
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
          <SectionHead id="002" tag="FlowVolt" title="A clearer way to care for the water inside your building." />
          <Reveal>
            <p className="mt-8 max-w-2xl leading-relaxed text-muted-foreground">
              FlowVolt is YOUVA’s first project: a non-invasive way to keep an eye on water networks in apartment buildings, housing societies, commercial buildings and managed properties. It is designed to help the people responsible for a building catch problems earlier and respond with more confidence. <a href="#how" className="text-primary underline-offset-4 hover:underline">See how FlowVolt works.</a>
            </p>
          </Reveal>
        </div>
        <div id="how"><ProductAssemble /></div>
        <div className="mx-auto grid max-w-6xl gap-8 px-6 pb-28 lg:grid-cols-[1.08fr_1fr]">
          <Reveal className="h-full"><BuildingZonesDiagram /></Reveal>
          <div className="space-y-8">
            <Reveal className="rounded-2xl border border-border bg-card p-8 shadow-sm">
              <h3 className="font-display text-2xl font-semibold">Why we’re building FlowVolt</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">By the time a hidden leak shows up as a high bill, damp wall or pressure problem, the damage may already be done. But many existing monitoring systems are expensive, disruptive to install, built for single homes, or dependent on specialist equipment.</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">We’re building FlowVolt as a more practical option for buildings with multiple zones: an external system that can be fitted across different pipe sections and used by the maintenance teams who already know the building.</p>
            </Reveal>
            <Reveal className="rounded-2xl border border-dashed border-line bg-card/70 p-8">
              <span className="label-mono text-destructive">! What FlowVolt does not do</span>
              <p className="mt-4 leading-relaxed">FlowVolt is an early-warning tool, not a substitute for a professional inspection. It cannot promise an exact leak location. Its job is to help your team decide where to look first.</p>
              <ul className="mt-6 space-y-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                {["No exact leak location", "Not a replacement for inspection", "Not an NRW fix on its own"].map((x) => (
                  <li key={x} className="flex gap-3"><span className="text-destructive">×</span>{x}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-28">
        <SectionHead id="003" tag="About YOUVA" title="Useful technology, built with curiosity and care." />
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <Reveal className="space-y-5 leading-relaxed text-muted-foreground">
            <p className="text-foreground">YOUVA is an emerging technology company developing practical solutions for smarter, more sustainable buildings.</p>
            <p>We’re curious by nature. We like finding connections others might miss, then turning those connections into useful ideas. We believe in playing to win - with integrity and dignity. A scoreline doesn’t define anyone’s worth, but victory still matters: it reflects preparation, teamwork, discipline and the courage to pursue excellence. We want young people to compete wholeheartedly, respect others, and measure success not only by the outcome, but by how they achieve it.</p>
          </Reveal>
          <Reveal className="space-y-5 leading-relaxed text-muted-foreground">
            <p className="font-display text-5xl font-bold tracking-[-0.04em] text-primary">Let’s build something that matters.</p>
            <p>No one starts with a guide. Everyone has a first time - and sometimes a second or third. What matters is passion, aptitude and the persistence to keep going. We’re here to learn, try and build together.</p>
            <p>Water monitoring is our first project. By helping buildings notice unusual water behaviour before it becomes major damage, we hope to reduce water loss, emergency repair work and unnecessary disruption.</p>
          </Reveal>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="mx-auto max-w-6xl px-6 py-28">
        <SectionHead id="004" tag="Team YOUVA" title="Students learning by solving real problems." />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {[
            "Team YOUVA is a student-led innovation team using technology, research and thoughtful design to work on practical problems. Over time, we want to grow across economics, STEM and entrepreneurship - and become a launchpad for millions of dreams.",
            "We don’t believe the best idea has to be the most complicated one. It should understand a real problem, use evidence carefully, and become something people can actually use.",
            "We want to make a difference and build something sustainable enough to reach the people who need it. Even the strongest idea has limited value if it cannot attract a paying client or create a viable path forward. That is what we’re training ourselves to do: turn meaningful ideas into solutions people trust, use and choose to support.",
            "We bring curiosity, engineering, research, creativity and persistence to the same table. We learn by building, testing, questioning our assumptions and improving one step at a time.",
          ].map((t, i) => (
            <Reveal key={i} className="rounded-2xl border border-border bg-card p-8 transition hover:border-primary/40">
              <span className="font-mono text-[11px] text-primary">0{i + 1}</span>
              <p className="mt-3 leading-relaxed text-muted-foreground">{t}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Goal */}
      <section id="goal" className="mx-auto max-w-6xl px-6 py-28">
        <Reveal className="rounded-3xl border border-primary/25 bg-panel p-10 text-panel-foreground md:p-16">
          <span className="label-mono text-background/60 dark:text-primary">// Final Goal</span>
          <p className="mt-6 font-display text-2xl font-medium leading-snug md:text-4xl">Our final goal is to make practical innovation reachable: sustainable technology that helps people protect essential resources, improves the way buildings are managed, and gives young people a launchpad for turning meaningful ideas into real ventures.</p>
          <p className="mt-8 max-w-2xl leading-relaxed text-panel-foreground/70">FlowVolt is our first step. Through YOUVA, we want to build technology that is practical enough to use, intelligent enough to help, and honest enough to earn trust.</p>
        </Reveal>
      </section>

      {/* Sources */}
      <section id="sources" className="mx-auto max-w-6xl px-6 py-28">
        <SectionHead id="005" tag="Sources" title="The evidence behind the numbers." />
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
