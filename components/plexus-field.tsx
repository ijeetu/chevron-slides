"use client";

import { useEffect, useRef } from "react";

/**
 * A plexus-style network: drifting points of light joined by thin lines that fade with
 * distance (like plexus.js). Fills its positioned parent. Static under reduced motion.
 */
export function PlexusField({ density = 1, dim = false, className = "" }: { density?: number; dim?: boolean; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let points: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    let frame = 0;
    const started = performance.now();

    const resize = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.round(Math.min(170, Math.max(55, (width * height) / 9000)) * density);
      // Seeded positions so the layout is the same on every mount.
      let seed = 7;
      const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
      points = Array.from({ length: count }, () => ({
        x: rand() * width,
        y: rand() * height,
        vx: (rand() - 0.5) * 0.28,
        vy: (rand() - 0.5) * 0.28,
        r: 0.8 + rand() * 1.6,
      }));
    };

    const draw = (now: number) => {
      const reach = Math.min(200, Math.max(135, Math.hypot(width, height) / 9));
      const fadeIn = still ? 1 : Math.min(1, (now - started) / 1200);
      ctx.clearRect(0, 0, width, height);
      for (const p of points) {
        if (!still) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;
        }
      }
      ctx.lineWidth = 0.7;
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          const d = Math.hypot(dx, dy);
          if (d > reach) continue;
          ctx.strokeStyle = `rgba(155,234,255,${(1 - d / reach) * 0.42 * fadeIn})`;
          ctx.beginPath();
          ctx.moveTo(points[i].x, points[i].y);
          ctx.lineTo(points[j].x, points[j].y);
          ctx.stroke();
        }
      }
      for (const p of points) {
        ctx.fillStyle = `rgba(223,247,255,${0.9 * fadeIn})`;
        ctx.shadowColor = "rgba(155,234,255,0.9)";
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      if (!still) frame = requestAnimationFrame(draw);
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [density]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${dim ? "opacity-40" : "opacity-100"} ${className}`} />;
}

/** Large text over a busy background: a soft, blurred halo sits behind it. */
export function BlurHalo({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div aria-hidden="true" className="absolute -inset-x-16 -inset-y-12 bg-[#07101a]/45 backdrop-blur-md [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_72%)]" />
      <div className="relative">{children}</div>
    </div>
  );
}
