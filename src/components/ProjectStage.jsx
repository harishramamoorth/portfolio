import { useEffect, useRef, useState } from 'react';

const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (v) => v * v * (3 - 2 * v);
const wrap = (d) => ((((d + 180) % 360) + 360) % 360) - 180;
const DEG = 180 / Math.PI;
const PHONE = '(max-width: 639px)';

// Where card i (of n) sits in each of the four scenes
function layout(scene, i, n, t, p, W, H, cw) {
  const phone = W < 640;
  if (scene === 0) {
    const a = (i / n) * Math.PI * 2 + t * 0.15 + p * 5;
    const R = cw * (phone ? 1.4 : 2.6);
    const x = Math.sin(a) * R;
    return { x, y: H * (phone ? 0.14 : 0.2) - x * 0.12, z: (Math.cos(a) - 1) * R, ry: wrap(a * DEG), rz: -7, s: 1, o: clamp(Math.cos(a) * 3) };
  }
  if (scene === 1) {
    const k = (i / n + p * 1.5 + t * 0.012) % 1;
    return { x: (k - 0.5) * W * 1.25, y: (0.5 - k) * H * 1.15 + H * (phone ? 0.18 : 0.08), z: 0, ry: phone ? 35 : 48, rz: -8, s: 0.85, o: clamp(Math.min(k, 1 - k) * 10) };
  }
  if (scene === 2) {
    const a = (i / n) * Math.PI * 2 + t * 0.2;
    const r = Math.min(W, H) * 0.39;
    return { x: Math.cos(a) * r, y: Math.sin(a) * r, z: 0, ry: 0, rz: wrap(a * DEG + 90), s: Math.min(phone ? 0.62 : 0.6, (r * (phone ? 0.65 : 0.38)) / cw), o: 1 };
  }
  const cols = phone ? 2 : 4;
  const rows = 8 / cols;
  const gap = phone ? 10 : 16;
  const gw = Math.min(280, (W - gap * (cols + 1)) / cols, ((H * 0.66) / rows) * 1.6);
  const j = i % 8;
  return {
    x: ((j % cols) - (cols - 1) / 2) * (gw + gap),
    y: (Math.floor(j / cols) - (rows - 1) / 2) * (gw * 0.5625 + gap) + H * 0.06,
    z: 0, ry: 0, rz: 0, s: gw / cw, o: i < 8 ? 1 : 0,
  };
}

const SCENES = [
  { bg: '#ecebe6', color: '#14141c', title: 'I build products people use.', pos: 'items-start justify-center pt-24 sm:pt-28 text-center' },
  { bg: '#ecebe6', color: '#14141c', title: 'Every project starts as a real problem. I ship the answer.', pos: 'items-start justify-start pt-20 sm:pt-24' },
  { bg: '#0b0c12', color: '#fff', title: 'FinTech, HR, logistics and commerce.', pos: 'items-center justify-center text-center', size: 'max-w-[11rem] text-2xl' },
  { bg: '#2a3fa8', color: '#fff', title: 'Selected work', pos: 'items-start justify-center pt-20 text-center' },
];

const ProjectStage = ({ projects, onOpen }) => {
  const wrapRef = useRef(null);
  const cards = useRef([]);
  const layers = useRef([]);
  const [phone, setPhone] = useState(() => typeof window !== 'undefined' && window.matchMedia(PHONE).matches);
  // Phones draw 8 cards, not 16: half the work and less crowding
  const deck = phone ? projects : [...projects, ...projects];
  const count = deck.length;

  useEffect(() => {
    const query = window.matchMedia(PHONE);
    const update = () => setPhone(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    for (let n = el.parentElement; n && n !== document.documentElement; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.overflowX === 'hidden' || cs.overflowY === 'hidden') n.style.overflow = 'clip';
    }
    let raf = 0;
    let smooth = null;
    let last = 0;

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const rect = el.getBoundingClientRect();
      const view = el.firstElementChild;
      const W = view.clientWidth;
      const H = view.clientHeight;
      if (!H) return;
      const target = clamp(-rect.top / (rect.height - H));
      const diff = Math.abs(target - (smooth ?? target));
      smooth = smooth === null || diff > 0.28
        ? target
        : smooth + (target - smooth) * Math.min(1, dt * (W < 640 ? 18 : 14));

      const pos = smooth * 3;
      const from = Math.min(2, Math.floor(pos));
      const mix = ease(clamp((pos - from - 0.3) / 0.6));
      const cw = W < 640 ? W * 0.46 : Math.max(160, Math.min(260, W * 0.2));

      for (let i = 0; i < count; i += 1) {
        const card = cards.current[i];
        if (!card) continue;
        const a = layout(from, i, count, now / 1000, smooth, W, H, cw);
        const b = layout(from + 1, i, count, now / 1000, smooth, W, H, cw);
        const v = (k) => a[k] + (b[k] - a[k]) * mix;
        const o = v('o');
        if (card.style.width !== `${cw}px`) card.style.width = `${cw}px`;
        card.style.opacity = o;
        card.style.pointerEvents = o > 0.5 ? 'auto' : 'none';
        card.style.transform = `translate(-50%,-50%) translate3d(${v('x')}px,${v('y')}px,${v('z')}px) rotateY(${v('ry')}deg) rotateZ(${v('rz')}deg) scale(${v('s')})`;
      }
      layers.current.forEach((layer, i) => {
        if (layer) layer.style.opacity = i === from ? 1 - mix : i === from + 1 ? mix : 0;
      });
    };

    // Run the loop only while the scene is on screen, which saves phone battery
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [count]);

  return (
    <div ref={wrapRef} className="h-[200vh] md:h-[260vh] motion-reduce:hidden">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#ecebe6] supports-[height:100svh]:h-[100svh]">
        {SCENES.map((scene, i) => (
          <div key={scene.title} ref={(n) => (layers.current[i] = n)} style={{ background: scene.bg, color: scene.color, opacity: i ? 0 : 1 }}
            className={`absolute inset-0 flex px-5 sm:px-10 ${scene.pos}`}>
            <h2 className={`relative z-20 leading-tight drop-shadow-sm md:max-w-xl md:text-6xl ${scene.size || 'max-w-xs text-3xl sm:max-w-md'}`}>{scene.title}</h2>
          </div>
        ))}
        <div className="pointer-events-none absolute inset-0 [perspective:1400px]">
          {deck.map((project, i) => (
            <button key={`${project.title}-${i}`} type="button" ref={(n) => (cards.current[i] = n)} onClick={() => onOpen(project)}
              tabIndex={-1} style={{ opacity: 0 }} className="absolute left-1/2 top-1/2 will-change-transform">
              <img src={project.image} alt={project.title} decoding="async"
                className="aspect-video w-full rounded-lg bg-slate-300 object-cover shadow-lg" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectStage;
