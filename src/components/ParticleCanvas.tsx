import { useEffect, useRef } from "react";

type Kind = "leaf" | "spark" | "fly";

interface P {
  x: number; y: number; vx: number; vy: number; size: number; hue: number; kind: Kind; life: number; rot: number; vr: number;
}

export function ParticleCanvas({ density = 60 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const N = Math.round(density * (isMobile ? 0.4 : 1));

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const particles: P[] = Array.from({ length: N }, () => {
      const kinds: Kind[] = ["leaf", "spark", "fly"];
      const kind = kinds[Math.floor(Math.random() * kinds.length)];
      return {
        x: rand(0, canvas.width / dpr),
        y: rand(0, canvas.height / dpr),
        vx: rand(-0.3, 0.3),
        vy: rand(-0.4, -0.05),
        size: kind === "leaf" ? rand(6, 14) : kind === "spark" ? rand(1.5, 3) : rand(2, 4),
        hue: rand(0, 1),
        kind,
        life: rand(0, 1),
        rot: rand(0, Math.PI * 2),
        vr: rand(-0.02, 0.02),
      };
    });

    const draw = () => {
      const w = canvas.width / dpr, h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        p.life += 0.008;
        if (p.y < -20) { p.y = h + 20; p.x = rand(0, w); }
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        if (p.kind === "leaf") {
          ctx.fillStyle = `rgba(74,122,92,${0.35 + 0.2 * Math.sin(p.life * 3)})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.5, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === "spark") {
          const g = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 3);
          g.addColorStop(0, "rgba(244,200,96,0.9)");
          g.addColorStop(1, "rgba(244,200,96,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const flicker = 0.5 + 0.5 * Math.sin(p.life * 6);
          const g = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 4);
          g.addColorStop(0, `rgba(224,165,38,${0.7 * flicker})`);
          g.addColorStop(1, "rgba(224,165,38,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [density]);
  return <canvas ref={ref} className="particles" aria-hidden />;
}