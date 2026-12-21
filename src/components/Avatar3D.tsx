import React, { useEffect, useRef } from 'react';
import portrait from '../assets/images/fidelis-portrait.jpg';

/**
 * Live 3D avatar: the portrait card tilts in perspective and the
 * head/eyes layer parallaxes toward the mouse anywhere in the hero,
 * smoothed with requestAnimationFrame lerp so the gaze follows
 * the cursor. Falls back to a gentle idle sway on touch devices
 * and respects prefers-reduced-motion.
 */
export const Avatar3D: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const badge1Ref = useRef<HTMLDivElement>(null);
  const badge2Ref = useRef<HTMLDivElement>(null);
  const badge3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let tx = 0, ty = 0; // target -1..1
    let cx = 0, cy = 0; // current
    let raf = 0;
    let t = 0;

    const onMove = (e: MouseEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onLeave = () => { tx = 0; ty = 0; };

    const tick = () => {
      t += 0.016;
      const idleX = reduced ? 0 : Math.sin(t * 0.7) * 0.12;
      const idleY = reduced ? 0 : Math.cos(t * 0.55) * 0.08;
      const gx = tx === 0 && ty === 0 ? idleX : tx;
      const gy = tx === 0 && ty === 0 ? idleY : ty;
      cx += (gx - cx) * 0.06;
      cy += (gy - cy) * 0.06;

      if (cardRef.current) {
        cardRef.current.style.transform =
          `rotateY(${(cx * 16).toFixed(2)}deg) rotateX(${(-cy * 12).toFixed(2)}deg) translateZ(0)`;
      }
      if (imgRef.current) {
        // Head/eyes layer shifts toward cursor = gaze-follow feel
        imgRef.current.style.transform =
          `scale(1.18) translate(${(cx * 14).toFixed(1)}px, ${(cy * 10).toFixed(1)}px)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${(cx * 30).toFixed(1)}px, ${(cy * 22).toFixed(1)}px)`;
        glowRef.current.style.opacity = String(0.55 + Math.abs(cx) * 0.3);
      }
      const badges: Array<[React.RefObject<HTMLDivElement | null>, number]> = [
        [badge1Ref, 34], [badge2Ref, -26], [badge3Ref, 20],
      ];
      for (const [ref, depth] of badges) {
        if (ref.current) {
          ref.current.style.transform =
            `translate3d(${(cx * depth).toFixed(1)}px, ${(cy * depth * 0.7 + Math.sin(t * 1.4 + depth) * 4).toFixed(1)}px, 60px)`;
        }
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative mx-auto w-full max-w-[420px]" style={{ perspective: '1100px' }}>
      <div ref={glowRef} className="absolute -inset-8 rounded-full bg-[#BEF264]/20 blur-3xl pointer-events-none will-change-transform" />
      <div
        ref={cardRef}
        className="relative rounded-3xl border border-[#BEF264]/30 bg-[#111] shadow-[0_40px_80px_rgba(0,0,0,0.6)] overflow-hidden will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            ref={imgRef}
            src={portrait}
            alt="Fidelis Emmanuel Sibe — 3D avatar portrait that follows your mouse"
            className="h-full w-full object-cover object-top will-change-transform"
            loading="eager"
            referrerPolicy="no-referrer"
            onError={(e) => { (e.currentTarget as HTMLImageElement).src = 'https://i.postimg.cc/q0f9bsXk/In-Shot-20260803-010951443.jpg'; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between" style={{ transform: 'translateZ(50px)' }}>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#BEF264]">Live 3D Avatar</p>
              <p className="text-white font-bold text-lg leading-tight">Fidelis Emmanuel Sibe</p>
              <p className="text-[#AAA] text-xs">Move your mouse — I follow you 👀</p>
            </div>
            <span className="flex items-center gap-1.5 rounded-full border border-[#BEF264]/40 bg-black/60 px-2.5 py-1 font-mono text-[10px] text-[#BEF264]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#BEF264] animate-pulse" /> ONLINE
            </span>
          </div>
        </div>
      </div>

      <div ref={badge1Ref} className="absolute -left-4 top-10 rounded-xl border border-[#262626] bg-[#111]/90 px-3 py-2 shadow-xl will-change-transform sm:-left-10">
        <p className="font-mono text-[10px] font-bold text-white">React · TypeScript</p>
        <p className="font-mono text-[9px] text-[#888]">Full-Stack Developer</p>
      </div>
      <div ref={badge2Ref} className="absolute -right-3 top-1/3 rounded-xl border border-[#262626] bg-[#111]/90 px-3 py-2 shadow-xl will-change-transform sm:-right-8">
        <p className="font-mono text-[10px] font-bold text-[#BEF264]">Gemini AI · APIs</p>
        <p className="font-mono text-[9px] text-[#888]">AI Product Builder</p>
      </div>
      <div ref={badge3Ref} className="absolute -left-2 bottom-14 rounded-xl border border-[#262626] bg-[#111]/90 px-3 py-2 shadow-xl will-change-transform sm:-left-6">
        <p className="font-mono text-[10px] font-bold text-white">Supabase · PostgreSQL</p>
        <p className="font-mono text-[9px] text-[#888]">WebAuthn · Geofencing</p>
      </div>
    </div>
  );
};
