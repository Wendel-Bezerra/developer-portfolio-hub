import { useEffect, useRef } from "react";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const MOBILE = "(max-width: 767px)";
const SNOW = ["#ffffff", "#e6e6e6", "#cfcfcf"];

type Petal = {
  x: number;
  y: number;
  size: number;
  speed: number;
  drift: number;
  sway: number;
  phase: number;
  spin: number;
  angle: number;
  color: string;
  alpha: number;
};

function makePetal(width: number, height: number, fromTop: boolean): Petal {
  const depth = Math.random();
  return {
    x: Math.random() * width * 1.2 - width * 0.2,
    y: fromTop ? -20 - Math.random() * height * 0.2 : Math.random() * height,
    size: 1.5 + depth * 4.5,
    speed: 16 + depth * 34,
    drift: 6 + depth * 16,
    sway: 14 + Math.random() * 26,
    phase: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 1.6,
    angle: Math.random() * Math.PI * 2,
    color: SNOW[Math.floor(Math.random() * SNOW.length)],
    alpha: 0.55 + depth * 0.4,
  };
}

export function HeroPetals() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    const query = window.matchMedia(MOBILE);
    if (!canvas || !ctx || reduced) return;

    let width = 0;
    let height = 0;
    let petals: Petal[] = [];
    let frame = 0;
    let last = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      petals = Array.from({ length: 30 }, () => makePetal(width, height, false));
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.phase += dt * 1.4;
        p.angle += p.spin * dt;
        p.y += p.speed * dt;
        p.x += (p.drift + Math.sin(p.phase) * p.sway) * dt;
        if (p.y > height + 24 || p.x > width + 24) petals[i] = makePetal(width, height, true);

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.scale(1, 0.35 + Math.abs(Math.cos(p.phase * 0.9)) * 0.65);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.5, p.size * 0.7, p.size * 0.7, 0, p.size);
        ctx.bezierCurveTo(-p.size * 0.7, p.size * 0.7, -p.size * 0.9, -p.size * 0.5, 0, -p.size);
        ctx.fill();
        ctx.restore();
      }
    };

    const play = () => {
      cancelAnimationFrame(frame);
      if (!query.matches || !visible || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };
    const onResize = () => {
      resize();
      play();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      play();
    });
    observer.observe(canvas);

    resize();
    play();
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", play);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", play);
    };
  }, [reduced]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-10 h-full w-full lg:hidden" />;
}
