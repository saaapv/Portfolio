"use client";

import { useEffect, useRef } from "react";

/** Máximo de partículas (requisito de performance). */
const MAX_PARTICLES = 50;
/** Distancia (px) bajo la cual dos partículas se conectan con una línea. */
const LINK_DISTANCE = 140;
/** Intervalo mínimo entre frames: ~30 fps es suficiente y ahorra batería. */
const FRAME_INTERVAL = 1000 / 30;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  hue: "engineer" | "artist";
}

/** Crea partículas repartidas por el viewport. Cantidad adaptada al área. */
function createParticles(width: number, height: number): Particle[] {
  const count = Math.min(MAX_PARTICLES, Math.round((width * height) / 30000));
  return Array.from({ length: count }, (_, index) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
    hue: index % 2 === 0 ? "engineer" : "artist",
  }));
}

/**
 * Canvas 2D nativo con hasta 50 puntos y líneas entre los cercanos.
 * No usa three.js. Decorativo (`aria-hidden`).
 *
 * Performance: loop con requestAnimationFrame limitado a ~30fps, pausado
 * cuando la pestaña no está visible, tamaño con devicePixelRatio acotado a 2,
 * y cleanup completo (rAF, listeners, observers) al desmontar.
 *
 * @example
 * <ParticlesCanvas /> // lo monta AnimatedBackground tras la primera interacción
 */
export function ParticlesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frame = 0;
    let last = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    const colors = { engineer: "56,189,248", artist: "251,113,133" };

    const draw = (time: number) => {
      frame = requestAnimationFrame(draw);
      if (time - last < FRAME_INTERVAL) return;
      last = time;

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colors[p.hue]},0.55)`;
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist > LINK_DISTANCE) continue;
          const alpha = (1 - dist / LINK_DISTANCE) * 0.18;
          ctx.strokeStyle = `rgba(${colors[a.hue]},${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    };

    const start = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    resize();
    start();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 size-full"
    />
  );
}
