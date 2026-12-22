import React from 'react';

export function BrandBurgerIcon({ className = 'w-9 h-9', variant = 'header' }) {
  const isFooter = variant === 'plain';
  const primaryStroke = isFooter ? '#FFF9F2' : '#2B1408';
  const accentFill = isFooter ? '#FFE8D1' : '#FF6B00';
  const leafColor = isFooter ? '#FFF9F2' : '#2E8B57';

  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {/* Playful fresh sprout leaf on top */}
      <path
        d="M27 11 C28 5.5, 34 3.5, 37.5 6.5 C36 11, 31 12.5, 27 11 Z"
        fill={leafColor}
      />
      {/* Top brioche bun dome */}
      <path
        d="M8.5 22.5 C8.5 14, 15.5 9.5, 24 9.5 C32.5 9.5, 39.5 14, 39.5 22.5 C39.5 23.6, 38.6 24.5, 37.5 24.5 H10.5 C9.4 24.5, 8.5 23.6, 8.5 22.5 Z"
        fill={accentFill}
        stroke={primaryStroke}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Sesame highlights */}
      <circle cx="17.5" cy="16.5" r="1.2" fill="#FFF9F2" />
      <circle cx="23.5" cy="14.8" r="1.2" fill="#FFF9F2" />
      <circle cx="29.5" cy="17" r="1.2" fill="#FFF9F2" />
      {/* Crispy lettuce wave */}
      <path
        d="M6.5 28.5 C9.5 26.2, 12.5 30.8, 15.5 28.5 C18.5 26.2, 21.5 30.8, 24.5 28.5 C27.5 26.2, 30.5 30.8, 33.5 28.5 C36.5 26.2, 39 30.2, 41.5 28.5"
        stroke={primaryStroke}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Bottom toasted bun */}
      <path
        d="M9.5 33.5 H38.5 C38.5 38.2, 34 40.5, 24 40.5 C14 40.5, 9.5 38.2, 9.5 33.5 Z"
        fill={accentFill}
        fillOpacity={isFooter ? 0.35 : 0.25}
        stroke={primaryStroke}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Tactile 12-point sticker starburst badge with crisp espresso outline
 */
export function StarburstBadge({ label = '40%', sublabel = 'OFF', className = '' }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 180 180"
        className="w-full h-full drop-shadow-[0_10px_20px_rgba(43,20,8,0.22)]"
      >
        <path
          d="M90 6 C98 20, 114 22, 126 12 C128 28, 142 36, 157 31 C152 47, 162 60, 174 61 C162 74, 166 90, 176 98 C160 105, 158 121, 165 134 C149 135, 140 148, 142 162 C126 156, 112 164, 108 176 C94 164, 78 166, 70 176 C65 162, 50 156, 36 162 C38 146, 28 134, 14 132 C22 119, 18 103, 5 96 C17 87, 18 71, 8 59 C23 58, 30 44, 24 29 C40 35, 53 26, 56 12 C68 22, 82 20, 90 6 Z"
          fill="#FFF9F2"
          stroke="#2B1408"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-none -rotate-[12deg]">
        <span className="font-display text-[28px] sm:text-[34px] font-black text-[#E55000] tracking-tight">
          {label}
        </span>
        <span className="font-display text-[20px] sm:text-[24px] font-extrabold text-[#2B1408] tracking-wide mt-0.5">
          {sublabel}
        </span>
      </div>
    </div>
  );
}

export function HeroDoodleLoop({ className = '' }) {
  return (
    <svg viewBox="0 0 210 175" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 128 C34 86, 86 64, 104 94 C118 118, 92 142, 78 122 C64 102, 92 52, 165 44 C178 42, 190 43, 198 46"
        stroke="rgba(43,20,8,0.34)"
        strokeWidth="2.5"
        strokeDasharray="6 6"
        strokeLinecap="round"
      />
      <path
        d="M189 37 L201 46 L190 56"
        stroke="rgba(43,20,8,0.34)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PromoDoodleLoop({ className = '' }) {
  return (
    <svg viewBox="0 0 215 130" fill="none" className={className} aria-hidden="true">
      <path
        d="M10 92 C48 44, 102 36, 114 68 C124 94, 98 110, 88 92 C78 72, 112 34, 174 42 C188 44, 196 48, 202 52"
        stroke="rgba(255,249,242,0.78)"
        strokeWidth="2.4"
        strokeDasharray="6 6"
        strokeLinecap="round"
      />
      <path
        d="M194 42 L204 53 L191 61"
        stroke="rgba(255,249,242,0.78)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleTriangles({ className = '' }) {
  return (
    <svg viewBox="0 0 64 56" fill="none" className={className} aria-hidden="true">
      <polygon
        points="16,44 8,10 28,14"
        stroke="rgba(255,249,242,0.85)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <polygon
        points="36,48 40,8 56,18"
        stroke="rgba(255,249,242,0.85)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SteamSquiggles({ className = '' }) {
  return (
    <svg viewBox="0 0 56 54" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 48 L10 34 L20 26 L14 10"
        stroke="rgba(255,249,242,0.82)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 46 L31 31 L42 22 L37 7"
        stroke="rgba(255,249,242,0.82)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Notched Product Card silhouette with warm tactile rim
 */
export function NotchedProductCardBg() {
  return (
    <svg
      viewBox="0 0 325 366"
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-[0_18px_32px_rgba(110,45,8,0.24)]"
      aria-hidden="true"
    >
      <path
        d="M28 0 H297 C312.5 0 325 12.5 325 28 V344 C325 356.15 315.15 366 303 366 H290 C277.85 366 268 356.15 268 344 V334 C268 327.37 262.63 322 256 322 H28 C12.5 322 0 309.5 0 294 V28 C0 12.5 12.5 0 28 0 Z"
        fill="#FF6B00"
      />
      {/* Subtle warm top rim */}
      <path
        d="M28 1.5 H297 C311.6 1.5 323.5 13.4 323.5 28 V344 C323.5 355.3 314.3 364.5 303 364.5 H290 C278.7 364.5 269.5 355.3 269.5 344 V334 C269.5 326.5 263.5 320.5 256 320.5 H28 C13.4 320.5 1.5 308.6 1.5 294 V28 C1.5 13.4 13.4 1.5 28 1.5 Z"
        fill="none"
        stroke="rgba(255,249,242,0.25)"
        strokeWidth="2"
      />
    </svg>
  );
}

/**
 * Playful Cafe Section Heading with Fraunces display font & high-contrast Roasted Espresso ink
 */
export function SectionHeading({ title, eyebrow }) {
  return (
    <div className="flex flex-col items-center text-center">
      {eyebrow && (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF9F2]/85 border border-[#2B1408]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#C94700] mb-3 shadow-xs">
          {eyebrow}
        </span>
      )}
      <div className="flex items-center justify-center gap-4 sm:gap-5">
        <span className="w-7 sm:w-10 h-[3px] bg-[#E55000] rounded-full" />
        <h2 className="font-display text-[30px] sm:text-[42px] font-extrabold tracking-[-0.02em] text-[#2B1408] leading-tight">
          {title}
        </h2>
        <span className="w-7 sm:w-10 h-[3px] bg-[#E55000] rounded-full" />
      </div>
    </div>
  );
}
