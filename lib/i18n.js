/* i18n.js — Trilingual switcher (AR / FR / EN) for Learning Chess Papermorph books. */
'use strict';

window.LC_I18N = (() => {
  const SUPPORTED = ['ar', 'fr', 'en'];
  const LABELS = { ar: 'العربية', fr: 'FR', en: 'EN' };

  function getLang() {
    const p = new URLSearchParams(location.search).get('lang');
    if (p && SUPPORTED.includes(p)) {
      try { localStorage.setItem('lc_lang', p); } catch (_) {}
      return p;
    }
    try {
      const saved = localStorage.getItem('lc_lang');
      if (saved && SUPPORTED.includes(saved)) return saved;
    } catch (_) {}
    return 'ar';
  }

  function setLang(lang) {
    if (!SUPPORTED.includes(lang)) return;
    try { localStorage.setItem('lc_lang', lang); } catch (_) {}
    const url = new URL(location.href);
    url.searchParams.set('lang', lang);
    location.href = url.toString();
  }

  function mountSwitcher() {
    if (document.getElementById('lcLangBar')) return;
    const cur = getLang();
    const bar = document.createElement('div');
    bar.id = 'lcLangBar';
    bar.setAttribute('aria-label', 'Language switcher');
    bar.style.cssText = [
      'position:fixed', 'top:12px', 'right:12px', 'z-index:9999',
      'display:flex', 'gap:4px', 'padding:4px',
      'background:rgba(255,253,248,0.92)', 'border:1px solid #d8ccb4',
      'border-radius:999px', 'box-shadow:0 4px 14px rgba(45,32,16,0.12)',
      'backdrop-filter:blur(6px)', 'font-family:system-ui,-apple-system,sans-serif',
    ].join(';');

    SUPPORTED.forEach(code => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = LABELS[code];
      const active = code === cur;
      btn.style.cssText = [
        'border:0', 'border-radius:999px', 'padding:5px 12px',
        'font-size:13px', 'font-weight:700', 'cursor:pointer',
        'transition:background .15s,color .15s',
        active ? 'background:#356f4d;color:#fffdf8' : 'background:transparent;color:#4d412d',
      ].join(';');
      btn.onclick = () => { if (code !== cur) setLang(code); };
      bar.appendChild(btn);
    });
    document.body.appendChild(bar);
  }

  function applyDocDir(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }

  // Load chapter timings synchronously via document.write before boot() runs
  function loadTimingsScript() {
    const lang = getLang();
    applyDocDir(lang);
    document.write(`<script src="audio/${lang}/timings.js"><\/script>`);
    return lang;
  }

  document.addEventListener('DOMContentLoaded', mountSwitcher);

  return { SUPPORTED, LABELS, getLang, setLang, mountSwitcher, applyDocDir, loadTimingsScript };
})();
