import React, { useEffect, useRef, useState } from 'react';

/**
 * Interactive 3D-styled bearded chef character holding a burger.
 * Tracks the user's pointer anywhere on the page:
 * - Head tilts smoothly in 3D perspective (rotateY, rotateX, rotateZ)
 * - Facial features use 2.5D depth parallax (ears shift opposite to nose/hair)
 * - Left & right eyes/irises/pupils independently track the cursor inside clipped sockets
 * - Natural periodic blinking + subtle hover excitement
 */
export default function InteractiveChefCharacter({ className = '' }) {
  const containerRef = useRef(null);
  const headStageRef = useRef(null);

  // Target & current normalized look vectors [-1, 1]
  const targetRef = useRef({ x: 0, y: 0, proximity: 0 });
  const pointerScreenRef = useRef({ x: null, y: null });

  // Spring-interpolated state for head (weightier) & eyes (snappier)
  const headRef = useRef({ x: 0, y: 0, z: 0 });
  const eyeRef = useRef({ x: 0, y: 0 });
  const [, setTick] = useState(0); // lightweight RAF commit via DOM refs below!

  // Direct DOM refs for zero-lag 60fps transforms without React re-render overhead
  const head3DRef = useRef(null);
  const backHairEarsRef = useRef(null);
  const faceBaseRef = useRef(null);
  const frontFeaturesRef = useRef(null);
  const browsRef = useRef(null);
  const leftPupilRef = useRef(null);
  const rightPupilRef = useRef(null);
  const heldBurgerRef = useRef(null);

  const [isBlinking, setIsBlinking] = useState(false);

  // Periodic natural blink timer
  useEffect(() => {
    let timeoutId;
    const scheduleBlink = () => {
      const nextDelay = 2400 + Math.random() * 2800;
      timeoutId = setTimeout(() => {
        setIsBlinking(true);
        setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 140);
      }, nextDelay);
    };
    scheduleBlink();
    return () => clearTimeout(timeoutId);
  }, []);

  // Global pointer tracking across the entire viewport & scroll updates
  useEffect(() => {
    const updateTargetFromPointer = () => {
      const { x: clientX, y: clientY } = pointerScreenRef.current;
      if (clientX === null || clientY === null || !headStageRef.current) return;

      const rect = headStageRef.current.getBoundingClientRect();
      const headCenterX = rect.left + rect.width * 0.52;
      const headCenterY = rect.top + rect.height * 0.36;

      const rawDx = clientX - headCenterX;
      const rawDy = clientY - headCenterY;
      const dist = Math.hypot(rawDx, rawDy);

      // Soft non-linear normalization so near-range & far-page movements both feel responsive
      const maxRangeX = Math.max(window.innerWidth * 0.45, 320);
      const maxRangeY = Math.max(window.innerHeight * 0.45, 280);

      const nx = Math.max(-1, Math.min(1, rawDx / maxRangeX));
      const ny = Math.max(-1, Math.min(1, rawDy / maxRangeY));

      // Emphasize small angles around the character so eyes visibly lock on nearby UI too
      const curve = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.78);
      const proximity = Math.max(0, 1 - dist / 420);

      targetRef.current = {
        x: curve(nx),
        y: curve(ny),
        proximity,
      };
    };

    const handlePointerMove = (e) => {
      pointerScreenRef.current = { x: e.clientX, y: e.clientY };
      updateTargetFromPointer();
    };

    const handlePointerLeave = () => {
      pointerScreenRef.current = { x: null, y: null };
      targetRef.current = { x: 0, y: 0, proximity: 0 };
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', updateTargetFromPointer, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', updateTargetFromPointer);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  // 60fps smooth spring-lerp animation loop directly updating transform attributes
  useEffect(() => {
    let rafId;
    const startTime = performance.now();

    const animate = (now) => {
      const t = (now - startTime) / 1000;
      const target = targetRef.current;

      // Subtle idle breathing / curious micro-sway
      const idleX = Math.sin(t * 1.1) * 0.03;
      const idleY = Math.cos(t * 1.5) * 0.025;

      const tx = target.x + idleX;
      const ty = target.y + idleY;

      // Eyes track fast; head follows with realistic natural inertia
      eyeRef.current.x += (tx - eyeRef.current.x) * 0.24;
      eyeRef.current.y += (ty - eyeRef.current.y) * 0.24;

      headRef.current.x += (tx - headRef.current.x) * 0.11;
      headRef.current.y += (ty - headRef.current.y) * 0.11;
      headRef.current.z += (target.proximity - headRef.current.z) * 0.1;

      const hx = headRef.current.x;
      const hy = headRef.current.y;
      const ex = eyeRef.current.x;
      const ey = eyeRef.current.y;
      const prox = headRef.current.z;

      if (head3DRef.current) {
        const rotY = hx * 20;
        const rotX = -hy * 14;
        const rotZ = hx * 3.2;
        const shiftX = hx * 8;
        const shiftY = hy * 5;
        head3DRef.current.style.transform = `perspective(900px) translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px, 0) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`;
      }

      // 2.5D internal parallax layers inside the head SVG
      if (backHairEarsRef.current) {
        backHairEarsRef.current.setAttribute(
          'transform',
          `translate(${(-hx * 5.5).toFixed(2)}, ${(-hy * 3.5).toFixed(2)})`
        );
      }
      if (faceBaseRef.current) {
        faceBaseRef.current.setAttribute(
          'transform',
          `translate(${(hx * 1.5).toFixed(2)}, ${(hy * 1.2).toFixed(2)})`
        );
      }
      if (frontFeaturesRef.current) {
        frontFeaturesRef.current.setAttribute(
          'transform',
          `translate(${(hx * 7.5).toFixed(2)}, ${(hy * 5.0).toFixed(2)})`
        );
      }
      if (browsRef.current) {
        const browLift = -prox * 3.5 + (ey < 0 ? ey * 2.5 : 0);
        browsRef.current.setAttribute(
          'transform',
          `translate(${(hx * 6.5).toFixed(2)}, ${(hy * 4.0 + browLift).toFixed(2)})`
        );
      }

      // Independent eye pupils inside sockets (max travel: +-6.5px X, +-4.8px Y)
      const pupilDx = ex * 6.8;
      const pupilDy = ey * 4.8;
      if (leftPupilRef.current) {
        leftPupilRef.current.setAttribute(
          'transform',
          `translate(${pupilDx.toFixed(2)}, ${pupilDy.toFixed(2)})`
        );
      }
      if (rightPupilRef.current) {
        rightPupilRef.current.setAttribute(
          'transform',
          `translate(${pupilDx.toFixed(2)}, ${pupilDy.toFixed(2)})`
        );
      }

      // Gentle counter-parallax on the held foreground burger
      if (heldBurgerRef.current) {
        const bRot = hx * -2.2 + Math.sin(t * 1.8) * 0.6;
        const bX = -hx * 3.5;
        const bY = -hy * 2.5 + Math.sin(t * 2.1) * 1.5;
        heldBurgerRef.current.style.transform = `translate3d(${bX.toFixed(2)}px, ${bY.toFixed(2)}px, 0) rotate(${bRot.toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Ensure initial render binds cleanly
  useEffect(() => {
    setTick(1);
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full max-w-[540px] mx-auto select-none ${className}`}
      aria-label="Interactive smiling chef holding a veggie burger, watching your cursor"
    >
      {/* Coral Rounded Background Card matching Figma Rectangle 25 (#F15B44) */}
      <div
        className="relative w-full aspect-[1.06/1] mt-[72px] sm:mt-[84px] rounded-[34px] shadow-[0_28px_60px_-18px_rgba(163,46,24,0.42)] overflow-visible"
        style={{
          background:
            'radial-gradient(circle at 58% 42%, #ff7860 0%, #f15b44 58%, #e24c36 100%)',
        }}
      >
        {/* Subtle inner rim glow */}
        <div
          className="absolute inset-0 rounded-[34px] pointer-events-none"
          style={{
            boxShadow: 'inset 0 2px 14px rgba(255,255,255,0.22)',
          }}
        />

        {/* Character Stage — head pops cleanly above the coral box */}
        <div
          ref={headStageRef}
          className="absolute inset-x-0 bottom-0 -top-[92px] sm:-top-[108px] pointer-events-none flex items-end justify-center"
        >
          {/* Layer 1: Torso & Plaid Shirt (clipped neatly at bottom & sides of coral card, overflows top) */}
          <svg
            viewBox="0 0 540 560"
            className="w-full h-full overflow-visible"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Skin 3D Gradients */}
              <radialGradient id="chefSkinGrad" cx="48%" cy="38%" r="60%">
                <stop offset="0%" stopColor="#ffc39e" />
                <stop offset="52%" stopColor="#ef9d73" />
                <stop offset="100%" stopColor="#c97149" />
              </radialGradient>
              <linearGradient id="chefNeckGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#b55d38" />
                <stop offset="55%" stopColor="#de875e" />
                <stop offset="100%" stopColor="#e7946b" />
              </linearGradient>
              <radialGradient id="chefNoseGrad" cx="45%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#ffb894" />
                <stop offset="65%" stopColor="#e5875f" />
                <stop offset="100%" stopColor="#bf5f3d" />
              </radialGradient>
              <radialGradient id="chefCheekBlush" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ff6b52" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#ff6b52" stopOpacity="0" />
              </radialGradient>

              {/* Hair & Beard 3D Gradients */}
              <linearGradient id="chefHairGrad" x1="20%" y1="0%" x2="80%" y2="100%">
                <stop offset="0%" stopColor="#583426" />
                <stop offset="45%" stopColor="#321b13" />
                <stop offset="100%" stopColor="#1b0d09" />
              </linearGradient>
              <linearGradient id="chefBeardGrad" x1="30%" y1="0%" x2="70%" y2="100%">
                <stop offset="0%" stopColor="#3c2218" />
                <stop offset="55%" stopColor="#23120c" />
                <stop offset="100%" stopColor="#140906" />
              </linearGradient>

              {/* Shirt & Plaid Pattern */}
              <linearGradient id="shirtBaseGrad" x1="15%" y1="0%" x2="85%" y2="100%">
                <stop offset="0%" stopColor="#fff4e4" />
                <stop offset="55%" stopColor="#f3dcc1" />
                <stop offset="100%" stopColor="#d8b594" />
              </linearGradient>
              <pattern
                id="plaidPattern"
                width="48"
                height="48"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(-4)"
              >
                <rect width="48" height="48" fill="transparent" />
                <rect x="0" y="0" width="20" height="48" fill="#e86e47" fillOpacity="0.45" />
                <rect x="20" y="0" width="5" height="48" fill="#c74324" fillOpacity="0.35" />
                <rect x="0" y="0" width="48" height="18" fill="#ea7e41" fillOpacity="0.36" />
                <rect x="0" y="22" width="48" height="4" fill="#9a3a22" fillOpacity="0.28" />
                <rect x="34" y="0" width="3" height="48" fill="#ffffff" fillOpacity="0.22" />
              </pattern>

              {/* Eye Iris & Specular */}
              <radialGradient id="irisGrad" cx="42%" cy="38%" r="60%">
                <stop offset="0%" stopColor="#8c502b" />
                <stop offset="55%" stopColor="#562b14" />
                <stop offset="100%" stopColor="#2a1308" />
              </radialGradient>

              {/* Burger Gradients */}
              <radialGradient id="bunTopGrad" cx="42%" cy="28%" r="70%">
                <stop offset="0%" stopColor="#ffca6d" />
                <stop offset="55%" stopColor="#e58c32" />
                <stop offset="100%" stopColor="#a84f14" />
              </radialGradient>
              <linearGradient id="pattyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#6c3822" />
                <stop offset="50%" stopColor="#492112" />
                <stop offset="100%" stopColor="#2d1208" />
              </linearGradient>
              <linearGradient id="cheeseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffe14d" />
                <stop offset="100%" stopColor="#f59a0e" />
              </linearGradient>

              {/* Clip paths for card & eyes */}
              <clipPath id="coralBottomClip">
                <rect x="25" y="0" width="490" height="560" rx="34" />
              </clipPath>
              <clipPath id="leftEyeSocket">
                <path d="M 237 183 C 243 166, 267 166, 272 183 C 266 196, 243 196, 237 183 Z" />
              </clipPath>
              <clipPath id="rightEyeSocket">
                <path d="M 288 183 C 294 166, 318 166, 323 183 C 317 196, 294 196, 288 183 Z" />
              </clipPath>

              <filter id="softShadow" x="-15%" y="-15%" width="130%" height="135%">
                <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#6c1c0e" floodOpacity="0.32" />
              </filter>
              <filter id="burgerShadow" x="-20%" y="-20%" width="140%" height="145%">
                <feDropShadow dx="6" dy="14" stdDeviation="12" floodColor="#5a150a" floodOpacity="0.45" />
              </filter>
            </defs>

            {/* Torso & Neck anchored inside card */}
            <g clipPath="url(#coralBottomClip)">
              {/* Ambient torso shadow on coral backdrop */}
              <ellipse cx="325" cy="540" rx="165" ry="60" fill="#a82c18" opacity="0.32" />

              {/* Shoulders & Plaid Shirt */}
              <g filter="url(#softShadow)">
                {/* Main Torso */}
                <path
                  d="M 160 560 C 168 440, 200 356, 262 342 L 386 342 C 455 358, 492 440, 504 560 Z"
                  fill="url(#shirtBaseGrad)"
                />
                <path
                  d="M 160 560 C 168 440, 200 356, 262 342 L 386 342 C 455 358, 492 440, 504 560 Z"
                  fill="url(#plaidPattern)"
                />
                {/* Cylindrical 3D shoulder shading */}
                <path
                  d="M 160 560 C 168 440, 200 356, 262 342 L 386 342 C 455 358, 492 440, 504 560 Z"
                  fill="url(#chefNeckGrad)"
                  opacity="0.14"
                />
                {/* Inner Undershirt V-neck */}
                <path
                  d="M 278 342 L 324 415 L 370 342 Z"
                  fill="#f7ede2"
                />
                {/* Shirt Collar Left & Right */}
                <path
                  d="M 262 332 L 296 392 L 254 398 L 240 350 Z"
                  fill="#faebd7"
                  stroke="#d4936c"
                  strokeWidth="1.5"
                />
                <path
                  d="M 386 332 L 352 392 L 394 398 L 408 350 Z"
                  fill="#f3dcc1"
                  stroke="#d4936c"
                  strokeWidth="1.5"
                />
                {/* Button Placket */}
                <rect x="317" y="405" width="14" height="155" fill="#f7e5cf" opacity="0.85" />
                <circle cx="324" cy="434" r="4" fill="#d97b54" />
                <circle cx="324" cy="482" r="4" fill="#d97b54" />
                <circle cx="324" cy="530" r="4" fill="#d97b54" />

                {/* Left Forearm reaching forward to hold burger */}
                <path
                  d="M 412 400 C 452 435, 456 502, 412 528 L 246 534 L 240 482 L 380 468 Z"
                  fill="url(#shirtBaseGrad)"
                />
                <path
                  d="M 412 400 C 452 435, 456 502, 412 528 L 246 534 L 240 482 L 380 468 Z"
                  fill="url(#plaidPattern)"
                />
              </g>

              {/* Neck (extends well behind jaw/beard so zero seam appears at max 3D tilt) */}
              <path
                d="M 278 230 L 276 362 C 302 384, 346 384, 372 362 L 370 230 Z"
                fill="url(#chefNeckGrad)"
              />
              {/* Chin shadow cast on neck */}
              <ellipse cx="324" cy="306" rx="48" ry="26" fill="#8f3d1e" opacity="0.45" />
            </g>
          </svg>

          {/* Layer 2: 3D Animated Head Overlay (rotates & parallax-shifts toward mouse!) */}
          <div
            ref={head3DRef}
            className="absolute left-0 right-0 top-0 bottom-0 pointer-events-none"
            style={{
              transformOrigin: '56% 52%',
              willChange: 'transform',
            }}
          >
            <svg
              viewBox="0 0 540 560"
              className="w-full h-full overflow-visible"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Subtle head drop shadow */}
              <g filter="url(#softShadow)">
                {/* Back Hair & Ears (Depth layer: moves opposite to turn for 3D volume) */}
                <g ref={backHairEarsRef}>
                  {/* Left Ear */}
                  <ellipse cx="222" cy="196" rx="17" ry="26" fill="#d98057" />
                  <ellipse cx="224" cy="197" rx="9" ry="15" fill="#b45a36" opacity="0.55" />
                  {/* Right Ear */}
                  <ellipse cx="378" cy="196" rx="17" ry="26" fill="#cf754c" />
                  <ellipse cx="376" cy="197" rx="9" ry="15" fill="#a84e2b" opacity="0.55" />
                  {/* Back Hair Silhouette */}
                  <path
                    d="M 225 162 C 218 112, 248 64, 304 60 C 362 56, 392 104, 378 164 Z"
                    fill="#1f100b"
                  />
                </g>

                {/* Main Face & Jaw Sculpt */}
                <g ref={faceBaseRef}>
                  <path
                    d="M 230 148 C 230 96, 265 80, 300 80 C 338 80, 372 98, 372 150 L 370 226 C 368 278, 336 306, 300 306 C 264 306, 232 278, 230 226 Z"
                    fill="url(#chefSkinGrad)"
                  />
                  {/* Forehead soft 3D sheen */}
                  <ellipse cx="300" cy="130" rx="44" ry="20" fill="#ffd8bf" opacity="0.35" />
                  {/* Rosy 3D Cheeks */}
                  <ellipse cx="256" cy="212" rx="22" ry="15" fill="url(#chefCheekBlush)" />
                  <ellipse cx="344" cy="212" rx="22" ry="15" fill="url(#chefCheekBlush)" />
                </g>

                {/* Sculpted Beard, Mustache, Smile, Eyes & Nose (Forward Depth Layer) */}
                <g ref={frontFeaturesRef}>
                  {/* Sculpted Full Beard */}
                  <path
                    d="M 227 186 C 228 214, 242 222, 262 224 C 276 226, 286 220, 300 220 C 314 220, 324 226, 338 224 C 358 222, 372 214, 373 186 C 378 216, 374 260, 354 286 C 338 308, 320 318, 300 318 C 280 318, 262 308, 246 286 C 226 260, 222 216, 227 186 Z"
                    fill="url(#chefBeardGrad)"
                  />

                  {/* Happy Open Smile Mouth */}
                  <path
                    d="M 268 242 C 282 250, 318 250, 332 242 C 330 274, 316 286, 300 286 C 284 286, 270 274, 268 242 Z"
                    fill="#5c1713"
                  />
                  {/* Upper Teeth */}
                  <path
                    d="M 271 243 C 285 250, 315 250, 329 243 C 327 256, 315 260, 300 260 C 285 260, 273 256, 271 243 Z"
                    fill="#ffffff"
                  />
                  {/* Tongue */}
                  <path
                    d="M 282 276 C 292 267, 308 267, 318 276 C 312 284, 288 284, 282 276 Z"
                    fill="#e46e66"
                  />

                  {/* Mustache framing top of smile */}
                  <path
                    d="M 255 244 C 262 224, 288 222, 300 232 C 312 222, 338 224, 345 244 C 332 248, 314 244, 300 241 C 286 244, 268 248, 255 244 Z"
                    fill="#2b1710"
                  />

                  {/* Left Eye (offset slightly left in SVG -> centered around x=275, y=183) */}
                  <g transform="translate(20, 0)">
                    {/* Eye socket shadow */}
                    <ellipse cx="254" cy="184" rx="20" ry="15" fill="#bf6541" opacity="0.28" />
                    {/* Sclera */}
                    <path
                      d="M 237 183 C 243 166, 267 166, 272 183 C 266 196, 243 196, 237 183 Z"
                      fill="#ffffff"
                    />
                    {/* Clipped Iris + Pupil + Catchlights */}
                    <g clipPath="url(#leftEyeSocket)">
                      <g ref={leftPupilRef}>
                        <circle cx="254.5" cy="183" r="10.2" fill="url(#irisGrad)" />
                        <circle cx="254.5" cy="183" r="5.3" fill="#140905" />
                        <circle cx="251" cy="179" r="2.7" fill="#ffffff" />
                        <circle cx="257.5" cy="186" r="1.2" fill="#ffffff" opacity="0.85" />
                      </g>
                      {/* Upper eyelid depth shadow */}
                      <path
                        d="M 235 170 Q 255 162 275 170 L 275 176 Q 255 169 235 176 Z"
                        fill="#7a3319"
                        opacity="0.25"
                      />
                    </g>
                    {/* Upper Lash / Lid Line */}
                    <path
                      d="M 237 183 C 243 167, 267 167, 272 183"
                      fill="none"
                      stroke="#2a130b"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    {/* Blink Eyelid */}
                    {isBlinking && (
                      <path
                        d="M 236 183 C 242 165, 268 165, 273 183 C 267 197, 242 197, 236 183 Z"
                        fill="#e28c63"
                        stroke="#2a130b"
                        strokeWidth="2"
                      />
                    )}
                  </g>

                  {/* Right Eye */}
                  <g transform="translate(20, 0)">
                    <ellipse cx="306" cy="184" rx="20" ry="15" fill="#bf6541" opacity="0.28" />
                    <path
                      d="M 288 183 C 294 166, 318 166, 323 183 C 317 196, 294 196, 288 183 Z"
                      fill="#ffffff"
                    />
                    <g clipPath="url(#rightEyeSocket)">
                      <g ref={rightPupilRef}>
                        <circle cx="305.5" cy="183" r="10.2" fill="url(#irisGrad)" />
                        <circle cx="305.5" cy="183" r="5.3" fill="#140905" />
                        <circle cx="302" cy="179" r="2.7" fill="#ffffff" />
                        <circle cx="308.5" cy="186" r="1.2" fill="#ffffff" opacity="0.85" />
                      </g>
                      <path
                        d="M 285 170 Q 305 162 325 170 L 325 176 Q 305 169 285 176 Z"
                        fill="#7a3319"
                        opacity="0.25"
                      />
                    </g>
                    <path
                      d="M 288 183 C 294 167, 318 167, 323 183"
                      fill="none"
                      stroke="#2a130b"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    {isBlinking && (
                      <path
                        d="M 287 183 C 293 165, 319 165, 324 183 C 318 197, 293 197, 287 183 Z"
                        fill="#e28c63"
                        stroke="#2a130b"
                        strokeWidth="2"
                      />
                    )}
                  </g>

                  {/* 3D Sculpted Nose */}
                  <path
                    d="M 294 186 C 292 204, 282 214, 286 222 C 291 229, 309 229, 314 222 C 318 214, 308 204, 306 186 Z"
                    fill="url(#chefNoseGrad)"
                  />
                  <ellipse cx="298" cy="216" rx="7" ry="4.5" fill="#ffd2b8" opacity="0.45" />

                  {/* Voluminous Front Pompadour / Quiff Hair */}
                  <path
                    d="M 230 156 C 228 118, 250 100, 292 106 C 325 110, 355 104, 372 138 C 374 110, 368 62, 314 52 C 276 45, 240 62, 232 94 C 220 104, 218 134, 230 156 Z"
                    fill="url(#chefHairGrad)"
                  />
                  {/* Hair sheen swoop */}
                  <path
                    d="M 255 82 C 282 64, 324 66, 348 88 C 326 80, 284 78, 255 82 Z"
                    fill="#7c4e3b"
                    opacity="0.42"
                  />
                </g>

                {/* Expressive Eyebrows (animated independently for curiosity lift) */}
                <g ref={browsRef}>
                  <path
                    d="M 254 162 C 264 152, 282 152, 291 160"
                    fill="none"
                    stroke="#24120c"
                    strokeWidth="7.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 309 160 C 318 152, 336 152, 346 162"
                    fill="none"
                    stroke="#24120c"
                    strokeWidth="7.5"
                    strokeLinecap="round"
                  />
                </g>
              </g>
            </svg>
          </div>

          {/* Layer 3: Foreground Gourmet Burger held by Chef (slight counter-parallax) */}
          <div
            ref={heldBurgerRef}
            className="absolute left-0 right-0 top-0 bottom-0 pointer-events-none"
            style={{
              transformOrigin: '32% 76%',
              willChange: 'transform',
            }}
          >
            <svg
              viewBox="0 0 540 560"
              className="w-full h-full overflow-visible"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g filter="url(#burgerShadow)" transform="translate(-8, 12)">
                {/* Bottom Bun */}
                <path
                  d="M 64 470 C 64 498, 252 498, 252 470 L 246 446 L 70 446 Z"
                  fill="#d97b29"
                />
                <path
                  d="M 72 456 C 110 470, 206 470, 244 456"
                  fill="none"
                  stroke="#f4a44e"
                  strokeWidth="6"
                  strokeLinecap="round"
                />

                {/* Grilled Thick Patty */}
                <rect x="56" y="418" width="204" height="34" rx="17" fill="url(#pattyGrad)" />
                <ellipse cx="158" cy="426" rx="88" ry="6" fill="#82452b" opacity="0.4" />

                {/* Tomato Slices */}
                <ellipse cx="106" cy="414" rx="44" ry="10" fill="#e63322" />
                <ellipse cx="210" cy="414" rx="44" ry="10" fill="#d92919" />

                {/* Melted Cheddar Cheese Slice draping down */}
                <path
                  d="M 64 398 L 252 398 L 242 426 L 194 414 L 154 438 L 116 414 L 74 424 Z"
                  fill="url(#cheeseGrad)"
                />

                {/* Crispy Frilly Green Lettuce */}
                <path
                  d="M 52 394 C 72 378, 92 402, 114 388 C 136 374, 158 402, 182 388 C 204 374, 232 400, 264 390 C 266 404, 240 412, 210 406 C 180 412, 138 412, 108 406 C 80 412, 50 404, 52 394 Z"
                  fill="#4fb834"
                />
                <path
                  d="M 64 392 C 92 384, 128 398, 160 390 C 194 384, 224 398, 250 390"
                  fill="none"
                  stroke="#8be354"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                {/* Top Golden Sesame Bun */}
                <path
                  d="M 62 390 C 62 316, 254 316, 254 390 C 210 396, 106 396, 62 390 Z"
                  fill="url(#bunTopGrad)"
                />
                {/* Glossy highlight on bun */}
                <ellipse
                  cx="136"
                  cy="346"
                  rx="48"
                  ry="14"
                  transform="rotate(-8 136 346)"
                  fill="#ffe7aa"
                  opacity="0.45"
                />
                {/* Sesame Seeds */}
                <g fill="#fff2cc">
                  <ellipse cx="116" cy="348" rx="4.5" ry="2.3" transform="rotate(-18 116 348)" />
                  <ellipse cx="144" cy="339" rx="4.5" ry="2.3" transform="rotate(10 144 339)" />
                  <ellipse cx="176" cy="343" rx="4.5" ry="2.3" transform="rotate(-12 176 343)" />
                  <ellipse cx="204" cy="354" rx="4.5" ry="2.3" transform="rotate(20 204 354)" />
                  <ellipse cx="96" cy="364" rx="4.5" ry="2.3" transform="rotate(-25 96 364)" />
                  <ellipse cx="132" cy="362" rx="4.5" ry="2.3" transform="rotate(8 132 362)" />
                  <ellipse cx="166" cy="360" rx="4.5" ry="2.3" transform="rotate(-6 166 360)" />
                  <ellipse cx="192" cy="368" rx="4.5" ry="2.3" transform="rotate(14 192 368)" />
                  <ellipse cx="152" cy="374" rx="4.5" ry="2.3" transform="rotate(-10 152 374)" />
                </g>

                {/* Fingers cradling bottom of burger */}
                <g fill="url(#chefSkinGrad)">
                  <rect x="116" y="482" width="24" height="34" rx="12" />
                  <rect x="142" y="486" width="24" height="36" rx="12" />
                  <rect x="168" y="484" width="24" height="34" rx="12" />
                  <rect x="194" y="478" width="22" height="30" rx="11" />
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
