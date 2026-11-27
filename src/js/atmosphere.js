// Atmosfera: fumaça e brasas desenhadas em <canvas> 2D.
// Leve: sprites pré-renderizados, pausa fora da tela e respeita "reduzir movimento".

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = matchMedia('(max-width: 767px), (pointer: coarse)').matches;
const DPR = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);

let puffSprite = null;
let emberSprite = null;

function makePuff() {
  // fumaça: ruído fractal (value noise) com queda radial -> fiapos irregulares
  const s = 160;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const g = c.getContext('2d');
  const N = 16;
  const grid = Array.from({ length: (N + 1) * (N + 1) }, () => Math.random());
  const at = (x, y) => grid[(y % N) * (N + 1) + (x % N)];
  const smooth = (t) => t * t * (3 - 2 * t);
  const noise = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = smooth(x - xi), yf = smooth(y - yi);
    const a = at(xi, yi), b = at(xi + 1, yi), c2 = at(xi, yi + 1), d = at(xi + 1, yi + 1);
    return a + (b - a) * xf + (c2 - a) * yf + (a - b - c2 + d) * xf * yf;
  };
  const im = g.createImageData(s, s);
  for (let y = 0; y < s; y++) {
    for (let x = 0; x < s; x++) {
      let n = 0, amp = 0.5, f = 3 / s;
      for (let o = 0; o < 5; o++) { n += noise(x * f * N / 3, y * f * N / 3) * amp; amp *= 0.5; f *= 2; }
      const dx = (x - s / 2) / (s / 2), dy = (y - s / 2) / (s / 2);
      const fall = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy));
      const v = Math.max(0, n - 0.32) * 1.9 * fall * fall;
      const i = (y * s + x) * 4;
      im.data[i] = im.data[i + 1] = im.data[i + 2] = 255;
      im.data[i + 3] = Math.min(255, v * 255);
    }
  }
  g.putImageData(im, 0, 0);
  return c;
}

function makeEmber() {
  const s = 64;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  grd.addColorStop(0, 'rgba(255,240,200,1)');
  grd.addColorStop(0.12, 'rgba(255,170,70,0.95)');
  grd.addColorStop(0.35, 'rgba(255,80,20,0.35)');
  grd.addColorStop(1, 'rgba(255,40,0,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, s, s);
  return c;
}

class Layer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.visible = false;
    this.running = false;
    this.last = 0;
    this.resize = this.resize.bind(this);
    this.tick = this.tick.bind(this);
    this.resize();
    new ResizeObserver(this.resize).observe(canvas);
    new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting;
      this.visible ? this.start() : this.stop();
    }, { rootMargin: '100px' }).observe(canvas);
    document.addEventListener('visibilitychange', () => (document.hidden ? this.stop() : this.visible && this.start()));
  }
  resize() {
    const r = this.canvas.getBoundingClientRect();
    this.w = Math.max(1, r.width);
    this.h = Math.max(1, r.height);
    this.canvas.width = Math.round(this.w * DPR);
    this.canvas.height = Math.round(this.h * DPR);
    this.ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    this.onResize?.();
    if (reduced && this.parts) this.draw(0);
  }
  start() {
    if (this.running || reduced) return;
    this.running = true;
    this.last = performance.now();
    requestAnimationFrame(this.tick);
  }
  stop() { this.running = false; }
  tick(now) {
    if (!this.running) return;
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    this.update(dt, now / 1000);
    this.draw();
    requestAnimationFrame(this.tick);
  }
}

class Smoke extends Layer {
  constructor(canvas, count, tint) {
    super(canvas);
    puffSprite ||= makePuff();
    this.tint = tint;
    this.count = Math.round(count * (isMobile ? 0.55 : 1));
    this.parts = Array.from({ length: this.count }, () => this.spawn(true));
    if (reduced) this.draw();
  }
  spawn(initial = false) {
    const w = this.w || 1000;
    const h = this.h || 800;
    return {
      x: Math.random() * w,
      y: initial ? Math.random() * h : h + 100,
      vx: (Math.random() - 0.3) * 14,
      vy: -(10 + Math.random() * 22),
      r: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.15,
      s: (0.6 + Math.random() * 1.4) * Math.max(w, h) * 0.0016 * 160,
      life: initial ? Math.random() : 0,
      speed: 0.035 + Math.random() * 0.05,
    };
  }
  update(dt) {
    for (let i = 0; i < this.parts.length; i++) {
      const p = this.parts[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.r += p.vr * dt;
      p.s += dt * 6;
      p.life += dt * p.speed;
      if (p.life >= 1) this.parts[i] = this.spawn();
    }
  }
  draw() {
    const { ctx } = this;
    ctx.clearRect(0, 0, this.w, this.h);
    if (this.tint === 'warm') ctx.filter = 'sepia(0.6) saturate(2) hue-rotate(-20deg)';
    for (const p of this.parts) {
      const a = Math.sin(p.life * Math.PI) * 0.32;
      if (a <= 0.01) continue;
      ctx.globalAlpha = a;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      ctx.drawImage(puffSprite, -p.s / 2, -p.s / 2, p.s, p.s);
      ctx.restore();
    }
    ctx.filter = 'none';
    ctx.globalAlpha = 1;
  }
}

class Embers extends Layer {
  constructor(canvas, count) {
    super(canvas);
    emberSprite ||= makeEmber();
    this.count = Math.round(count * (isMobile ? 0.45 : 1));
    this.parts = Array.from({ length: this.count }, () => this.spawn(true));
    if (reduced) this.draw();
  }
  spawn(initial = false) {
    const w = this.w || 1000;
    const h = this.h || 800;
    return {
      x: Math.random() * w,
      y: initial ? h * (0.3 + Math.random() * 0.7) : h + 10,
      vy: -(30 + Math.random() * 70),
      amp: 10 + Math.random() * 30,
      freq: 0.6 + Math.random() * 1.6,
      ph: Math.random() * 10,
      size: 4 + Math.random() * 9,
      life: initial ? Math.random() * 0.6 : 0,
      speed: 0.12 + Math.random() * 0.25,
      flick: Math.random() * 10,
    };
  }
  update(dt, t) {
    this.t = t;
    for (let i = 0; i < this.parts.length; i++) {
      const p = this.parts[i];
      p.y += p.vy * dt;
      p.life += dt * p.speed;
      if (p.life >= 1 || p.y < -20) this.parts[i] = this.spawn();
    }
  }
  draw() {
    const { ctx } = this;
    const t = this.t || 0;
    ctx.clearRect(0, 0, this.w, this.h);
    ctx.globalCompositeOperation = 'lighter';
    for (const p of this.parts) {
      const fade = Math.sin(Math.min(1, p.life) * Math.PI);
      const flick = 0.65 + 0.35 * Math.sin(t * 12 + p.flick);
      const a = fade * flick;
      if (a <= 0.02) continue;
      const x = p.x + Math.sin(t * p.freq + p.ph) * p.amp;
      const s = p.size * (1 - p.life * 0.5);
      ctx.globalAlpha = a;
      ctx.drawImage(emberSprite, x - s, p.y - s, s * 2, s * 2);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }
}

export function initAtmosphere(root = document) {
  root.querySelectorAll('canvas[data-smoke]').forEach((c) => {
    if (!c._fx) c._fx = new Smoke(c, +c.dataset.smoke || 12, c.dataset.smokeTint);
  });
  root.querySelectorAll('canvas[data-embers]').forEach((c) => {
    if (!c._fx) c._fx = new Embers(c, +c.dataset.embers || 40);
  });
}
