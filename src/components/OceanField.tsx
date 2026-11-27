import { useEffect, useRef } from "react";

/** Full-screen wave field of points; the cursor creates a swell where it passes. */
export function OceanField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0;
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, energy: 0 };
    const readColor = () => getComputedStyle(document.documentElement).getPropertyValue("--primary").trim() || "oklch(0.82 0.13 210)";
    let color = readColor();
    // the wave field picks up the accent colour again whenever the theme flips
    const themeWatch = new MutationObserver(() => { color = readColor(); });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const onMove = (e: PointerEvent) => { mouse.tx = e.clientX; mouse.ty = e.clientY; mouse.energy = 1; };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);

    const ROWS = 34, COLS = 70;
    const draw = (t: number) => {
      const time = t * 0.00045;
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      mouse.energy *= 0.985;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      const horizon = -h * 0.02;
      for (let r = 0; r < ROWS; r++) {
        const z = r / (ROWS - 1); // 0 far, 1 near
        const persp = 0.25 + z * z * 1.4;
        const baseY = horizon + Math.pow(z, 1.5) * (h * 1.06);
        ctx.globalAlpha = 0.05 + z * 0.32;
        ctx.beginPath();
        for (let c = 0; c <= COLS; c++) {
          const u = c / COLS - 0.5;
          const x = w / 2 + u * w * (0.9 + persp * 1.2);
          let y = baseY
            + Math.sin(u * 9 + time * 2.2 + z * 4) * 10 * persp
            + Math.sin(u * 3.3 - time * 1.4 + z * 7) * 16 * persp
            + Math.cos(u * 17 + time * 3 - z * 3) * 3 * persp;
          const dx = x - mouse.x, dy = y - mouse.y;
          const d2 = dx * dx + dy * dy;
          const lift = Math.exp(-d2 / (2 * 140 * 140));
          y -= lift * (28 + 30 * mouse.energy) * persp * (0.6 + 0.4 * Math.sin(Math.sqrt(d2) * 0.05 - time * 14));
          if (c === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          if (c % 2 === 0 && z > 0.35) { ctx.fillRect(x - 0.7, y - 0.7, 1.4, 1.4); }
        }
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      themeWatch.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
