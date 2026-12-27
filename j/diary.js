// Our diary in the browser: the same entries as the app's (paper_diary), newest first, month by month.
// Loaded only when someone opens it, so the invite page stays light.
(function () {
  'use strict';
  var W = {
    en: { title: 'Our diary', back: 'Back to the paper', more: 'Show older', empty: 'Your photos, drawings, moods and notes will collect here.', you: 'You', us: 'Together',
      locked: 'Older memories ({n}) are kept. They open with Together+, which the other one can turn on in the app.', film: '▶ Film of the month', moment: "Today's moment", page: 'A drawing together',
      your_mood: 'Your mood', their_mood: "{n}'s mood", morning: 'Good morning', night: 'Good night', hands: 'You held hands', question: 'Question of the day', poll: 'Quick poll', past: 'A memory', dream: 'A dream came true',
      challenge: 'You both did it', weeks: '{n} weeks in a row', surprise: 'Surprise from {n}', min: '{n} min', sec: '{n} s', gone: 'The picture is not available', offline: 'No connection, try again' },
    sk: { title: 'Náš denník', back: 'Späť na papier', more: 'Ukázať staršie', empty: 'Tu sa budú zbierať vaše fotky, kresby, nálady a odkazy.', you: 'Ty', us: 'Together',
      locked: 'Staršie spomienky ({n}) sú odložené. Otvoria sa s Together+, ktoré môže druhá strana zapnúť v appke.', film: '▶ Film mesiaca', moment: 'Dnešný moment', page: 'Spoločná kresba',
      your_mood: 'Tvoja nálada', their_mood: 'Nálada: {n}', morning: 'Dobré ráno', night: 'Dobrú noc', hands: 'Držali ste sa za ruky', question: 'Otázka dňa', poll: 'Rýchla anketa', past: 'Spomienka', dream: 'Splnený sen',
      challenge: 'Zvládli ste to spolu', weeks: 'Týždňov po sebe: {n}', surprise: 'Prekvapenie od: {n}', min: '{n} min', sec: '{n} s', gone: 'Obrázok nie je dostupný', offline: 'Bez pripojenia, skús znova' },
    cs: { title: 'Náš deník', back: 'Zpět na papír', more: 'Ukázat starší', empty: 'Tady se budou sbírat vaše fotky, kresby, nálady a vzkazy.', you: 'Ty', us: 'Together',
      locked: 'Starší vzpomínky ({n}) jsou uložené. Otevřou se s Together+, které může druhá strana zapnout v aplikaci.', film: '▶ Film měsíce', moment: 'Dnešní moment', page: 'Společná kresba',
      your_mood: 'Tvoje nálada', their_mood: 'Nálada: {n}', morning: 'Dobré ráno', night: 'Dobrou noc', hands: 'Drželi jste se za ruce', question: 'Otázka dne', poll: 'Rychlá anketa', past: 'Vzpomínka', dream: 'Splněný sen',
      challenge: 'Zvládli jste to spolu', weeks: 'Týdnů po sobě: {n}', surprise: 'Překvapení od: {n}', min: '{n} min', sec: '{n} s', gone: 'Obrázek není dostupný', offline: 'Bez připojení, zkus znovu' },
    de: { title: 'Unser Tagebuch', back: 'Zurück zum Blatt', more: 'Ältere zeigen', empty: 'Hier sammeln sich eure Fotos, Zeichnungen, Stimmungen und Notizen.', you: 'Du', us: 'Together',
      locked: 'Ältere Erinnerungen ({n}) sind aufbewahrt. Sie öffnen sich mit Together+, das die andere Seite in der App aktivieren kann.', film: '▶ Film des Monats', moment: 'Moment des Tages', page: 'Gemeinsame Zeichnung',
      your_mood: 'Deine Stimmung', their_mood: 'Stimmung: {n}', morning: 'Guten Morgen', night: 'Gute Nacht', hands: 'Ihr habt Händchen gehalten', question: 'Frage des Tages', poll: 'Schnelle Umfrage', past: 'Eine Erinnerung', dream: 'Ein Traum wurde wahr',
      challenge: 'Gemeinsam geschafft', weeks: '{n} Wochen in Folge', surprise: 'Überraschung von: {n}', min: '{n} Min.', sec: '{n} s', gone: 'Das Bild ist nicht verfügbar', offline: 'Keine Verbindung, versuch es noch einmal' },
    es: { title: 'Nuestro diario', back: 'Volver al papel', more: 'Ver anteriores', empty: 'Aquí se irán guardando vuestras fotos, dibujos, ánimos y notas.', you: 'Tú', us: 'Together',
      locked: 'Los recuerdos más antiguos ({n}) están guardados. Se abren con Together+, que la otra persona puede activar en la app.', film: '▶ Película del mes', moment: 'El momento de hoy', page: 'Un dibujo juntos',
      your_mood: 'Tu estado de ánimo', their_mood: 'Ánimo de {n}', morning: 'Buenos días', night: 'Buenas noches', hands: 'Os cogisteis de la mano', question: 'Pregunta del día', poll: 'Encuesta rápida', past: 'Un recuerdo', dream: 'Un sueño cumplido',
      challenge: 'Lo lograsteis juntos', weeks: '{n} semanas seguidas', surprise: 'Sorpresa de: {n}', min: '{n} min', sec: '{n} s', gone: 'La imagen no está disponible', offline: 'Sin conexión, inténtalo otra vez' }
  };

  var app, box, words, items = [], oldest = null, more = false, locked = 0, plus = false, seenBy = null, recaps = {};
  function t(k, n) { return words[k].replace('{n}', n === undefined ? '' : n); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
  function who(d) { return !d ? words.us : d === app.me.device ? words.you : app.name(d); }
  function time(at) { return new Date(at).toLocaleString(app.lang, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); }
  function monthOf(at) { var d = new Date(at); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2); }
  function monthName(month) {
    var s = new Date(+month.slice(0, 4), +month.slice(5) - 1, 1).toLocaleDateString(app.lang, { month: 'long', year: 'numeric' });
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  // ---------- pictures and pages: fetched once per browser ----------
  var CACHE = 'together-diary';
  /** A downloaded answer is kept in the browser, so nothing is taken from the server twice. */
  function kept(key, load) {
    if (!window.caches) return load();
    return caches.open(CACHE).then(function (c) {
      return c.match(key).then(function (hit) {
        return hit || load().then(function (r) { return c.put(key, r.clone()).then(function () { return r; }, function () { return r; }); });
      });
    }).catch(load);
  }
  var blobs = {};
  function photoUrl(action, id) { return app.supa + '/functions/v1/paper-photo?action=' + action + '&code=' + app.me.code + '&id=' + id + (action === 'get' ? '&diary=1' : ''); }
  /** A picture as an <img>. clean = it may be drawn into a video (the server let the page read it). */
  function picture(action, id) {
    var key = action + ':' + id;
    if (blobs[key]) return blobs[key];
    var url = photoUrl(action, id);
    function img(src) {
      return new Promise(function (done, fail) { var i = new Image(); i.onload = function () { done(i); }; i.onerror = fail; i.src = src; });
    }
    // The key has no paper code in it: a new code must not mean downloading everything again.
    blobs[key] = kept('/j/kept/' + key, function () {
      return fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r; });
    }).then(function (r) { return r.blob(); }).then(function (b) { return img(URL.createObjectURL(b)); }).then(function (i) { i.clean = true; return i; })
      // No leave to read it from a web page: it can still be shown (and the browser keeps it for a day).
      .catch(function () { return img(url); });
    blobs[key].catch(function () { delete blobs[key]; });
    return blobs[key];
  }
  /** The strokes of a page put away. */
  function page(id) {
    return kept('/j/kept/page:' + id, function () {
      return app.rpc('paper_history_page', { p_code: app.me.code, p_id: id }).then(function (s) {
        if (!s) throw new Error('page');
        return new Response(JSON.stringify(s), { headers: { 'Content-Type': 'application/json' } });
      });
    }).then(function (r) { return r.json(); });
  }

  /** Only what comes onto the screen is downloaded. */
  function onSight(e, load) {
    if (!seenBy) seenBy = new IntersectionObserver(function (list) {
      list.forEach(function (x) { if (x.isIntersecting) { seenBy.unobserve(x.target); x.target._load(); } });
    }, { rootMargin: '300px' });
    e._load = load; seenBy.observe(e);
  }
  function photo(frame, action, id) {
    onSight(frame, function () {
      picture(action, id).then(function (i) { var copy = el('img'); copy.src = i.src; copy.alt = ''; frame.appendChild(copy); })
        .catch(function () { frame.appendChild(el('span', 'd-meta', t('gone'))); });
    });
  }
  function drawing(frame, id) {
    onSight(frame, function () {
      page(id).then(function (strokes) {
        var cv = el('canvas'); frame.appendChild(cv);
        cv.width = 800; cv.height = 600;
        var g = cv.getContext('2d');
        strokes.forEach(function (s) { app.drawOne(g, s.d || s, { x: 0, y: 0, w: 800, h: 600 }); });
      }).catch(function () { frame.appendChild(el('span', 'd-meta', t('offline'))); });
    });
  }

  // ---------- one entry ----------
  function card(item) {
    var c = el('article', 'd-card d-' + item.k), x = item.x || {}, text = item.t || '';
    function line(cls, s) { c.appendChild(el('div', cls, s)); }
    function frame(cls) { var f = el('div', cls); c.appendChild(f); return f; }
    if (item.k === 'photo' || item.k === 'moment') {
      photo(frame('d-pic'), 'get', item.id);
      var r = x.r ? Object.keys(x.r).map(function (k) { return x.r[k]; }).join(' ') : '';
      if (r) line('d-react', r);
      if (item.k === 'photo' && text) line('d-text', text);
      line('d-meta', who(item.d) + (item.k === 'moment' ? ' · ' + t('moment') : '') + ' · ' + time(item.at));
    } else if (item.k === 'page') {
      drawing(frame('d-sheet'), item.id); line('d-meta', t('page') + ' · ' + time(item.at));
    } else if (item.k === 'note') {
      line('d-label', who(item.d)); line('d-hand', text); line('d-meta', time(item.at));
    } else if (item.k === 'mood') {
      line('d-face', text); line('d-text', item.d === app.me.device ? t('your_mood') : t('their_mood', who(item.d))); line('d-meta', time(item.at));
    } else if (item.k === 'greet') {
      line('d-face', text === 'night' ? '🌙' : '☀️'); line('d-text', who(item.d) + ': ' + t(text === 'night' ? 'night' : 'morning')); line('d-meta', time(item.at));
    } else if (item.k === 'hands') {
      var s = parseInt(text, 10) || 0;
      line('d-face', '❤'); line('d-text', t('hands')); line('d-meta', t(s >= 60 ? 'min' : 'sec', s >= 60 ? Math.floor(s / 60) : s) + ' · ' + time(item.at));
    } else if (item.k === 'answer' || item.k === 'dream' || item.k === 'past') {
      line('d-label', t(item.k === 'answer' ? 'question' : item.k)); line('d-text', text); line('d-meta', who(item.d) + (item.k === 'past' ? '' : ' · ' + time(item.at)));
    } else if (item.k === 'poll') {
      line('d-text', text || t('poll'));
      (x.o || []).forEach(function (option, i) {
        var voters = Object.keys(x.v || {}).filter(function (d) { return x.v[d] === i; }).map(who);
        line('d-option' + (voters.length ? ' on' : ''), option + (voters.length ? '  ·  ' + voters.join(', ') : ''));
      });
      line('d-meta', who(item.d) + ' · ' + time(item.at));
    } else if (item.k === 'challenge') {
      line('d-text', '✓ ' + text); line('d-meta', (x.streak >= 2 ? t('weeks', x.streak) : t('challenge')) + ' · ' + time(item.at));
    } else if (item.k === 'surprise') {
      if (x.p) photo(frame('d-pic'), 'surprise_get', item.id);
      line('d-label', t('surprise', who(item.d))); if (text) line('d-text', text); line('d-meta', time(item.at));
    } else return null;
    return c;
  }

  // ---------- the list ----------
  function filmButton(header, month) {
    if (!plus) return;
    if (!recaps[month]) recaps[month] = app.rpc('paper_month_recap', { p_code: app.me.code, p_month: month });
    recaps[month].then(function (r) {
      if (!r || !window.togetherFilm.enough(r.strokes || 0, (r.photos || 0) + (r.moments || 0), r.notes || 0)) return;
      var b = el('button', 'tool', t('film')); b.type = 'button';
      b.onclick = function () { window.togetherFilm.open(app, month, monthName(month)); };
      header.appendChild(b);
    }).catch(function () { delete recaps[month]; });
  }
  var lastMonth = '';
  function add(list) {
    var feed = box.querySelector('#d-feed');
    list.forEach(function (item) {
      var month = monthOf(item.at), c = card(item);
      if (!c) return;
      if (month !== lastMonth) {
        lastMonth = month;
        var h = el('header', 'd-month'); h.appendChild(el('h2', '', monthName(month))); feed.appendChild(h);
        filmButton(h, month);
      }
      feed.appendChild(c);
    });
  }
  /** The next 40 entries before the oldest one shown. */
  function fetchPage(before) {
    return app.rpc('paper_diary', { p_code: app.me.code, p_before: before, p_limit: 40 }).then(function (r) {
      if (!r) throw new Error('diary');
      return r;
    });
  }
  function next() {
    var button = box.querySelector('#d-more'); button.disabled = true;
    fetchPage(oldest).then(function (r) {
      plus = r.plus; locked = r.locked; more = r.items.length === 40;
      if (r.items.length) oldest = r.items[r.items.length - 1].at;
      items = items.concat(r.items); add(r.items);
      button.disabled = false; button.classList.toggle('hidden', !more);
      var note = box.querySelector('#d-note');
      note.textContent = !items.length ? t('empty') : locked && !more ? t('locked', locked) : '';
    }).catch(function () { button.disabled = false; button.classList.remove('hidden'); app.toast(t('offline')); });
  }

  var CSS = '.d-head{display:flex;align-items:center;gap:10px;margin:0 0 14px}.d-head h1{margin:0;flex:1}' +
    '.d-month{display:flex;align-items:center;gap:10px;margin:22px 0 10px}.d-month h2{flex:1;margin:0;font:italic 26px ui-serif,Georgia,serif}' +
    '.d-card{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:14px 16px;margin:0 0 10px;overflow-wrap:anywhere}' +
    '.d-pic{margin:-14px -16px 10px;aspect-ratio:4/5;background:rgba(127,127,127,.15);border-radius:21px 21px 0 0;overflow:hidden;display:flex;align-items:center;justify-content:center}.d-pic img{width:100%;height:100%;object-fit:cover}' +
    '.d-sheet{margin:-6px -8px 8px;aspect-ratio:4/3;background:#f4efe6;border-radius:16px;overflow:hidden}.d-sheet canvas{width:100%;height:100%;display:block}' +
    '.d-text{font-size:16px}.d-meta{font-size:12px;color:var(--muted);margin-top:4px}.d-label{font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);margin-bottom:6px}' +
    '.d-face{font-size:32px;line-height:1.2}.d-react{font-size:20px}.d-option{border-radius:12px;padding:8px 12px;margin-top:6px;border:1px solid var(--line);font-size:14px}.d-option.on{border-color:var(--accent)}' +
    '.d-note{background:#f2e6b5;color:#2b2b2e;border-color:#f2e6b5}.d-note .d-label,.d-note .d-meta{color:#6b5e3a}.d-hand{font:italic 20px ui-serif,Georgia,serif}';

  window.togetherDiary = {
    open: function (context) {
      app = context; words = W[app.lang] || W.en;
      items = []; oldest = null; lastMonth = ''; recaps = {};
      if (!document.getElementById('d-css')) { var style = el('style'); style.id = 'd-css'; style.textContent = CSS; document.head.appendChild(style); }
      box = app.box; box.textContent = '';
      var head = el('div', 'd-head'); head.appendChild(el('h1', '', t('title')));
      var back = el('button', 'tool', '✕'); back.type = 'button'; back.setAttribute('aria-label', t('back')); back.onclick = app.close; head.appendChild(back);
      box.appendChild(head);
      var feed = el('div'); feed.id = 'd-feed'; box.appendChild(feed);
      var note = el('p', 'note'); note.id = 'd-note'; box.appendChild(note);
      var button = el('button', 'btn alt hidden', t('more')); button.id = 'd-more'; button.type = 'button'; button.onclick = next; box.appendChild(button);
      next();
    },
    // For the film.
    fetchPage: fetchPage, picture: picture, page: page
  };
})();
