// Our plant, the challenge of the week, our names, and leaving, removing or reporting.
(function () {
  'use strict';
  var W = {
    en: { back: 'Back', title: 'Voice notes, surprises and more', voice: 'Voice note', record: '● Record', stop: '■ Stop and send', listen: '▶ Listen to {n}', no_voice: 'Nothing to listen to yet.', no_mic: 'The microphone isn\'t available.', voice_plus: 'Recording comes with Together+.', sent: 'Sent', surprise: 'Surprises', s_from: 'From {n}', s_mine: 'Yours', s_opens: 'opens {n}', s_photo: 'Show the picture', s_text: 'What should they find?', s_when: 'When it opens', s_pic: 'Picture (optional)', s_send: 'Prepare the surprise', s_delete: 'Delete', s_plus: 'Preparing surprises comes with Together+.', plant: 'Our plant', grown: 'Days you both sent something: {n}', thirsty: 'It\'s thirsty. Send each other something today.', flower: 'Little flower', cactus: 'Cactus', monstera: 'Monstera', sunflower: 'Sunflower', sakura: 'Sakura bonsai', plus: 'The other plants come with Together+.', challenge: 'Challenge of the week', done: 'Done ✓', waiting: 'You\'ve ticked it. Waiting for {n}.', both: 'You both did it 🎉', streak: 'Weeks in a row: {n}', names: 'Names', my_name: 'Your name', our_name: 'Name of your paper', save: 'Save', saved: 'Saved', safety: 'Safety', report: 'Report {n}', why: 'Why?', r_inappropriate: 'Inappropriate or sexual content', r_harassment: 'Harassment or threats', r_spam: 'Spam or a stranger', r_other: 'Something else', note: 'What happened (optional)', send: 'Send report', reported: 'Thank you. We\'ll look at it.', remove: 'Remove {n} from the paper', remove_q: 'Remove {n}? They lose access to this paper.', leave: 'Disconnect and delete', leave_q: 'Disconnect and delete? What you sent here is deleted from the server. This cannot be undone.', offline: 'No connection, try again' },
    sk: { back: 'Späť', title: 'Hlasovky, prekvapenia a ďalšie', voice: 'Hlasový odkaz', record: '● Nahrať', stop: '■ Zastaviť a poslať', listen: '▶ Vypočuť: {n}', no_voice: 'Zatiaľ nie je čo počúvať.', no_mic: 'Mikrofón nie je dostupný.', voice_plus: 'Nahrávanie je v Together+.', sent: 'Poslané', surprise: 'Prekvapenia', s_from: 'Od: {n}', s_mine: 'Tvoje', s_opens: 'otvorí sa {n}', s_photo: 'Ukázať obrázok', s_text: 'Čo tam nájde?', s_when: 'Kedy sa otvorí', s_pic: 'Obrázok (nemusíš)', s_send: 'Pripraviť prekvapenie', s_delete: 'Zmazať', s_plus: 'Pripravovať prekvapenia sa dá s Together+.', plant: 'Naša rastlina', grown: 'Dni, keď ste obaja niečo poslali: {n}', thirsty: 'Je smädná. Pošlite si dnes niečo.', flower: 'Kvietok', cactus: 'Kaktus', monstera: 'Monstera', sunflower: 'Slnečnica', sakura: 'Sakura bonsaj', plus: 'Ostatné rastliny sú v Together+.', challenge: 'Výzva týždňa', done: 'Splnené ✓', waiting: 'Máš odškrtnuté. Čaká sa na: {n}.', both: 'Zvládli ste to obaja 🎉', streak: 'Týždne po sebe: {n}', names: 'Mená', my_name: 'Tvoje meno', our_name: 'Názov vášho papiera', save: 'Uložiť', saved: 'Uložené', safety: 'Bezpečie', report: 'Nahlásiť: {n}', why: 'Prečo?', r_inappropriate: 'Nevhodný alebo sexuálny obsah', r_harassment: 'Obťažovanie alebo vyhrážky', r_spam: 'Spam alebo cudzí človek', r_other: 'Niečo iné', note: 'Čo sa stalo (nemusíš)', send: 'Odoslať nahlásenie', reported: 'Ďakujeme. Pozrieme sa na to.', remove: 'Odobrať z papiera: {n}', remove_q: 'Odobrať: {n}? Stratí prístup k tomuto papieru.', leave: 'Odpojiť a zmazať', leave_q: 'Odpojiť a zmazať? Čo si sem poslal(a), sa zmaže zo servera. Nedá sa to vrátiť.', offline: 'Bez pripojenia, skús znova' },
    cs: { back: 'Zpět', title: 'Hlasovky, překvapení a další', voice: 'Hlasový vzkaz', record: '● Nahrát', stop: '■ Zastavit a poslat', listen: '▶ Poslechnout: {n}', no_voice: 'Zatím není co poslouchat.', no_mic: 'Mikrofon není dostupný.', voice_plus: 'Nahrávání je v Together+.', sent: 'Posláno', surprise: 'Překvapení', s_from: 'Od: {n}', s_mine: 'Tvoje', s_opens: 'otevře se {n}', s_photo: 'Ukázat obrázek', s_text: 'Co tam najde?', s_when: 'Kdy se otevře', s_pic: 'Obrázek (nemusíš)', s_send: 'Připravit překvapení', s_delete: 'Smazat', s_plus: 'Připravovat překvapení jde s Together+.', plant: 'Naše rostlina', grown: 'Dny, kdy jste oba něco poslali: {n}', thirsty: 'Má žízeň. Pošlete si dnes něco.', flower: 'Kvítek', cactus: 'Kaktus', monstera: 'Monstera', sunflower: 'Slunečnice', sakura: 'Sakura bonsaj', plus: 'Ostatní rostliny jsou v Together+.', challenge: 'Výzva týdne', done: 'Splněno ✓', waiting: 'Máš odškrtnuto. Čeká se na: {n}.', both: 'Zvládli jste to oba 🎉', streak: 'Týdny po sobě: {n}', names: 'Jména', my_name: 'Tvoje jméno', our_name: 'Název vašeho papíru', save: 'Uložit', saved: 'Uloženo', safety: 'Bezpečí', report: 'Nahlásit: {n}', why: 'Proč?', r_inappropriate: 'Nevhodný nebo sexuální obsah', r_harassment: 'Obtěžování nebo výhrůžky', r_spam: 'Spam nebo cizí člověk', r_other: 'Něco jiného', note: 'Co se stalo (nemusíš)', send: 'Odeslat nahlášení', reported: 'Děkujeme. Podíváme se na to.', remove: 'Odebrat z papíru: {n}', remove_q: 'Odebrat: {n}? Ztratí přístup k tomuto papíru.', leave: 'Odpojit a smazat', leave_q: 'Odpojit a smazat? Co jsi sem poslal(a), se smaže ze serveru. Nejde to vrátit.', offline: 'Bez připojení, zkus znovu' },
    de: { back: 'Zurück', title: 'Sprachnachrichten, Überraschungen und mehr', voice: 'Sprachnachricht', record: '● Aufnehmen', stop: '■ Stoppen und senden', listen: '▶ {n} anhören', no_voice: 'Noch nichts zum Anhören.', no_mic: 'Das Mikrofon ist nicht verfügbar.', voice_plus: 'Aufnehmen gibt es mit Together+.', sent: 'Gesendet', surprise: 'Überraschungen', s_from: 'Von {n}', s_mine: 'Deine', s_opens: 'öffnet sich {n}', s_photo: 'Bild zeigen', s_text: 'Was soll drin sein?', s_when: 'Wann sie sich öffnet', s_pic: 'Bild (freiwillig)', s_send: 'Überraschung vorbereiten', s_delete: 'Löschen', s_plus: 'Überraschungen vorbereiten gibt es mit Together+.', plant: 'Unsere Pflanze', grown: 'Tage, an denen ihr beide etwas geschickt habt: {n}', thirsty: 'Sie hat Durst. Schickt euch heute etwas.', flower: 'Blümchen', cactus: 'Kaktus', monstera: 'Monstera', sunflower: 'Sonnenblume', sakura: 'Sakura-Bonsai', plus: 'Die anderen Pflanzen gibt es mit Together+.', challenge: 'Aufgabe der Woche', done: 'Erledigt ✓', waiting: 'Du hast abgehakt. Warten auf {n}.', both: 'Ihr habt es beide geschafft 🎉', streak: 'Wochen in Folge: {n}', names: 'Namen', my_name: 'Dein Name', our_name: 'Name eures Blatts', save: 'Speichern', saved: 'Gespeichert', safety: 'Sicherheit', report: '{n} melden', why: 'Warum?', r_inappropriate: 'Unangemessene oder sexuelle Inhalte', r_harassment: 'Belästigung oder Drohungen', r_spam: 'Spam oder Fremde', r_other: 'Etwas anderes', note: 'Was ist passiert (freiwillig)', send: 'Meldung senden', reported: 'Danke. Wir sehen uns das an.', remove: '{n} vom Blatt entfernen', remove_q: '{n} entfernen? Die Person verliert den Zugang zu diesem Blatt.', leave: 'Trennen und löschen', leave_q: 'Trennen und löschen? Was du hier geschickt hast, wird vom Server gelöscht. Das lässt sich nicht rückgängig machen.', offline: 'Keine Verbindung, versuch es noch einmal' },
    es: { back: 'Atrás', title: 'Audios, sorpresas y más', voice: 'Mensaje de voz', record: '● Grabar', stop: '■ Parar y enviar', listen: '▶ Escuchar a {n}', no_voice: 'Todavía no hay nada que escuchar.', no_mic: 'El micrófono no está disponible.', voice_plus: 'Grabar viene con Together+.', sent: 'Enviado', surprise: 'Sorpresas', s_from: 'De {n}', s_mine: 'Tuya', s_opens: 'se abre {n}', s_photo: 'Ver la imagen', s_text: '¿Qué va a encontrar?', s_when: 'Cuándo se abre', s_pic: 'Imagen (opcional)', s_send: 'Preparar la sorpresa', s_delete: 'Borrar', s_plus: 'Preparar sorpresas viene con Together+.', plant: 'Nuestra planta', grown: 'Días en que los dos enviasteis algo: {n}', thirsty: 'Tiene sed. Enviaos algo hoy.', flower: 'Florecita', cactus: 'Cactus', monstera: 'Monstera', sunflower: 'Girasol', sakura: 'Bonsái de sakura', plus: 'Las demás plantas vienen con Together+.', challenge: 'Reto de la semana', done: 'Hecho ✓', waiting: 'Lo has marcado. Esperando a {n}.', both: 'Lo habéis hecho los dos 🎉', streak: 'Semanas seguidas: {n}', names: 'Nombres', my_name: 'Tu nombre', our_name: 'Nombre de vuestro papel', save: 'Guardar', saved: 'Guardado', safety: 'Seguridad', report: 'Denunciar a {n}', why: '¿Por qué?', r_inappropriate: 'Contenido inapropiado o sexual', r_harassment: 'Acoso o amenazas', r_spam: 'Spam o una persona desconocida', r_other: 'Otra cosa', note: 'Qué pasó (opcional)', send: 'Enviar denuncia', reported: 'Gracias. Lo revisaremos.', remove: 'Quitar a {n} del papel', remove_q: '¿Quitar a {n}? Perderá el acceso a este papel.', leave: 'Desconectar y borrar', leave_q: '¿Desconectar y borrar? Lo que enviaste aquí se borra del servidor. No se puede deshacer.', offline: 'Sin conexión, inténtalo otra vez' }
  };
  var STAGES = [0, 1, 3, 6, 10, 15, 22, 30, 45, 60];   // as in the app (Plant.kt)
  var KINDS = ['flower', 'cactus', 'monstera', 'sunflower', 'sakura'];
  var FACE = { flower: '🌸', cactus: '🌵', monstera: '🪴', sunflower: '🌻', sakura: '🌸' };
  var CSS = '.m-card{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:16px;margin:0 0 14px}.m-card h2{font-size:17px;margin:0 0 10px}' +
    '.m-card input,.m-card select{width:100%;box-sizing:border-box;margin:0 0 8px}.m-card select{padding:12px;border-radius:14px;border:1px solid var(--line);background:var(--card);color:var(--fg);font-size:15px}' +
    '.m-row{display:flex;gap:8px;flex-wrap:wrap}.m-row .tool{flex:1;min-height:44px}.m-row .tool.on{border:2px solid var(--fg)}.m-row .tool:disabled{opacity:.45}' +
    '.m-note{font-size:13px;color:var(--muted);margin:6px 0 0}.m-plant .m-row{display:grid;grid-template-columns:repeat(3,1fr)}.m-plant .m-row .tool{height:auto;padding:6px;font-size:14px;line-height:1.3}.m-svg{display:block;margin:0 auto;width:160px;height:170px}.m-line{display:flex;gap:8px;margin:0 0 8px}.m-line input{margin:0;flex:1;min-width:0}.m-pic{display:block;max-width:100%;border-radius:12px;margin:6px 0}.m-surprise label{display:block;margin:0 0 8px}';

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

  // ---------- voice note (30 seconds, AAC like the app's, so every phone can play it) ----------
  var recorder = null, player = null, surprises = null;
  var MIME = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4'].filter(function (m) { return window.MediaRecorder && MediaRecorder.isTypeSupported(m); })[0];
  function bytes(base64) { return Uint8Array.from(atob(base64), function (c) { return c.charCodeAt(0); }); }
  function play(device) {
    if (!player) player = new Audio();
    app.rpc('paper_voice_get', { p_device: device }).then(function (v) {
      if (!v) return;
      player.src = URL.createObjectURL(new Blob([bytes(v.a)], { type: 'audio/mp4' }));
      return player.play();
    }).catch(fail);
  }
  function record(button) {
    if (recorder) { recorder.stop(); return; }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      var chunks = [], from = Date.now(), r = recorder = new MediaRecorder(stream, { mimeType: MIME, audioBitsPerSecond: 32000 });
      var limit = setTimeout(function () { if (r.state !== 'inactive') r.stop(); }, 30000);
      // Leaving the screen with the microphone on: it stops and nothing is sent.
      var watch = setInterval(function () { if (!button.offsetParent && r.state !== 'inactive') { r.dropped = true; r.stop(); } }, 500);
      r.ondataavailable = function (e) { chunks.push(e.data); };
      r.onstop = function () {
        clearTimeout(limit); clearInterval(watch); stream.getTracks().forEach(function (t) { t.stop(); }); recorder = null; button.textContent = words.record;
        var ms = Math.min(30000, Date.now() - from);
        if (r.dropped || ms < 500) return;
        var reader = new FileReader();
        reader.onload = function () {
          app.rpc('paper_voice_send', { p_device: app.me.device, p_audio: String(reader.result).split(',')[1], p_ms: ms }).then(function (ok) {
            if (ok !== true) throw new Error('voice');
            app.tell('voice'); app.toast(words.sent); app.changed();
          }).catch(fail);
        };
        reader.readAsDataURL(new Blob(chunks, { type: 'audio/mp4' }));
      };
      r.start(); button.textContent = words.stop;
    }).catch(function () { app.toast(words.no_mic); });
  }
  function drawVoice(at, plus) {
    var row = el('div', 'm-row'), heard = others().filter(function (m) { return m.va > 0; });
    heard.forEach(function (m) { row.appendChild(btn('tool', w('listen', app.name(m.d)) + ' · ' + Math.round(m.vm / 1000) + ' s', function () { play(m.d); })); });
    if (plus && MIME && navigator.mediaDevices) { var b = btn('tool', words.record, function () { record(b); }); row.appendChild(b); }
    at.appendChild(row);
    if (!heard.length) at.appendChild(el('p', 'm-note', words.no_voice));
    if (!plus) at.appendChild(el('p', 'm-note', words.voice_plus));
  }

  // ---------- surprises ----------
  function loadSurprises() { app.rpc('paper_surprises_list', {}).then(function (list) { surprises = list || []; render(); }).catch(fail); }
  /** A picture small enough to send: at most 1280 px, JPEG. */
  function shrink(file) {
    return createImageBitmap(file).then(function (img) {
      var k = Math.min(1, 1280 / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      return new Promise(function (done, no) { c.toBlob(function (b) { if (b) done(b); else no(new Error('jpeg')); }, 'image/jpeg', .82); });
    });
  }
  function drawSurprises(at, plus) {
    surprises.forEach(function (x) {
      var item = el('div'), mineOne = x.d === app.me.device;
      var head = mineOne ? words.s_mine : w('s_from', app.name(x.d));
      if (!x.open) head += ' · ' + w('s_opens', new Date(x.r).toLocaleString(app.lang, { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' }));
      item.appendChild(el('p', 'm-note', head));
      if (x.t) item.appendChild(el('p', '', x.t));
      var row = el('div', 'm-row');
      if (x.p && x.open) row.appendChild(btn('tool', words.s_photo, function () {
        app.photo('action=surprise_get&id=' + x.id).then(function (r) { return r.blob(); }).then(function (blob) {
          var img = el('img', 'm-pic'); img.alt = ''; img.src = URL.createObjectURL(blob); row.replaceWith(img);
        }).catch(fail);
      }));
      if (mineOne && !x.open) row.appendChild(btn('tool', words.s_delete, function () {
        app.photo('action=surprise_delete&id=' + x.id).then(loadSurprises).catch(fail);
      }));
      item.appendChild(row); at.appendChild(item);
    });
    if (!plus) { at.appendChild(el('p', 'm-note', words.s_plus)); return; }
    var form = el('form'), text = el('input'), when = el('input'), file = el('input'), label = el('label', 'm-note', words.s_pic), button = el('button', 'tool', words.s_send);
    text.maxLength = 200; text.placeholder = words.s_text; text.setAttribute('aria-label', words.s_text);
    when.type = 'datetime-local'; when.required = true; when.setAttribute('aria-label', words.s_when);
    var t = new Date(Date.now() + 86400000); t.setMinutes(t.getMinutes() - t.getTimezoneOffset()); when.value = t.toISOString().slice(0, 16);
    file.type = 'file'; file.accept = 'image/*'; label.appendChild(file);
    [text, when, label, button].forEach(function (x) { form.appendChild(x); });
    form.onsubmit = function (e) {
      e.preventDefault();
      var picture = file.files[0], at = new Date(when.value).getTime();
      if ((!text.value.trim() && !picture) || !(at > Date.now()) || button.disabled) return;
      button.disabled = true;
      (picture ? shrink(picture) : Promise.resolve(new Blob([]))).then(function (body) {
        return app.photo('action=surprise&text=' + encodeURIComponent(text.value.trim()) + '&reveal=' + at, body);
      }).then(function () {
        app.tell('surprise'); app.toast(words.sent); form.reset(); button.disabled = false; text.blur(); when.blur(); parts.surprise.key = null; loadSurprises();
      }).catch(function () { button.disabled = false; fail(); });
    };
    at.appendChild(form);
  }

  function render() {
    var info = app.info; if (!info || !parts.plant) return;
    var plus = !!(challenge && challenge.plus);
    part('plant', [info.pl, plus], function (at) { drawPlant(at, info.pl || {}, plus); });
    part('challenge', [challenge, !!texts, others().map(function (m) { return m.n; })], function (at) { if (challenge && texts) drawChallenge(at); });
    part('voice', [plus, others().map(function (m) { return [m.d, m.va, m.n]; })], function (at) { drawVoice(at, plus); });
    part('surprise', [plus, surprises], function (at) { if (surprises) drawSurprises(at, plus); });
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
      app = context; words = W[app.lang] || W.en; box = app.box; box.textContent = ''; parts = {}; challenge = null; surprises = null;
      if (!styled) { styled = true; var style = el('style'); style.textContent = CSS; document.head.appendChild(style); }
      box.appendChild(btn('link', '‹ ' + words.back, app.close));
      box.appendChild(el('h1', '', words.title));
      ['voice', 'surprise', 'plant', 'challenge', 'names', 'safety'].forEach(function (name) {
        var card = el('div', 'm-card'); card.appendChild(el('h2', '', words[name]));
        var body = el('div', 'm-' + name); card.appendChild(body); box.appendChild(card); parts[name] = { body: body };
      });
      render();
      app.rpc('paper_challenge', {}).then(function (c) { challenge = c; render(); }).catch(fail);
      loadSurprises();
      (texts ? Promise.resolve(texts) : fetch('/j/challenges.json').then(function (r) { return r.json(); })).then(function (t) { texts = t; render(); }).catch(fail);
    },
    update: function (info) { if (app) { app.info = info; render(); } }
  };
})();
