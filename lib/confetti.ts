// Tiny dependency-free confetti / emoji-rain on a single fixed canvas.

const COLORS = ["#FFBF46", "#A7371B", "#1A936F", "#5ADCDF", "#E4FDE1"];

type Particle = {
  x: number; y: number; vx: number; vy: number;
  w: number; h: number; rot: number; vr: number;
  color: string; emoji?: string; life: number; max: number;
};
type Options = { x?: number; y?: number; count?: number; emoji?: string; rain?: boolean };

let canvas: HTMLCanvasElement | null = null;
let ctx: CanvasRenderingContext2D | null = null;
let particles: Particle[] = [];
let raf = 0;

function ensureCanvas() {
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    Object.assign(canvas.style, {
      position: "fixed", inset: "0", width: "100%", height: "100%", pointerEvents: "none", zIndex: "150",
    });
    document.body.appendChild(canvas);
    ctx = canvas.getContext("2d");
  }
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function frame() {
  if (!ctx) return;
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles = particles.filter((p) => p.life < p.max && p.y < window.innerHeight + 40);
  for (const p of particles) {
    p.vy += 0.22;
    p.vx *= 0.992;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    p.life++;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = Math.min(1, (p.max - p.life) / 30);
    if (p.emoji) {
      ctx.font = `${p.w}px serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(p.emoji, 0, 0);
    } else {
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    }
    ctx.restore();
  }
  raf = particles.length ? requestAnimationFrame(frame) : 0;
  if (!raf) ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
}

export function fireConfetti({ x, y, count = 80, emoji, rain = false }: Options = {}) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  ensureCanvas();

  const ox = x ?? window.innerWidth / 2;
  const oy = y ?? window.innerHeight * 0.65;
  for (let i = 0; i < count; i++) {
    const size = emoji ? 22 + Math.random() * 14 : 6 + Math.random() * 7;
    let p: Particle;
    if (rain) {
      p = { x: Math.random() * window.innerWidth, y: -20 - Math.random() * 260, vx: (Math.random() - 0.5) * 1.6,
        vy: 1 + Math.random() * 3, w: size, h: size * 0.6, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.12,
        color: COLORS[i % COLORS.length], emoji, life: 0, max: 300 };
    } else {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 0.95;
      const speed = 7 + Math.random() * 9;
      p = { x: ox, y: oy, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, w: size, h: size * 0.55,
        rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, color: COLORS[i % COLORS.length], emoji,
        life: 0, max: 110 + Math.random() * 60 };
    }
    particles.push(p);
  }
  if (!raf) raf = requestAnimationFrame(frame);
}
