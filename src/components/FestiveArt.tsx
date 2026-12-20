import React from 'react';
import { FestiveIconId } from '../types';

/**
 * Hero illustration: Djed Mraz 2027. with sleek futuristic gold/navy AR goggles.
 */
export const SantaHeroSvg: React.FC<{ className?: string }> = ({ className = 'w-56 h-56' }) => (
  <svg
    viewBox="0 0 280 280"
    className={className}
    role="img"
    aria-label="Djed Mraz iz 2027. godine s futurističkim naočalama"
  >
    <defs>
      <radialGradient id="heroGlow" cx="50%" cy="46%" r="50%">
        <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.95" />
        <stop offset="65%" stopColor="#E6EDF6" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#F4F7FB" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="suitRed" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#E63946" />
        <stop offset="100%" stopColor="#B91C2C" />
      </linearGradient>
      <linearGradient id="visorGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#0F1D3A" />
        <stop offset="50%" stopColor="#1E3A6E" />
        <stop offset="100%" stopColor="#091326" />
      </linearGradient>
      <linearGradient id="goldTrim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFD166" />
        <stop offset="50%" stopColor="#F5B700" />
        <stop offset="100%" stopColor="#C98A00" />
      </linearGradient>
      <linearGradient id="visorShine" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0" />
        <stop offset="50%" stopColor="#FDE68A" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* Backdrop Halo */}
    <circle cx="140" cy="142" r="126" fill="url(#heroGlow)" />

    {/* Decorative orbital ring hinting 2027 futurism */}
    <ellipse
      cx="140"
      cy="148"
      rx="116"
      ry="36"
      fill="none"
      stroke="#F5B700"
      strokeWidth="2.5"
      strokeDasharray="8 10"
      opacity="0.55"
      transform="rotate(-14 140 148)"
    />

    {/* Floating stars */}
    <g fill="#F5B700">
      <path d="M44 82 L47 90 L55 93 L47 96 L44 104 L41 96 L33 93 L41 90 Z" />
      <path d="M236 96 L239 103 L246 106 L239 109 L236 116 L233 109 L226 106 L233 103 Z" />
      <circle cx="222" cy="64" r="4" fill="#D62839" />
      <circle cx="56" cy="196" r="5" fill="#0F1D3A" opacity="0.25" />
    </g>

    {/* Coat / shoulders */}
    <path
      d="M66 254 C66 205, 96 184, 140 184 C184 184, 214 205, 214 254 Z"
      fill="url(#suitRed)"
    />
    {/* Gold futurist collar & tech seam */}
    <path
      d="M96 196 Q140 218 184 196 L180 254 L100 254 Z"
      fill="none"
      stroke="url(#goldTrim)"
      strokeWidth="3"
      opacity="0.85"
    />
    {/* Fluffy white coat trim */}
    <rect x="128" y="206" width="24" height="48" rx="12" fill="#FFFFFF" />
    <circle cx="140" cy="222" r="4.5" fill="#F5B700" />
    <circle cx="140" cy="238" r="4.5" fill="#F5B700" />

    {/* Badge 2027 on chest */}
    <rect x="158" y="220" width="38" height="20" rx="10" fill="#0F1D3A" />
    <text
      x="177"
      y="234"
      textAnchor="middle"
      fill="#FDE68A"
      fontSize="10.5"
      fontWeight="800"
      fontFamily="Outfit, sans-serif"
    >
      2027
    </text>

    {/* Santa hat back */}
    <path
      d="M84 102 C88 46, 136 22, 188 42 C210 50, 224 72, 230 98 C216 94, 200 94, 190 98 C166 78, 120 74, 84 102 Z"
      fill="url(#suitRed)"
    />
    {/* Hat pom-pom with gold star ring */}
    <circle cx="232" cy="100" r="17" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
    <path d="M232 91 L234.5 97 L241 97.5 L236 101.8 L237.6 108 L232 104.6 L226.4 108 L228 101.8 L223 97.5 L229.5 97 Z" fill="#F5B700" />

    {/* Ears */}
    <circle cx="80" cy="134" r="13" fill="#FAD2B8" />
    <circle cx="200" cy="134" r="13" fill="#FAD2B8" />

    {/* Face */}
    <ellipse cx="140" cy="134" rx="58" ry="54" fill="#FFE0CC" />
    {/* Rosy cheeks */}
    <ellipse cx="102" cy="147" rx="11" ry="6.5" fill="#F87171" opacity="0.38" />
    <ellipse cx="178" cy="147" rx="11" ry="6.5" fill="#F87171" opacity="0.38" />

    {/* Fluffy futuristic beard */}
    <path
      d="M82 138 C76 168, 86 206, 140 214 C194 206, 204 168, 198 138 C184 148, 166 150, 140 150 C114 150, 96 148, 82 138 Z"
      fill="#FFFFFF"
    />
    <path
      d="M96 178 Q140 202 184 178"
      fill="none"
      stroke="#E2E8F0"
      strokeWidth="3"
      strokeLinecap="round"
    />

    {/* Mustache */}
    <path
      d="M140 150 C124 146, 102 148, 94 164 C108 168, 128 164, 140 155 C152 164, 172 168, 186 164 C178 148, 156 146, 140 150 Z"
      fill="#FFFFFF"
      stroke="#E2E8F0"
      strokeWidth="1.5"
    />

    {/* Smile under mustache */}
    <path d="M127 166 Q140 177 153 166" fill="none" stroke="#9A3412" strokeWidth="3.2" strokeLinecap="round" />

    {/* Nose */}
    <circle cx="140" cy="142" r="9.5" fill="#F29F8F" />
    <circle cx="137" cy="139" r="3" fill="#FFF" opacity="0.65" />

    {/* Hat fluffy brim */}
    <rect x="74" y="88" width="132" height="28" rx="14" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
    <rect x="78" y="109" width="124" height="4" rx="2" fill="url(#goldTrim)" />

    {/* Futuristic AR visor goggles */}
    <rect x="82" y="114" width="116" height="32" rx="13" fill="url(#goldTrim)" />
    <rect x="87" y="118" width="106" height="24" rx="10" fill="url(#visorGrad)" />
    {/* Digital LED eyes inside visor */}
    <g fill="#FDE68A">
      <rect x="106" y="127" width="18" height="6" rx="3" />
      <rect x="156" y="127" width="18" height="6" rx="3" />
    </g>
    {/* Subtle AR visor shimmer */}
    <rect
      className="animate-visor-shimmer"
      x="95"
      y="121"
      width="42"
      height="18"
      rx="6"
      fill="url(#visorShine)"
      transform="skewX(-18)"
    />
    {/* Tiny antenna headset */}
    <rect x="73" y="122" width="10" height="16" rx="4" fill="#0F1D3A" />
    <rect x="197" y="122" width="10" height="16" rx="4" fill="#0F1D3A" />
    <line x1="202" y1="122" x2="210" y2="104" stroke="#0F1D3A" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="211" cy="102" r="4" fill="#D62839" />

    {/* Waving mitten on right */}
    <g>
      <path d="M210 212 C226 202, 236 184, 226 168 C220 158, 206 162, 202 174 C196 172, 190 180, 194 190 Z" fill="url(#suitRed)" />
      <rect x="196" y="200" width="26" height="12" rx="6" fill="#FFFFFF" transform="rotate(-18 209 206)" />
    </g>
  </svg>
);

/**
 * Reaction SVG: Celebrating Djed Mraz 2027 (arms raised, glowing visor, confetti stars).
 */
export const SantaCelebrateSvg: React.FC<{ className?: string }> = ({ className = 'w-40 h-40' }) => (
  <svg
    viewBox="0 0 220 220"
    className={className}
    role="img"
    aria-label="Djed Mraz slavi točan odgovor"
  >
    <circle cx="110" cy="112" r="96" fill="#FEF3C7" opacity="0.7" />
    {/* Burst lines */}
    <g stroke="#F5B700" strokeWidth="3.5" strokeLinecap="round">
      <line x1="110" y1="16" x2="110" y2="32" />
      <line x1="36" y1="54" x2="48" y2="66" />
      <line x1="184" y1="54" x2="172" y2="66" />
      <line x1="20" y1="114" x2="34" y2="114" />
      <line x1="200" y1="114" x2="186" y2="114" />
    </g>
    {/* Sparkle stars */}
    <path d="M48 34 L51 42 L59 45 L51 48 L48 56 L45 48 L37 45 L45 42 Z" fill="#D62839" />
    <path d="M174 32 L177 39 L184 42 L177 45 L174 52 L171 45 L164 42 L171 39 Z" fill="#0E7C5B" />

    {/* Raised arms */}
    <path d="M68 158 L38 112" stroke="#D62839" strokeWidth="22" strokeLinecap="round" />
    <path d="M152 158 L182 112" stroke="#D62839" strokeWidth="22" strokeLinecap="round" />
    <circle cx="38" cy="108" r="13" fill="#0F1D3A" />
    <circle cx="182" cy="108" r="13" fill="#0F1D3A" />
    <circle cx="48" cy="122" r="9" fill="#FFFFFF" />
    <circle cx="172" cy="122" r="9" fill="#FFFFFF" />

    {/* Body */}
    <path d="M58 206 C58 164, 80 148, 110 148 C140 148, 162 164, 162 206 Z" fill="#D62839" />
    <rect x="102" y="164" width="16" height="42" rx="8" fill="#FFFFFF" />

    {/* Hat */}
    <path d="M66 84 C74 44, 116 32, 152 46 C168 52, 178 68, 182 84 C156 76, 94 74, 66 84 Z" fill="#D62839" />
    <circle cx="184" cy="84" r="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />

    {/* Head */}
    <ellipse cx="110" cy="110" rx="44" ry="42" fill="#FFE0CC" />
    {/* Beard */}
    <path d="M68 116 C64 142, 74 170, 110 174 C146 170, 156 142, 152 116 C134 128, 86 128, 68 116 Z" fill="#FFFFFF" />
    {/* Happy big laugh */}
    <path d="M94 132 Q110 154 126 132 Z" fill="#991B1B" />
    <path d="M99 141 Q110 147 121 141" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />

    {/* Nose */}
    <circle cx="110" cy="118" r="7.5" fill="#F29F8F" />
    {/* Hat brim */}
    <rect x="60" y="74" width="100" height="22" rx="11" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />

    {/* Glowing gold visor with happy ^^ eyes */}
    <rect x="67" y="92" width="86" height="25" rx="10" fill="#F5B700" />
    <rect x="71" y="95" width="78" height="19" rx="8" fill="#0F1D3A" />
    <path d="M84 108 Q92 98 100 108" fill="none" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" />
    <path d="M120 108 Q128 98 136 108" fill="none" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

/**
 * Reaction SVG: Funny confused Djed Mraz 2027 (tilted hat, crooked visor, floating question marks).
 */
export const SantaConfusedSvg: React.FC<{ className?: string }> = ({ className = 'w-40 h-40' }) => (
  <svg
    viewBox="0 0 220 220"
    className={className}
    role="img"
    aria-label="Zbunjeni Djed Mraz"
  >
    <circle cx="110" cy="112" r="96" fill="#E6EDF6" opacity="0.85" />

    {/* Floating question marks */}
    <text x="36" y="76" fill="#D62839" fontSize="34" fontWeight="800" fontFamily="Outfit, sans-serif" transform="rotate(-14 36 76)">
      ?
    </text>
    <text x="168" y="64" fill="#0F1D3A" fontSize="28" fontWeight="800" fontFamily="Outfit, sans-serif" transform="rotate(16 168 64)">
      ?
    </text>
    <text x="180" y="118" fill="#D99B00" fontSize="22" fontWeight="800" fontFamily="Outfit, sans-serif" transform="rotate(8 180 118)">
      !
    </text>

    {/* Body */}
    <path d="M58 206 C58 164, 80 148, 110 148 C140 148, 162 164, 162 206 Z" fill="#D62839" />
    <rect x="102" y="164" width="16" height="42" rx="8" fill="#FFFFFF" />

    {/* Scratching head arm */}
    <path d="M64 162 L46 118 L72 90" fill="none" stroke="#D62839" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="72" cy="88" r="10" fill="#0F1D3A" />

    {/* Crooked hat */}
    <g transform="rotate(-10 110 80)">
      <path d="M66 84 C74 44, 116 32, 152 46 C168 52, 178 68, 182 84 C156 76, 94 74, 66 84 Z" fill="#D62839" />
      <circle cx="184" cy="84" r="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
      <rect x="60" y="74" width="100" height="22" rx="11" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
    </g>

    {/* Head */}
    <ellipse cx="110" cy="112" rx="44" ry="42" fill="#FFE0CC" />
    {/* Sweat drop */}
    <path d="M144 96 C144 96, 152 108, 152 114 A8 8 0 0 1 136 114 C136 108, 144 96, 144 96 Z" fill="#60A5FA" />

    {/* Beard */}
    <path d="M68 118 C64 144, 74 172, 110 176 C146 172, 156 144, 152 118 C134 130, 86 130, 68 118 Z" fill="#FFFFFF" />
    {/* Wavy funny mouth */}
    <path d="M95 140 Q103 134 110 140 T125 140" fill="none" stroke="#9A3412" strokeWidth="3.2" strokeLinecap="round" />

    {/* Nose */}
    <circle cx="110" cy="120" r="7.5" fill="#F29F8F" />

    {/* Slightly crooked visor with uneven confused eyes */}
    <g transform="rotate(6 110 105)">
      <rect x="67" y="92" width="86" height="25" rx="10" fill="#F5B700" />
      <rect x="71" y="95" width="78" height="19" rx="8" fill="#0F1D3A" />
      <circle cx="92" cy="105" r="5" fill="#FDE68A" />
      <rect x="119" y="102" width="16" height="5" rx="2.5" fill="#FDE68A" />
    </g>
  </svg>
);

/**
 * 10 crisp inline festive SVG icons for quiz questions.
 */
export const FestiveQuestionIcon: React.FC<{ icon: FestiveIconId; className?: string }> = ({
  icon,
  className = 'w-11 h-11',
}) => {
  switch (icon) {
    case 'sleigh':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <path d="M12 42 L50 42 C54 42, 56 38, 54 34" fill="none" stroke="#D99B00" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M18 32 L46 32 L42 40 L20 40 Z" fill="#D62839" />
          <rect x="22" y="21" width="12" height="12" rx="2.5" fill="#0F1D3A" />
          <rect x="26.5" y="21" width="3" height="12" fill="#F5B700" />
          <rect x="36" y="24" width="9" height="9" rx="2" fill="#F5B700" />
          <circle cx="18" cy="44" r="3" fill="#0F1D3A" />
          <circle cx="42" cy="44" r="3" fill="#0F1D3A" />
        </svg>
      );
    case 'gift':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <rect x="16" y="28" width="32" height="22" rx="4" fill="#D62839" />
          <rect x="14" y="21" width="36" height="9" rx="3" fill="#B91C2C" />
          <rect x="29" y="21" width="6" height="29" fill="#F5B700" />
          <path d="M32 21 C24 12, 18 18, 26 21 Z" fill="#F5B700" />
          <path d="M32 21 C40 12, 46 18, 38 21 Z" fill="#F5B700" />
        </svg>
      );
    case 'bauble':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#E6EDF6" />
          <circle cx="32" cy="14" r="3" fill="none" stroke="#D99B00" strokeWidth="2.5" />
          <rect x="27" y="17" width="10" height="6" rx="2" fill="#D99B00" />
          <circle cx="32" cy="37" r="16" fill="#D62839" />
          <path d="M17 34 Q32 42 47 34" fill="none" stroke="#FDE68A" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M19 42 Q32 48 45 42" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
          <circle cx="25" cy="29" r="3.5" fill="#FFFFFF" opacity="0.45" />
        </svg>
      );
    case 'champagne':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <path d="M23 16 L33 16 L31 32 C30 35, 26 35, 25 32 Z" fill="#F5B700" opacity="0.85" />
          <path d="M23 16 L33 16 L31 32 C30 35, 26 35, 25 32 Z" fill="none" stroke="#0F1D3A" strokeWidth="2.2" />
          <line x1="28" y1="34" x2="28" y2="48" stroke="#0F1D3A" strokeWidth="2.4" />
          <line x1="22" y1="48" x2="34" y2="48" stroke="#0F1D3A" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="38" cy="18" r="2.5" fill="#D62839" />
          <circle cx="43" cy="24" r="2" fill="#0F1D3A" />
          <circle cx="40" cy="12" r="1.8" fill="#D99B00" />
        </svg>
      );
    case 'snowman':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <circle cx="32" cy="41" r="13" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="32" cy="25" r="9.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="24" y="12" width="16" height="6" rx="1.5" fill="#0F1D3A" />
          <rect x="21" y="17" width="22" height="3" rx="1.5" fill="#0F1D3A" />
          <rect x="23" y="31" width="18" height="4.5" rx="2" fill="#D62839" />
          <polygon points="32,24 41,26 32,27.5" fill="#F97316" />
          <circle cx="29" cy="22.5" r="1.4" fill="#0F1D3A" />
          <circle cx="35" cy="22.5" r="1.4" fill="#0F1D3A" />
          <circle cx="32" cy="40" r="1.8" fill="#0F1D3A" />
          <circle cx="32" cy="46" r="1.8" fill="#0F1D3A" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#0F1D3A" />
          <path
            d="M32 13 L37.4 25 L50.5 26.2 L40.6 34.8 L43.6 47.6 L32 40.9 L20.4 47.6 L23.4 34.8 L13.5 26.2 L26.6 25 Z"
            fill="#F5B700"
          />
          <circle cx="32" cy="32" r="4" fill="#FEF3C7" />
        </svg>
      );
    case 'rocket':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#E6EDF6" />
          <path d="M32 12 C42 22, 42 36, 38 44 L26 44 C22 36, 22 22, 32 12 Z" fill="#D62839" />
          <circle cx="32" cy="28" r="5" fill="#0F1D3A" stroke="#FDE68A" strokeWidth="2.5" />
          <path d="M26 38 L18 45 L26 44 Z" fill="#0F1D3A" />
          <path d="M38 38 L46 45 L38 44 Z" fill="#0F1D3A" />
          <path d="M28 45 L32 54 L36 45 Z" fill="#F5B700" />
        </svg>
      );
    case 'gingerbread':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <circle cx="32" cy="20" r="8" fill="#B45309" />
          <rect x="25" y="27" width="14" height="17" rx="6" fill="#B45309" />
          <line x1="16" y1="31" x2="48" y2="31" stroke="#B45309" strokeWidth="7" strokeLinecap="round" />
          <line x1="27" y1="43" x2="23" y2="51" stroke="#B45309" strokeWidth="7" strokeLinecap="round" />
          <line x1="37" y1="43" x2="41" y2="51" stroke="#B45309" strokeWidth="7" strokeLinecap="round" />
          <circle cx="29" cy="18.5" r="1.5" fill="#FFFFFF" />
          <circle cx="35" cy="18.5" r="1.5" fill="#FFFFFF" />
          <circle cx="32" cy="33" r="2" fill="#D62839" />
          <circle cx="32" cy="39" r="2" fill="#FFFFFF" />
        </svg>
      );
    case 'tree':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#DCFCE7" />
          <rect x="28" y="45" width="8" height="8" rx="1.5" fill="#78350F" />
          <polygon points="32,12 16,32 48,32" fill="#0E7C5B" />
          <polygon points="32,22 14,46 50,46" fill="#0F766E" />
          <circle cx="32" cy="13" r="3.5" fill="#F5B700" />
          <circle cx="26" cy="29" r="2.6" fill="#D62839" />
          <circle cx="37" cy="37" r="2.6" fill="#F5B700" />
          <circle cx="24" cy="41" r="2.4" fill="#FFFFFF" />
        </svg>
      );
    case 'clock':
    default:
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#E6EDF6" />
          <circle cx="32" cy="32" r="18" fill="#FFFFFF" stroke="#0F1D3A" strokeWidth="3.5" />
          <line x1="32" y1="32" x2="32" y2="20" stroke="#D62839" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="32" y1="32" x2="41" y2="32" stroke="#0F1D3A" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="32" r="2.8" fill="#F5B700" />
          <circle cx="32" cy="18" r="1.6" fill="#0F1D3A" />
          <circle cx="32" cy="46" r="1.6" fill="#0F1D3A" />
          <circle cx="18" cy="32" r="1.6" fill="#0F1D3A" />
          <circle cx="46" cy="32" r="1.6" fill="#0F1D3A" />
        </svg>
      );
  }
};
