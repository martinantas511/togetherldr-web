// "Two halves": a square sheet split down the middle. You draw your half without seeing the other
// one; when both are in, the server hands out both and they slide together. Fetched only when
// there is a half for this page. Themes: j/halves.json (made by the app's tools/halves/themes.js).
(function () {
  'use strict';
  var W = {
    en: { join: 'Join your lines at the three dots', hidden: '{n} drew here — you’ll see it at the end', hidden0: 'The other half — you’ll see it at the end', done: 'Done', undo: 'Undo', you: 'You', them: 'The other one', offline: 'Couldn’t send it. Check the connection.', next: 'Continue drawing together', again: 'Play again', title: '{n} drew half — finish it', title0: 'Half a drawing is waiting for you', card: 'Draw your half', see: 'Both halves are in — look!' },
    sk: { join: 'Spoj svoje čiary v troch bodkách', hidden: 'Tu kreslí {n}, uvidíš až na konci', hidden0: 'Druhá polovica, uvidíš až na konci', done: 'Hotovo', undo: 'Späť', you: 'Ty', them: 'Druhá polovica', offline: 'Nepodarilo sa odoslať. Skontroluj pripojenie.', next: 'Kresliť ďalej spolu', again: 'Prehrať znova', title: '{n} má pol obrázka — dokresli ho', title0: 'Čaká na teba polovica kresby', card: 'Nakresliť moju polovicu', see: 'Obe polovice sú hotové — pozri sa!' },
    cs: { join: 'Spoj své čáry ve třech tečkách', hidden: 'Tady kreslí {n}, uvidíš až na konci', hidden0: 'Druhá polovina, uvidíš až na konci', done: 'Hotovo', undo: 'Zpět', you: 'Ty', them: 'Druhá polovička', offline: 'Nepodařilo se odeslat. Zkontroluj připojení.', next: 'Kreslit dál spolu', again: 'Přehrát znovu', title: '{n} má půl obrázku — dokresli ho', title0: 'Čeká na tebe polovina kresby', card: 'Nakreslit mou polovinu', see: 'Obě poloviny jsou hotové — podívej se!' },
    de: { join: 'Führe deine Linien zu den drei Punkten', hidden: 'Hier zeichnet {n} — du siehst es am Ende', hidden0: 'Die andere Hälfte — du siehst sie am Ende', done: 'Fertig', undo: 'Rückgängig', you: 'Du', them: 'Die andere Hälfte', offline: 'Senden fehlgeschlagen. Prüfe die Verbindung.', next: 'Gemeinsam weiterzeichnen', again: 'Noch einmal', title: '{n} hat eine Hälfte gezeichnet — zeichne sie fertig', title0: 'Eine halbe Zeichnung wartet auf dich', card: 'Deine Hälfte zeichnen', see: 'Beide Hälften sind da — schau!' },
    es: { join: 'Une tus líneas en los tres puntos', hidden: 'Aquí dibuja {n}: lo verás al final', hidden0: 'La otra mitad: la verás al final', done: 'Listo', undo: 'Deshacer', you: 'Tú', them: 'La otra mitad', offline: 'No se pudo enviar. Revisa la conexión.', next: 'Seguir dibujando juntos', again: 'Ver otra vez', title: '{n} ha dibujado su mitad: termínalo', title0: 'Medio dibujo te espera', card: 'Dibujar mi mitad', see: 'Ya están las dos mitades, ¡mira!' }
  };
  var INKS = [0xFF2B2B2E, 0xFFE5484D, 0xFFF06FA8, 0xFFE6935C, 0xFFF2C14E, 0xFF22A55E, 0xFF3B82F6, 0xFF8B5CF6].map(function (c) { return c | 0; });
  var WIDTHS = [0.006, 0.012, 0.024], PAPER = '#f4efe6', COVER = '#d9d0c3';
  var themes = null;

  function load() {
    if (themes) return Promise.resolve(themes);
    return fetch('/j/halves.json').then(function (r) { if (!r.ok) throw new Error('themes'); return r.json(); }).then(function (j) { themes = j.themes; return themes; });
  }
  function themeOf(id) { return themes[id] || themes.cat; }
  function words(lang) { return W[lang] || W.en; }
  function name(theme, lang) { return (theme.t[lang] || theme.t.en)[0]; }
  function css(c) { return '#' + ('000000' + (c & 0xffffff).toString(16)).slice(-6); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }

  // Strokes as the paper stores them, on a square sheet at (x, y) with the given side.
  function strokes(ctx, list, x, y, side) {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    list.forEach(function (s) {
      var p = s.p;
      ctx.strokeStyle = ctx.fillStyle = css(s.c);
      ctx.lineWidth = s.w * side;
      if (p.length === 2) { ctx.beginPath(); ctx.arc(x + p[0] * side, y + p[1] * side, s.w * side / 2, 0, 7); ctx.fill(); return; }
      ctx.beginPath(); ctx.moveTo(x + p[0] * side, y + p[1] * side);
      for (var i = 2; i < p.length - 2; i += 2) ctx.quadraticCurveTo(x + p[i] * side, y + p[i + 1] * side, x + (p[i] + p[i + 2]) / 2 * side, y + (p[i + 1] + p[i + 3]) / 2 * side);
      ctx.lineTo(x + p[p.length - 2] * side, y + p[p.length - 1] * side); ctx.stroke();
    });
  }
  function dots(ctx, theme, x, y, side, color) {
    ctx.fillStyle = color;
    theme.y.forEach(function (d) { ctx.beginPath(); ctx.arc(x + side / 2, y + d * side, side * 0.014, 0, 7); ctx.fill(); });
  }

  /** The drawing screen. o: box, lang, theme, left (my side), partner, title, key (for the draft), send(strokes) → Promise, toast. */
  function draw(o) {
    var w = words(o.lang), mine = [], current = null, ink = 0, width = 1, busy = false;
    try { mine = JSON.parse(localStorage.getItem(o.key) || '[]'); } catch (e) {}
    o.box.textContent = '';
    o.box.appendChild(el('h1', '', o.title));
    o.box.appendChild(el('p', '', w.join));
    var paper = el('div', 'paper halfpaper'), cv = el('canvas'), hidden = el('div', 'halfhide', o.partner ? w.hidden.replace('{n}', o.partner) : w.hidden0);
    hidden.style[o.left ? 'right' : 'left'] = '0';
    paper.appendChild(cv); paper.appendChild(hidden); o.box.appendChild(paper);
    var tools = el('div', 'tools');
    var inkButtons = INKS.map(function (c, i) {
      var b = el('button', 'ink' + (i === 0 ? ' on' : '')); b.type = 'button'; b.style.background = css(c); b.setAttribute('aria-label', 'ink ' + (i + 1));
      b.onclick = function () { ink = i; inkButtons.forEach(function (x, j) { x.classList.toggle('on', i === j); }); };
      tools.appendChild(b); return b;
    });
    tools.appendChild(el('span', 'grow'));
    var thick = el('button', 'tool', '●'); thick.type = 'button'; thick.style.fontSize = '12px';
    thick.onclick = function () { width = (width + 1) % 3; thick.style.fontSize = [8, 12, 18][width] + 'px'; };
    var undo = el('button', 'tool', w.undo); undo.type = 'button';
    tools.appendChild(thick); tools.appendChild(undo); o.box.appendChild(tools);
    var done = el('button', 'btn', w.done); done.type = 'button'; o.box.appendChild(done);

    function paint() {
      var side = cv.width; if (!side) return;
      var ctx = cv.getContext('2d');
      ctx.clearRect(0, 0, side, side);
      strokes(ctx, current ? mine.concat([current]) : mine, 0, 0, side);
      ctx.fillStyle = COVER; ctx.fillRect(o.left ? side / 2 : 0, 0, side / 2, side);
      dots(ctx, o.theme, 0, 0, side, '#e4575f');
      done.disabled = busy || !mine.length; undo.disabled = busy || !mine.length;
    }
    function size() { cv.width = cv.height = Math.round(paper.clientWidth * (window.devicePixelRatio || 1)); paint(); }
    function point(e) {
      var r = cv.getBoundingClientRect(), from = o.left ? 0 : 0.5;
      var round = function (v) { return Math.round(v * 1000) / 1000; };
      return [round(Math.min(from + 0.5, Math.max(from, (e.clientX - r.left) / r.width))), round(Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)))];
    }
    cv.onpointerdown = function (e) {
      var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
      if (busy || current || mine.length >= 200 || (o.left ? x > 0.5 : x < 0.5)) return;
      cv.setPointerCapture(e.pointerId);
      current = { c: INKS[ink], w: WIDTHS[width], p: point(e), id: e.pointerId }; paint();
    };
    cv.onpointermove = function (e) {
      if (!current || current.id !== e.pointerId || current.p.length >= 2998) return;
      var p = point(e); current.p.push(p[0], p[1]); paint();
    };
    cv.onpointerup = cv.onpointercancel = function (e) {
      if (!current || current.id !== e.pointerId) return;
      mine.push({ c: current.c, w: current.w, p: current.p }); current = null; keep(); paint();
    };
    function keep() { try { localStorage.setItem(o.key, JSON.stringify(mine)); } catch (e) {} }
    undo.onclick = function () { mine.pop(); keep(); paint(); };
    done.onclick = function () {
      busy = true; paint();
      o.send(mine).then(function () { window.removeEventListener('resize', size); }).catch(function () { busy = false; paint(); o.toast(w.offline); });
    };
    window.addEventListener('resize', size);
    size(); window.scrollTo(0, 0);
  }

  /** Both halves: covered, 3-2-1, together. o: box, lang, theme, a, b, names [left, right], next(). */
  function reveal(o) {
    var w = words(o.lang), H = 1360, SIDE = 960;
    o.box.textContent = '';
    var cv = el('canvas', 'halffilm'); cv.width = 1080; cv.height = H; o.box.appendChild(cv);
    var next = el('button', 'btn', w.next); next.type = 'button'; next.disabled = true; o.box.appendChild(next);
    var again = el('button', 'link', w.again); again.type = 'button'; o.box.appendChild(again);
    next.onclick = o.next;
    var ctx = cv.getContext('2d'), start = 0, buzzed = false, run = 0;
    function ease(x) { return x * x * (3 - 2 * x); }
    function clamp(x) { return Math.min(1, Math.max(0, x)); }
    function write(text, x, y, size, color, max) {
      ctx.font = '600 ' + size + 'px system-ui, sans-serif'; ctx.fillStyle = color; ctx.textAlign = 'center';
      ctx.fillText(text, x, y, max);
    }
    function frame(t) {
      ctx.fillStyle = '#1c1719'; ctx.fillRect(0, 0, 1080, H);
      write(name(o.theme, o.lang), 540, 130, 76, '#f2ede7', 1000);
      var join = ease(clamp(t - 5.2)), gap = 56 * (1 - join), cover = 1 - clamp((t - 4.5) / 0.7), top = 220, x0 = 60;
      [true, false].forEach(function (left) {
        var shift = left ? -gap / 2 : gap / 2, bx = x0 + (left ? 0 : SIDE / 2) + shift;
        ctx.save(); ctx.beginPath();
        var outer = 44, inner = 44 * (1 - join), radii = left ? [outer, inner, inner, outer] : [inner, outer, outer, inner];
        if (ctx.roundRect) ctx.roundRect(bx, top, SIDE / 2, SIDE, radii); else ctx.rect(bx, top, SIDE / 2, SIDE);
        ctx.clip();
        ctx.fillStyle = PAPER; ctx.fillRect(bx, top, SIDE / 2, SIDE);
        strokes(ctx, left ? o.a : o.b, x0 + shift, top, SIDE);
        dots(ctx, o.theme, x0 + shift, top, SIDE, 'rgba(156,145,135,.4)');
        if (cover > 0) {
          ctx.globalAlpha = cover; ctx.fillStyle = COVER; ctx.fillRect(bx, top, SIDE / 2, SIDE);
          write('?', bx + SIDE / 4, top + SIDE / 2 + 50, 150, '#9c9187'); ctx.globalAlpha = 1;
        }
        ctx.restore();
        if (join < 1) { ctx.globalAlpha = 1 - join; write(o.names[left ? 0 : 1], bx + SIDE / 4, top + SIDE + 70, 40, '#8e8a85', SIDE / 2 - 20); ctx.globalAlpha = 1; }
      });
      if (t >= 1.5 && t < 4.5) {
        ctx.fillStyle = 'rgba(28,23,25,.94)'; ctx.beginPath(); ctx.arc(540, top + SIDE / 2, 130, 0, 7); ctx.fill();
        write(String(Math.max(1, 3 - Math.floor(t - 1.5))), 540, top + SIDE / 2 + 62, 180, '#fff');
      }
      write('Together', 540, 1300, 48, '#8e8a85');
    }
    function play() {
      var mine = ++run; start = 0; buzzed = false; next.disabled = true;
      requestAnimationFrame(function step(now) {
        if (mine !== run || !cv.isConnected) return;
        if (!start) start = now;
        var t = Math.min(8.2, (now - start) / 1000);
        frame(t);
        if (!buzzed && t >= 6.2) { buzzed = true; if (navigator.vibrate) try { navigator.vibrate(60); } catch (e) {} }
        if (t < 8.2) requestAnimationFrame(step); else next.disabled = false;
      });
    }
    again.onclick = play;
    frame(0); play(); window.scrollTo(0, 0);
  }

  window.togetherHalves = { load: load, themeOf: themeOf, words: words, name: name, draw: draw, reveal: reveal };
})();
