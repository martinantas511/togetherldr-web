// Our plant, the challenge of the week, our names, and leaving, removing or reporting.
(function () {
  'use strict';
  var W = {
    en: { back: 'Back', title: 'Plant, challenge and settings', plant: 'Our plant', grown: 'Days you both sent something: {n}', thirsty: 'It\'s thirsty. Send each other something today.', flower: 'Little flower', cactus: 'Cactus', monstera: 'Monstera', sunflower: 'Sunflower', sakura: 'Sakura bonsai', plus: 'The other plants come with Together+.', challenge: 'Challenge of the week', done: 'Done ✓', waiting: 'You\'ve ticked it. Waiting for {n}.', both: 'You both did it 🎉', streak: 'Weeks in a row: {n}', names: 'Names', my_name: 'Your name', our_name: 'Name of your paper', save: 'Save', saved: 'Saved', safety: 'Safety', report: 'Report {n}', why: 'Why?', r_inappropriate: 'Inappropriate or sexual content', r_harassment: 'Harassment or threats', r_spam: 'Spam or a stranger', r_other: 'Something else', note: 'What happened (optional)', send: 'Send report', reported: 'Thank you. We\'ll look at it.', remove: 'Remove {n} from the paper', remove_q: 'Remove {n}? They lose access to this paper.', leave: 'Disconnect and delete', leave_q: 'Disconnect and delete? What you sent here is deleted from the server. This cannot be undone.', offline: 'No connection, try again' },
    sk: { back: 'Späť', title: 'Rastlina, výzva a nastavenia', plant: 'Naša rastlina', grown: 'Dni, keď ste obaja niečo poslali: {n}', thirsty: 'Je smädná. Pošlite si dnes niečo.', flower: 'Kvietok', cactus: 'Kaktus', monstera: 'Monstera', sunflower: 'Slnečnica', sakura: 'Sakura bonsaj', plus: 'Ostatné rastliny sú v Together+.', challenge: 'Výzva týždňa', done: 'Splnené ✓', waiting: 'Máš odškrtnuté. Čaká sa na: {n}.', both: 'Zvládli ste to obaja 🎉', streak: 'Týždne po sebe: {n}', names: 'Mená', my_name: 'Tvoje meno', our_name: 'Názov vášho papiera', save: 'Uložiť', saved: 'Uložené', safety: 'Bezpečie', report: 'Nahlásiť: {n}', why: 'Prečo?', r_inappropriate: 'Nevhodný alebo sexuálny obsah', r_harassment: 'Obťažovanie alebo vyhrážky', r_spam: 'Spam alebo cudzí človek', r_other: 'Niečo iné', note: 'Čo sa stalo (nemusíš)', send: 'Odoslať nahlásenie', reported: 'Ďakujeme. Pozrieme sa na to.', remove: 'Odobrať z papiera: {n}', remove_q: 'Odobrať: {n}? Stratí prístup k tomuto papieru.', leave: 'Odpojiť a zmazať', leave_q: 'Odpojiť a zmazať? Čo si sem poslal(a), sa zmaže zo servera. Nedá sa to vrátiť.', offline: 'Bez pripojenia, skús znova' },
    cs: { back: 'Zpět', title: 'Rostlina, výzva a nastavení', plant: 'Naše rostlina', grown: 'Dny, kdy jste oba něco poslali: {n}', thirsty: 'Má žízeň. Pošlete si dnes něco.', flower: 'Kvítek', cactus: 'Kaktus', monstera: 'Monstera', sunflower: 'Slunečnice', sakura: 'Sakura bonsaj', plus: 'Ostatní rostliny jsou v Together+.', challenge: 'Výzva týdne', done: 'Splněno ✓', waiting: 'Máš odškrtnuto. Čeká se na: {n}.', both: 'Zvládli jste to oba 🎉', streak: 'Týdny po sobě: {n}', names: 'Jména', my_name: 'Tvoje jméno', our_name: 'Název vašeho papíru', save: 'Uložit', saved: 'Uloženo', safety: 'Bezpečí', report: 'Nahlásit: {n}', why: 'Proč?', r_inappropriate: 'Nevhodný nebo sexuální obsah', r_harassment: 'Obtěžování nebo výhrůžky', r_spam: 'Spam nebo cizí člověk', r_other: 'Něco jiného', note: 'Co se stalo (nemusíš)', send: 'Odeslat nahlášení', reported: 'Děkujeme. Podíváme se na to.', remove: 'Odebrat z papíru: {n}', remove_q: 'Odebrat: {n}? Ztratí přístup k tomuto papíru.', leave: 'Odpojit a smazat', leave_q: 'Odpojit a smazat? Co jsi sem poslal(a), se smaže ze serveru. Nejde to vrátit.', offline: 'Bez připojení, zkus znovu' },
    de: { back: 'Zurück', title: 'Pflanze, Aufgabe und Einstellungen', plant: 'Unsere Pflanze', grown: 'Tage, an denen ihr beide etwas geschickt habt: {n}', thirsty: 'Sie hat Durst. Schickt euch heute etwas.', flower: 'Blümchen', cactus: 'Kaktus', monstera: 'Monstera', sunflower: 'Sonnenblume', sakura: 'Sakura-Bonsai', plus: 'Die anderen Pflanzen gibt es mit Together+.', challenge: 'Aufgabe der Woche', done: 'Erledigt ✓', waiting: 'Du hast abgehakt. Warten auf {n}.', both: 'Ihr habt es beide geschafft 🎉', streak: 'Wochen in Folge: {n}', names: 'Namen', my_name: 'Dein Name', our_name: 'Name eures Blatts', save: 'Speichern', saved: 'Gespeichert', safety: 'Sicherheit', report: '{n} melden', why: 'Warum?', r_inappropriate: 'Unangemessene oder sexuelle Inhalte', r_harassment: 'Belästigung oder Drohungen', r_spam: 'Spam oder Fremde', r_other: 'Etwas anderes', note: 'Was ist passiert (freiwillig)', send: 'Meldung senden', reported: 'Danke. Wir sehen uns das an.', remove: '{n} vom Blatt entfernen', remove_q: '{n} entfernen? Die Person verliert den Zugang zu diesem Blatt.', leave: 'Trennen und löschen', leave_q: 'Trennen und löschen? Was du hier geschickt hast, wird vom Server gelöscht. Das lässt sich nicht rückgängig machen.', offline: 'Keine Verbindung, versuch es noch einmal' },
    es: { back: 'Atrás', title: 'Planta, reto y ajustes', plant: 'Nuestra planta', grown: 'Días en que los dos enviasteis algo: {n}', thirsty: 'Tiene sed. Enviaos algo hoy.', flower: 'Florecita', cactus: 'Cactus', monstera: 'Monstera', sunflower: 'Girasol', sakura: 'Bonsái de sakura', plus: 'Las demás plantas vienen con Together+.', challenge: 'Reto de la semana', done: 'Hecho ✓', waiting: 'Lo has marcado. Esperando a {n}.', both: 'Lo habéis hecho los dos 🎉', streak: 'Semanas seguidas: {n}', names: 'Nombres', my_name: 'Tu nombre', our_name: 'Nombre de vuestro papel', save: 'Guardar', saved: 'Guardado', safety: 'Seguridad', report: 'Denunciar a {n}', why: '¿Por qué?', r_inappropriate: 'Contenido inapropiado o sexual', r_harassment: 'Acoso o amenazas', r_spam: 'Spam o una persona desconocida', r_other: 'Otra cosa', note: 'Qué pasó (opcional)', send: 'Enviar denuncia', reported: 'Gracias. Lo revisaremos.', remove: 'Quitar a {n} del papel', remove_q: '¿Quitar a {n}? Perderá el acceso a este papel.', leave: 'Desconectar y borrar', leave_q: '¿Desconectar y borrar? Lo que enviaste aquí se borra del servidor. No se puede deshacer.', offline: 'Sin conexión, inténtalo otra vez' }
  };
  var STAGES = [0, 1, 3, 6, 10, 15, 22, 30, 45, 60];   // as in the app (Plant.kt)
  var KINDS = ['flower', 'cactus', 'monstera', 'sunflower', 'sakura'];
  var FACE = { flower: '🌸', cactus: '🌵', monstera: '🪴', sunflower: '🌻', sakura: '🌸' };
  var CSS = '.m-card{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:16px;margin:0 0 14px}.m-card h2{font-size:17px;margin:0 0 10px}' +
    '.m-card input,.m-card select{width:100%;box-sizing:border-box;margin:0 0 8px}.m-card select{padding:12px;border-radius:14px;border:1px solid var(--line);background:var(--card);color:var(--fg);font-size:15px}' +
    '.m-row{display:flex;gap:8px;flex-wrap:wrap}.m-row .tool{flex:1;min-height:44px}.m-row .tool.on{border:2px solid var(--fg)}.m-row .tool:disabled{opacity:.45}' +
    '.m-note{font-size:13px;color:var(--muted);margin:6px 0 0}.m-svg{display:block;margin:0 auto;width:160px;height:170px}.m-line{display:flex;gap:8px;margin:0 0 8px}.m-line input{margin:0;flex:1;min-width:0}';

  var app, words, box, parts = {}, challenge = null, texts = null, styled = false;
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
  function btn(cls, text, action) { var b = el('button', cls, text); b.type = 'button'; b.onclick = action; return b; }
  function w(key, value) { return words[key].replace('{n}', value); }
  function others() { return (app.info && app.info.members || []).filter(function (m) { return m.d !== app.me.device; }); }
  function mine() { return (app.info && app.info.members || []).filter(function (m) { return m.d === app.me.device; })[0] || {}; }
  function fail() { app.toast(words.offline); }
  /** Redrawn only when its data changed, and never under someone's fingers. */
  function part(name, data, draw) {
    var at = parts[name], key = JSON.stringify(data === undefined ? null : data);
    if (at.key === key) return;
    var focus = document.activeElement;
    if (focus && at.body.contains(focus) && /INPUT|SELECT/.test(focus.tagName)) return;
    at.key = key; at.body.textContent = ''; draw(at.body);
  }

  // ---------- the plant ----------
  /** A pot, a stem and a leaf or two more with every stage; it blooms near the end and droops when thirsty. */
  function plantSvg(kind, stage, dry) {
    var top = 118 - stage * 9, green = dry ? '#9a9160' : '#3f9b5f', s = '';
    function leaf(x, y, side) { return '<ellipse cx="' + (x + side * 15) + '" cy="' + y + '" rx="15" ry="' + (kind === 'monstera' ? 11 : 7) + '" fill="' + green + '" transform="rotate(' + (side * (dry ? 35 : -25)) + ' ' + x + ' ' + y + ')"/>'; }
    if (stage === 0) s += '<ellipse cx="80" cy="122" rx="7" ry="5" fill="#8a6a45"/>';
    else if (kind === 'cactus') {
      s += '<rect x="66" y="' + top + '" width="28" height="' + (130 - top) + '" rx="14" fill="' + green + '"/>';
      if (stage > 3) s += '<path d="M66 ' + (top + 38) + 'h-14v-18" stroke="' + green + '" stroke-width="13" fill="none" stroke-linecap="round"/>';
      if (stage > 5) s += '<path d="M94 ' + (top + 26) + 'h14v-18" stroke="' + green + '" stroke-width="13" fill="none" stroke-linecap="round"/>';
    } else {
      s += '<path d="M80 126 Q ' + (dry ? 96 : 76) + ' ' + ((126 + top) / 2) + ' 80 ' + top + '" stroke="' + (kind === 'sakura' ? '#7a4b2e' : green) + '" stroke-width="' + (kind === 'sakura' ? 8 : 4) + '" fill="none" stroke-linecap="round"/>';
      for (var i = 0; i < Math.min(stage, 6); i++) s += leaf(80, 112 - i * 12, i % 2 ? 1 : -1);
    }
    if (stage >= 7) {
      var colour = { flower: '#f26da0', cactus: '#ff8a6b', monstera: '#3f9b5f', sunflower: '#f2c14e', sakura: '#f6a8c4' }[kind], size = 7 + (stage - 7) * 3;
      if (kind !== 'monstera') for (var p = 0; p < 6; p++) s += '<circle cx="' + (80 + Math.cos(p * Math.PI / 3) * size) + '" cy="' + (top + Math.sin(p * Math.PI / 3) * size) + '" r="' + size * .7 + '" fill="' + colour + '"/>';
      if (kind !== 'monstera') s += '<circle cx="80" cy="' + top + '" r="' + size * .6 + '" fill="#f7e08a"/>';
    }
    return '<svg class="m-svg" viewBox="0 0 160 170" aria-hidden="true">' + s + '<path d="M50 128h60l-8 38H58z" fill="#c8734f"/><rect x="46" y="123" width="68" height="11" rx="4" fill="#d98a66"/></svg>';
  }
  function drawPlant(at, data, plus) {
    var kind = KINDS.indexOf(data.k) >= 0 ? data.k : 'flower', stage = 0;
    STAGES.forEach(function (from, i) { if (data.g >= from) stage = i; });
    at.innerHTML = plantSvg(kind, stage, data.w > 1);   // only numbers and our own words go in
    at.appendChild(el('p', 'm-note', w('grown', data.g || 0)));
    if (data.w > 1) at.appendChild(el('p', 'm-note', words.thirsty));
    var row = el('div', 'm-row');
    KINDS.forEach(function (k) {
      var b = btn('tool' + (k === kind ? ' on' : ''), FACE[k] + ' ' + words[k], function () {
        app.rpc('paper_set_plant', { p_kind: k }).then(app.changed).catch(fail);
      });
      b.disabled = k !== 'flower' && !plus; row.appendChild(b);
    });
    at.appendChild(row);
    if (!plus) at.appendChild(el('p', 'm-note', words.plus));
  }

  // ---------- the challenge of the week, chosen the way the app chooses it (Challenges.pick) ----------
  function pick() {
    var lists = texts[app.lang] || texts.en, p = challenge.week.split('-').map(Number);
    if (p[1] === 12 && p[2] <= 24) return lists.xmas[Math.floor((p[2] - 1) / 7) % lists.xmas.length];
    var list = challenge.plus ? lists.basic.concat(lists.more) : lists.basic;
    var week = Math.floor(Date.UTC(p[0], p[1] - 1, p[2]) / (7 * 86400000));
    return list[(week + parseInt(app.me.code.slice(0, 8), 16)) % list.length];
  }
  function drawChallenge(at) {
    var text = pick(); at.appendChild(el('p', '', text));
    if (challenge.complete) at.appendChild(el('p', 'm-note', words.both));
    else if (challenge.devices.indexOf(app.me.device) >= 0) at.appendChild(el('p', 'm-note', w('waiting', others()[0] ? app.name(others()[0].d) : '❤')));
    else {
      var row = el('div', 'm-row');
      row.appendChild(btn('tool', words.done, function () {
        app.rpc('paper_challenge_done', { p_device: app.me.device, p_text: text }).then(function (res) {
          if (!res) throw new Error('challenge');
          challenge = res; app.tell('challenge'); render();
        }).catch(fail);
      }));
      at.appendChild(row);
    }
    if (challenge.streak > 1) at.appendChild(el('p', 'm-note', w('streak', challenge.streak)));
  }

  // ---------- names ----------
  function nameForm(label, value, save) {
    var form = el('form', 'm-line'), input = el('input'); input.value = value; input.maxLength = 40; input.placeholder = label; input.setAttribute('aria-label', label);
    var button = el('button', 'tool', words.save); form.appendChild(input); form.appendChild(button);
    form.onsubmit = function (e) {
      e.preventDefault(); button.disabled = true;
      save(input.value.trim()).then(function () { input.blur(); button.disabled = false; app.toast(words.saved); app.changed(); }, function () { button.disabled = false; fail(); });
    };
    return form;
  }

  // ---------- report, remove, leave ----------
  function reportForm(other) {
    var form = el('form'), reason = el('select'), note = el('input');
    reason.setAttribute('aria-label', words.why);
    ['inappropriate', 'harassment', 'spam', 'other'].forEach(function (r) { var o = el('option', '', words['r_' + r]); o.value = r; reason.appendChild(o); });
    note.maxLength = 500; note.placeholder = words.note;
    var button = el('button', 'tool', words.send);
    form.appendChild(reason); form.appendChild(note); form.appendChild(button); form.hidden = true;
    form.onsubmit = function (e) {
      e.preventDefault(); button.disabled = true;
      app.rpc('paper_report', { p_device: app.me.device, p_target: other.d, p_kind: 'person', p_item: null, p_reason: reason.value, p_note: note.value.trim() }).then(function (ok) {
        if (ok !== true) throw new Error('report');
        form.hidden = true; button.disabled = false; note.value = ''; app.toast(words.reported);
      }).catch(function () { button.disabled = false; fail(); });
    };
    return form;
  }
  function drawSafety(at) {
    others().forEach(function (other) {
      var name = app.name(other.d), row = el('div', 'm-row'), form = reportForm(other);
      row.appendChild(btn('tool', w('report', name), function () { form.hidden = !form.hidden; }));
      row.appendChild(btn('tool', w('remove', name), function () {
        if (!window.confirm(w('remove_q', name))) return;
        app.rpc('paper_member_remove', { p_device: app.me.device, p_target: other.d, p_secret: app.me.secret }).then(function (ok) {
          if (ok !== true) throw new Error('remove');
          app.changed();   // the paper's code changes: the next look learns the new one
          app.close();
        }).catch(fail);
      }));
      at.appendChild(row); at.appendChild(form);
    });
    at.appendChild(btn('link', words.leave, function () {
      if (!window.confirm(words.leave_q)) return;
      app.forget().then(app.left).catch(fail);
    }));
  }

  function render() {
    var info = app.info; if (!info || !parts.plant) return;
    var plus = !!(challenge && challenge.plus);
    part('plant', [info.pl, plus], function (at) { drawPlant(at, info.pl || {}, plus); });
    part('challenge', [challenge, !!texts, others().map(function (m) { return m.n; })], function (at) { if (challenge && texts) drawChallenge(at); });
    part('names', [mine().n, info.name], function (at) {
      at.appendChild(nameForm(words.my_name, mine().n || '', function (name) {
        return app.rpc('paper_member_set', { p_device: app.me.device, p_name: name, p_mood: null, p_fcm: null });
      }));
      at.appendChild(nameForm(words.our_name, info.name || '', function (name) { return app.rpc('paper_rename', { p_name: name }); }));
    });
    part('safety', others().map(function (m) { return [m.d, m.n]; }), drawSafety);
  }

  window.togetherMore = {
    open: function (context) {
      app = context; words = W[app.lang] || W.en; box = app.box; box.textContent = ''; parts = {}; challenge = null;
      if (!styled) { styled = true; var style = el('style'); style.textContent = CSS; document.head.appendChild(style); }
      box.appendChild(btn('link', '‹ ' + words.back, app.close));
      box.appendChild(el('h1', '', words.title));
      ['plant', 'challenge', 'names', 'safety'].forEach(function (name) {
        var card = el('div', 'm-card'); card.appendChild(el('h2', '', words[name]));
        var body = el('div', 'm-' + name); card.appendChild(body); box.appendChild(card); parts[name] = { body: body };
      });
      render();
      app.rpc('paper_challenge', {}).then(function (c) { challenge = c; render(); }).catch(fail);
      (texts ? Promise.resolve(texts) : fetch('/j/challenges.json').then(function (r) { return r.json(); })).then(function (t) { texts = t; render(); }).catch(fail);
    },
    update: function (info) { if (app) { app.info = info; render(); } }
  };
})();
