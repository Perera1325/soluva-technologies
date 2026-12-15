"use client";
import { useEffect, useRef } from "react";

/** Speckled backdrop: dots drift slowly and move aside for the cursor. */
export function DotField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dots: { x: number; y: number; r: number; p: number; c: string }[] = [];
    let w = 0, h = 0, frame = 0, visible = true;
    const mouse = { x: -999, y: -999 };

    // Seeded, so the pattern looks the same on every visit.
    let seed = 7;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        let x = d.x, y = d.y;
        if (!still) {
          x += Math.sin(t / 2400 + d.p) * 3;
          y += Math.cos(t / 3000 + d.p * 1.7) * 3;
          const dx = x - mouse.x, dy = y - mouse.y, dist = Math.hypot(dx, dy);
          if (dist < 110 && dist > 0) {
            const push = ((110 - dist) / 110) * 26;
            x += (dx / dist) * push;
            y += (dy / dist) * push;
          }
        }
        ctx.fillStyle = d.c;
        ctx.beginPath();
        ctx.arc(x, y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (t: number) => {
      if (visible) draw(t);
      frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      w = box.width;
      h = box.height;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      seed = 7;
      dots = Array.from({ length: Math.min(Math.round((w * h) / 210), 6000) }, () => {
        const tint = rand();
        return { x: rand() * w, y: rand() * h, r: 0.6 + rand() * 1.1, p: rand() * 6.28, c: tint > 0.96 ? "#3cc9cf" : tint > 0.93 ? "#ffa58c" : "#c9ced9" };
      });
      draw(0);
    };

    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      mouse.x = e.clientX - box.left;
      mouse.y = e.clientY - box.top;
    };

    resize();
    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    seen.observe(canvas);
    if (!still) {
      window.addEventListener("pointermove", move, { passive: true });
      frame = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      seen.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 size-full" />;
}
