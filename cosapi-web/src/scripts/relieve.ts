// Curvas de nivel (marching squares) sobre un campo suave. Arte propio: reemplaza a la foto de portada hasta tener fotos reales de obra.
const rng = (s: number) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
type Campo = (x: number, y: number, t: number, px?: number, py?: number) => number;
function campo(seed: number): Campo {
  const r = rng(seed * 7919 + 13), w = Array.from({ length: 5 }, () => ({ a: .5 + r() * .6, k: .6 + r() * 1.6, t: r() * 6.28, p: r() * 6.28, s: (r() - .5) * .35 }));
  return (x, y, t, px, py) => {
    let v = 0;
    for (const q of w) v += q.a * Math.sin(q.k * (x * Math.cos(q.t) + y * Math.sin(q.t)) * 3 + q.p + q.s * t);
    if (px !== undefined && py !== undefined) { const dx = x - px, dy = y - py; v += 1.6 * Math.exp(-(dx * dx + dy * dy) * 14); }
    return v;
  };
}
function pintar(cv: HTMLCanvasElement, f: Campo, t: number, px: number | undefined, py: number | undefined, cols: number, niveles: number, ancho: number, color: (i: number) => string) {
  const dpr = Math.min(devicePixelRatio || 1, 2), W = cv.clientWidth, H = cv.clientHeight;
  if (!W || !H) return;
  if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  const c = cv.getContext('2d')!; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
  const rows = Math.max(8, Math.round(cols * H / W)), ax = W / H > 1 ? W / H : 1, ay = W / H > 1 ? 1 : H / W;
  const g: number[][] = [];
  for (let j = 0; j <= rows; j++) { g[j] = []; for (let i = 0; i <= cols; i++) g[j][i] = f(i / cols * ax, j / rows * ay, t, px, py); }
  const sx = W / cols, sy = H / rows; c.lineWidth = ancho; c.lineJoin = 'round';
  for (let L = 0; L < niveles; L++) {
    const lv = -2.6 + L * (5.2 / niveles); c.strokeStyle = color(L); c.beginPath();
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const a = g[j][i], b = g[j][i + 1], d = g[j + 1][i], e = g[j + 1][i + 1];
      const k = (a > lv ? 8 : 0) | (b > lv ? 4 : 0) | (e > lv ? 2 : 0) | (d > lv ? 1 : 0); if (k === 0 || k === 15) continue;
      const x0 = i * sx, y0 = j * sy;
      const T = [x0 + sx * (lv - a) / (b - a), y0], R = [x0 + sx, y0 + sy * (lv - b) / (e - b)], B = [x0 + sx * (lv - d) / (e - d), y0 + sy], Lf = [x0, y0 + sy * (lv - a) / (d - a)];
      let s: number[][][] = [];
      switch (k) { case 1: case 14: s = [[Lf, B]]; break; case 2: case 13: s = [[B, R]]; break; case 3: case 12: s = [[Lf, R]]; break; case 4: case 11: s = [[T, R]]; break; case 6: case 9: s = [[T, B]]; break; case 7: case 8: s = [[Lf, T]]; break; case 5: s = [[Lf, T], [B, R]]; break; case 10: s = [[Lf, B], [T, R]]; break; }
      for (const [p, q] of s) { c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); }
    }
    c.stroke();
  }
}
export function iniciarRelieve(reducir: boolean) {
  document.querySelectorAll<HTMLCanvasElement>('canvas[data-relieve]').forEach((cv) => {
    const seed = +(cv.dataset.relieve || 1), animado = cv.dataset.animado === 'si' && !reducir;
    const f = campo(seed), cols = +(cv.dataset.cols || 90), niveles = +(cv.dataset.niveles || 18);
    const col = (i: number) => (i % 4 === 0 ? 'rgba(0,164,228,.55)' : 'rgba(0,164,228,.22)');
    let t = 0, px: number | undefined, py: number | undefined, vis = true, last = 0;
    const dibujar = () => pintar(cv, f, t, px, py, cols, niveles, 1, col);
    dibujar(); addEventListener('resize', dibujar);
    if (!animado) return;
    new IntersectionObserver((e) => { vis = e[0].isIntersecting; }).observe(cv);
    const host = cv.parentElement!;
    host.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(), W = r.width, H = r.height; px = (e.clientX - r.left) / W * (W / H > 1 ? W / H : 1); py = (e.clientY - r.top) / H * (W / H > 1 ? 1 : H / W); });
    host.addEventListener('pointerleave', () => { px = py = undefined; });
    const loop = (ts: number) => { if (vis && ts - last > 40) { last = ts; t += .04; dibujar(); } requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  });
}
