/* unit-art.js — Chess-themed mascot & unit art for Learning Chess Vol. 1 cover and contents. */
'use strict';

window.UnitArt = {
  guide(svg) {
    svg.setAttribute('viewBox', '0 0 210 147');
    svg.innerHTML = `
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <!-- Mini checkered backdrop -->
        <g opacity="0.22">
          <rect x="26" y="16" width="22" height="22" rx="3" fill="#b89a64"/>
          <rect x="70" y="16" width="22" height="22" rx="3" fill="#729269"/>
          <rect x="114" y="16" width="22" height="22" rx="3" fill="#b89a64"/>
          <rect x="158" y="16" width="22" height="22" rx="3" fill="#729269"/>
          <rect x="48" y="38" width="22" height="22" rx="3" fill="#2b2620"/>
          <rect x="92" y="38" width="22" height="22" rx="3" fill="#b89a64"/>
          <rect x="136" y="38" width="22" height="22" rx="3" fill="#2b2620"/>
        </g>
        <!-- Friendly Pawn with cap -->
        <g transform="translate(52,20)">
          <path d="M18 108 C18 90, 26 78, 36 74 C24 68, 22 50, 36 46 C50 50, 48 68, 36 74 C46 78, 54 90, 54 108 Z" fill="#fffdf8" stroke="#2b2620" stroke-width="4"/>
          <rect x="12" y="106" width="48" height="10" rx="5" fill="#b89a64" stroke="#2b2620" stroke-width="3.5"/>
          <path d="M22 48 C22 32, 50 32, 50 48 Z" fill="#2b2620"/>
          <path d="M44 46 L60 50" stroke="#2b2620" stroke-width="5"/>
          <rect x="28" y="54" width="16" height="6" rx="3" fill="#2b2620"/>
        </g>
        <!-- Friendly King / Bishop silhouette -->
        <g transform="translate(108,8)">
          <path d="M20 120 C20 96, 26 84, 38 78 C24 70, 24 44, 38 36 C52 44, 52 70, 38 78 C50 84, 56 96, 56 120 Z" fill="#729269" stroke="#2b2620" stroke-width="4"/>
          <rect x="14" y="118" width="48" height="10" rx="5" fill="#f0b45a" stroke="#2b2620" stroke-width="3.5"/>
          <path d="M38 22 L38 36 M31 28 L45 28" stroke="#2b2620" stroke-width="4.5"/>
          <circle cx="33" cy="56" r="2.8" fill="#fffdf8"/>
          <circle cx="43" cy="56" r="2.8" fill="#fffdf8"/>
          <path d="M32 65 Q38 70 44 65" stroke="#fffdf8" stroke-width="2.8"/>
        </g>
      </g>
    `;
  },
  guideSmall(svg) {
    svg.setAttribute('viewBox', '0 0 52 36');
    svg.innerHTML = `
      <rect x="4" y="4" width="44" height="28" rx="6" fill="#f4ecd6" stroke="#b89a64" stroke-width="2"/>
      <rect x="10" y="9" width="10" height="9" fill="#729269"/>
      <rect x="20" y="18" width="10" height="9" fill="#729269"/>
      <rect x="30" y="9" width="10" height="9" fill="#729269"/>
      <text x="26" y="25" text-anchor="middle" font-size="20" fill="#23201b">♞</text>
    `;
  },
};

document.addEventListener('DOMContentLoaded', () => {
  const g1 = document.getElementById('guide');
  const g2 = document.getElementById('guideSmall');
  if (g1) window.UnitArt.guide(g1);
  if (g2) window.UnitArt.guideSmall(g2);
});
