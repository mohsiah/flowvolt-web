import { useEffect, useRef } from "react";

/**
 * Calm "water current" background: a few thin horizontal lines that drift
 * slowly like a gentle flow, swelling softly around the cursor.
 * No clicks, no drops, no grids — deliberately quiet.
 */
export function CurrentLines() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // cursor state (smoothed)
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, energy: 0, tEnergy: 0 };

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
      mouse.tEnergy = 1;
    };
    const onLeave = () => {
      mouse.tEnergy = 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    const ink = getComputedStyle(document.documentElement).getPropertyValue("--primary").trim() || "#3a6ea5";

    const LINES = 7;
    const STEP = 9; // px between sample points

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);

      // ease cursor toward target
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      mouse.energy += (mouse.tEnergy - mouse.energy) * 0.04;

      const time = t * 0.00016; // very slow drift

      for (let i = 0; i < LINES; i++) {
        const baseY = (h / (LINES + 1)) * (i + 1);
        const phase = i * 1.7;

        ctx.beginPath();
        for (let x = -STEP; x <= w + STEP; x += STEP) {
          // slow ambient wave: two layered sines
          let y =
            baseY +
            Math.sin(x * 0.0042 + time * 2.1 + phase) * 12 +
            Math.sin(x * 0.0016 - time * 1.3 + phase * 2.3) * 18;

          // gentle swell near the cursor
          if (mouse.energy > 0.01) {
            const dx = x - mouse.x;
            const dy = baseY - mouse.y;
            const dist2 = dx * dx + dy * dy;
            const radius = 200;
            if (dist2 < radius * radius * 4) {
              const g = Math.exp(-dist2 / (2 * radius * radius * 0.35));
              y += Math.sin(time * 6 + phase) * 4 * g * mouse.energy;
              y += (dy >= 0 ? 1 : -1) * 20 * g * mouse.energy;
            }
          }

          if (x === -STEP) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = ink;
        ctx.globalAlpha = 0.1 + (i % 3) * 0.02;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    if (reduced) {
      draw(0);
    } else {
      const loop = (t: number) => {
        draw(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]"
    />
  );
}
