import React from 'react';

interface KaabaLogoProps {
  size?: number;
  className?: string;
}

export const KaabaLogo: React.FC<KaabaLogoProps> = ({ size = 40, className }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="hadjjourney.com Kaaba Emblem"
    >
      <defs>
        <linearGradient id="goldRich" x1="16" y1="14" x2="104" y2="106" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5DA95" />
          <stop offset="50%" stopColor="#D8A94E" />
          <stop offset="100%" stopColor="#9C7122" />
        </linearGradient>
        <linearGradient id="ceruleanMedallion" x1="10" y1="10" x2="110" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B87B3" />
          <stop offset="55%" stopColor="#266B93" />
          <stop offset="100%" stopColor="#194B69" />
        </linearGradient>
        <linearGradient id="kiswahLeft" x1="32" y1="45" x2="60" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#262B30" />
          <stop offset="100%" stopColor="#121518" />
        </linearGradient>
        <linearGradient id="kiswahRight" x1="60" y1="45" x2="88" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#181B1F" />
          <stop offset="100%" stopColor="#0C0E10" />
        </linearGradient>
        <linearGradient id="kaabaRoof" x1="32" y1="36" x2="88" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EFE6CE" />
          <stop offset="100%" stopColor="#CBB991" />
        </linearGradient>
      </defs>

      {/* Outer Rub el-Hizb (8-pointed Islamic geometric star) */}
      <rect
        x="21"
        y="21"
        width="78"
        height="78"
        rx="10"
        fill="url(#ceruleanMedallion)"
        stroke="url(#goldRich)"
        strokeWidth="2.4"
      />
      <rect
        x="21"
        y="21"
        width="78"
        height="78"
        rx="10"
        transform="rotate(45 60 60)"
        fill="url(#ceruleanMedallion)"
        stroke="url(#goldRich)"
        strokeWidth="2.4"
      />

      {/* Inner circular sanctuary ring (Mataf) */}
      <circle
        cx="60"
        cy="60"
        r="39"
        fill="rgba(18, 52, 74, 0.42)"
        stroke="url(#goldRich)"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      <circle
        cx="60"
        cy="60"
        r="34"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="0.8"
        strokeDasharray="2.5 3.5"
        strokeOpacity="0.38"
      />

      {/* Hatim (Hijr Ismail) semicircular marble arc on left */}
      <path
        d="M 35 66 C 25 60, 27 47, 38 45"
        fill="none"
        stroke="#E9DEC4"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.9"
      />

      {/* Subtle base shadow */}
      <polygon points="60,94 31,79 60,67 89,79" fill="rgba(8, 16, 22, 0.45)" />

      {/* Kaaba Roof Terrace (Top Isometric Face) */}
      <polygon
        points="60,31 87,43 60,55 33,43"
        fill="url(#kaabaRoof)"
        stroke="url(#goldRich)"
        strokeWidth="1.2"
      />
      {/* Roof Inner Courtyard Detail */}
      <polygon
        points="60,34.5 80,43 60,51.5 40,43"
        fill="none"
        stroke="#A7946B"
        strokeWidth="0.9"
        opacity="0.7"
      />
      {/* Mizab al-Rahmah (Golden Rain Spout pointing toward Hatim) */}
      <line x1="47" y1="45" x2="39" y2="49" stroke="url(#goldRich)" strokeWidth="2.2" strokeLinecap="round" />

      {/* Kaaba Left Wall */}
      <polygon
        points="33,43 60,55 60,90 33,77"
        fill="url(#kiswahLeft)"
        stroke="url(#goldRich)"
        strokeWidth="1"
      />

      {/* Kaaba Right Wall */}
      <polygon
        points="60,55 87,43 87,77 60,90"
        fill="url(#kiswahRight)"
        stroke="url(#goldRich)"
        strokeWidth="1"
      />

      {/* Hizam (Golden Embroidered Kiswah Belt) */}
      <polygon points="33,52 60,64 60,69.5 33,57.5" fill="url(#goldRich)" />
      <polygon points="60,64 87,52 87,57.5 60,69.5" fill="url(#goldRich)" />

      {/* Delicate Calligraphy Motif Dots/Lines along Hizam */}
      <line x1="36" y1="56" x2="57" y2="65.5" stroke="#2B210B" strokeWidth="0.8" strokeDasharray="2 1.8" opacity="0.65" />
      <line x1="63" y1="65.5" x2="84" y2="56" stroke="#2B210B" strokeWidth="0.8" strokeDasharray="2 1.8" opacity="0.65" />

      {/* Decorative Kiswah Medallions (Left & Right) */}
      <polygon points="41,65 46,67.2 46,70.8 41,68.6" fill="url(#goldRich)" opacity="0.9" />
      <polygon points="50,69 55,71.2 55,74.8 50,72.6" fill="url(#goldRich)" opacity="0.9" />

      {/* Bab al-Ka'bah (Golden Door on Right Face) */}
      <polygon
        points="70,66 78,62.5 78,81.5 70,85"
        fill="url(#goldRich)"
        stroke="#FFF4D2"
        strokeWidth="0.6"
      />
      <line x1="74" y1="64.2" x2="74" y2="83.2" stroke="#5A4010" strokeWidth="0.7" opacity="0.65" />

      {/* Hajar al-Aswad (Black Stone Silver/Gold Frame at Front-Right Corner) */}
      <ellipse cx="60" cy="81" rx="2.2" ry="3.2" fill="#E8EEF2" stroke="url(#goldRich)" strokeWidth="0.9" />
      <ellipse cx="60" cy="81" rx="1.1" ry="1.8" fill="#181A18" />

      {/* Radiant Top Star Glint */}
      <path d="M 60 15 L 61.8 19.2 L 66 21 L 61.8 22.8 L 60 27 L 58.2 22.8 L 54 21 L 58.2 19.2 Z" fill="url(#goldRich)" />
    </svg>
  );
};
