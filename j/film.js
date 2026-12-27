// The film of a whole month, frame by frame on a canvas: the same as the app's WeekFilm (1080×1920).
// Everything comes from the diary; a picture once downloaded is kept by the browser.
(function () {
  'use strict';
  var W = {
    en: { month: 'Our month', next: 'And the next one is ours too', loading: 'Putting your month together…', none: 'Not enough for a film yet.', offline: 'No connection, try again', again: 'Play again', save: 'Make a video to keep', making: 'Recording, keep this screen open…', share: 'Save or send the video', close: 'Close',
      drawings: ['drawing', 'drawings'], photos: ['photo', 'photos'], words: ['mood or little note', 'moods and little notes'] },
    sk: { month: 'Náš mesiac', next: 'A ten ďalší bude tiež náš', loading: 'Skladám váš mesiac…', none: 'Na film toho zatiaľ nie je dosť.', offline: 'Bez pripojenia, skús znova', again: 'Prehrať znova', save: 'Urobiť video na uloženie', making: 'Nahrávam, nechaj obrazovku otvorenú…', share: 'Uložiť alebo poslať video', close: 'Zavrieť',
      drawings: ['kresba', 'kresby', 'kresieb'], photos: ['fotka', 'fotky', 'fotiek'], words: ['nálada či odkaz', 'nálady a odkazy', 'nálad a odkazov'] },
    cs: { month: 'Náš měsíc', next: 'A ten další bude taky náš', loading: 'Skládám váš měsíc…', none: 'Na film toho zatím není dost.', offline: 'Bez připojení, zkus znovu', again: 'Přehrát znovu', save: 'Udělat video k uložení', making: 'Nahrávám, nech obrazovku otevřenou…', share: 'Uložit nebo poslat video', close: 'Zavřít',
      drawings: ['kresba', 'kresby', 'kreseb'], photos: ['fotka', 'fotky', 'fotek'], words: ['nálada či vzkaz', 'nálady a vzkazy', 'nálad a vzkazů'] },
    de: { month: 'Unser Monat', next: 'Und der nächste gehört auch uns', loading: 'Euer Monat wird zusammengestellt…', none: 'Für einen Film ist es noch zu wenig.', offline: 'Keine Verbindung, versuch es noch einmal', again: 'Noch einmal', save: 'Video zum Behalten erstellen', making: 'Aufnahme läuft, lass den Bildschirm offen…', share: 'Video speichern oder senden', close: 'Schließen',
      drawings: ['Zeichnung', 'Zeichnungen'], photos: ['Foto', 'Fotos'], words: ['Stimmung oder Notiz', 'Stimmungen und Notizen'] },
    es: { month: 'Nuestro mes', next: 'Y el próximo también es nuestro', loading: 'Preparando vuestro mes…', none: 'Aún no hay suficiente para una película.', offline: 'Sin conexión, inténtalo otra vez', again: 'Ver otra vez', save: 'Crear un vídeo para guardar', making: 'Grabando, deja la pantalla abierta…', share: 'Guardar o enviar el vídeo', close: 'Cerrar',
      drawings: ['dibujo', 'dibujos'], photos: ['foto', 'fotos'], words: ['ánimo o nota', 'ánimos y notas'] }
  };
  var WIDTH = 1080, HEIGHT = 1920, SCALE = 2 / 3, OPENING = 2.6, ASPECT = 0.75;
  var TILTS = [-3.2, 2.6, -1.4, 3.6, -2.4, 1.6, -3.8], CREAM = '#f8f1e9', SOFT = '233,220,211';
  var SERIF = 'ui-serif, "New York", Georgia, serif', HAND = '"Bradley Hand", "Segoe Script", ui-serif, cursive';
  var MIN_STROKES = 3, DRAWING_STROKES = 20;

  function enough(strokes, pictures, notes) { var prints = pictures + (strokes >= DRAWING_STROKES ? 1 : 0); return prints >= 2 || (prints === 1 && notes >= 3); }

  // ---------- what goes in ----------
  /** From the first to the last millisecond of "YYYY-MM" on this phone's calendar. */
  function span(month) {
    var y = +month.slice(0, 4), m = +month.slice(5) - 1;
    return { start: new Date(y, m, 1).getTime(), end: new Date(y, m + 1, 1).getTime() - 1 };
  }
  /** The richest drawings and photos spread over the month, in the order they happened. */
  function pick(shots) {
    var drawings = shots.filter(function (s) { return s.drawing && s.weight >= MIN_STROKES; }).sort(function (a, b) { return b.weight - a.weight; }).slice(0, 4);
    var photos = shots.filter(function (s) { return !s.drawing; }).sort(function (a, b) { return a.at - b.at; });
    var count = Math.min(6, photos.length), spread = [];
    for (var i = 0; i < count; i++) spread.push(photos[count === 1 ? 0 : Math.floor(i * (photos.length - 1) / (count - 1))]);
    return drawings.concat(spread).sort(function (a, b) { return a.at - b.at; });
  }
  /** Every diary entry of the month (and after it), newest first. */
  function allSince(start, before, got) {
    return window.togetherDiary.fetchPage(before).then(function (r) {
      got = got.concat(r.items);
      var last = r.items[r.items.length - 1];
      return r.items.length === 40 && last.at >= start && got.length < 800 ? allSince(start, last.at, got) : got;
    });
  }
  /** A drawing never put away has no page in the diary: what isn't on a page is still on the paper
   *  (only for the month that has just ended, or the one still going). */
  function paperThen(app, month, all) {
    var d = new Date(), now = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2);
    var strokes = app.strokes();
    if (month === now) return Promise.resolve(strokes.length >= MIN_STROKES ? strokes : []);
    if (span(month).end + 1 !== span(now).start) return Promise.resolve([]);
    function onPaper(m) {
      var s = span(m);
      return app.rpc('paper_month_recap', { p_code: app.me.code, p_month: m }).then(function (r) {
        return r.strokes - all.filter(function (i) { return i.k === 'page' && i.at >= s.start && i.at <= s.end; }).reduce(function (n, i) { return n + ((i.x || {}).n || 0); }, 0);
      });
    }
    return Promise.all([onPaper(month), onPaper(now)]).then(function (n) {
      return n[0] < MIN_STROKES ? [] : strokes.slice(0, strokes.length - Math.min(strokes.length, Math.max(0, n[1])));
    });
  }

  function load(app, month, words, title) {
    var when = span(month), lang = app.lang;
    return allSince(when.start, null, []).then(function (all) {
      var items = all.filter(function (i) { return i.at >= when.start && i.at <= when.end; });
      return paperThen(app, month, all).then(function (paper) {
        var shots = items.filter(function (i) { return i.k === 'photo' || i.k === 'moment' || i.k === 'page'; })
          .map(function (i) { return { kind: i.k, id: i.id, at: i.at, weight: (i.x || {}).n || 0, drawing: i.k === 'page', item: i }; });
        if (paper.length) shots.push({ kind: 'paper', at: Math.min(Date.now(), when.end), weight: paper.length, drawing: true });
        var prints = pick(shots).map(function (shot) {
          var who = shot.item && shot.item.d ? app.name(shot.item.d) : '';
          var date = new Date(shot.at).toLocaleDateString(lang, { day: 'numeric', month: 'long' });
          var said = shot.kind === 'photo' && shot.item.t ? shot.item.t : who;
          // What stayed on the paper has no day of its own, and the film shouldn't make one up.
          var caption = shot.kind === 'paper' ? '' : said ? said + ' · ' + date : date;
          if (shot.kind === 'paper') return { strokes: paper, caption: caption };
          if (shot.kind === 'page') return window.togetherDiary.page(shot.id).then(function (s) { return { strokes: s.map(function (x) { return x.d || x; }), caption: caption }; }, function () { return null; });
          return window.togetherDiary.picture('get', shot.id).then(function (img) { return { photo: img, caption: caption }; }, function () { return null; });
        });
        return Promise.all(prints).then(function (ready) {
          ready = ready.filter(Boolean);
          if (!ready.length) return null;
          var drawings = shots.filter(function (s) { return s.drawing; }).length, photos = shots.length - drawings;
          var said = items.filter(function (i) { return /^(mood|note|answer|greet)$/.test(i.k); }).length;
          var moods = items.filter(function (i) { return i.k === 'mood' && i.t.length <= 8; }).map(function (i) { return i.t; })
            .filter(function (m, i, a) { return a.indexOf(m) === i; }).slice(-6).join(' ');
          var rules = new Intl.PluralRules(lang);
          function count(n, forms) { var r = rules.select(n); return forms[r === 'one' ? 0 : forms.length > 2 && r !== 'few' ? 2 : 1]; }
          return {
            app: app, names: app.names(), dates: title, words: words, prints: ready, moods: moods,
            totals: [[drawings, 'drawings'], [photos, 'photos'], [said, 'words']].filter(function (x) { return x[0] > 0; })
              .map(function (x) { return [x[0], count(x[0], words[x[1]])]; })
          };
        });
      });
    });
  }

  // ---------- drawing the frames ----------
  function ease(x) { x = Math.min(1, Math.max(0, x)); return 1 - Math.pow(1 - x, 3); }
  /** Past the end and back, like something soft landing. */
  function back(x) { x = Math.min(1, Math.max(0, x)); return 1 + 2.7 * Math.pow(x - 1, 3) + 1.7 * Math.pow(x - 1, 2); }

  function makeFilm(data) {
    var app = data.app;
    var drawn = data.prints.map(function (p) {
      if (!p.strokes) return null;
      var total = p.strokes.reduce(function (n, s) { return n + s.p.length / 2; }, 0);
      var layer = document.createElement('canvas'); layer.width = 900; layer.height = 900 * ASPECT;
      return { strokes: p.strokes, total: total, layer: layer, done: 0, points: 0, seconds: Math.min(3.4, Math.max(1.8, Math.min(9000, Math.max(1800, total * 16)) / 1000)) };
    });
    var lengths = drawn.map(function (d) { return d ? d.seconds + 1.4 : 2.3; });
    var starts = [OPENING];
    lengths.forEach(function (l) { starts.push(starts[starts.length - 1] + l); });
    var totalsAt = starts[starts.length - 1], totalsLength = data.totals.length ? 3.4 : 0, endAt = totalsAt + totalsLength;
    var live = document.createElement('canvas'); live.width = 900; live.height = 900 * ASPECT;

    /** A drawing appearing stroke by stroke; finished strokes are kept in one picture. */
    function replay(d, progress) {
      var shown = Math.floor(d.total * Math.min(1, Math.max(0, progress))), at = { x: 0, y: 0, w: 900, h: 900 * ASPECT };
      var g = d.layer.getContext('2d');
      if (shown < d.points) { g.clearRect(0, 0, at.w, at.h); d.done = 0; d.points = 0; }
      while (d.done < d.strokes.length && d.points + d.strokes[d.done].p.length / 2 <= shown) {
        app.drawOne(g, d.strokes[d.done], at); d.points += d.strokes[d.done].p.length / 2; d.done++;
      }
      var l = live.getContext('2d'); l.clearRect(0, 0, at.w, at.h); l.drawImage(d.layer, 0, 0);
      var left = shown - d.points, s = d.strokes[d.done];
      if (s && left > 0) app.drawOne(l, { c: s.c, w: s.w, t: s.t, p: s.p.slice(0, left * 2) }, at);
      return live;
    }

    function font(g, size, face, style) { g.font = (style || '') + ' ' + size + 'px ' + face; }
    function fit(g, text, max) {
      if (g.measureText(text).width <= max) return text;
      var a = Array.from(text);
      while (a.length && g.measureText(a.join('') + '…').width > max) a.pop();
      return a.join('') + '…';
    }
    /** Centred text on as many lines as it needs, from [top] down. */
    function block(g, text, size, top, alpha) {
      if (alpha <= 0 || !text) return;
      font(g, size, SERIF); g.fillStyle = CREAM; g.globalAlpha = Math.min(1, alpha); g.textBaseline = 'top';
      var y = top;
      text.split('\n').forEach(function (part) {
        var line = '';
        part.split(' ').forEach(function (word) {
          if (line && g.measureText(line + ' ' + word).width > WIDTH - 140) { g.fillText(line, WIDTH / 2, y); y += size * 1.25; line = word; }
          else line = line ? line + ' ' + word : word;
        });
        g.fillText(fit(g, line, WIDTH - 140), WIDTH / 2, y); y += size * 1.25;
      });
      g.globalAlpha = 1; g.textBaseline = 'alphabetic';
    }
    function heart(g, x, y, size, color, alpha) {
      if (alpha <= 0 || size <= 0) return;
      g.save(); g.globalAlpha = Math.min(1, alpha); g.fillStyle = color;
      // 512 px, centred (the same heart as the app's icon).
      g.translate(x, y); g.scale(size / 272, size / 272); g.translate(-256, -271);
      g.beginPath(); g.moveTo(256, 400);
      g.bezierCurveTo(196, 352, 120, 300, 120, 222); g.bezierCurveTo(120, 176, 154, 142, 198, 142);
      g.bezierCurveTo(224, 142, 244, 154, 256, 174); g.bezierCurveTo(268, 154, 288, 142, 314, 142);
      g.bezierCurveTo(358, 142, 392, 176, 392, 222); g.bezierCurveTo(392, 300, 316, 352, 256, 400);
      g.closePath(); g.fill(); g.restore();
    }
    /** Little hearts rising, each on its own way (always the same ones). */
    function hearts(g, t, alpha) {
      for (var i = 0; i < 16; i++) {
        var lane = (i * 0.618) % 1, pace = 0.16 + 0.1 * ((i * 0.37) % 1), up = (t * pace + (i * 0.271) % 1) % 1;
        heart(g, WIDTH * (0.06 + 0.88 * lane) + 26 * Math.sin(t * 1.6 + i), HEIGHT * (1.05 - 1.1 * up), 34 + 40 * ((i * 0.53) % 1), '#ff6b81', alpha * 0.55 * (1 - up));
      }
    }
    function ground(g) {
      var v = g.createLinearGradient(0, 0, 0, HEIGHT); v.addColorStop(0, '#24172c'); v.addColorStop(1, '#1d1426');
      g.fillStyle = v; g.fillRect(0, 0, WIDTH, HEIGHT);
      [[0.2, 0.18, 'rgba(236,111,160,.55)', 'rgba(236,111,160,0)'], [0.88, 0.82, 'rgba(230,147,92,.6)', 'rgba(230,147,92,0)']].forEach(function (c) {
        var r = g.createRadialGradient(WIDTH * c[0], HEIGHT * c[1], 0, WIDTH * c[0], HEIGHT * c[1], 950);
        r.addColorStop(0, c[2]); r.addColorStop(1, c[3]); g.fillStyle = r; g.fillRect(0, 0, WIDTH, HEIGHT);
      });
    }
    function opening(g, t) {
      var alpha = ease(t / 0.6) * (1 - ease((t - OPENING + 0.1) / 0.4));
      if (alpha > 0) {
        var beat = 1 + 0.09 * Math.max(0, Math.sin(t * 2 * Math.PI * 1.1));
        heart(g, WIDTH / 2, 640, 170 * beat * back(t / 0.7), '#ff6b81', alpha);
        block(g, data.words.month, 128, 800 + 30 * (1 - ease(t / 0.8)), alpha);
        block(g, data.names + '\n' + data.dates, 58, 1090, alpha * ease((t - 0.5) / 0.6));
      }
      // Then the names stay small above the pile.
      block(g, data.names, 58, 150, ease((t - OPENING) / 0.5) * (1 - ease((t - totalsAt) / 0.4)) * 0.9);
    }
    function pile(g, t) {
      var gone = ease((t - totalsAt) / 0.5);
      if (gone >= 1) return;
      data.prints.forEach(function (print, i) {
        var local = t - starts[i];
        if (local <= 0) return;
        var d = drawn[i];
        var shape = d ? ASPECT : Math.min(1.25, Math.max(0.7, print.photo.naturalHeight / print.photo.naturalWidth));
        var w = shape > 1 ? 800 : 900, pad = 34, iw = w - 2 * pad, ih = iw * shape, h = pad + ih + 120;
        var ix = -w / 2 + pad, iy = -h / 2 + pad, land = ease(local / 0.5), tilt = TILTS[i % TILTS.length];
        g.save();
        g.globalAlpha = ease(local / 0.25) * (1 - gone);
        g.translate(WIDTH / 2 - tilt * 9, 930 + (1 - land) * 260 - gone * 160);
        g.rotate(tilt * (2 - land) * Math.PI / 180);
        var scale = 1.12 - 0.12 * land; g.scale(scale, scale);
        g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 40 * SCALE; g.shadowOffsetY = 18 * SCALE; g.fillStyle = '#fbf8f3'; g.fillRect(-w / 2, -h / 2, w, h); g.restore();
        g.fillStyle = '#f4efe6'; g.fillRect(ix, iy, iw, ih);
        if (print.photo) {
          g.save(); g.beginPath(); g.rect(ix, iy, iw, ih); g.clip();
          // The photo moves a little closer while it's the one on top.
          var closer = 1 + 0.05 * Math.min(1, Math.max(0, local / lengths[i]));
          var cover = Math.max(iw / print.photo.naturalWidth, ih / print.photo.naturalHeight) * closer;
          var pw = print.photo.naturalWidth * cover, ph = print.photo.naturalHeight * cover;
          g.drawImage(print.photo, ix + iw / 2 - pw / 2, iy + ih / 2 - ph / 2, pw, ph);
          g.restore();
        }
        if (d) g.drawImage(replay(d, (local - 0.45) / d.seconds), ix, iy, iw, ih);
        if (print.caption) { font(g, 56, HAND); g.fillStyle = '#2b2621'; g.fillText(fit(g, print.caption, iw), 0, h / 2 - 42); }
        g.restore();
      });
    }
    function sums(g, t) {
      if (t <= 0) return;
      var out = 1 - ease((t - totalsLength + 0.35) / 0.35);
      if (out <= 0) return;
      hearts(g, t, out);
      var row = 310, y = (HEIGHT - data.totals.length * row - (data.moods ? 170 : 0)) / 2 + 40;
      data.totals.forEach(function (total, i) {
        var local = t - 0.25 - i * 0.3, alpha = ease(local / 0.4) * out;
        // The numbers count up to what they are.
        var now = Math.max(local > 0 ? 1 : 0, Math.floor(total[0] * ease(local / 0.9)));
        font(g, 190, SERIF); g.fillStyle = CREAM; g.globalAlpha = alpha; g.fillText(String(now), WIDTH / 2, y + 150);
        font(g, 56, SERIF); g.fillStyle = 'rgba(' + SOFT + ',.8)'; g.fillText(fit(g, total[1], WIDTH - 160), WIDTH / 2, y + 225);
        g.globalAlpha = 1; y += row;
      });
      if (data.moods) { font(g, 84, 'sans-serif'); g.fillStyle = CREAM; g.globalAlpha = ease((t - 1.2) / 0.4) * out; g.fillText(data.moods, WIDTH / 2, y + 90); g.globalAlpha = 1; }
    }
    function ending(g, t) {
      if (t <= 0) return;
      hearts(g, t + 1, ease(t / 0.4));
      heart(g, WIDTH / 2, 660, 170 * back(t / 0.7), '#ff6b81', ease(t / 0.4));
      block(g, data.words.next, 128, 820, ease((t - 0.2) / 0.7));
      block(g, data.names, 58, 1300, ease((t - 0.7) / 0.6));
    }

    return {
      seconds: endAt + 3.6,
      draw: function (g, t) {
        g.setTransform(SCALE, 0, 0, SCALE, 0, 0);
        g.textAlign = 'center';
        ground(g); opening(g, t); pile(g, t);
        if (data.totals.length) sums(g, t - totalsAt);
        ending(g, t - endAt);
        font(g, 40, SERIF); g.fillStyle = 'rgba(' + SOFT + ',.75)';
        heart(g, WIDTH / 2 - 190, HEIGHT - 84, 26, '#e6935c', 1); g.fillText('togetherldr.app', WIDTH / 2 + 24, HEIGHT - 70);
      }
    };
  }

  // ---------- the screen it plays on ----------
  var CSS = '.f-back{position:fixed;inset:0;background:#120c18;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:max(12px,env(safe-area-inset-top)) 16px max(12px,env(safe-area-inset-bottom));color:#f8f1e9;text-align:center}' +
    '.f-back canvas{flex:1;min-height:0;max-width:100%;aspect-ratio:9/16;border-radius:18px}.f-back button{flex:none;max-width:420px;margin:0;background:#f8f1e9;color:#1c1719;border:0}.f-back button.alt{background:transparent;color:#f8f1e9;border:1px solid #5a4d63}';

  function open(app, month, title) {
    var words = W[app.lang] || W.en;
    if (!document.getElementById('f-css')) { var style = document.createElement('style'); style.id = 'f-css'; style.textContent = CSS; document.head.appendChild(style); }
    var screen = document.createElement('div'); screen.className = 'f-back'; screen.setAttribute('role', 'dialog');
    var note = document.createElement('p'); note.style.color = 'inherit'; note.textContent = words.loading; screen.appendChild(note);
    function button(text, alt, action) { var b = document.createElement('button'); b.type = 'button'; b.className = 'btn' + (alt ? ' alt' : ''); b.textContent = text; b.onclick = action; screen.appendChild(b); return b; }
    var closed = false, frame = 0, recorder = null;
    function close() { closed = true; cancelAnimationFrame(frame); if (recorder && recorder.state !== 'inactive') recorder.stop(); screen.remove(); document.body.style.overflow = ''; }
    var closeButton = button(words.close, true, close);
    document.body.appendChild(screen); document.body.style.overflow = 'hidden';

    load(app, month, words, title).then(function (data) {
      if (closed) return;
      if (!data) { note.textContent = words.none; return; }
      var film = makeFilm(data), cv = document.createElement('canvas');
      cv.width = WIDTH * SCALE; cv.height = HEIGHT * SCALE; note.remove(); screen.insertBefore(cv, screen.firstChild);
      var g = cv.getContext('2d');
      function play(done) {
        cancelAnimationFrame(frame);
        var from = null;
        (function step(now) {
          if (closed) return;
          if (from === null && now) from = now;
          var t = from === null ? 0 : (now - from) / 1000;
          film.draw(g, Math.min(t, film.seconds));
          cv.setAttribute('data-t', t.toFixed(1));
          if (t < film.seconds) frame = requestAnimationFrame(step); else if (done) done();
        })();
      }
      var again = button(words.again, false, function () { play(); });
      screen.insertBefore(again, closeButton);
      // A video only when every picture may be read by the page, and the browser can record.
      var type = window.MediaRecorder && ['video/mp4', 'video/webm'].filter(function (m) { return MediaRecorder.isTypeSupported(m); })[0];
      if (type && cv.captureStream && data.prints.every(function (p) { return !p.photo || p.photo.clean; })) {
        var save = button(words.save, true, function () {
          var chunks = [];
          film.draw(g, 0);
          recorder = new MediaRecorder(cv.captureStream(30), { mimeType: type, videoBitsPerSecond: 3500000 });
          recorder.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
          recorder.onstop = function () {
            if (closed) return;
            var file = new File(chunks, 'together-' + month + (type === 'video/mp4' ? '.mp4' : '.webm'), { type: type });
            again.disabled = false; save.remove();
            // A second tap: the phone lets a page share only straight from a tap.
            var share = button(words.share, false, function () {
              if (navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file] }).catch(function () {}); return; }
              var a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; a.click();
            });
            screen.insertBefore(share, closeButton);
          };
          again.disabled = true; save.disabled = true; save.textContent = words.making;
          recorder.start(1000);
          play(function () { setTimeout(function () { if (recorder.state !== 'inactive') recorder.stop(); }, 300); });
        });
        screen.insertBefore(save, closeButton);
      }
      play();
    }).catch(function () { note.textContent = words.offline; });
  }

  window.togetherFilm = { open: open, enough: enough };
})();
