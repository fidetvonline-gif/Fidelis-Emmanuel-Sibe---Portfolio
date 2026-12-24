import React, { useEffect, useRef, useState } from 'react';
import portrait from '../assets/images/fidelis-portrait.jpg';
import { computeGaze, normalizePointer } from '../utils/gaze';

/**
 * Live interactive hero avatar: a layered SVG developer character whose
 * pupils, brows and head genuinely follow the visitor's mouse (desktop),
 * finger (touch) or a gentle idle wander (mobile). Blinking + breathing
 * idle keep it alive. One rAF lerp loop, CSS/SVG transforms only — no
 * WebGL or model download, so it is fast and cannot fail to load.
 * "Real photo" toggle swaps in Fidelis's actual portrait (also the
 * fallback). Respects prefers-reduced-motion (static centred gaze).
 */
export const Avatar3D: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const pupilLRef = useRef<SVGGElement>(null);
  const pupilRRef = useRef<SVGGElement>(null);
  const browRef = useRef<SVGGElement>(null);
  const bodyRef = useRef<SVGGElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [showPhoto, setShowPhoto] = useState(false);

  useEffect(() => {
    if (showPhoto) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let tx = 0, ty = 0, cx = 0, cy = 0, lastPointer = 0, raf = 0, t = 0;

    const setFromPoint = (clientX: number, clientY: number) => {
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = normalizePointer(clientX, clientY, r.left + r.width / 2, r.top + r.height * 0.38, window.innerWidth / 2, window.innerHeight / 2);
      tx = p.nx; ty = p.ny; lastPointer = performance.now();
    };
    const onMouse = (e: MouseEvent) => setFromPoint(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => { const touch = e.touches[0]; if (touch) setFromPoint(touch.clientX, touch.clientY); };
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      tx = Math.max(-1, Math.min(1, e.gamma / 35));
      ty = Math.max(-1, Math.min(1, (e.beta - 45) / 35));
      lastPointer = performance.now();
    };

    const tick = () => {
      t += 0.016;
      const idle = performance.now() - lastPointer > 3000;
      const gx = reduced ? 0 : idle ? Math.sin(t * 0.6) * 0.45 : tx;
      const gy = reduced ? 0 : idle ? Math.cos(t * 0.45) * 0.28 : ty;
      cx += (gx - cx) * 0.09;
      cy += (gy - cy) * 0.09;
      const g = computeGaze(cx, cy);
      if (headRef.current) headRef.current.style.transform = `translate(${g.headX.toFixed(2)}px, ${g.headY.toFixed(2)}px) rotate(${g.headRotate.toFixed(2)}deg)`;
      const pupil = `translate(${g.pupilX.toFixed(2)}px, ${g.pupilY.toFixed(2)}px)`;
      if (pupilLRef.current) pupilLRef.current.style.transform = pupil;
      if (pupilRRef.current) pupilRRef.current.style.transform = pupil;
      if (browRef.current) browRef.current.style.transform = `translateY(${g.browY.toFixed(2)}px)`;
      if (bodyRef.current && !reduced) bodyRef.current.style.transform = `translateY(${(Math.sin(t * 1.6) * 2.5).toFixed(2)}px)`;
      if (cardRef.current && !reduced) cardRef.current.style.transform = `rotateY(${(cx * 5).toFixed(2)}deg) rotateX(${(-cy * 4).toFixed(2)}deg)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouse, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('deviceorientation', onTilt);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('deviceorientation', onTilt);
      cancelAnimationFrame(raf);
    };
  }, [showPhoto]);

  return (
    <div ref={wrapRef} className="relative mx-auto w-full max-w-[420px]" style={{ perspective: '1100px' }}>
      <style>{`
        @keyframes avatar-blink { 0%, 92%, 100% { transform: scaleY(0); } 95% { transform: scaleY(1); } }
        .avatar-eyelid { transform-origin: center; transform-box: fill-box; animation: avatar-blink 4.6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .avatar-eyelid { animation: none; } }
      `}</style>
      <div className="absolute -inset-8 rounded-full bg-[#BEF264]/15 blur-3xl pointer-events-none" />
      <div ref={cardRef} className="relative overflow-hidden rounded-3xl border border-[#BEF264]/30 bg-[#111] shadow-[0_40px_80px_rgba(0,0,0,0.6)] will-change-transform" style={{ transformStyle: 'preserve-3d' }}>
        <div className="relative aspect-[4/5]">
          {showPhoto ? (
            <img src={portrait} alt="Fidelis Emmanuel Sibe" className="h-full w-full object-cover object-top" loading="eager" />
          ) : (
            <svg viewBox="0 0 400 500" className="h-full w-full" role="img" aria-label="Interactive avatar of Fidelis Emmanuel Sibe — its eyes follow your cursor">
              <defs>
                <linearGradient id="av-bg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#16210f" /><stop offset="55%" stopColor="#0d120b" /><stop offset="100%" stopColor="#0a0a0a" />
                </linearGradient>
                <linearGradient id="av-shirt" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1f2a1a" /><stop offset="100%" stopColor="#111711" />
                </linearGradient>
              </defs>
              <rect width="400" height="500" fill="url(#av-bg)" />
              <g opacity="0.5" fontFamily="monospace" fontSize="13">
                <text x="26" y="58" fill="#BEF264">{'const fidelis = {'}</text>
                <text x="46" y="82" fill="#8a9a7b">role: 'Software Engineer',</text>
                <text x="46" y="106" fill="#8a9a7b">builds: ['web', 'apps', 'AI'],</text>
                <text x="26" y="130" fill="#BEF264">{'};'}</text>
                <text x="252" y="452" fill="#5c6b52">{'// Akwa Ibom, NG'}</text>
              </g>
              <circle cx="200" cy="215" r="132" fill="#BEF264" opacity="0.08" />
              <g ref={bodyRef} style={{ willChange: 'transform' }}>
                <path d="M70 500 C78 408 128 372 200 372 C272 372 322 408 330 500 Z" fill="url(#av-shirt)" />
                <path d="M168 378 L200 452 L232 378 L214 368 L200 398 L186 368 Z" fill="#BEF264" />
                <path d="M138 356 C150 410 250 410 262 356" fill="none" stroke="#262626" strokeWidth="13" strokeLinecap="round" />
                <rect x="122" y="338" width="30" height="44" rx="12" fill="#1c1c1c" stroke="#BEF264" strokeOpacity="0.5" />
                <rect x="248" y="338" width="30" height="44" rx="12" fill="#1c1c1c" stroke="#BEF264" strokeOpacity="0.5" />
                <rect x="182" y="318" width="36" height="58" rx="14" fill="#7a4b2a" />
                <path d="M182 318 h36 v22 c-12 8 -24 8 -36 0 Z" fill="#63391e" />
              </g>
              <g ref={headRef} style={{ transformOrigin: '200px 300px', willChange: 'transform' }}>
                <ellipse cx="124" cy="232" rx="15" ry="22" fill="#7a4b2a" />
                <ellipse cx="276" cy="232" rx="15" ry="22" fill="#7a4b2a" />
                <path d="M200 108 C252 108 278 152 278 214 C278 282 244 336 200 336 C156 336 122 282 122 214 C122 152 148 108 200 108 Z" fill="#8a5a34" />
                <path d="M122 206 C118 128 152 92 200 92 C248 92 282 128 278 206 C272 160 252 138 200 138 C148 138 128 160 122 206 Z" fill="#14100d" />
                <path d="M140 268 C150 322 172 344 200 344 C228 344 250 322 260 268 C246 306 226 318 200 318 C174 318 154 306 140 268 Z" fill="#1a140f" opacity="0.92" />
                <g ref={browRef} style={{ willChange: 'transform' }}>
                  <path d="M146 196 Q166 186 188 194" fill="none" stroke="#14100d" strokeWidth="7" strokeLinecap="round" />
                  <path d="M212 194 Q234 186 254 196" fill="none" stroke="#14100d" strokeWidth="7" strokeLinecap="round" />
                </g>
                <ellipse cx="167" cy="218" rx="17" ry="11" fill="#ffffff" />
                <ellipse cx="233" cy="218" rx="17" ry="11" fill="#ffffff" />
                <g ref={pupilLRef} style={{ willChange: 'transform' }}>
                  <circle cx="167" cy="218" r="7.5" fill="#241610" /><circle cx="169.5" cy="215.5" r="2.4" fill="#ffffff" />
                </g>
                <g ref={pupilRRef} style={{ willChange: 'transform' }}>
                  <circle cx="233" cy="218" r="7.5" fill="#241610" /><circle cx="235.5" cy="215.5" r="2.4" fill="#ffffff" />
                </g>
                <ellipse className="avatar-eyelid" cx="167" cy="218" rx="18" ry="12" fill="#8a5a34" />
                <ellipse className="avatar-eyelid" cx="233" cy="218" rx="18" ry="12" fill="#8a5a34" />
                {/* glasses, like Fidelis wears */}
                <g fill="none" stroke="#d9d9d9" strokeWidth="3.5">
                  <rect x="140" y="200" width="54" height="38" rx="10" />
                  <rect x="206" y="200" width="54" height="38" rx="10" />
                  <path d="M194 212 Q200 206 206 212" />
                  <path d="M140 210 L124 202 M260 210 L276 202" />
                </g>
                <path d="M200 228 L192 256 Q200 262 208 256" fill="none" stroke="#6e4423" strokeWidth="4" strokeLinecap="round" />
                <path d="M176 284 Q200 300 224 284" fill="none" stroke="#3d2312" strokeWidth="5" strokeLinecap="round" />
                <path d="M182 288 Q200 298 218 288 Q200 306 182 288 Z" fill="#ffffff" opacity="0.9" />
              </g>
            </svg>
          )}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
            <div className="flex items-center gap-3">
              <img src={portrait} alt="" className="h-11 w-11 rounded-full border-2 border-[#BEF264]/70 object-cover object-top" loading="lazy" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#BEF264]">Software Engineer</p>
                <p className="text-white font-bold text-base leading-tight">Fidelis Emmanuel Sibe</p>
                <p className="text-[#AAA] text-xs">Full-Stack Web Developer · AI Product Builder</p>
              </div>
            </div>
            <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-[#BEF264]/40 bg-black/60 px-2.5 py-1 font-mono text-[10px] text-[#BEF264]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#BEF264] animate-pulse" /> ONLINE
            </span>
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#888]">{showPhoto ? 'Real photo' : 'Move your mouse — he watches'}</p>
        <button type="button" onClick={() => setShowPhoto((v) => !v)} aria-pressed={showPhoto} className="min-h-11 rounded border border-[#262626] bg-[#111] px-4 font-mono text-[11px] font-bold uppercase tracking-wider text-[#AAA] transition-colors hover:border-[#BEF264]/60 hover:text-[#BEF264]">
          {showPhoto ? 'Live avatar' : 'Real photo'}
        </button>
      </div>
    </div>
  );
};
