"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

/** Secuencia clásica: ↑ ↑ ↓ ↓ ← → ← → B A. */
const KONAMI = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
  "b", "a",
];
/** Duración total del efecto (ms). */
const DURATION_MS = 5000;
/** Colores duales: cyan (ingeniería) y coral (arte). */
const COLORS = ["#38bdf8", "#6366f1", "#fb7185", "#f472b6"];

interface Drop {
  x: number;
  y: number;
  r: number;
  vy: number;
  sway: number;
  phase: number;
  color: string;
}

/** Dibuja la lluvia de partículas duales en un canvas a pantalla completa. */
function runRain(canvas: HTMLCanvasElement, onEnd: () => void): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    onEnd();
    return () => {};
  }
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);

  const count = w < 640 ? 70 : 140;
  const drops: Drop[] = Array.from({ length: count }, (_, i) => ({
    x: Math.random() * w,
    y: -Math.random() * h,
    r: 2 + Math.random() * 4,
    vy: 140 + Math.random() * 260,
    sway: 10 + Math.random() * 30,
    phase: Math.random() * Math.PI * 2,
    color: COLORS[i % COLORS.length],
  }));

  let raf = 0;
  const start = performance.now();
  let last = start;
  const frame = (now: number) => {
    const elapsed = now - start;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    ctx.clearRect(0, 0, w, h);
    // Entra y sale con fade para que no corte de golpe.
    const fade = Math.min(1, elapsed / 300, (DURATION_MS - elapsed) / 600);
    ctx.globalAlpha = Math.max(fade, 0);
    for (const d of drops) {
      d.y += d.vy * dt;
      if (d.y > h + 10) d.y = -10;
      const x = d.x + Math.sin(now / 600 + d.phase) * d.sway;
      ctx.beginPath();
      ctx.fillStyle = d.color;
      ctx.shadowColor = d.color;
      ctx.shadowBlur = 8;
      ctx.arc(x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (elapsed < DURATION_MS) raf = requestAnimationFrame(frame);
    else {
      ctx.clearRect(0, 0, w, h);
      onEnd();
    }
  };
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}

/**
 * Easter egg: al teclear el código Konami cae una lluvia de partículas duales
 * (cyan/coral) durante 5 s y aparece un aviso (`role="status"`).
 * Con `prefers-reduced-motion` solo se muestra el aviso, sin partículas.
 * Es decorativo: `aria-hidden`, `pointer-events: none` y no tapa la página.
 *
 * @example
 * <KonamiRain /> // se monta en el layout; ↑↑↓↓←→←→BA dispara la lluvia
 */
export function KonamiRain() {
  const t = useTranslations("easter");
  const [active, setActive] = useState(false);
  const [reduce, setReduce] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let index = 0;
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable=true]")) return;
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      index = key === KONAMI[index] ? index + 1 : key === KONAMI[0] ? 1 : 0;
      if (index === KONAMI.length) {
        index = 0;
        setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
        setActive(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!active) return;
    if (reduce) {
      const id = setTimeout(() => setActive(false), DURATION_MS);
      return () => clearTimeout(id);
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    return runRain(canvas, () => setActive(false));
  }, [active, reduce]);

  if (!active) return null;

  return (
    <>
      {!reduce && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          data-testid="konami-canvas"
          className="pointer-events-none fixed inset-0 z-[95] size-full"
        />
      )}
      <p
        role="status"
        data-testid="konami-toast"
        className="fixed bottom-6 left-1/2 z-[96] -translate-x-1/2 rounded-full border border-white/20 bg-bg-elevated/90 px-5 py-3 text-center text-sm text-fg-primary shadow-lg backdrop-blur"
      >
        {t("toast")}
      </p>
    </>
  );
}
