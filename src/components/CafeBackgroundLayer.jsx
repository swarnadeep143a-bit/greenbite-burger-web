import React, { useEffect, useRef } from 'react';

/**
 * Tactile Cafe Background Layer:
 * - Warm paper grain texture (pointer-events-none)
 * - Soft glowing cafe atmosphere orbs
 * - Playful hand-drawn culinary doodles (herb leaves, sesame specks, stamps, wavy lines)
 *   that subtly parallax-drift with the user's cursor across the page.
 */
export default function CafeBackgroundLayer() {
  const layerSlowRef = useRef(null);
  const layerMidRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId;

    const onPointerMove = (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.06;
      curY += (targetY - curY) * 0.06;

      if (layerSlowRef.current) {
        layerSlowRef.current.style.transform = `translate3d(${(-curX * 14).toFixed(1)}px, ${(-curY * 10).toFixed(1)}px, 0)`;
      }
      if (layerMidRef.current) {
        layerMidRef.current.style.transform = `translate3d(${(curX * 22).toFixed(1)}px, ${(curY * 16).toFixed(1)}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle warm radial cafe light pools */}
      <div
        className="absolute -top-32 -left-32 w-[540px] h-[540px] rounded-full opacity-55"
        style={{
          background: 'radial-gradient(circle, rgba(255,248,236,0.9) 0%, rgba(255,248,236,0) 70%)',
        }}
      />
      <div
        className="absolute top-[42%] -left-24 w-[480px] h-[480px] rounded-full opacity-40"
        style={{
          background: 'radial-gradient(circle, rgba(255,148,64,0.35) 0%, rgba(255,148,64,0) 70%)',
        }}
      />
      <div
        className="absolute bottom-[12%] -right-24 w-[520px] h-[520px] rounded-full opacity-35"
        style={{
          background: 'radial-gradient(circle, rgba(241,91,68,0.28) 0%, rgba(241,91,68,0) 70%)',
        }}
      />

      {/* Tactile Printed Menu Dot Grid */}
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage: 'radial-gradient(#9E4716 1.15px, transparent 1.15px)',
          backgroundSize: '34px 34px',
        }}
      />

      {/* Slow Parallax Layer: Cafe Stamps & Botanical Herb Silhouettes */}
      <div ref={layerSlowRef} className="absolute inset-0 will-change-transform">
        {/* Top-left subtle herb leaf doodle */}
        <svg
          viewBox="0 0 120 120"
          className="absolute top-28 left-6 sm:left-14 w-20 sm:w-24 text-[#8C390E] opacity-[0.11]"
          fill="none"
        >
          <path
            d="M22 95 C24 52, 54 24, 96 20 C94 64, 66 94, 22 95 Z"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M22 95 C46 70, 68 48, 92 24"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path d="M46 70 L66 72 M58 56 L78 56" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>

        {/* Mid-left retro burger stamp outline */}
        <svg
          viewBox="0 0 140 140"
          className="hidden md:block absolute top-[48%] left-8 w-28 text-[#8C390E] opacity-[0.09] -rotate-12"
          fill="none"
        >
          <circle cx="70" cy="70" r="60" stroke="currentColor" strokeWidth="2.5" strokeDasharray="6 6" />
          <path d="M38 64 C38 46, 102 46, 102 64 Z" stroke="currentColor" strokeWidth="2.8" />
          <path d="M34 74 Q46 68 58 74 T82 74 T106 74" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
          <rect x="38" y="82" width="64" height="10" rx="5" stroke="currentColor" strokeWidth="2.8" />
        </svg>

        {/* Bottom-right floating sesame & spice sparkles */}
        <svg
          viewBox="0 0 160 160"
          className="absolute bottom-[22%] right-6 sm:right-14 w-28 text-[#8C390E] opacity-[0.1]"
          fill="none"
        >
          <path d="M80 18 L86 42 L110 48 L86 54 L80 78 L74 54 L50 48 L74 42 Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="32" cy="110" r="8" stroke="currentColor" strokeWidth="2.4" />
          <ellipse cx="122" cy="118" rx="11" ry="6" transform="rotate(-25 122 118)" stroke="currentColor" strokeWidth="2.4" />
        </svg>
      </div>

      {/* Mid Parallax Layer: Floating Sesame Seeds & Flavor Swirls */}
      <div ref={layerMidRef} className="absolute inset-0 will-change-transform">
        <svg
          viewBox="0 0 1200 800"
          className="w-full h-full opacity-[0.14] text-[#9B4211]"
          fill="currentColor"
          preserveAspectRatio="xMidYMid slice"
        >
          <ellipse cx="140" cy="210" rx="6" ry="3.2" transform="rotate(24 140 210)" />
          <ellipse cx="460" cy="130" rx="5.5" ry="3" transform="rotate(-18 460 130)" />
          <ellipse cx="260" cy="610" rx="6.5" ry="3.2" transform="rotate(40 260 610)" />
          <ellipse cx="1060" cy="540" rx="6" ry="3.2" transform="rotate(-32 1060 540)" />
          <ellipse cx="780" cy="700" rx="5.5" ry="3" transform="rotate(14 780 700)" />
          <circle cx="340" cy="360" r="3.5" />
          <circle cx="940" cy="280" r="3.5" />
        </svg>
      </div>

      {/* Fine Analog Paper Film Grain */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.035] mix-blend-multiply">
        <filter id="cafePaperNoise">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#cafePaperNoise)" />
      </svg>
    </div>
  );
}
