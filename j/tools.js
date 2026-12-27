// The paper's tools, as in the app: pens, eraser, stickers, widths and a new page for everyone;
// the further colours and the replay with Together+.
(function () {
  'use strict';
  var W = {
    en: { pen: 'Pen', marker: 'Marker', highlighter: 'Highlighter', eraser: 'Eraser', stickers: 'Stickers', thin: 'Thin', medium: 'Medium', thick: 'Thick', clear: 'New page', clear_q: 'Start a new page for both of you? This drawing is kept in the history.', replay: '▶ Replay the drawing', offline: 'No connection, try again' },
    sk: { pen: 'Pero', marker: 'Fixka', highlighter: 'Zvýrazňovač', eraser: 'Guma', stickers: 'Nálepky', thin: 'Tenká', medium: 'Stredná', thick: 'Hrubá', clear: 'Nový papier', clear_q: 'Začať nový papier pre oboch? Táto kresba ostane v histórii.', replay: '▶ Prehrať kresbu', offline: 'Bez pripojenia, skús znova' },
    cs: { pen: 'Pero', marker: 'Fix', highlighter: 'Zvýrazňovač', eraser: 'Guma', stickers: 'Nálepky', thin: 'Tenká', medium: 'Střední', thick: 'Tlustá', clear: 'Nový papír', clear_q: 'Začít nový papír pro oba? Tahle kresba zůstane v historii.', replay: '▶ Přehrát kresbu', offline: 'Bez připojení, zkus znovu' },
    de: { pen: 'Stift', marker: 'Marker', highlighter: 'Textmarker', eraser: 'Radierer', stickers: 'Sticker', thin: 'Dünn', medium: 'Mittel', thick: 'Dick', clear: 'Neues Blatt', clear_q: 'Für euch beide ein neues Blatt beginnen? Diese Zeichnung bleibt im Verlauf.', replay: '▶ Zeichnung abspielen', offline: 'Keine Verbindung, versuch es noch einmal' },
    es: { pen: 'Bolígrafo', marker: 'Rotulador', highlighter: 'Subrayador', eraser: 'Goma', stickers: 'Pegatinas', thin: 'Fino', medium: 'Medio', thick: 'Grueso', clear: 'Página nueva', clear_q: '¿Empezar una página nueva para los dos? Este dibujo queda en el historial.', replay: '▶ Ver el dibujo otra vez', offline: 'Sin conexión, inténtalo otra vez' }
  };
  var STICKERS = { heart: '❤', star: '★', smile: '☺', sun: '☀', flower: '✿', sparkle: '✦', check: '✓', moon: '☾' };
  var CHRISTMAS = { tree: '🎄', snowflake: '❄', gift: '🎁', bauble: '🔮' };
  // The app's colours from the ninth on (Together+).
  var MORE_INKS = [0xFFFFFFFF, 0xFFC9982E, 0xFFFF7F6B, 0xFFB3123F, 0xFF7A4B2E, 0xFF7ED9B4, 0xFF14A3B8, 0xFF1E3A78];
  var CSS = '.t-row{display:flex;gap:6px;flex-wrap:wrap;width:100%}.t-row .tool{flex:none;font-size:14px}.t-row .tool.on{border:2px solid var(--fg)}.t-row .st{font-size:19px;min-width:40px}.t-dot{display:inline-block;border-radius:50%;background:currentColor;vertical-align:middle}';

  var app, words;
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
  function btn(cls, text, label, action) { var b = el('button', cls, text); b.type = 'button'; if (label) { b.setAttribute('aria-label', label); b.title = label; } b.onclick = action; return b; }

  window.togetherTools = {
    start: function (context) {
      app = context; words = W[app.lang] || W.en;
      var style = el('style'); style.textContent = CSS; document.head.appendChild(style);
      var pen = app.pen, pens = el('div', 't-row'), tray = el('div', 't-row'), sizes = el('div', 't-row'), buttons = [];
      tray.hidden = true; tray.style.display = 'none';
      function mark() { buttons.forEach(function (b) { var on = b.on(); b.el.classList.toggle('on', on); b.el.setAttribute('aria-pressed', on); }); }
      function add(row, b, on) { buttons.push({ el: b, on: on }); row.appendChild(b); }
      [['', words.pen], ['marker', words.marker], ['highlighter', words.highlighter], ['eraser', words.eraser]].forEach(function (p) {
        add(pens, btn('tool', p[1], '', function () { pen.t = p[0]; pen.s = ''; mark(); }), function () { return !pen.s && pen.t === p[0]; });
      });
      add(pens, btn('tool', '☺ ' + words.stickers, '', function () {
        var open = tray.style.display === 'none'; tray.hidden = !open; tray.style.display = open ? '' : 'none';
        if (!open) pen.s = ''; mark();
      }), function () { return !!pen.s; });
      var month = new Date().getMonth(), day = new Date().getDate(), kinds = Object.assign({}, month === 11 && day <= 26 ? CHRISTMAS : {}, STICKERS);
      Object.keys(kinds).forEach(function (kind) {
        add(tray, btn('tool st', kinds[kind], kind, function () { pen.s = pen.s === kind ? '' : kind; mark(); }), function () { return pen.s === kind; });
      });
      [words.thin, words.medium, words.thick].forEach(function (label, i) {
        var b = btn('tool', '', label, function () { pen.i = i; mark(); });
        var dot = el('span', 't-dot'); dot.style.width = dot.style.height = (6 + i * 5) + 'px'; b.appendChild(dot);
        add(sizes, b, function () { return pen.i === i; });
      });
      var clear = btn('tool', words.clear, '', function () {
        if (!window.confirm(words.clear_q)) return;
        app.rpc('paper_clear', {}).then(app.changed).catch(function () { app.toast(words.offline); });
      });
      sizes.appendChild(clear);
      app.box.appendChild(pens); app.box.appendChild(tray); app.box.appendChild(sizes); mark();
      // Together+ (the connection's, from the same answer the weekly challenge uses).
      app.rpc('paper_challenge', {}).then(function (c) {
        if (!c || !c.plus) return;
        app.addInks(MORE_INKS.map(function (v) { return v | 0; }));
        sizes.appendChild(btn('tool', words.replay, '', app.replay));
      }).catch(function () {});
    }
  };
})();
