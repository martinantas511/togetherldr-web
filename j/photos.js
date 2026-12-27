// Photos, today's moment and the picture under the drawing, on the paper's page.
// Only the other one's newest picture is downloaded by itself; older ones wait in the diary.
(function () {
  'use strict';
  var W = {
    en: { photo: '📷 Send a photo', moment: "✨ Today's moment", bg: 'Picture under the drawing', bg_off: 'Remove the picture', caption: 'A few words (optional)', send: 'Send', cancel: 'Cancel', sending: 'Sending…', sent: 'Sent', unsend: 'Take it back', taken: 'Taken back', from: 'From {n}', moment_from: "{n}'s moment", bad: "That file isn't a picture", hidden: 'Take yours to see {n}\'s moment', offline: 'No connection, try again' },
    sk: { photo: '📷 Poslať fotku', moment: '✨ Dnešný moment', bg: 'Obrázok pod kresbu', bg_off: 'Odstrániť obrázok', caption: 'Pár slov (nemusíš)', send: 'Poslať', cancel: 'Zrušiť', sending: 'Posielam…', sent: 'Poslané', unsend: 'Vziať späť', taken: 'Vzaté späť', from: 'Od: {n}', moment_from: 'Moment od: {n}', bad: 'Tento súbor nie je obrázok', hidden: '{n} má dnešný moment. Uvidíš ho, keď pošleš svoj', offline: 'Bez pripojenia, skús znova' },
    cs: { photo: '📷 Poslat fotku', moment: '✨ Dnešní moment', bg: 'Obrázek pod kresbu', bg_off: 'Odstranit obrázek', caption: 'Pár slov (nemusíš)', send: 'Poslat', cancel: 'Zrušit', sending: 'Posílám…', sent: 'Posláno', unsend: 'Vzít zpět', taken: 'Vzato zpět', from: 'Od: {n}', moment_from: 'Moment od: {n}', bad: 'Tenhle soubor není obrázek', hidden: '{n} má dnešní moment. Uvidíš ho, až pošleš svůj', offline: 'Bez připojení, zkus znovu' },
    de: { photo: '📷 Foto senden', moment: '✨ Moment des Tages', bg: 'Bild unter die Zeichnung', bg_off: 'Bild entfernen', caption: 'Ein paar Worte (freiwillig)', send: 'Senden', cancel: 'Abbrechen', sending: 'Wird gesendet…', sent: 'Gesendet', unsend: 'Zurücknehmen', taken: 'Zurückgenommen', from: 'Von {n}', moment_from: 'Moment von {n}', bad: 'Diese Datei ist kein Bild', hidden: 'Sende deinen Moment, um den von {n} zu sehen', offline: 'Keine Verbindung, versuch es noch einmal' },
    es: { photo: '📷 Enviar una foto', moment: '✨ El momento de hoy', bg: 'Imagen bajo el dibujo', bg_off: 'Quitar la imagen', caption: 'Unas palabras (opcional)', send: 'Enviar', cancel: 'Cancelar', sending: 'Enviando…', sent: 'Enviado', unsend: 'Retirar', taken: 'Retirado', from: 'De {n}', moment_from: 'Momento de {n}', bad: 'Ese archivo no es una imagen', hidden: 'Envía tu momento para ver el de {n}', offline: 'Sin conexión, inténtalo otra vez' }
  };
  var REACTIONS = ['❤️', '😂', '😍', '😮', '😢', '🔥', '💩'];
  var CSS = '.p-pic{display:block;width:100%;max-height:70vh;object-fit:contain;border-radius:16px;background:rgba(127,127,127,.15)}.p-empty{aspect-ratio:4/5}' +
    '.p-meta{font-size:13px;color:var(--muted);margin:8px 0}.p-row{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}.p-row .tool{flex:1}' +
    '.p-react button{width:38px;height:38px;border-radius:50%;border:1px solid var(--line);background:var(--card);font-size:19px;padding:0;cursor:pointer}.p-react button.on{border:2px solid var(--fg)}';

  var app, words, box, list = [], asked = 0;
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
  function btn(cls, text, action) { var b = el('button', cls, text); b.type = 'button'; b.onclick = action; return b; }
  function call(query, body, type) {
    var headers = { apikey: app.key, 'x-device-secret': app.me.secret };
    if (type) headers['Content-Type'] = type;
    return fetch(app.supa + '/functions/v1/paper-photo?' + query + '&code=' + app.me.code + '&device=' + app.me.device, { method: 'POST', headers: headers, body: body })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }

  // ---------- showing ----------
  /** A "1 hour" photo must vanish: it is never kept by the browser. */
  function fleeting(p) { return p.x > 0 && p.x - p.t <= 61 * 60000; }
  /** The same place the diary and the film keep pictures, so nothing is downloaded twice. */
  function source(p) {
    var url = app.supa + '/functions/v1/paper-photo?action=get&code=' + app.me.code + '&id=' + p.id;
    function get() { return fetch(url, fleeting(p) ? { cache: 'no-store' } : undefined).then(function (r) { if (!r.ok) throw new Error(r.status); return r; }); }
    if (fleeting(p) || !window.caches) return get().then(function (r) { return r.blob(); });
    var key = '/j/kept/get:' + p.id;
    return caches.open('together-diary').then(function (c) {
      return c.match(key).then(function (hit) {
        if (hit) return hit.blob();
        // Keep a plain copy of the bytes: WebKit doesn't always store the network's own answer.
        return get().then(function (r) { return r.blob(); }).then(function (blob) {
          var copy = new Response(blob, { headers: { 'Content-Type': 'image/jpeg' } });
          return c.put(key, copy).then(function () { return blob; }, function () { return blob; });
        });
      });
    });
  }
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  /** One picture from the other one, with the reactions under it. */
  function card(at, p, moment) {
    if (!p) { at.textContent = ''; at.removeAttribute('data-id'); return; }
    if (at.getAttribute('data-id') !== String(p.id)) {
      at.setAttribute('data-id', p.id); at.textContent = '';
      var img = el('img', 'p-pic p-empty'); img.alt = ''; at.appendChild(img);
      at.appendChild(el('div', 'p-meta'));
      var row = el('div', 'p-row p-react');
      REACTIONS.forEach(function (emoji) { row.appendChild(btn('', emoji, function () { react(at.photo, emoji); })); });
      at.appendChild(row);
      source(p).then(function (blob) { img.onload = function () { img.classList.remove('p-empty'); }; img.src = URL.createObjectURL(blob); }).catch(function () { at.removeAttribute('data-id'); });
    }
    at.photo = p;
    at.querySelector('.p-meta').textContent = words[moment ? 'moment_from' : 'from'].replace('{n}', app.name(p.d)) + (!moment && p.c ? ' · ' + p.c : '');
    var mine = (p.r || {})[app.me.device];
    Array.prototype.forEach.call(at.querySelectorAll('.p-react button'), function (b) { b.classList.toggle('on', b.textContent === mine); b.setAttribute('aria-pressed', b.textContent === mine); });
  }
  function view() {
    var day = '#moment:' + today(), theirs = function (p) { return p.d !== app.me.device; };
    var photo = list.filter(function (p) { return theirs(p) && (p.c || '').indexOf('#moment:') !== 0; })[0];
    var todays = list.filter(function (p) { return p.c === day; });
    var moment = todays.filter(theirs)[0], mine = todays.some(function (p) { return !theirs(p); });
    // As in the app: theirs is seen only after you have taken yours, so until then it isn't even downloaded.
    card(box.querySelector('.p-moment'), mine ? moment : null, true);
    var note = box.querySelector('.p-waiting');
    note.textContent = moment && !mine ? words.hidden.replace('{n}', app.name(moment.d)) : '';
    card(box.querySelector('.p-view'), photo, false);
  }
  function refresh() {
    var turn = ++asked;
    app.rpc('paper_photo_list', { p_code: app.me.code, p_limit: 16 }).then(function (got) {
      if (turn !== asked) return;
      list = got || [];
      view();
    }).catch(function () {});
  }
  function react(p, emoji) {
    var r = p.r || {}, had = r[app.me.device] === emoji;
    app.rpc('paper_photo_react', { p_code: app.me.code, p_device: app.me.device, p_id: p.id, p_emoji: emoji }).then(function (ok) {
      if (ok !== true) throw new Error('react');
      p.r = r; if (had) delete r[app.me.device]; else r[app.me.device] = emoji;
      view();
      if (!had) app.tell(((p.c || '').indexOf('#moment:') === 0 ? 'mreact:' : 'preact:') + emoji);
    }).catch(function () { app.toast(words.offline); });
  }

  // ---------- sending ----------
  /** The picture the way it goes out: at most [side] on the longer edge, smaller than a phone's original. */
  function shrink(file, side, quality) {
    return new Promise(function (done, fail) {
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        var k = Math.min(1, side / Math.max(img.naturalWidth, img.naturalHeight));
        var cv = document.createElement('canvas'); cv.width = Math.round(img.naturalWidth * k); cv.height = Math.round(img.naturalHeight * k);
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        URL.revokeObjectURL(url);
        cv.toBlob(function (b) { if (b) done(b); else fail(new Error('picture')); }, 'image/jpeg', quality);
      };
      img.onerror = function () { URL.revokeObjectURL(url); fail(new Error('picture')); };
      img.src = url;
    });
  }
  function pick(camera, then) {
    var input = el('input'); input.type = 'file'; input.accept = 'image/*'; input.style.display = 'none';
    if (camera) input.setAttribute('capture', 'environment');
    input.onchange = function () { if (input.files[0]) then(input.files[0]); input.remove(); };
    var old = box.querySelector('input[type=file]'); if (old) old.remove();
    box.appendChild(input); input.click();
  }
  function compose(file, moment) {
    shrink(file, 1280, 0.8).then(function (blob) {
      var at = box.querySelector('.p-compose'); at.textContent = '';
      var img = el('img', 'p-pic'); img.src = URL.createObjectURL(blob); img.alt = ''; at.appendChild(img);
      var input = null;
      if (!moment) { input = el('input'); input.maxLength = 120; input.placeholder = words.caption; at.appendChild(input); }
      var row = el('div', 'p-row'); row.style.marginTop = '8px';
      var send = btn('tool', words.send, function () {
        send.disabled = true; send.textContent = words.sending;
        // A caption that looks like a moment's tag would turn a photo into one.
        var caption = moment ? '#moment:' + today() : input.value.trim().replace(/^#moment:/, '');
        call('action=upload&caption=' + encodeURIComponent(caption), blob, 'image/jpeg').then(function (res) {
          if (!res.id) throw new Error('upload');
          app.tell(moment ? 'moment' : 'photo');
          // Already here: keep it, so the diary doesn't download it back.
          if (window.caches) caches.open('together-diary').then(function (c) { c.put('/j/kept/get:' + res.id, new Response(blob, { headers: { 'Content-Type': 'image/jpeg' } })); }).catch(function () {});
          sent(res.id, img); refresh();
        }).catch(function () { send.disabled = false; send.textContent = words.send; app.toast(words.offline); });
      });
      row.appendChild(send); row.appendChild(btn('tool', words.cancel, function () { at.textContent = ''; }));
      at.appendChild(row);
    }).catch(function () { app.toast(words.bad); });
  }
  function sent(id, img) {
    var at = box.querySelector('.p-compose'); at.textContent = '';
    img.style.maxHeight = '160px'; at.appendChild(img);
    at.appendChild(el('div', 'p-meta', words.sent + ' ✓'));
    var undo = btn('link', words.unsend, function () {
      undo.disabled = true;
      call('action=delete&id=' + id).then(function (res) {
        if (!res.ok) throw new Error('delete');
        if (window.caches) caches.open('together-diary').then(function (c) { c.delete('/j/kept/get:' + id); });
        at.textContent = ''; app.toast(words.taken); refresh();
      }).catch(function () { undo.disabled = false; app.toast(words.offline); });
    });
    at.appendChild(undo);
  }
  function background(file) {
    (file ? shrink(file, 1080, 0.75).then(function (blob) {
      return new Promise(function (done) { var r = new FileReader(); r.onload = function () { done(String(r.result).split(',')[1]); }; r.readAsDataURL(blob); });
    }) : Promise.resolve(null)).then(function (data) {
      return app.rpc('paper_set_background', { p_code: app.me.code, p_data: data }).then(function (version) { if (version === null) throw new Error('bg'); app.changed(); });
    }).catch(function (e) { app.toast(e.message === 'picture' ? words.bad : words.offline); });
  }

  window.togetherPhotos = {
    start: function (context) {
      app = context; words = W[app.lang] || W.en; box = app.box; list = [];
      if (!document.getElementById('p-css')) { var style = el('style'); style.id = 'p-css'; style.textContent = CSS; document.head.appendChild(style); }
      box.textContent = '';
      box.appendChild(el('div', 'p-moment'));
      box.appendChild(el('p', 'p-meta p-waiting'));
      box.appendChild(el('div', 'p-view'));
      var row = el('div', 'p-row');
      row.appendChild(btn('tool', words.photo, function () { pick(false, function (f) { compose(f, false); }); }));
      row.appendChild(btn('tool', words.moment, function () { pick(true, function (f) { compose(f, true); }); }));
      box.appendChild(row);
      box.appendChild(el('div', 'p-compose'));
      var paper = el('div', 'p-row');
      paper.appendChild(btn('tool', words.bg, function () { pick(false, background); }));
      var off = btn('tool hidden p-bg-off', words.bg_off, function () { background(null); });
      paper.appendChild(off); box.appendChild(paper);
      refresh();
    },
    refresh: refresh,
    hasBackground: function (on) { var off = box && box.querySelector('.p-bg-off'); if (off) off.classList.toggle('hidden', !on); }
  };
})();
