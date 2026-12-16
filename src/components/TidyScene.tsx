"use client";
import { useEffect, useRef, useState } from "react";
import { HeroConsole } from "./HeroConsole";

type Phase = "messy" | "tidy";
const LANES = [
  { name: "Documents", color: "#22c3c8" },
  { name: "Requests", color: "#eef4f7" },
  { name: "Reports", color: "#ff7a59" },
];
const PER_LANE = 12;

/**
 * A small 3D scene: a heap of books (our documents, requests and reports) is sorted onto three shelves
 * by the Soluva assistant. Built with three.js, loaded only when this section is on the page.
 * Falls back to the flat before/after illustration if WebGL is unavailable.
 */
export function TidyScene() {
  const hostRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<{ set: (p: Phase) => void } | null>(null);
  const [phase, setPhase] = useState<Phase>("messy");
  const [fallback, setFallback] = useState(false);
  const started = useRef(false);

  useEffect(() => { apiRef.current?.set(phase); }, [phase]);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const host = hostRef.current;
      if (disposed || !host) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        setFallback(true);
        return;
      }
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.domElement.style.cssText = "display:block;width:100%;height:100%;touch-action:pan-y";
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
      scene.add(new THREE.HemisphereLight(0xbfefff, 0x0b1424, 1.15));
      const sun = new THREE.DirectionalLight(0xffffff, 2.1); sun.position.set(3, 6, 8); scene.add(sun);
      const rim = new THREE.PointLight(0x22c3c8, 55, 0, 2); rim.position.set(-6, 3, -3); scene.add(rim);
      const warm = new THREE.PointLight(0xff7a59, 25, 0, 2); warm.position.set(6, -3, 4); scene.add(warm);

      // seeded random so the heap looks the same on every visit
      let seed = 7;
      const rand = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
      const between = (a: number, b: number) => a + (b - a) * rand();

      const labelTexture = (text: string, color: string) => {
        const c = document.createElement("canvas"); c.width = 512; c.height = 96;
        const g = c.getContext("2d")!; g.font = "600 56px Sora, system-ui, sans-serif"; g.textBaseline = "middle"; g.fillStyle = color; g.fillText(text, 8, 52);
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; return tex;
      };

      // shelves
      const plankTops = [1.6, -0.35, -2.3];
      LANES.forEach((lane, k) => {
        const plank = new THREE.Mesh(new THREE.BoxGeometry(5.9, 0.3, 1.25), new THREE.MeshStandardMaterial({ color: 0x2b3f5c, roughness: 0.6, metalness: 0.1 }));
        plank.position.set(0, plankTops[k] - 0.15, 0); scene.add(plank);
        const label = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 0.39), new THREE.MeshBasicMaterial({ map: labelTexture(lane.name, lane.color), transparent: true }));
        label.position.set(-2.75 + 1.05, plankTops[k] - 0.15, 0.64); scene.add(label);
      });

      // books
      type Anim = { t0: number; dur: number; toPos: InstanceType<typeof THREE.Vector3>; toQuat: InstanceType<typeof THREE.Quaternion>; fromPos?: InstanceType<typeof THREE.Vector3>; fromQuat?: InstanceType<typeof THREE.Quaternion>; to: Phase };
      type Book = { mesh: InstanceType<typeof THREE.Group>; lane: number; order: number; shelfPos: InstanceType<typeof THREE.Vector3>; home: InstanceType<typeof THREE.Vector3>; homeQuat: InstanceType<typeof THREE.Quaternion>; spin: InstanceType<typeof THREE.Vector3>; phase: number; anim: Anim | null; state: Phase };
      const books: Book[] = [];
      const pageColor = new THREE.Color(0xdfe7ec);
      const identity = new THREE.Quaternion();
      LANES.forEach((lane, l) => {
        const cover = new THREE.MeshStandardMaterial({ color: lane.color, roughness: 0.5, metalness: 0.05 });
        const pages = new THREE.MeshStandardMaterial({ color: pageColor, roughness: 0.9 });
        const dark = new THREE.MeshBasicMaterial({ color: 0x111b2e, transparent: true, opacity: 0.5 });
        const widths = Array.from({ length: PER_LANE }, () => between(0.3, 0.44));
        const total = widths.reduce((a, b) => a + b + 0.03, 0);
        let x = -total / 2 - 0.1;
        widths.forEach((t, i) => {
          const h = between(1.2, 1.5), d = between(0.85, 1.0);
          const g = new THREE.Group();
          const body = new THREE.Mesh(new THREE.BoxGeometry(t, h, d), [cover, cover, pages, pages, cover, pages]);
          g.add(body);
          [0.3, -0.3].forEach((f) => { const band = new THREE.Mesh(new THREE.BoxGeometry(t * 1.03, 0.07, 0.02), dark); band.position.set(0, h * f, d / 2 + 0.002); g.add(band); });
          const shelfPos = new THREE.Vector3(x + t / 2, plankTops[l] + h / 2, 0);
          x += t + 0.03;
          const home = new THREE.Vector3(between(-3.5, 3.5), between(-2.2, 3.0), between(-1.5, 2.0));
          const homeQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(between(0, 6.28), between(0, 6.28), between(0, 6.28)));
          g.position.copy(home); g.quaternion.copy(homeQuat);
          scene.add(g);
          books.push({ mesh: g, lane: l, order: l * PER_LANE + i, shelfPos, home, homeQuat, spin: new THREE.Vector3(between(-1, 1), between(-1, 1), between(-1, 1)).normalize().multiplyScalar(between(0.25, 0.8)), phase: between(0, 6.28), anim: null, state: "messy" });
        });
      });

      // the assistant: our robot mascot as a sprite that always faces the camera
      const robotTex = new THREE.TextureLoader().load("/robots/solu.webp", () => { if (reduce) render(0); });
      robotTex.colorSpace = THREE.SRGBColorSpace;
      const robot = new THREE.Sprite(new THREE.SpriteMaterial({ map: robotTex, transparent: true, depthTest: false }));
      robot.scale.set(1.6, 1.93, 1); robot.renderOrder = 10;
      const restMessy = new THREE.Vector3(3.0, -1.3, 3);
      const restTidy = new THREE.Vector3(3.0, 1.2, 3);
      robot.position.copy(restMessy); scene.add(robot);

      // sizing: keep the shelves and the robot in view at any width
      const size = () => {
        const w = host.clientWidth || 1, h = host.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        const th = Math.tan((camera.fov * Math.PI) / 360);
        camera.position.z = Math.max(3.55 / th, 4.4 / (th * camera.aspect));
        camera.updateProjectionMatrix();
      };
      size();

      const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
      const clamp = (x: number) => Math.min(1, Math.max(0, x));
      let px = 0, py = 0, cx = 0, cy = 0;
      let current: Phase = "messy";
      let carrier: Book | null = null;

      const set = (p: Phase) => {
        if (p === current && books.every((b) => b.state === p || b.anim)) return;
        current = p;
        const now = performance.now() / 1000;
        books.forEach((b, n) => {
          const toPos = p === "tidy" ? b.shelfPos.clone() : new THREE.Vector3(between(-3.5, 3.5), between(-2.2, 3.0), between(-1.5, 2.0));
          const toQuat = p === "tidy" ? identity.clone() : new THREE.Quaternion().setFromEuler(new THREE.Euler(between(0, 6.28), between(0, 6.28), between(0, 6.28)));
          if (reduce) { b.mesh.position.copy(toPos); b.mesh.quaternion.copy(toQuat); b.home.copy(toPos); b.homeQuat.copy(toQuat); b.state = p; b.anim = null; return; }
          const delay = p === "tidy" ? 0.2 + n * 0.11 : n * 0.025;
          b.anim = { t0: now + delay, dur: p === "tidy" ? 0.95 : 0.8, toPos, toQuat, to: p };
        });
        if (reduce) { robot.position.copy(p === "tidy" ? restTidy : restMessy); render(now); }
      };
      apiRef.current = { set };
      if (reduce) render(0);

      let last = performance.now() / 1000, running = false, visible = true;
      const tmp = new THREE.Vector3(), dq = new THREE.Quaternion(), axis = new THREE.Vector3();

      function render(t: number) {
        cx += (px - cx) * 0.05; cy += (py - cy) * 0.05;
        camera.position.x = cx * 0.7 + Math.sin(t * 0.25) * (reduce ? 0 : 0.25);
        camera.position.y = 0.6 + cy * 0.4;
        camera.lookAt(0, 0.35, 0);
        renderer.render(scene, camera);
      }

      const frame = () => {
        if (!running) return;
        requestAnimationFrame(frame);
        if (!visible) return;
        const now = performance.now() / 1000, dt = Math.min(now - last, 0.05); last = now;
        let flying: Book | null = null;
        books.forEach((b) => {
          const a = b.anim;
          if (a) {
            if (now < a.t0) { // waiting its turn: keep tumbling if still in the heap
              if (b.state === "messy") { axis.copy(b.spin); const sp = axis.length(); dq.setFromAxisAngle(axis.normalize(), sp * dt); b.mesh.quaternion.multiply(dq); }
              return;
            }
            if (!a.fromPos) { a.fromPos = b.mesh.position.clone(); a.fromQuat = b.mesh.quaternion.clone(); }
            const e = clamp((now - a.t0) / a.dur), k = ease(e);
            b.mesh.position.lerpVectors(a.fromPos, a.toPos, k);
            b.mesh.position.y += Math.sin(Math.PI * k) * 1.0;
            b.mesh.position.z += Math.sin(Math.PI * k) * 1.3;
            b.mesh.quaternion.slerpQuaternions(a.fromQuat!, a.toQuat, k);
            if (e < 1) flying = b; else { b.state = a.to; b.home.copy(a.toPos); b.homeQuat.copy(a.toQuat); b.anim = null; }
            if (e < 1 && a.to === "tidy") carrier = b;
          } else if (b.state === "messy") {
            axis.copy(b.spin); const sp = axis.length(); dq.setFromAxisAngle(axis.normalize(), sp * dt);
            b.homeQuat.multiply(dq); b.mesh.quaternion.copy(b.homeQuat);
            b.mesh.position.set(b.home.x, b.home.y + Math.sin(now * 0.8 + b.phase) * 0.12, b.home.z);
          }
        });
        // the robot follows the book it is carrying, then returns to its rest spot
        const target = flying && current === "tidy" && carrier ? tmp.set(carrier.mesh.position.x + 0.9, carrier.mesh.position.y + 0.55, 3) : (current === "tidy" ? restTidy : restMessy);
        robot.position.lerp(target, 1 - Math.exp(-dt * (flying ? 7 : 3)));
        robot.position.y += Math.sin(now * 2.2) * 0.004;
        render(now);
      };

      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible && !started.current) { started.current = true; if (!reduce) setTimeout(() => setPhase("tidy"), 1500); }
      }, { threshold: 0.35 });
      io.observe(host);
      const ro = new ResizeObserver(() => { size(); if (reduce) render(0); });
      ro.observe(host);
      const move = (e: PointerEvent) => { const r = host.getBoundingClientRect(); px = ((e.clientX - r.left) / r.width - 0.5) * 2; py = -((e.clientY - r.top) / r.height - 0.5) * 2; };
      const leave = () => { px = 0; py = 0; };
      host.addEventListener("pointermove", move); host.addEventListener("pointerleave", leave);
      if (!reduce) { running = true; last = performance.now() / 1000; requestAnimationFrame(frame); }

      cleanup = () => {
        running = false; io.disconnect(); ro.disconnect();
        host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave);
        scene.traverse((o) => {
          const m = o as InstanceType<typeof THREE.Mesh>;
          m.geometry?.dispose?.();
          const mat = m.material as InstanceType<typeof THREE.Material> | InstanceType<typeof THREE.Material>[] | undefined;
          (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => { (x as InstanceType<typeof THREE.MeshBasicMaterial>).map?.dispose?.(); x.dispose(); });
        });
        renderer.dispose();
        renderer.domElement.remove();
        apiRef.current = null;
      };
      if (disposed) cleanup();
    })();

    return () => { disposed = true; cleanup(); };
  }, []);

  if (fallback) return <HeroConsole />;

  const tidy = phase === "tidy";
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="rounded-xl border border-white/15 bg-white/[0.04] p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="text-sm font-medium" aria-live="polite">{tidy ? "Clear, connected work" : "Tangled work"}</p>
          <div className="flex rounded-md bg-navy p-1 text-xs" role="group" aria-label="Compare before and after">
            {(["messy", "tidy"] as const).map((v) => (
              <button key={v} type="button" aria-pressed={phase === v} onClick={() => { started.current = true; setPhase(v); }} className={`min-h-8 rounded px-3 transition-colors ${phase === v ? "bg-aqua-strong text-white" : "text-slate-300 hover:text-white"}`}>
                {v === "tidy" ? "After" : "Before"}
              </button>
            ))}
          </div>
        </div>
        <div
          ref={hostRef}
          role="img"
          aria-label={tidy ? "Books sorted onto three shelves labelled Documents, Requests and Reports, with the Soluva assistant robot at the side" : "A heap of books tumbling in the air while the Soluva assistant robot waits"}
          className="aspect-[7/5] w-full overflow-hidden rounded-lg"
        />
        <p className="mt-3 text-xs text-slate-400">Illustration. The assistant sorts documents, requests and reports into their own lanes.</p>
      </div>
    </div>
  );
}
