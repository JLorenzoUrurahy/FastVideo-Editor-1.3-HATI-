/* Cenas próprias — Perfis da minha academia · Ep. 1 · O Casal */
(() => {
  const M = MQ, el = M.el, F = M.FRENTE;
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const eo = p => 1 - Math.pow(1 - cl(p), 3);
  const eb = p => { p = cl(p); const c = 1.70158 + 1; return 1 + c * Math.pow(p - 1, 3) + 1.70158 * Math.pow(p - 1, 2); };
  const GRAD = 'linear-gradient(92deg,#FF8A1F 0%,#FF4B2B 45%,#FF2E7E 100%)';
  const gtxt = `background:${GRAD};-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent`;
  const SH = 'text-shadow:0 6px 28px rgba(0,0,0,.55),0 2px 4px rgba(0,0,0,.45)';
  const IC = (n, c, w, px, ex = '') => `<span style="display:inline-flex;width:${px}px;height:${px}px;flex:none;${ex}">${M.icone(n, c, w)}</span>`;
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647, (seed & 0xffff) / 0xffff);

  /* entra com pop + flutua + sai com fade.  o: {dy, dx, s0, dur, flo, rot} */
  function pop(e, t0, t1, o = {}) {
    const { dy = 46, dx = 0, s0 = .86, dur = .5, flo = 4, rot = 0, ph = rnd() * 6 } = o;
    M.up(t => {
      if (t < t0 - .01 || t > t1 + .3) { e.style.visibility = 'hidden'; return; }
      e.style.visibility = 'visible';
      const k = eb((t - t0) / dur), kk = eo((t - t0) / dur), out = cl((t - t1) / .28);
      const fy = Math.sin((t - t0) * 1.5 + ph) * flo;
      e.style.opacity = (cl((t - t0) / .16) * (1 - out)).toFixed(3);
      e.style.transform = `translate(${(1 - kk) * dx}px,${(1 - kk) * dy + fy - out * 26}px) scale(${(s0 + (1 - s0) * k).toFixed(4)}) rotate(${rot}deg)`;
    });
    return e;
  }
  const scrim = (a, b, css) => { const e = el(F, `<div class="abs dec" style="inset:0;${css}"></div>`); M.up(t => { e.style.opacity = (cl((t - a) / .35) * (1 - cl((t - b + .3) / .3))).toFixed(3); e.style.visibility = t >= a - .02 && t < b + .02 ? 'visible' : 'hidden'; }); return e; };
  const topo = (a, b, f = .62) => scrim(a, b, `background:linear-gradient(180deg,rgba(0,0,0,${Math.min(.9, f * 1.3)}) 0%,rgba(0,0,0,${f * .95}) 30%,rgba(0,0,0,0) 50%)`);

  /* frase grande no alto: linhas = [{t, txt, px, g(radiente), o(pacidade)}] */
  function frase(linhas, t1, o = {}) {
    const { y = 264, punch = true, gap = 4, alinha = 'center' } = o;
    const t0 = Math.min(...linhas.map(l => l.t));
    topo(t0 - .15, t1, o.escuro || .62);
    const box = el(F, `<div class="abs" style="left:60px;right:60px;top:${y}px;display:flex;flex-direction:column;align-items:${alinha === 'center' ? 'center' : 'flex-start'};gap:${gap}px"></div>`);
    M.win(box, t0 - .05, t1 + .35);
    linhas.forEach((l, i) => {
      const e = el(box, `<div style="font:900 ${l.px || 120}px/1.0 'Inter Tight','Inter',sans-serif;letter-spacing:-.035em;text-transform:uppercase;white-space:nowrap;${l.g ? gtxt + ';filter:drop-shadow(0 6px 22px rgba(0,0,0,.5))' : 'color:#fff;' + SH}">${l.txt}</div>`);
      { const w = e.scrollWidth; if (w > 950) e.style.fontSize = Math.floor((l.px || 120) * 950 / w) + 'px'; }
      pop(e, l.t, t1, { dy: 60, s0: l.g ? 1.25 : .9, dur: l.g ? .42 : .5, flo: 3 });
      M.sfx(l.g ? 'impact' : 'swish', l.t, l.g ? .55 : .3);
      if (l.g && punch) M.punch(l.t, .07, .5);
    });
  }

  /* etiqueta de nome (terço inferior) */
  function etiqueta(nome, sub, x, y, a, b, lado = 'esq') {
    const e = el(F, `<div class="abs" style="${lado === 'esq' ? 'left:' + x + 'px' : 'right:' + x + 'px'};top:${y}px;display:flex;align-items:stretch;border-radius:22px;overflow:hidden;box-shadow:0 16px 40px rgba(0,0,0,.35)">
      <div style="width:14px;background:${GRAD}"></div>
      <div style="background:#fff;padding:16px 30px 18px 22px"><div style="font:900 50px/1 'Inter Tight',sans-serif;letter-spacing:-.02em;color:#15161A">${nome}</div>
      <div style="font:600 27px/1.2 'Inter',sans-serif;color:#6B7280;margin-top:6px">${sub}</div></div></div>`);
    pop(e, a, b, { dy: 0, dx: lado === 'esq' ? -90 : 90, s0: 1, flo: 3 }); M.sfx('swish', a, .35);
  }
  const chip = (txt, x, y, a, b, o = {}) => {
    const e = el(F, `<div class="abs" style="left:${x}px;top:${y}px;display:flex;align-items:center;gap:12px;height:${o.h || 70}px;padding:0 ${o.pad || 30}px;border-radius:999px;background:${o.bg || '#fff'};color:${o.cor || '#15161A'};font:800 ${o.px || 36}px 'Inter',sans-serif;white-space:nowrap;box-shadow:0 14px 34px rgba(0,0,0,.32)">${o.ic ? IC(o.ic, o.icCor || '#FF4B2B', 2.6, o.icPx || 36) : ''}${txt}</div>`);
    pop(e, a, b, { dy: 30, s0: .6, dur: .42 }); M.sfx('pop', a, .4); return e;
  };
  const card = (x, y, w, h, a, b, inner, o = {}) => { const e = el(F, `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:34px;background:rgba(255,255,255,.96);box-shadow:0 24px 60px rgba(0,0,0,.42);overflow:hidden;color:#15161A">${inner}</div>`); pop(e, a, b, Object.assign({ dy: 90, s0: .94, flo: 5 }, o)); M.sfx('swish', a, .4); return e; };

  /* cabeçalho de pausa: escurece, selo PERFIL, nome gigante, barra de tempo */
  function pausa(nome, a, b) {
    scrim(a, b, 'background:radial-gradient(ellipse 75% 46% at 50% 33%,rgba(0,0,0,0) 0%,rgba(0,0,0,.16) 70%,rgba(0,0,0,.4) 100%)');
    topo(a, b, .5);
    scrim(a, b, 'background:linear-gradient(0deg,rgba(0,0,0,.38) 0%,rgba(0,0,0,0) 30%)');
    M.flash(a + .02, .45); M.sfx('shot', a, .6); M.sfx('whoosh', b - .32, .45);
    const selo = el(F, `<div class="abs" style="left:70px;top:252px;display:flex;align-items:center;gap:12px;height:54px;padding:0 22px 0 16px;border-radius:999px;background:${GRAD};color:#fff;font:800 25px 'Inter',sans-serif;letter-spacing:.12em">${IC('pause', '#fff', 3, 26, '')}PERFIL · EP. 1</div>`);
    pop(selo, a + .15, b - .4, { dy: -30, s0: .8, flo: 2 });
    const n = el(F, `<div class="abs" style="left:66px;top:312px;font:900 128px/1 'Inter Tight',sans-serif;letter-spacing:-.045em;color:#fff;text-transform:uppercase;${SH}">${nome}</div>`);
    pop(n, a + .28, b - .4, { dy: 70, s0: 1.18, dur: .5, flo: 3 }); M.sfx('impact', a + .3, .5);
    const tr = el(F, `<div class="abs dec" style="left:70px;top:446px;width:420px;height:8px;border-radius:8px;background:rgba(255,255,255,.28);overflow:hidden"><div style="height:100%;width:0;background:${GRAD};border-radius:8px"></div></div>`);
    M.win(tr, a + .3, b - .3); const fill = tr.firstElementChild;
    M.up(t => { fill.style.width = (cl((t - a) / (b - a)) * 100).toFixed(2) + '%'; tr.style.opacity = (cl((t - a - .3) / .3) * (1 - cl((t - b + .6) / .3))).toFixed(3); });
  }
  const linhaItem = (ic, hora, txt) => `<div class="li" style="display:flex;align-items:center;gap:22px;height:104px;padding:0 34px;border-top:2px solid #F3E3DA">
     <div style="min-width:150px;height:62px;border-radius:18px;background:#FFF1EA;display:flex;align-items:center;justify-content:center;font:900 34px 'Inter Tight',sans-serif;color:#E0451B">${hora}</div>
     <div style="flex:1;font:700 36px/1.1 'Inter',sans-serif;letter-spacing:-.01em">${txt}</div>
     <div class="ck" style="width:50px;height:50px;border-radius:50%;background:${GRAD};display:flex;align-items:center;justify-content:center">${IC('check', '#fff', 3.4, 30, '')}</div></div>`;
  function revela(root, sel, tempos, b) {
    [...root.querySelectorAll(sel)].forEach((li, i) => {
      const t0 = tempos[i], ck = li.querySelector('.ck');
      M.up(t => { const k = eo((t - t0) / .4); li.style.opacity = cl((t - t0) / .2).toFixed(3); li.style.transform = `translateX(${(1 - k) * 60}px)`; if (ck) ck.style.transform = `scale(${eb((t - t0 - .22) / .35).toFixed(3)})`; });
      M.sfx('tick', t0, .45); if (ck) M.sfx('ding', t0 + .25, .25);
    });
  }

  { const L0 = M.ESTILO.legenda; M.ESTILO.legenda = m => Object.assign(L0(m), { cresce: true }); }
  window.CENA = {
    /* ───────── abertura: vinheta da série ───────── */
    abertura(ctx) {
      const b = 2.72;
      scrim(-1, b, 'background:linear-gradient(180deg,rgba(8,8,10,.82) 0%,rgba(8,8,10,.7) 36%,rgba(8,8,10,.28) 52%,rgba(8,8,10,.2) 100%)');
      const l1 = el(F, `<div class="abs" style="left:0;right:0;top:290px;text-align:center;font:800 40px 'Inter',sans-serif;letter-spacing:.2em;color:#fff;${SH}">PERFIS DA MINHA ACADEMIA</div>`);
      pop(l1, .12, b - .1, { dy: 30, s0: .96, flo: 2 }); M.sfx('swish', .12, .35);
      const l2 = el(F, `<div class="abs" style="left:0;right:0;top:356px;display:flex;justify-content:center"><div style="display:flex;align-items:center;gap:14px;height:58px;padding:0 26px;border-radius:999px;border:2.5px solid rgba(255,255,255,.75);color:#fff;font:700 27px 'Inter',sans-serif;letter-spacing:.14em">ALLIANCE JIU-JITSU · BARRA</div></div>`);
      pop(l2, .4, b - .1, { dy: 24, s0: .96, flo: 2 });
      const big = el(F, `<div class="abs dec" style="left:0;right:0;top:432px;text-align:center;font:900 186px/0.95 'Inter Tight',sans-serif;letter-spacing:-.05em;${gtxt};filter:drop-shadow(0 10px 30px rgba(0,0,0,.55))">O CASAL</div>`);
      const ep = el(F, `<div class="abs dec" style="left:0;right:0;top:618px;display:flex;justify-content:center"><div style="padding:10px 28px;border:5px solid #fff;border-radius:14px;color:#fff;font:900 46px/1 'Inter Tight',sans-serif;letter-spacing:.06em;background:rgba(0,0,0,.25)">EPISÓDIO 1</div></div>`);
      M.up(t => {
        [[big, .85, 0], [ep, 1.28, -5]].forEach(([e, t0, r]) => {
          const p = cl((t - t0) / .22), out = cl((t - b + .12) / .2);
          e.style.visibility = t >= t0 && t < b + .1 ? 'visible' : 'hidden';
          e.style.opacity = (cl((t - t0) / .08) * (1 - out)).toFixed(3);
          e.style.transform = `scale(${(2.3 - 1.3 * eo(p) + Math.sin(t * 1.4) * .006).toFixed(4)}) rotate(${r}deg)`;
        });
      });
      M.sfx('impact', .86, .7); M.treme(1.05, 7, .25); M.sfx('stamp', 1.44, .7); M.treme(1.48, 9, .28); M.sfx('whoosh', b - .2, .5);
      const linha = el(F, `<div class="abs dec" style="left:340px;top:-50px;width:400px;height:8px;border-radius:8px;background:${GRAD};transform-origin:50% 50%"></div>`);
      M.up(t => { linha.style.visibility = t > 1.5 && t < b ? 'visible' : 'hidden'; linha.style.transform = `scaleX(${eo((t - 1.5) / .5).toFixed(3)})`; });
      etiqueta('Lisandra Ururahy', 'Faixa azul', 76, 1190, M.S(3) - .05, M.TE(4) + .35, 'esq');
    },

    /* ───────── pausa 1: Lisandra ───────── */
    pausaLisandra(ctx) {
      const a = 4.6, b = 24.33, T = M.S; pausa('Lisandra', a, b);
      chip('Esposa', 70, 478, T(6), T(18) - .1, { ic: 'heart' }); chip('Mãe', 290, 478, T(7), T(18) - .1, { ic: 'users' });
      chip('Faixa azul', 70, 560, T(9), T(18) - .1, { bg: '#1F5FFF', cor: '#fff', ic: 'medal', icCor: '#fff' });
      const c = card(70, 880, 880, 428, T(18) - .15, T(48) - .15, `<div style="display:flex;align-items:center;gap:16px;height:112px;padding:0 34px"><div style="width:14px;height:52px;border-radius:8px;background:${GRAD}"></div><div style="font:900 44px 'Inter Tight',sans-serif;letter-spacing:-.02em">Um dia de treino dela</div><div style="margin-left:auto;font:800 26px 'Inter',sans-serif;color:#E0451B;background:#FFF1EA;padding:10px 18px;border-radius:999px">3× no dia</div></div>`
        + linhaItem('sun', 'Manhã', 'NO-GI com o marido') + linhaItem('users', '18h', 'Treino feminino') + linhaItem('moon', '19h30', 'Treinão da noite, com o João'));
      revela(c, '.li', [T(19), T(27), T(37)], b);
      const k = card(160, 900, 700, 380, T(48) - .05, b - .45, `<div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center"><div style="font:700 32px 'Inter',sans-serif;color:#6B7280;letter-spacing:.04em">CONHECEU O JIU-JITSU</div><div style="display:flex;align-items:baseline;gap:14px;margin-top:6px"><span style="font:800 56px 'Inter Tight',sans-serif;color:#15161A">depois dos</span><span class="n" style="font:900 200px/1 'Inter Tight',sans-serif;letter-spacing:-.05em;${gtxt}">0</span></div><div style="font:800 46px 'Inter Tight',sans-serif;margin-top:-6px">anos</div></div>`);
      M.conta(k.querySelector('.n'), 18, 35, T(51), T(53) + .35, v => Math.round(v)); M.sfx('ding', T(53) + .35, .5); M.punch(T(53) + .3, .04, .4);
    },

    tagJoao(ctx) { etiqueta('João Ururahy', 'Faixa roxa · Master 2', 130, 1190, M.S(55), 25.42, 'dir'); },

    /* ───────── pausa 2: João ───────── */
    pausaJoao(ctx) {
      const a = 25.47, b = 49.9, T = M.S; pausa('João', a, b);
      chip('Faixa roxa', 70, 478, T(60), T(73) - .1, { ic: 'medal' });
      chip('O parceiro preferido dela', 70, 846, T(69), T(73) - .1, { bg: GRAD, cor: '#fff', ic: 'heart', icCor: '#fff' });
      /* linha do tempo */
      const nó = (x, ano, txt) => `<div class="no" style="position:absolute;left:${x}px;top:150px;width:260px;margin-left:-130px;text-align:center"><div class="bola" style="width:44px;height:44px;border-radius:50%;margin:0 auto;background:${GRAD};border:7px solid #fff;box-shadow:0 4px 14px rgba(255,75,43,.45)"></div><div style="font:900 50px/1 'Inter Tight',sans-serif;letter-spacing:-.03em;margin-top:18px">${ano}</div><div style="font:600 28px/1.2 'Inter',sans-serif;color:#6B7280;margin-top:8px">${txt}</div></div>`;
      const c = card(70, 880, 880, 400, T(73) - .1, T(105) - .35, `<div style="display:flex;align-items:center;gap:16px;height:112px;padding:0 34px"><div style="width:14px;height:52px;border-radius:8px;background:${GRAD}"></div><div style="font:900 44px 'Inter Tight',sans-serif;letter-spacing:-.02em">A história dele no tatame</div></div>
        <div class="tr" style="position:absolute;left:140px;top:168px;width:600px;height:8px;border-radius:8px;background:#F3E3DA"><div class="f" style="height:100%;width:0;border-radius:8px;background:${GRAD}"></div></div>`
        + nó(140, '2009', 'Começou') + nó(440, 'Pausa', 'Lesões e vida adulta') + nó(740, 'Agora', 'Voltou · Master 2'));
      const tn = [T(77), T(81), T(91)], f = c.querySelector('.f');
      M.up(t => { const p = t < tn[1] ? 0 : t < tn[2] ? .5 * eo((t - tn[1]) / .6) : .5 + .5 * eo((t - tn[2]) / .6); f.style.width = (p * 100).toFixed(2) + '%'; });
      [...c.querySelectorAll('.no')].forEach((n, i) => { M.up(t => { n.style.opacity = cl((t - tn[i]) / .2).toFixed(3); n.style.transform = `translateY(${(1 - eb((t - tn[i]) / .4)) * 26}px)`; }); M.sfx('pop', tn[i], .45); });
      M.sfx('ding', T(94), .4);
      /* o que aprendeu */
      const li = (ok, txt) => `<div class="li" style="display:flex;align-items:center;gap:24px;height:120px;padding:0 34px;border-top:2px solid #F3E3DA"><div style="width:64px;height:64px;border-radius:50%;background:${ok ? '#16A34A' : '#EF4444'};display:flex;align-items:center;justify-content:center">${IC(ok ? 'check' : 'x', '#fff', 3.4, 38, '')}</div><div class="tx" style="position:relative;font:800 40px/1.1 'Inter',sans-serif;letter-spacing:-.015em">${txt}${ok ? '' : '<div class="ris" style="position:absolute;left:-6px;right:-6px;top:52%;height:6px;border-radius:6px;background:#EF4444;transform-origin:0 50%;transform:scaleX(0)"></div>'}</div></div>`;
      const d = card(70, 900, 880, 352, T(105) - .2, b - .45, `<div style="display:flex;align-items:center;gap:16px;height:112px;padding:0 34px"><div style="width:14px;height:52px;border-radius:8px;background:${GRAD}"></div><div style="font:900 44px 'Inter Tight',sans-serif;letter-spacing:-.02em">O que as lesões ensinaram</div></div>` + li(true, 'Treinar normal') + li(false, 'Final de mundial todo dia'));
      revela(d, '.li', [T(107), T(111)], b);
      const ris = d.querySelector('.ris'); M.up(t => { ris.style.transform = `scaleX(${eo((t - T(115)) / .45).toFixed(3)})`; }); M.sfx('cut', T(115), .45);
    },

    conexao(ctx) { frase([{ t: M.S(126), txt: 'principalmente na nossa', px: 46 }, { t: M.S(129), txt: 'conexão', px: 168, g: 1 }], M.TE(136) + .1); },

    /* ───────── o muro do ego ───────── */
    muro(ctx) {
      const T = M.S, t1 = T(146) - .1;
      frase([{ t: T(139), txt: 'quebra no tatame', px: 66 }, { t: T(143), txt: 'a barreira do', px: 96 }, { t: T(145), txt: 'ego', px: 230, g: 1 }], t1, { punch: false });
      const W = el(F, `<div class="abs dec" style="left:0;top:0;width:1080px;height:1920px"></div>`); M.win(W, T(142), t1 + .2);
      const cols = 2, rows = 9, bw = 52, bh = 42, x0 = 540 - 62, y0 = 870, tq = T(145) + .12;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const off = r % 2 ? bw / 2 : 0, bx = x0 + c * (bw + 6) + off - 14, by = y0 + (rows - 1 - r) * (bh + 6);
        const e = el(W, `<div class="abs" style="left:${bx}px;top:${by}px;width:${bw}px;height:${bh}px;border-radius:7px;background:linear-gradient(180deg,#FF7A3D,#E0451B);box-shadow:inset 0 -5px 0 rgba(0,0,0,.22),0 6px 14px rgba(0,0,0,.35)"></div>`);
        const tin = T(142) + r * .07 + c * .03, vx = (bx + bw / 2 - 540) * 7 + (rnd() - .5) * 900, vy = -500 - rnd() * 700, vr = (rnd() - .5) * 900;
        M.up(t => {
          if (t < tq) { const k = eb((t - tin) / .3); e.style.opacity = cl((t - tin) / .1).toFixed(2); e.style.transform = `translateY(${(1 - k) * -60}px)`; }
          else { const d = t - tq; e.style.opacity = (1 - cl((d - .35) / .4)).toFixed(2); e.style.transform = `translate(${vx * d}px,${vy * d + 1900 * d * d}px) rotate(${vr * d}deg)`; }
        });
      }
      M.sfx('thud', T(142) + .2, .4); M.sfx('shatter', tq, .7); M.treme(tq, 12, .35); M.punch(tq, .09, .55); M.flash(tq, .35);
    },
    semMuro(ctx) {
      const T = M.S;
      frase([{ t: T(150), txt: 'um casal', px: 60 }, { t: T(152), txt: 'sem muro', px: 150, g: 1 }], T(158) - .1);
    },
    unidos(ctx) {
      const T = M.S, b = M.TE(168) + .25; topo(T(163), b, .45);
      chip('+ unido', 150, 300, T(164), b, { px: 58, h: 108, pad: 44, bg: GRAD, cor: '#fff' });
      chip('+ companheiros', 300, 440, T(167), b, { px: 58, h: 108, pad: 44 });
      M.punch(T(167), .05, .45);
    },
    terapia(ctx) {
      const T = M.S;
      frase([{ t: T(177), txt: 'como uma', px: 60 }, { t: T(180), txt: 'terapia', px: 190, g: 1 }, { t: T(181) + .08, txt: 'de casal', px: 132 }], T(183) - .42);
      M.sfx('shimmer', T(180), .4);
    },
    leve(ctx) {
      const T = M.S, b = T(214) - .42;
      frase([{ t: T(205), txt: 'no meio do treino…', px: 54 }, { t: T(211), txt: 'bem mais', px: 92 }, { t: T(213), txt: 'leve', px: 220, g: 1 }], b);
    },
    player(ctx) {
      const r = M.C.splitPalco(M.C.Y(960)), p = M.palco(r, ctx.a, ctx.b, { bw: 900, bh: 600 }), T = M.S;
      const c = el(p.box, `<div class="mq-card" style="left:40px;top:40px;width:820px;height:520px">
        <div style="position:absolute;left:24px;top:24px;right:24px;height:372px;border-radius:22px;overflow:hidden;background:linear-gradient(135deg,#1c1d22,#34363d)">
          <div class="vz" style="position:absolute;inset:0"></div>
          <div style="position:absolute;left:22px;top:20px;display:flex;align-items:center;gap:10px;padding:8px 16px;border-radius:999px;background:rgba(0,0,0,.5);color:#fff;font:700 24px 'Inter',sans-serif">${IC('book-open', '#fff', 2.4, 24, '')}Aula · Posicionamentos</div>
          <div class="pl" style="position:absolute;left:50%;top:50%;width:112px;height:112px;margin:-56px 0 0 -56px;border-radius:50%;background:${GRAD};display:flex;align-items:center;justify-content:center;box-shadow:0 12px 30px rgba(255,75,43,.5)">${IC('play', '#fff', 3, 50, 'margin-left:6px')}</div>
          <div style="position:absolute;right:22px;bottom:18px;padding:6px 12px;border-radius:10px;background:rgba(0,0,0,.6);color:#fff;font:700 24px 'JetBrains Mono',monospace" class="tc">0:00</div>
        </div>
        <div style="position:absolute;left:24px;right:24px;top:420px;height:10px;border-radius:10px;background:#F3E3DA"><div class="pg" style="height:100%;width:0;border-radius:10px;background:${GRAD}"></div></div>
        <div style="position:absolute;left:24px;top:452px;font:800 34px 'Inter',sans-serif;letter-spacing:-.015em">Estudando juntos, em casa</div>
        <div style="position:absolute;right:24px;top:456px;font:700 26px 'Inter',sans-serif;color:#E0451B">passagem de guarda</div></div>`);
      M.cam(c.querySelector('.vz'), 'position:absolute;inset:0;opacity:.55;filter:grayscale(1) contrast(1.1)', { zoom: 1.5, ay: .45 });
      M.entra(c, ctx.a + .02, 'sobe');
      const pl = c.querySelector('.pl'), pg = c.querySelector('.pg'), tc = c.querySelector('.tc'), tp = T(236);
      M.up(t => { const k = cl((t - tp) / .18); pl.style.transform = `scale(${(1 + Math.sin(t * 5) * .04) * (1 - k * .15)})`; pl.style.opacity = (1 - k).toFixed(2); const q = cl((t - tp) / (ctx.b - tp)); pg.style.width = (q * 46).toFixed(1) + '%'; tc.textContent = '0:' + String(Math.floor(q * 23)).padStart(2, '0'); });
      M.sfx('click', tp, .5); M.sai(c, ctx.b - .2, 'fade');
    },
    incentiva(ctx) {
      const T = M.S, b = M.TE(247) + .2; topo(T(240), b, .45);
      chip('se incentiva', 110, 300, T(241), b, { px: 54, h: 104, pad: 40, ic: 'flame', icPx: 50, bg: GRAD, cor: '#fff', icCor: '#fff' });
      chip('se corrige', 420, 436, T(245), b, { px: 54, h: 104, pad: 40, ic: 'circle-check', icPx: 50 });
    },
    leveza(ctx) { frase([{ t: M.S(248), txt: 'sempre com a', px: 56 }, { t: M.S(252), txt: 'leveza', px: 200, g: 1 }, { t: M.S(253), txt: 'do Jiu-Jitsu', px: 84 }], M.TE(254) + .3); },

    /* ───────── pausa 3: Miguel ───────── */
    pausaMiguel(ctx) {
      const a = 101.17, b = 109.37, T = M.S; pausa('Miguel', a, b);
      chip('O aluno mais atento da casa', 70, 826, T(273), b - .5, { ic: 'eye' });
      const mini = (x, ic, txt, t0) => { const e = card(x, 930, 430, 150, t0, b - .45, `<div style="height:100%;display:flex;align-items:center;gap:18px;padding:0 26px"><div style="width:74px;height:74px;border-radius:22px;background:#FFF1EA;display:flex;align-items:center;justify-content:center">${IC(ic, '#FF4B2B', 2.6, 42, '')}</div><div style="font:800 36px/1.1 'Inter',sans-serif;letter-spacing:-.015em">${txt}</div></div>`, { dy: 60 }); return e; };
      mini(70, 'heart', 'Trouxe<br>a mãe', T(279)); mini(520, 'rotate-ccw', 'Fez o pai<br>voltar', T(283));
      const st = el(F, `<div class="abs" style="left:60px;right:140px;top:1130px;display:flex;justify-content:center"><div style="padding:18px 36px 20px;border-radius:22px;background:${GRAD};color:#fff;font:900 62px/1 'Inter Tight',sans-serif;letter-spacing:-.02em;box-shadow:0 20px 50px rgba(255,46,126,.45);display:flex;align-items:center;gap:20px">${IC('trophy', '#fff', 2.6, 58, '')}HERÓI DA CASA</div></div>`);
      const ts = T(290);
      M.up(t => { const p = cl((t - ts) / .2), out = cl((t - b + .5) / .25); st.style.visibility = t >= ts && t < b ? 'visible' : 'hidden'; st.style.opacity = (cl((t - ts) / .06) * (1 - out)).toFixed(3); st.style.transform = `scale(${(2.2 - 1.2 * eo(p)).toFixed(4)}) rotate(${-4 + Math.sin(t * 1.6) * .5}deg)`; });
      M.sfx('stamp', ts + .16, .8); M.treme(ts + .18, 10, .3); M.sfx('shimmer', ts + .3, .4);
    },
    observa(ctx) {
      const T = M.S, b = T(305) - .42; topo(T(293), b, .5);
      chip('ele observa muito', 150, 290, T(294), T(299), { px: 56, h: 106, pad: 40, ic: 'eye', icPx: 52 });
      frase([{ t: T(299), txt: 'a gente participa dessa', px: 50 }, { t: T(300), txt: 'construção', px: 150, g: 1 }], b, { escuro: .01, punch: false });
    },
    legal(ctx) { },
    exemplo(ctx) {
      const T = M.S;
      frase([{ t: T(329), txt: 'a palavra convence,', px: 68 }, { t: T(333), txt: 'o exemplo', px: 150, g: 1 }, { t: T(334), txt: 'arrasta.', px: 170 }], M.TE(334) + .45);
      M.punch(T(334), .08, .55); M.sfx('boom', T(334), .45);
    },
    /* ───────── fecho + chamada pra seguir ───────── */
    aula(ctx) {
      const T = M.S, pf = M.P.perfil || {};
      frase([{ t: T(338), txt: 'a vida real é', px: 64 }, { t: T(342), txt: 'a maior aula', px: 150, g: 1 }], M.TE(349) + .1);
      const a = M.TE(349) + .45, b = M.DUR + 1;
      scrim(a, b, 'background:linear-gradient(0deg,rgba(0,0,0,.6) 0%,rgba(0,0,0,0) 55%)');
      const c = card(100, 1010, 850, 330, a, b, `<div style="display:flex;align-items:center;gap:26px;padding:34px 36px 0">
          <div style="width:136px;height:136px;border-radius:50%;padding:6px;background:${GRAD};flex:none"><div style="width:124px;height:124px;border-radius:50%;overflow:hidden;border:5px solid #fff;background:#fff">${M.avatar(114)}</div></div>
          <div><div style="font:900 50px/1 'Inter Tight',sans-serif;letter-spacing:-.025em">João Ururahy</div><div style="font:600 34px 'Inter',sans-serif;color:#6B7280;margin-top:8px">@joaoururahy</div></div></div>
        <div style="display:flex;gap:18px;padding:30px 36px 0">
          <div class="bt" style="position:relative;flex:1.2;height:92px;border-radius:24px;background:${GRAD};color:#fff;display:flex;align-items:center;justify-content:center;gap:14px;font:800 40px 'Inter',sans-serif;overflow:hidden"><span class="s1" style="display:flex;align-items:center;gap:12px">${IC('user-plus', '#fff', 2.8, 40, '')}Seguir</span><span class="s2" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:12px;background:#15161A">${IC('check', '#fff', 3.2, 40, '')}Seguindo</span></div>
          <div style="flex:1;height:92px;border-radius:24px;background:#FFF1EA;color:#E0451B;display:flex;align-items:center;justify-content:center;font:800 38px 'Inter',sans-serif">Link na BIO!</div></div>`, { dy: 140, flo: 4 });
      const bt = c.querySelector('.bt'), s2 = c.querySelector('.s2'), tk = a + 1.25;
      const cur = el(F, `<div class="abs dec" style="left:0;top:0;width:60px;height:60px;border-radius:50%;background:rgba(255,255,255,.9);border:5px solid #15161A;box-shadow:0 8px 20px rgba(0,0,0,.4)"></div>`);
      M.up(t => {
        const k = eo((t - a - .55) / .65), pr = cl((t - tk) / .12) * (1 - cl((t - tk - .12) / .16));
        cur.style.visibility = t > a + .5 && t < tk + .7 ? 'visible' : 'hidden'; cur.style.opacity = (1 - cl((t - tk - .35) / .3)).toFixed(2);
        cur.style.transform = `translate(${820 - k * 480}px,${1560 - k * 316}px) scale(${1 - pr * .25})`;
        bt.style.transform = `scale(${1 - pr * .06})`; s2.style.opacity = cl((t - tk - .1) / .15).toFixed(2);
      });
      M.sfx('click', tk, .7); M.sfx('ding', tk + .2, .5);
      const sub = el(F, `<div class="abs" style="left:0;right:0;top:920px;text-align:center;font:800 40px 'Inter',sans-serif;color:#fff;${SH}">Segue pra ver o <span style="color:#FF9A3D">Episódio 2</span></div>`);
      pop(sub, a + .25, b, { dy: 30, s0: .95, flo: 3 });
    }
  };
})();
