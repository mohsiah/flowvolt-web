import { useEffect, useRef } from "react";

/** Water-surface height field rendered as halftone dots. Cursor movement drops ripples; occasional drops fall on their own. */
export function RippleField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const CELL = 16;
    let cols = 0, rows = 0, a = new Float32Array(0), b = new Float32Array(0), w = 0, h = 0, raf = 0;
    const css = getComputedStyle(document.documentElement);
    const ink = css.getPropertyValue("--ink").trim();
    const blue = css.getPropertyValue("--primary").trim();
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / CELL) + 2; rows = Math.ceil(h / CELL) + 2;
      a = new Float32Array(cols * rows); b = new Float32Array(cols * rows);
    };
    const drop = (x: number, y: number, s: number, r = 2) => {
      const cx = Math.round(x / CELL), cy = Math.round(y / CELL);
      for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
        const X = cx + i, Y = cy + j;
        if (X > 0 && Y > 0 && X < cols - 1 && Y < rows - 1 && i * i + j * j <= r * r) a[Y * cols + X] = (a[Y * cols + X] ?? 0) + s;
      }
    };
    let lx = 0, ly = 0;
    const onMove = (e: PointerEvent) => {
      const d = Math.hypot(e.clientX - lx, e.clientY - ly);
      if (d > 6) { drop(e.clientX, e.clientY, Math.min(220, 40 + d * 4), 1); lx = e.clientX; ly = e.clientY; }
    };
    const onDown = (e: PointerEvent) => drop(e.clientX, e.clientY, 900, 3);
    resize();
    addEventListener("resize", resize);
    addEventListener("pointermove", onMove);
    addEventListener("pointerdown", onDown);
    let t = 0;
    const step = () => {
      t++;
      if (t % 90 === 0) drop(Math.random() * w, Math.random() * h, 400, 2);
      for (let y = 1; y < rows - 1; y++) for (let x = 1; x < cols - 1; x++) {
        const i = y * cols + x;
        b[i] = ((a[i - 1]! + a[i + 1]! + a[i - cols]! + a[i + cols]!) / 2 - b[i]!) * 0.965;
      }
      const tmp = a; a = b; b = tmp;
      ctx.clearRect(0, 0, w, h);
      for (let y = 1; y < rows - 1; y++) for (let x = 1; x < cols - 1; x++) {
        const v = a[y * cols + x]!;
        const amp = Math.min(1, Math.abs(v) / 60);
        const r = 0.6 + amp * 2.4;
        ctx.globalAlpha = 0.1 + amp * 0.45;
        ctx.fillStyle = amp > 0.25 ? blue : ink;
        // slight refraction offset gives the surface a liquid feel
        const ox = (a[y * cols + x + 1]! - a[y * cols + x - 1]!) * 0.04;
        const oy = (a[(y + 1) * cols + x]! - a[(y - 1) * cols + x]!) * 0.04;
        ctx.beginPath();
        ctx.arc(x * CELL - CELL + ox, y * CELL - CELL + oy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerdown", onDown);
    };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
