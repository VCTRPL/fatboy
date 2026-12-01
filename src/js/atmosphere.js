// Atmosfera: fumaça e brasas desenhadas em <canvas> 2D.
// Leve: sprites pré-renderizados, pausa fora da tela e respeita "reduzir movimento".

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = matchMedia('(max-width: 767px), (pointer: coarse)').matches;
// Resolução reduzida: fumaça é difusa (meia resolução basta) e brasas são pontos de luz.
const SMOKE_SCALE = isMobile ? 0.35 : 0.5;
const EMBER_SCALE = isMobile ? 0.75 : 1;
const FRAME_MS = 1000 / 30; // atmosfera a 30 fps libera o thread principal para a rolagem

let puffSprite = null;
let emberSprite = null;
let warmSprite = null;

function tintSprite(src, color) {
  const c = document.createElement('canvas');
  c.width = src.width;
  c.height = src.height;
  const g = c.getContext('2d');
  g.drawImage(src, 0, 0);
  g.globalCompositeOperation = 'source-in';
  g.fillStyle = color;
  g.fillRect(0, 0, c.width, c.height);
  return c;
}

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
  constructor(canvas, scale = 1) {
    this.scale = scale;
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
    this.canvas.width = Math.max(1, Math.round(this.w * this.scale));
    this.canvas.height = Math.max(1, Math.round(this.h * this.scale));
    this.ctx.setTransform(this.scale, 0, 0, this.scale, 0, 0);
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
    if (now - this.last < FRAME_MS - 2) { requestAnimationFrame(this.tick); return; }
    const dt = Math.min(0.07, (now - this.last) / 1000);
    this.last = now;
    this.update(dt, now / 1000);
    this.draw();
    requestAnimationFrame(this.tick);
  }
}

class Smoke extends Layer {
  constructor(canvas, count, tint) {
    super(canvas, SMOKE_SCALE);
    this.sprite = tint === 'warm' ? (warmSprite ||= tintSprite(puffSprite ||= makePuff(), 'rgb(255,190,150)')) : (puffSprite ||= makePuff());
    this.tint = tint;
    this.count = Math.round(count * (isMobile ? 0.45 : 0.75));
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
    for (const p of this.parts) {
      const a = Math.sin(p.life * Math.PI) * 0.32;
      if (a <= 0.01) continue;
      ctx.globalAlpha = a;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      ctx.drawImage(this.sprite, -p.s / 2, -p.s / 2, p.s, p.s);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }
}

class Embers extends Layer {
  constructor(canvas, count) {
    super(canvas, EMBER_SCALE);
    this.extra = [];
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
  /** Explosão de faíscas a partir de um ponto (usada na troca de burger do hero). */
  burst(x, y, spread, n = 30) {
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.3;
      const sp = 140 + Math.random() * 320;
      this.extra.push({
        x: x + (Math.random() - 0.5) * spread * 0.5, y: y + (Math.random() - 0.5) * spread * 0.2,
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, amp: 4, freq: 2, ph: Math.random() * 10,
        size: 3 + Math.random() * 7, life: 0, speed: 0.9 + Math.random() * 0.9, flick: Math.random() * 10, burst: true,
      });
    }
    if (this.visible) this.start();
  }
  update(dt, t) {
    this.t = t;
    for (let i = this.extra.length - 1; i >= 0; i--) {
      const p = this.extra[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 1 - dt * 2.2;
      p.vy = p.vy * (1 - dt * 2.2) - 30 * dt;
      p.life += dt * p.speed;
      if (p.life >= 1) this.extra.splice(i, 1);
    }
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
    for (const p of this.parts.concat(this.extra)) {
      const fade = p.burst ? 1 - p.life : Math.sin(Math.min(1, p.life) * Math.PI);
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


/** Fogo: chamas que sobem de uma linha de base (atrás do burger do hero). */
let flameSprites = null;
function makeFlames() {
  const s = 96;
  const stops = ['255,244,200', '255,196,70', '255,110,20', '200,30,0'];
  return stops.map((rgb) => {
    const c = document.createElement('canvas');
    c.width = c.height = s;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    gr.addColorStop(0, `rgba(${rgb},1)`);
    gr.addColorStop(0.4, `rgba(${rgb},.55)`);
    gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr;
    g.fillRect(0, 0, s, s);
    return c;
  });
}
class Fire extends Layer {
  constructor(canvas, count) {
    super(canvas, isMobile ? 0.6 : 0.8);
    flameSprites ||= makeFlames();
    this.count = Math.round(count * (isMobile ? 0.55 : 1));
    this.parts = Array.from({ length: this.count }, () => this.spawn(true));
    if (reduced) { for (let i = 0; i < 40; i++) this.update(1 / 30, i / 30); this.draw(); }
  }
  spawn(initial = false) {
    const w = this.w || 600;
    const h = this.h || 500;
    // base larga (passa das bordas do burger); línguas mais altas nas laterais e no centro
    const u = Math.random();
    const edge = Math.abs(u - 0.5) * 2;
    const tall = 0.55 + 0.45 * Math.max(edge, 1 - edge * 1.6);
    return {
      x: w * (0.1 + u * 0.8), y: h * (0.88 - Math.random() * 0.04),
      vy: -h * (0.55 + Math.random() * 0.5) * tall,
      vx: (u - 0.5) * -w * 0.05,
      size: w * (0.028 + Math.random() * 0.03) * (1.1 - edge * 0.3),
      life: initial ? Math.random() : 0,
      speed: 1.1 + Math.random() * 0.9,
      ph: Math.random() * 10,
    };
  }
  update(dt, t) {
    this.t = t;
    for (let i = 0; i < this.parts.length; i++) {
      const p = this.parts[i];
      p.life += dt * p.speed;
      if (p.life >= 1) { this.parts[i] = this.spawn(); continue; }
      p.y += p.vy * dt;
      p.x += (p.vx + Math.sin(t * 9 + p.ph + p.y * 0.02) * this.w * 0.06) * dt;
    }
  }
  draw() {
    const { ctx } = this;
    ctx.clearRect(0, 0, this.w, this.h);
    ctx.globalCompositeOperation = 'lighter';
    for (const p of this.parts) {
      const l = p.life;
      const spr = flameSprites[Math.min(3, Math.floor(l * 4))];
      const s = p.size * (1.15 - l * 0.85);
      ctx.globalAlpha = (l < 0.1 ? l / 0.1 : 1 - (l - 0.1) / 0.9) * 0.6;
      ctx.drawImage(spr, p.x - s, p.y - s * 2.2, s * 2, s * 4.4);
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
  root.querySelectorAll('canvas[data-fire]').forEach((c) => {
    if (!c._fx) c._fx = new Fire(c, +c.dataset.fire || 70);
  });
}
