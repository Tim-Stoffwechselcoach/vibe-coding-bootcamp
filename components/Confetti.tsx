"use client";

import { useEffect, useRef } from "react";

// Farben der Konfetti-Teilchen (passend zum roten Akzent der Seite)
const COLORS = ["#e04e39", "#f5a623", "#1a1a2e", "#4a90d9", "#7ed321", "#bd10e0"];
const PARTICLES_PER_BURST = 120;

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  spin: number;
  color: string;
};

export default function Confetti() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: Particle[] = [];
    let frame = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Neuer Konfettiregen: Teilchen starten oberhalb des Bildschirms
    const burst = (originX?: number, originY?: number) => {
      for (let i = 0; i < PARTICLES_PER_BURST; i++) {
        particles.push({
          x: originX ?? Math.random() * canvas.width,
          y: originY ?? -20 - Math.random() * canvas.height * 0.3,
          vx: (Math.random() - 0.5) * (originX === undefined ? 3 : 14),
          vy: originY === undefined ? 2 + Math.random() * 4 : -(4 + Math.random() * 10),
          size: 6 + Math.random() * 8,
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.3,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        });
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles = particles.filter((p) => p.y < canvas.height + 40);

      for (const p of particles) {
        p.vy += 0.12; // Schwerkraft
        p.vx *= 0.99; // Luftwiderstand
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.spin;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        ctx.restore();
      }
      frame = requestAnimationFrame(tick);
    };

    const onClick = (e: MouseEvent) => burst(e.clientX, e.clientY);

    burst(); // Beim Laden der Seite
    frame = requestAnimationFrame(tick);
    window.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
}
