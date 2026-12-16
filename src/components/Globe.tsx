"use client";
import { useEffect, useRef } from "react";
import { activeDots, landDots } from "@/lib/landDots";

// Where Soluva's co-founders and partners are based. Positions are country-level, not street addresses.
const places = [
  { name: "Sri Lanka", lat: 7.9, lon: 80.7, home: true },
  { name: "Australia", lat: -25.5, lon: 134, home: false },
  { name: "New Zealand", lat: -41.2, lon: 173.5, home: false },
  { name: "Europe", lat: 42.5, lon: 12.5, home: false },
];

type V3 = [number, number, number];
const rad = Math.PI / 180;
const vec = (lat: number, lon: number): V3 => [Math.cos(lat * rad) * Math.sin(lon * rad), Math.sin(lat * rad), Math.cos(lat * rad) * Math.cos(lon * rad)];
const slerp = (a: V3, b: V3, t: number): V3 => {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const w = Math.acos(dot), s = Math.sin(w) || 1;
  const k1 = Math.sin((1 - t) * w) / s, k2 = Math.sin(t * w) / s;
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
};

export function Globe({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const TILT = 18 * rad, cosT = Math.cos(TILT), sinT = Math.sin(TILT);
    let lon0 = 100, w = 0, h = 0, R = 0, dpr = 1;
    let raf = 0, visible = true, last = 0, dragging = false, resumeAt = 0, startX = 0, startLon = 0, t = 0;

    const size = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = Math.min(w, h) * 0.44;
    };

    // Rotate a unit vector for the current view: spin around the vertical axis, then tilt.
    const view = (p: V3, lift = 1): V3 => {
      const c = Math.cos(-lon0 * rad), s = Math.sin(-lon0 * rad);
      const x = (p[0] * c + p[2] * s) * lift, z = (-p[0] * s + p[2] * c) * lift, y = p[1] * lift;
      return [x, y * cosT - z * sinT, y * sinT + z * cosT];
    };
    const sx = (v: V3) => w / 2 + v[0] * R;
    const sy = (v: V3) => h / 2 - v[1] * R;

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2;

      // soft atmosphere
      const halo = ctx.createRadialGradient(cx, cy, R * 0.92, cx, cy, R * 1.12);
      halo.addColorStop(0, "rgba(34,195,200,0.30)"); halo.addColorStop(1, "rgba(34,195,200,0)");
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(cx, cy, R * 1.12, 0, 7); ctx.fill();

      // sphere body, lit from the top left
      const body = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
      body.addColorStop(0, "#2a4668"); body.addColorStop(0.6, "#16263d"); body.addColorStop(1, "#0b1424");
      ctx.fillStyle = body; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
      ctx.strokeStyle = "rgba(155,231,224,0.35)"; ctx.lineWidth = 1.5; ctx.stroke();

      // faint latitude and longitude lines
      ctx.lineWidth = 1; ctx.strokeStyle = "rgba(155,231,224,0.08)";
      for (let la = -60; la <= 60; la += 30) {
        ctx.beginPath(); let pen = false;
        for (let lo = -180; lo <= 180; lo += 6) {
          const v = view(vec(la, lo));
          if (v[2] > 0) { pen ? ctx.lineTo(sx(v), sy(v)) : ctx.moveTo(sx(v), sy(v)); pen = true; } else pen = false;
        }
        ctx.stroke();
      }

      // land dots
      const dot = (arr: number[], color: [number, number, number], r0: number, boost: number) => {
        for (let i = 0; i < arr.length; i += 2) {
          const v = view(vec(arr[i + 1] / 10, arr[i] / 10));
          if (v[2] <= 0) continue;
          const a = Math.min(1, 0.25 + v[2] * 0.85 * boost);
          ctx.fillStyle = `rgba(${color[0]},${color[1]},${color[2]},${a})`;
          const r = r0 * (0.55 + v[2] * 0.6);
          ctx.fillRect(sx(v) - r, sy(v) - r, r * 2, r * 2);
        }
      };
      dot(landDots, [155, 231, 224], 1.05, 0.9);
      dot(activeDots, [255, 122, 89], 1.7, 1.3);

      // arcs from Sri Lanka to every other place, lifted off the surface for depth
      const home = vec(places[0].lat, places[0].lon);
      places.slice(1).forEach((p, idx) => {
        const to = vec(p.lat, p.lon);
        ctx.beginPath(); let pen = false;
        for (let k = 0; k <= 48; k++) {
          const u = k / 48, v = view(slerp(home, to, u), 1 + 0.22 * Math.sin(Math.PI * u));
          const front = v[2] > 0 || v[0] * v[0] + v[1] * v[1] > 1;
          if (front) { pen ? ctx.lineTo(sx(v), sy(v)) : ctx.moveTo(sx(v), sy(v)); pen = true; } else pen = false;
        }
        ctx.strokeStyle = "rgba(34,195,200,0.75)"; ctx.lineWidth = 1.6; ctx.setLineDash([5, 5]); ctx.stroke(); ctx.setLineDash([]);
        if (!reduce) {
          const u = (time * 0.00018 + idx * 0.31) % 1, v = view(slerp(home, to, u), 1 + 0.22 * Math.sin(Math.PI * u));
          if (v[2] > 0 || v[0] * v[0] + v[1] * v[1] > 1) {
            const g = ctx.createRadialGradient(sx(v), sy(v), 0, sx(v), sy(v), 9);
            g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(1, "rgba(255,122,89,0)");
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx(v), sy(v), 9, 0, 7); ctx.fill();
          }
        }
      });

      // markers with labels
      ctx.font = "600 12px Sora, system-ui, sans-serif"; ctx.textBaseline = "middle";
      places.forEach((p) => {
        const v = view(vec(p.lat, p.lon));
        if (v[2] < 0.12) return;
        const x = sx(v), y = sy(v), a = Math.min(1, (v[2] - 0.12) * 3);
        const pulse = reduce ? 0.5 : (time * 0.0014 + p.lon) % 1;
        ctx.globalAlpha = a;
        ctx.strokeStyle = "rgba(255,122,89," + (1 - pulse) * 0.9 + ")"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(x, y, 5 + pulse * 16, 0, 7); ctx.stroke();
        ctx.fillStyle = "#ff7a59"; ctx.beginPath(); ctx.arc(x, y, p.home ? 6 : 5, 0, 7); ctx.fill();
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x, y, 2.2, 0, 7); ctx.fill();
        const tw = ctx.measureText(p.name).width + 18, lx = Math.min(Math.max(x - tw / 2, 6), w - tw - 6), ly = y - 26;
        ctx.fillStyle = "rgba(255,255,255,0.96)"; ctx.beginPath(); ctx.roundRect(lx, ly - 11, tw, 22, 11); ctx.fill();
        ctx.fillStyle = "#111b2e"; ctx.textAlign = "center"; ctx.fillText(p.name, lx + tw / 2, ly);
        ctx.globalAlpha = 1;
      });
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) { last = now; return; }
      const dt = Math.min(now - last, 60); last = now; t = now;
      if (!dragging && now > resumeAt) lon0 += dt * 0.008; // about 8 degrees a second
      draw(now);
    };

    size(); draw(0);
    const ro = new ResizeObserver(() => { size(); draw(t); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);
    if (!reduce) raf = requestAnimationFrame(frame);

    const down = (e: PointerEvent) => { dragging = true; startX = e.clientX; startLon = lon0; canvas.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => { if (!dragging) return; lon0 = startLon - ((e.clientX - startX) / R) * (180 / Math.PI) * 0.9; if (reduce) draw(t); };
    const up = () => { dragging = false; resumeAt = performance.now() + 2500; };
    canvas.addEventListener("pointerdown", down); canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); canvas.removeEventListener("pointerdown", down); canvas.removeEventListener("pointermove", move); canvas.removeEventListener("pointerup", up); canvas.removeEventListener("pointercancel", up); };
  }, []);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="A turning 3D globe with the countries where Soluva's team is based highlighted: Sri Lanka, Australia, New Zealand and Europe."
      className={`block cursor-grab touch-pan-y active:cursor-grabbing ${className}`}
    />
  );
}
