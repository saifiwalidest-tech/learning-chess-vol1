/* chess.js — Interactive SVG chessboard helper for Papermorph (1600x900 stage).
   Works seamlessly with engine.js helpers: G, T, mk, tw, out, show, hide, COL. */
'use strict';

const CHESS = (() => {
  const FILES = 'abcdefgh';
  const RANKS = '87654321';

  const PAL = {
    frame: '#b89a64',
    frameDark: '#6b532e',
    light: '#f4ecd6',
    dark: '#729269',
    coord: '#4d412d',
    hiGold: '#f0b45a',
    hiGreen: '#4da864',
    hiBlue: '#4a8ec2',
    hiRed: '#d9534f',
    hiPurple: '#8a6bbf',
    arrowGold: '#c98a1d',
    arrowGreen: '#2f8a4b',
    arrowRed: '#c44432',
    arrowBlue: '#2c6ea3',
  };

  // Classic crisp Unicode chess glyphs (white & black) styled with clean contrast
  const GLYPH = {
    K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙',
    k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟',
  };
  // Solid silhouette backing for white pieces so they pop cleanly on light & dark squares
  const SOLID = {
    K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟',
    k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟',
  };

  const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR';

  function parseFen(fen) {
    const rows = fen.split(' ')[0].split('/');
    const map = {};
    rows.forEach((row, r) => {
      let c = 0;
      for (const ch of row) {
        if (ch >= '1' && ch <= '8') {
          c += Number(ch);
        } else {
          const sq = FILES[c] + RANKS[r];
          map[sq] = ch;
          c++;
        }
      }
    });
    return map;
  }

  function sqToRC(sq) {
    const f = FILES.indexOf(sq[0]);
    const r = RANKS.indexOf(sq[1]);
    return { r, c: f };
  }

  function sqCenter(b, sq) {
    const { r, c } = sqToRC(sq);
    const col = b.flip ? 7 - c : c;
    const row = b.flip ? 7 - r : r;
    return {
      x: b.ox + (col + 0.5) * b.sq,
      y: b.oy + (row + 0.5) * b.sq,
    };
  }

  function sqRect(b, sq) {
    const { r, c } = sqToRC(sq);
    const col = b.flip ? 7 - c : c;
    const row = b.flip ? 7 - r : r;
    return {
      x: b.ox + col * b.sq,
      y: b.oy + row * b.sq,
      w: b.sq,
      h: b.sq,
    };
  }

  function makePieceEl(parent, piece, x, y, sqSize, opts = {}) {
    const isWhite = piece === piece.toUpperCase();
    const g = mk('g', {
      transform: `translate(${x}, ${y})`,
      opacity: opts.o ?? 1,
      style: 'pointer-events:none',
    }, parent);
    const fs = Math.round(sqSize * 0.78);
    // Subtle drop shadow + filled silhouette for white pieces so they are crisp on every square
    if (isWhite) {
      const back = mk('text', {
        x: 0, y: Math.round(fs * 0.34),
        'font-size': fs,
        'text-anchor': 'middle',
        fill: '#fffdf7',
        stroke: '#2a241b',
        'stroke-width': Math.max(1.8, sqSize * 0.036),
        'stroke-linejoin': 'round',
        'paint-order': 'stroke fill',
        'font-family': '"Apple Symbols","Segoe UI Symbol","DejaVu Sans","Noto Sans Symbols 2",serif',
      }, g);
      back.textContent = SOLID[piece];
    } else {
      const el = mk('text', {
        x: 0, y: Math.round(fs * 0.34),
        'font-size': fs,
        'text-anchor': 'middle',
        fill: '#1e1b17',
        stroke: 'rgba(255,252,244,0.45)',
        'stroke-width': Math.max(1.0, sqSize * 0.02),
        'stroke-linejoin': 'round',
        'paint-order': 'stroke fill',
        'font-family': '"Apple Symbols","Segoe UI Symbol","DejaVu Sans","Noto Sans Symbols 2",serif',
      }, g);
      el.textContent = SOLID[piece];
    }
    g._piece = piece;
    return g;
  }

  /**
   * Create a chessboard SVG group inside `parent`.
   * opts: { x, y, size, fen, flip, coords, o, t0 }
   */
  function board(parent, opts = {}) {
    const size = opts.size || 560;
    const pad = opts.coords === false ? 12 : 34;
    const sq = (size - pad * 2) / 8;
    const bx = opts.x ?? 80;
    const by = opts.y ?? 150;

    const root = G(parent, { x: bx, y: by, o: opts.o ?? 1 });

    // Outer wooden border with soft shadow
    mk('rect', {
      x: 4, y: 6, width: size, height: size, rx: 14,
      fill: 'rgba(45,32,16,0.14)',
    }, root);
    mk('rect', {
      x: 0, y: 0, width: size, height: size, rx: 12,
      fill: '#f7f2e6', stroke: PAL.frame, 'stroke-width': 4,
    }, root);
    mk('rect', {
      x: pad - 2, y: pad - 2, width: sq * 8 + 4, height: sq * 8 + 4, rx: 2,
      fill: PAL.frameDark,
    }, root);

    const squaresG = G(root);
    const marksG = G(root);
    const arrowsG = G(root);
    const piecesG = G(root);
    const coordsG = G(root);

    const b = {
      root, squaresG, marksG, arrowsG, piecesG, coordsG,
      ox: pad, oy: pad, sq, size,
      flip: !!opts.flip,
      pieces: {},
      sqEls: {},
    };

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const isLight = (r + c) % 2 === 0;
        const fIdx = b.flip ? 7 - c : c;
        const rIdx = b.flip ? 7 - r : r;
        const sqName = FILES[fIdx] + RANKS[rIdx];
        const rect = mk('rect', {
          x: pad + c * sq,
          y: pad + r * sq,
          width: sq,
          height: sq,
          fill: isLight ? PAL.light : PAL.dark,
        }, squaresG);
        rect.dataset.sq = sqName;
        b.sqEls[sqName] = rect;
      }
    }

    if (opts.coords !== false) {
      const cf = Math.max(15, Math.round(sq * 0.27));
      for (let i = 0; i < 8; i++) {
        const fLbl = b.flip ? FILES[7 - i] : FILES[i];
        const rLbl = b.flip ? RANKS[7 - i] : RANKS[i];
        T(coordsG, fLbl, {
          x: pad + (i + 0.5) * sq,
          y: pad + 8 * sq + pad * 0.66,
          size: cf, fill: PAL.coord, weight: 700, anchor: 'middle',
        });
        T(coordsG, rLbl, {
          x: pad * 0.48,
          y: pad + (i + 0.5) * sq + cf * 0.34,
          size: cf, fill: PAL.coord, weight: 700, anchor: 'middle',
        });
      }
    }

    if (opts.fen) setFen(b, opts.fen);
    if (opts.t0 != null) show(root, opts.t0, 0.55);
    return b;
  }

  function setFen(b, fen) {
    Object.values(b.pieces).forEach(el => el.remove());
    b.pieces = {};
    const map = parseFen(fen);
    for (const [sq, p] of Object.entries(map)) {
      addPiece(b, sq, p);
    }
  }

  function addPiece(b, sq, p, t0 = null) {
    if (b.pieces[sq]) { b.pieces[sq].remove(); delete b.pieces[sq]; }
    const pt = sqCenter(b, sq);
    const el = makePieceEl(b.piecesG, p, pt.x, pt.y, b.sq, { o: t0 == null ? 1 : 0 });
    b.pieces[sq] = el;
    if (t0 != null) show(el, t0, 0.4);
    return el;
  }

  function removePiece(b, sq, t0 = null, dur = 0.35) {
    const el = b.pieces[sq];
    if (!el) return;
    if (t0 == null) {
      el.remove();
    } else {
      tw(el, { o: 0 }, t0, dur, out);
    }
    delete b.pieces[sq];
  }

  function movePiece(b, from, to, t0 = 0.4, dur = 0.65) {
    const el = b.pieces[from];
    if (!el) return;
    const dst = sqCenter(b, to);
    const captured = b.pieces[to];
    if (captured) {
      tw(captured, { o: 0 }, t0 + dur * 0.45, dur * 0.4, out);
      delete b.pieces[to];
    }
    tw(el, { x: dst.x, y: dst.y }, t0, dur, out);
    delete b.pieces[from];
    b.pieces[to] = el;
    return el;
  }

  function highlight(b, sq, color = PAL.hiGold, t0 = 0, opacity = 0.55) {
    const r = sqRect(b, sq);
    const el = mk('rect', {
      x: r.x + 1, y: r.y + 1, width: r.w - 2, height: r.h - 2,
      fill: color, opacity: 0, rx: 3,
      style: 'pointer-events:none',
    }, b.marksG);
    if (t0 === 0) el.setAttribute('opacity', opacity);
    else tw(el, { o: opacity }, t0, 0.35, out);
    return el;
  }

  function markX(b, sq, color = PAL.hiRed, t0 = 0) {
    const c = sqCenter(b, sq);
    const d = b.sq * 0.24;
    const g = G(b.marksG, { o: t0 === 0 ? 1 : 0 });
    mk('line', {
      x1: c.x - d, y1: c.y - d, x2: c.x + d, y2: c.y + d,
      stroke: color, 'stroke-width': Math.max(4, b.sq * 0.09), 'stroke-linecap': 'round',
    }, g);
    mk('line', {
      x1: c.x + d, y1: c.y - d, x2: c.x - d, y2: c.y + d,
      stroke: color, 'stroke-width': Math.max(4, b.sq * 0.09), 'stroke-linecap': 'round',
    }, g);
    if (t0 > 0) show(g, t0, 0.3);
    return g;
  }

  function markDot(b, sq, color = PAL.hiGreen, t0 = 0) {
    const c = sqCenter(b, sq);
    const el = mk('circle', {
      cx: c.x, cy: c.y, r: b.sq * 0.16,
      fill: color, opacity: t0 === 0 ? 0.85 : 0,
    }, b.marksG);
    if (t0 > 0) tw(el, { o: 0.85 }, t0, 0.3, out);
    return el;
  }

  function markRing(b, sq, color = PAL.hiGold, t0 = 0) {
    const c = sqCenter(b, sq);
    const el = mk('circle', {
      cx: c.x, cy: c.y, r: b.sq * 0.42,
      fill: 'none', stroke: color,
      'stroke-width': Math.max(4, b.sq * 0.085),
      opacity: t0 === 0 ? 0.9 : 0,
    }, b.marksG);
    if (t0 > 0) tw(el, { o: 0.9 }, t0, 0.35, out);
    return el;
  }

  function arrow(b, from, to, color = PAL.arrowGold, t0 = 0) {
    const a = sqCenter(b, from);
    const z = sqCenter(b, to);
    const dx = z.x - a.x, dy = z.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;
    const sx = a.x + ux * (b.sq * 0.18);
    const sy = a.y + uy * (b.sq * 0.18);
    const ex = z.x - ux * (b.sq * 0.24);
    const ey = z.y - uy * (b.sq * 0.24);
    const headLen = Math.max(14, b.sq * 0.34);
    const headW = Math.max(10, b.sq * 0.22);
    const px = -uy, py = ux;

    const g = G(b.arrowsG, { o: t0 === 0 ? 0.9 : 0 });
    mk('line', {
      x1: sx, y1: sy, x2: ex, y2: ey,
      stroke: color, 'stroke-width': Math.max(5, b.sq * 0.13),
      'stroke-linecap': 'round',
    }, g);
    const pts = `${z.x - ux * 2},${z.y - uy * 2} ${ex - ux * (headLen * 0.28) + px * headW},${ey - uy * (headLen * 0.28) + py * headW} ${ex - ux * (headLen * 0.28) - px * headW},${ey - uy * (headLen * 0.28) - py * headW}`;
    mk('polygon', { points: pts, fill: color }, g);
    if (t0 > 0) tw(g, { o: 0.9 }, t0, 0.4, out);
    return g;
  }

  function clearMarks(b) {
    b.marksG.replaceChildren();
    b.arrowsG.replaceChildren();
  }

  function rank(b, num, color = PAL.hiGold, t0 = 0) {
    for (let i = 0; i < 8; i++) highlight(b, FILES[i] + num, color, t0 + i * 0.04, 0.45);
  }

  function file(b, letter, color = PAL.hiBlue, t0 = 0) {
    for (let i = 0; i < 8; i++) highlight(b, letter + (i + 1), color, t0 + i * 0.04, 0.45);
  }

  function diag(b, sqs, color = PAL.hiGreen, t0 = 0) {
    sqs.forEach((sq, i) => highlight(b, sq, color, t0 + i * 0.05, 0.48));
  }

  function sideCard(parent, title, lines, opts = {}) {
    const x = opts.x ?? 720, y = opts.y ?? 190, w = opts.w ?? 790;
    const g = G(parent, { o: opts.t0 == null ? 1 : 0, y: opts.t0 == null ? 0 : 18 });
    T(g, title, { x, y, size: opts.titleSize ?? 44, weight: 700, fill: opts.titleColor ?? COL.chalk });
    mk('rect', { x, y: y + 18, width: 88, height: 5, rx: 3, fill: opts.accent ?? PAL.frame }, g);
    let cy = y + 72;
    lines.forEach((ln, idx) => {
      const str = typeof ln === 'string' ? ln : ln.text;
      const color = (typeof ln === 'object' && ln.color) || COL.chalk;
      const size = (typeof ln === 'object' && ln.size) || 29;
      const weight = (typeof ln === 'object' && ln.weight) || 500;
      const row = T(g, str, { x, y: cy, size, fill: color, weight, o: typeof ln === 'object' && ln.t0 != null ? 0 : 1 });
      if (typeof ln === 'object' && ln.t0 != null) show(row, ln.t0, 0.45);
      cy += (typeof ln === 'object' && ln.gap) || Math.round(size * 1.62);
    });
    if (opts.t0 != null) tw(g, { o: 1, y: 0 }, opts.t0, 0.55, out);
    return g;
  }

  function notationBadge(parent, moveText, x, y, t0 = 0, color = PAL.frameDark) {
    const g = G(parent, { o: t0 === 0 ? 1 : 0 });
    const w = Math.max(150, moveText.length * 22 + 48);
    mk('rect', { x, y, width: w, height: 60, rx: 12, fill: color }, g);
    T(g, moveText, { x: x + w / 2, y: y + 40, size: 30, fill: '#fffdf7', weight: 700, anchor: 'middle' });
    if (t0 > 0) show(g, t0, 0.4);
    return g;
  }

  return {
    FILES, RANKS, PAL, GLYPH, START_FEN,
    board, setFen, addPiece, removePiece, movePiece,
    highlight, markX, markDot, markRing, arrow, clearMarks,
    rank, file, diag, sideCard, notationBadge, parseFen, sqCenter,
  };
})();
