/* cstb-brand.js — Cinematic Castle-Melt Logo Intro, Corner Watermark & Outro Finale
   Intellectual Property & Production: saifistudio · نادي القلعة للشطرنج بسكرة (CSTB)
*/
'use strict';

(function () {
  const isChapter = /\/ch\d+\//.test(location.pathname);
  const logoSrc = isChapter ? '../img/cstb_logo.png' : 'img/cstb_logo.png';
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STYLE_ID = 'cstb-brand-style';
  if (!document.getElementById(STYLE_ID)) {
    const st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = `
      @keyframes cstbRiseMelt {
        0%   { opacity: 0; transform: translateY(34px) scale(0.84); filter: url(#cstbMeltFilter) drop-shadow(0 0 0 rgba(82,163,130,0)); }
        28%  { opacity: 1; transform: translateY(0) scale(1.04); filter: url(#cstbMeltFilter) drop-shadow(0 12px 28px rgba(109,70,53,0.35)); }
        58%  { opacity: 0.92; transform: translateY(6px) scale(1.08); filter: url(#cstbMeltFilter) drop-shadow(0 18px 34px rgba(82,163,130,0.45)); }
        82%  { opacity: 0; transform: translateY(-6px) scale(0.92); filter: blur(6px); }
        100% { opacity: 0; transform: translateY(-10px) scale(0.88); }
      }
      @keyframes cstbLogoEmerge {
        0%   { opacity: 0; transform: scale(0.68) translateY(18px); filter: blur(10px) drop-shadow(0 0 0 rgba(82,163,130,0)); }
        42%  { opacity: 0; transform: scale(0.76) translateY(12px); filter: blur(8px); }
        70%  { opacity: 1; transform: scale(1.04) translateY(0); filter: blur(0) drop-shadow(0 14px 36px rgba(109,70,53,0.3)); }
        100% { opacity: 1; transform: scale(1) translateY(0); filter: blur(0) drop-shadow(0 10px 26px rgba(109,70,53,0.22)); }
      }
      @keyframes cstbSparkFloat {
        0%   { opacity: 0; transform: translateY(20px) scale(0.4); }
        35%  { opacity: 0.95; }
        100% { opacity: 0; transform: translateY(-95px) translateX(var(--dx, 14px)) scale(1.1); }
      }
      @keyframes cstbCaptionIn {
        0%   { opacity: 0; transform: translateY(10px); letter-spacing: 0.14em; }
        100% { opacity: 1; transform: translateY(0); letter-spacing: 0.04em; }
      }
      @keyframes cstbCornerPulse {
        0%, 100% { transform: scale(1); filter: drop-shadow(0 3px 10px rgba(109,70,53,0.22)); }
        50%      { transform: scale(1.06); filter: drop-shadow(0 5px 16px rgba(82,163,130,0.45)); }
      }
      #cstbOverlay {
        position: fixed; inset: 0; z-index: 10000;
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        background: radial-gradient(circle at 50% 44%, rgba(251,250,244,0.97) 0%, rgba(235,228,213,0.98) 62%, rgba(215,202,178,0.98) 100%);
        transition: opacity 0.55s ease, visibility 0.55s ease;
        pointer-events: auto;
        font-family: system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif;
      }
      #cstbOverlay.is-hidden {
        opacity: 0; visibility: hidden; pointer-events: none;
      }
      .cstb-stage {
        position: relative; width: 250px; height: 250px;
        display: flex; align-items: center; justify-content: center;
      }
      .cstb-rook-svg {
        position: absolute; width: 170px; height: 210px;
        animation: cstbRiseMelt 2.1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      .cstb-hero-logo {
        position: relative; width: 205px; height: auto; max-height: 235px; object-fit: contain;
        animation: cstbLogoEmerge 2.0s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        transition: transform 0.78s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease;
      }
      .cstb-hero-logo.fly-corner {
        transform: translate(calc(50vw - 56px), calc(50vh - 108px)) scale(0.28);
        opacity: 0.78;
      }
      .cstb-spark {
        position: absolute; bottom: 52px; border-radius: 50%;
        pointer-events: none;
        animation: cstbSparkFloat 1.9s ease-out infinite;
      }
      .cstb-credits {
        margin-top: 14px; text-align: center; direction: rtl;
        animation: cstbCaptionIn 0.8s 1.05s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      .cstb-credits .cstb-club {
        font-size: 20px; font-weight: 800; color: #6d4635;
        text-shadow: 0 1px 0 rgba(255,255,255,0.8);
      }
      .cstb-credits .cstb-studio {
        margin-top: 4px; font-size: 13px; font-weight: 700; color: #356f4d;
        letter-spacing: 0.08em; direction: ltr;
      }
      .cstb-skip {
        position: absolute; bottom: 26px; right: 26px;
        border: 1px solid #c9ba9e; background: rgba(255,253,248,0.88);
        color: #6d4635; border-radius: 999px; padding: 6px 14px;
        font-size: 12px; font-weight: 700; cursor: pointer;
      }
      .cstb-skip:hover { background: #6d4635; color: #fffdf8; }
      #cstbCorner {
        position: fixed; right: 16px; bottom: 72px; z-index: 9980;
        display: flex; align-items: center; gap: 6px;
        padding: 4px; border-radius: 12px;
        background: rgba(255,253,248,0.42);
        backdrop-filter: blur(3px);
        opacity: 0; transform: scale(0.72);
        transition: opacity 0.45s ease, transform 0.45s ease, background 0.2s ease;
        cursor: pointer; border: 0;
      }
      #cstbCorner.visible { opacity: 0.84; transform: scale(1); }
      #cstbCorner:hover { opacity: 1; background: rgba(255,253,248,0.88); animation: cstbCornerPulse 1.4s ease-in-out infinite; }
      #cstbCorner img {
        width: 58px; height: auto; display: block;
        filter: drop-shadow(0 2px 6px rgba(109,70,53,0.22));
      }
      #cstbToast {
        position: fixed; right: 16px; bottom: 152px; z-index: 9995;
        background: rgba(43,32,23,0.92); color: #fffdf8;
        padding: 8px 14px; border-radius: 10px;
        font-size: 12px; font-weight: 600; direction: rtl;
        box-shadow: 0 8px 22px rgba(0,0,0,0.24);
        opacity: 0; transform: translateY(8px);
        transition: opacity 0.25s ease, transform 0.25s ease;
        pointer-events: none;
      }
      #cstbToast.show { opacity: 1; transform: translateY(0); }
      @media (max-width: 600px) {
        #cstbCorner { right: 10px; bottom: 68px; }
        #cstbCorner img { width: 46px; }
      }
    `;
    document.head.appendChild(st);
  }

  function injectMeltFilter() {
    if (document.getElementById('cstbFilterSvg')) return null;
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.id = 'cstbFilterSvg';
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.style.position = 'absolute';
    svg.innerHTML = `
      <defs>
        <filter id="cstbMeltFilter" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence id="cstbTurb" type="fractalNoise" baseFrequency="0.015 0.08" numOctaves="2" seed="7" result="noise"/>
          <feDisplacementMap id="cstbDisp" in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
      </defs>
    `;
    document.body.appendChild(svg);
    return {
      turb: svg.querySelector('#cstbTurb'),
      disp: svg.querySelector('#cstbDisp'),
    };
  }

  function animateMelt(filterRefs, durationMs = 2000) {
    if (!filterRefs || reduced) return;
    const start = performance.now();
    function step(now) {
      const p = Math.min(1, (now - start) / durationMs);
      // Rise liquid melt distortion sharply in middle, then settle crisp to 0
      const wave = Math.sin(p * Math.PI);
      const scale = Math.round(wave * wave * 28);
      const freqY = (0.045 + p * 0.07).toFixed(3);
      filterRefs.disp.setAttribute('scale', String(scale));
      filterRefs.turb.setAttribute('baseFrequency', `0.014 ${freqY}`);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function makeSparks(container) {
    const colors = ['#52a382', '#e5a93c', '#6d4635', '#7cc7a6'];
    for (let i = 0; i < 14; i++) {
      const s = document.createElement('span');
      s.className = 'cstb-spark';
      const sz = 5 + (i % 4) * 3;
      s.style.cssText = `
        width:${sz}px;height:${sz}px;
        left:${24 + ((i * 19) % 190)}px;
        background:${colors[i % colors.length]};
        --dx:${((i % 2 === 0 ? 1 : -1) * (10 + (i % 5) * 9))}px;
        animation-delay:${(i * 0.13).toFixed(2)}s;
      `;
      container.appendChild(s);
    }
  }

  function showToast(text) {
    let t = document.getElementById('cstbToast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'cstbToast';
      document.body.appendChild(t);
    }
    t.textContent = text;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 2800);
  }

  function ensureCorner() {
    let btn = document.getElementById('cstbCorner');
    if (btn) return btn;
    btn = document.createElement('button');
    btn.id = 'cstbCorner';
    btn.type = 'button';
    btn.title = '© saifistudio · نادي القلعة للشطرنج بسكرة (CSTB)';
    btn.setAttribute('aria-label', 'CSTB Chess Club Logo');
    btn.innerHTML = `<img src="${logoSrc}" alt="شعار نادي القلعة للشطرنج بسكرة CSTB">`;
    btn.onclick = () => showToast('© saifistudio — نادي القلعة للشطرنج بسكرة (C.S.T.B)');
    document.body.appendChild(btn);
    return btn;
  }

  function playBrandSequence(mode = 'intro') {
    const corner = ensureCorner();
    const filterRefs = injectMeltFilter();
    let ov = document.getElementById('cstbOverlay');
    if (ov) ov.remove();

    ov = document.createElement('div');
    ov.id = 'cstbOverlay';
    ov.innerHTML = `
      <div class="cstb-stage">
        <svg class="cstb-rook-svg" viewBox="0 0 120 150" aria-hidden="true">
          <path d="M22 18 H38 V32 H52 V18 H68 V32 H82 V18 H98 V48 L86 60 L92 114 L106 128 V140 H14 V128 L28 114 L34 60 L22 48 Z"
                fill="#52a382" stroke="#6d4635" stroke-width="5" stroke-linejoin="round"/>
          <rect x="44" y="68" width="32" height="24" rx="6" fill="#fffdf8" opacity="0.28"/>
        </svg>
        <img class="cstb-hero-logo" src="${logoSrc}" alt="نادي القلعة للشطرنج بسكرة CSTB">
      </div>
      <div class="cstb-credits">
        <div class="cstb-club">نادي القلعة للشطرنج بسكرة</div>
        <div class="cstb-studio">© saifistudio · C.S.T.B</div>
      </div>
      <button type="button" class="cstb-skip">${mode === 'outro' ? 'إغلاق ✕' : 'تخطي ▸'}</button>
    `;
    document.body.appendChild(ov);
    makeSparks(ov.querySelector('.cstb-stage'));
    animateMelt(filterRefs, 2000);

    const hero = ov.querySelector('.cstb-hero-logo');
    const skipBtn = ov.querySelector('.cstb-skip');
    let settled = false;

    function finish() {
      if (settled) return;
      settled = true;
      hero.classList.add('fly-corner');
      setTimeout(() => {
        ov.classList.add('is-hidden');
        corner.classList.add('visible');
        setTimeout(() => ov.remove(), 600);
      }, 620);
    }

    skipBtn.onclick = finish;
    const holdMs = mode === 'outro' ? 3800 : 2850;
    setTimeout(finish, reduced ? 900 : holdMs);
  }

  function watchOutro() {
    let outroShown = false;
    const obs = new MutationObserver(() => {
      if (outroShown) return;
      const doneCard = document.querySelector('.card.done, .finish-card, [data-finish="true"]');
      const barPct = document.body.innerText || '';
      const isFinish = !!doneCard || /Chapter complete|Course Complete|Finished Chapter|Finished/i.test(
        (document.querySelector('.beat-title, #beatTitle, .title')?.textContent || '')
      );
      if (isFinish && (doneCard || barPct.includes('Next chapter') || barPct.includes('Back to contents'))) {
        outroShown = true;
        playBrandSequence('outro');
      }
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const corner = ensureCorner();
    if (isChapter) {
      playBrandSequence('intro');
      watchOutro();
    } else {
      corner.classList.add('visible');
    }
  });

  window.CSTB_BRAND = { replay: () => playBrandSequence('intro'), outro: () => playBrandSequence('outro') };
})();
