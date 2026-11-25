import { useEffect, useRef } from "react";

/** Crosshair guides with a live coordinate readout that follow the pointer (desktop only). */
export function HudCursor() {
  const v = useRef<HTMLDivElement>(null), hz = useRef<HTMLDivElement>(null), lbl = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const on = (e: PointerEvent) => {
      if (v.current) v.current.style.transform = `translateX(${e.clientX}px)`;
      if (hz.current) hz.current.style.transform = `translateY(${e.clientY}px)`;
      if (lbl.current) {
        lbl.current.style.transform = `translate(${e.clientX + 14}px, ${e.clientY + 14}px)`;
        lbl.current.textContent = `X ${String(e.clientX).padStart(4, "0")} · Y ${String(Math.round(e.clientY + scrollY)).padStart(5, "0")}`;
      }
    };
    addEventListener("pointermove", on);
    return () => removeEventListener("pointermove", on);
  }, []);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-50 hidden [@media(pointer:fine)]:block">
      <div ref={v} className="absolute top-0 left-0 h-full w-px bg-primary/15" />
      <div ref={hz} className="absolute top-0 left-0 h-px w-full bg-primary/15" />
      <div ref={lbl} className="absolute top-0 left-0 bg-ink px-1.5 py-0.5 font-mono text-[10px] tracking-widest text-background" />
    </div>
  );
}
