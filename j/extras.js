// The small things of two: question of the day, greetings, countdowns, list, poll, game, dreams.
// Fed by the paper's info the page already downloads; only the dreams and the questions are fetched, on opening.
(function () {
  'use strict';
  var W = {
    en: { back: 'Back', title: 'Our little things', q: 'Question of the day', q_ph: 'Your answer', send: 'Send', theirs_hidden: '{n} has answered. Answer to see it.', theirs_wait: 'Waiting for {n}', greet: 'Say hello', morning: '☀️ Good morning', night: '🌙 Good night', greeted: 'Sent', cds: 'Countdowns', cd_ph: 'What are you counting to?', add: 'Add', today: 'today!', day: 'day', days: 'days', ago: 'passed', list: 'Our list', list_ph: 'Something to do', clear: 'Remove the done ones', poll: 'Poll', poll_new: 'New poll', poll_q: 'Question', poll_o: 'Option', ask: 'Ask', game: 'Tic-tac-toe', turn_me: 'Your turn', turn_them: '{n} is on turn', won: 'You won!', lost: '{n} won', draw: 'A draw', again: 'Tap a square for a new game', dreams: 'Our dreams', dream_ph: 'Something you want to do together', done: 'We did it', limit: 'Three dreams at once are free. More with Together+ in the app.', remove: 'Remove', offline: 'No connection, try again' },
    sk: { back: 'Späť', title: 'Naše drobnosti', q: 'Otázka dňa', q_ph: 'Tvoja odpoveď', send: 'Poslať', theirs_hidden: '{n} už má odpoveď. Uvidíš ju, keď odpovieš.', theirs_wait: 'Čaká sa na: {n}', greet: 'Pozdrav', morning: '☀️ Dobré ráno', night: '🌙 Dobrú noc', greeted: 'Poslané', cds: 'Odpočítavania', cd_ph: 'Na čo sa tešíte?', add: 'Pridať', today: 'dnes!', day: 'deň', days: 'dní', ago: 'už bolo', list: 'Náš zoznam', list_ph: 'Čo treba', clear: 'Odstrániť hotové', poll: 'Anketa', poll_new: 'Nová anketa', poll_q: 'Otázka', poll_o: 'Možnosť', ask: 'Opýtať sa', game: 'Piškvorky', turn_me: 'Si na ťahu', turn_them: 'Na ťahu: {n}', won: 'Vyhrávaš!', lost: 'Vyhráva {n}', draw: 'Remíza', again: 'Ťukni na políčko pre novú hru', dreams: 'Naše sny', dream_ph: 'Čo chcete spolu zažiť', done: 'Splnené', limit: 'Zadarmo sú tri sny naraz. Viac je v Together+ v appke.', remove: 'Odstrániť', offline: 'Bez pripojenia, skús znova' },
    cs: { back: 'Zpět', title: 'Naše drobnosti', q: 'Otázka dne', q_ph: 'Tvoje odpověď', send: 'Poslat', theirs_hidden: '{n} už má odpověď. Uvidíš ji, až odpovíš.', theirs_wait: 'Čeká se na: {n}', greet: 'Pozdrav', morning: '☀️ Dobré ráno', night: '🌙 Dobrou noc', greeted: 'Posláno', cds: 'Odpočty', cd_ph: 'Na co se těšíte?', add: 'Přidat', today: 'dnes!', day: 'den', days: 'dní', ago: 'už bylo', list: 'Náš seznam', list_ph: 'Co je potřeba', clear: 'Odstranit hotové', poll: 'Anketa', poll_new: 'Nová anketa', poll_q: 'Otázka', poll_o: 'Možnost', ask: 'Zeptat se', game: 'Piškvorky', turn_me: 'Jsi na tahu', turn_them: 'Na tahu: {n}', won: 'Vyhráváš!', lost: 'Vyhrává {n}', draw: 'Remíza', again: 'Klepni na políčko pro novou hru', dreams: 'Naše sny', dream_ph: 'Co chcete spolu zažít', done: 'Splněno', limit: 'Zdarma jsou tři sny najednou. Víc je v Together+ v aplikaci.', remove: 'Odstranit', offline: 'Bez připojení, zkus znovu' },
    de: { back: 'Zurück', title: 'Unsere Kleinigkeiten', q: 'Frage des Tages', q_ph: 'Deine Antwort', send: 'Senden', theirs_hidden: '{n} hat geantwortet. Antworte, um es zu sehen.', theirs_wait: 'Warten auf {n}', greet: 'Gruß', morning: '☀️ Guten Morgen', night: '🌙 Gute Nacht', greeted: 'Gesendet', cds: 'Countdowns', cd_ph: 'Worauf freut ihr euch?', add: 'Dazu', today: 'heute!', day: 'Tag', days: 'Tage', ago: 'vorbei', list: 'Unsere Liste', list_ph: 'Was zu tun ist', clear: 'Erledigte entfernen', poll: 'Umfrage', poll_new: 'Neue Umfrage', poll_q: 'Frage', poll_o: 'Antwort', ask: 'Fragen', game: 'Drei gewinnt', turn_me: 'Du bist dran', turn_them: '{n} ist dran', won: 'Gewonnen!', lost: '{n} hat gewonnen', draw: 'Unentschieden', again: 'Tippe ein Feld für ein neues Spiel', dreams: 'Unsere Träume', dream_ph: 'Was ihr zusammen erleben wollt', done: 'Geschafft', limit: 'Drei Träume auf einmal sind gratis. Mehr mit Together+ in der App.', remove: 'Entfernen', offline: 'Keine Verbindung, versuch es noch einmal' },
    es: { back: 'Atrás', title: 'Nuestras cositas', q: 'Pregunta del día', q_ph: 'Tu respuesta', send: 'Enviar', theirs_hidden: '{n} ya respondió. Responde para verlo.', theirs_wait: 'Esperando a {n}', greet: 'Saluda', morning: '☀️ Buenos días', night: '🌙 Buenas noches', greeted: 'Enviado', cds: 'Cuentas atrás', cd_ph: '¿Qué esperáis?', add: 'Añadir', today: '¡hoy!', day: 'día', days: 'días', ago: 'ya pasó', list: 'Nuestra lista', list_ph: 'Algo por hacer', clear: 'Quitar lo hecho', poll: 'Encuesta', poll_new: 'Nueva encuesta', poll_q: 'Pregunta', poll_o: 'Opción', ask: 'Preguntar', game: 'Tres en raya', turn_me: 'Te toca', turn_them: 'Le toca a {n}', won: '¡Ganas!', lost: 'Gana {n}', draw: 'Empate', again: 'Toca una casilla para otra partida', dreams: 'Nuestros sueños', dream_ph: 'Algo que queréis vivir juntos', done: 'Cumplido', limit: 'Tres sueños a la vez son gratis. Más con Together+ en la app.', remove: 'Quitar', offline: 'Sin conexión, inténtalo otra vez' }
  };
  var FREE_DREAMS = 3;   // as in the app (Pro.kt)
  var CSS = '.x-card{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:16px;margin:0 0 14px}.x-card h2{font-size:17px;margin:0 0 10px}' +
    '.x-line{display:flex;align-items:center;gap:8px;margin:0 0 8px}.x-line .x-text{flex:1;min-width:0;overflow-wrap:anywhere}.x-done .x-text{text-decoration:line-through;color:var(--muted)}' +
    '.x-card input{margin:0 0 8px}.x-line input{margin:0;flex:1;min-width:0}.x-card .tool{flex:none}.x-row{display:flex;gap:8px;flex-wrap:wrap}.x-row .tool{flex:1;min-height:44px}' +
    '.x-opt{display:block;width:100%;text-align:left;height:auto;min-height:40px;margin:0 0 8px;padding:8px 14px}.x-opt.on{border:2px solid var(--fg)}' +
    '.x-board{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-width:240px;margin:0 auto 10px}.x-board button{aspect-ratio:1;border:1px solid var(--line);border-radius:14px;background:var(--bg);color:var(--fg);font:700 30px system-ui;cursor:pointer}.x-board button.win{border:2px solid var(--fg)}' +
    '.x-note{font-size:13px;color:var(--muted);margin:6px 0 0}';

  var app, words, box, info = null, dreams = null, questions = null, parts = {};
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
  function btn(cls, text, action) { var b = el('button', cls, text); b.type = 'button'; b.onclick = action; return b; }
  function w(key, name) { return words[key].replace('{n}', name); }
  function day(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function other() { return (info && info.members || []).filter(function (m) { return m.d !== app.me.device; }).sort(function (a, b) { return (b.t || 0) - (a.t || 0); })[0]; }
  function mine() { return (info && info.members || []).filter(function (m) { return m.d === app.me.device; })[0] || {}; }
  function theirName() { var o = other(); return o ? app.name(o.d) : '❤'; }

  /** A change on the server, then the fresh info; the other one is told when [push] is given. */
  function change(name, args, push) {
    args.p_code = app.me.code;
    return app.rpc(name, args).then(function (res) {
      if (res === false) throw new Error(name);
      if (push) app.tell(push);
      app.changed();
      return res;
    }).catch(function () { app.toast(words.offline); throw new Error(name); });
  }
  /** A form of one input and a button; the text stays if it didn't go through. */
  function adder(placeholder, label, max, send, extra) {
    var form = el('form', 'x-line'), input = el('input'); input.placeholder = placeholder; input.maxLength = max; form.appendChild(input);
    var more = extra && extra(); if (more) form.appendChild(more);
    var button = el('button', 'tool', label); form.appendChild(button);
    form.onsubmit = function (e) {
      e.preventDefault(); if (!input.value.trim() || button.disabled) return;
      button.disabled = true;
      var done = send(input.value.trim(), more && more.value);
      if (!done) { button.disabled = false; return; }
      done.then(function () { input.value = ''; input.blur(); button.disabled = false; }, function () { button.disabled = false; });
    };
    return form;
  }
  /** Redrawn only when its data changed, and never under someone's fingers. */
  function part(name, data, draw) {
    var at = parts[name], key = JSON.stringify(data === undefined ? null : data);
    if (at.key === key) return;
    var focus = document.activeElement;
    if (focus && at.body.contains(focus) && focus.tagName === 'INPUT' && focus.value) return;
    at.key = key; at.body.textContent = ''; draw(at.body);
  }

  function question() {
    if (!questions) return '';
    var d = new Date(), set = questions[app.lang] || questions.en;
    if (d.getMonth() === 11 && d.getDate() <= 26 && set.x.length) return set.x[(d.getDate() - 1) % set.x.length];
    var epoch = Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
    return set.q[(epoch * 7919) % set.q.length];
  }
  function drawQuestion() {
    var me = mine(), o = other() || {}, t = day();
    var my = me.ad === t ? me.an || '' : '', theirs = o.ad === t ? o.an || '' : '';
    part('q', [t, question(), my, theirs, !!other()], function (at) {
      at.appendChild(el('p', '', question()));
      if (my) at.appendChild(el('div', 'x-line', '🙂 ' + my));
      else at.appendChild(adder(words.q_ph, words.send, 200, function (text) {
        return change('paper_member_signal', { p_device: app.me.device, p_kind: 'answer', p_value: t + '|' + text }, 'answer');
      }));
      if (!other()) return;
      // As in the app: their answer is shown once you have given yours.
      at.appendChild(el('p', 'x-note', theirs ? (my ? theirName() + ': ' + theirs : w('theirs_hidden', theirName())) : w('theirs_wait', theirName())));
    });
  }
  function drawGreet() {
    var o = other() || {}, fresh = o.gr && Date.now() - o.ga < 12 * 3600000 ? o.gr : '';
    part('greet', [fresh], function (at) {
      if (fresh) at.appendChild(el('p', '', theirName() + ': ' + words[fresh === 'night' ? 'night' : 'morning']));
      var row = el('div', 'x-row');
      ['morning', 'night'].forEach(function (kind) {
        row.appendChild(btn('tool', words[kind], function () { change('paper_greet', { p_device: app.me.device, p_kind: kind }, kind).then(function () { app.toast(words.greeted); }, function () {}); }));
      });
      at.appendChild(row);
    });
  }
  function daysUntil(at) {
    var target = new Date(at), now = new Date(); target.setHours(0, 0, 0, 0); now.setHours(0, 0, 0, 0);
    return Math.round((target - now) / 86400000);
  }
  function drawCountdowns() {
    var cds = (info.cds || []).slice().sort(function (a, b) { return a.a - b.a; });
    part('cds', [day(), cds], function (at) {
      cds.forEach(function (c) {
        var n = daysUntil(c.a), line = el('div', 'x-line');
        line.appendChild(el('div', 'x-text', c.t || '❤'));
        line.appendChild(el('b', '', n === 0 ? words.today : n < 0 ? words.ago : n + ' ' + (n === 1 ? words.day : words.days)));
        var x = btn('tool', '✕', function () { change('paper_countdown_delete', { p_id: c.id }).catch(function () {}); }); x.setAttribute('aria-label', words.remove);
        line.appendChild(x); at.appendChild(line);
      });
      at.appendChild(adder(words.cd_ph, words.add, 60, function (text, date) {
        var bits = /^(\d{4})-(\d\d)-(\d\d)$/.exec(date || '');
        if (!bits) { at.querySelector('input[type=date]').focus(); return null; }
        return change('paper_countdown_add', { p_device: app.me.device, p_title: text, p_at: new Date(+bits[1], bits[2] - 1, +bits[3]).getTime() });
      }, function () { var d = el('input'); d.type = 'date'; d.min = day(); return d; }));
    });
  }
  function drawList() {
    var items = info.li || [];
    part('list', items, function (at) {
      items.forEach(function (it) {
        var line = el('div', 'x-line' + (it.x ? ' x-done' : ''));
        var tick = btn('tool', it.x ? '✓' : '○', function () { change('paper_list_edit', { p_device: app.me.device, p_action: 'toggle', p_id: it.id }).catch(function () {}); });
        tick.setAttribute('aria-pressed', !!it.x); tick.setAttribute('aria-label', it.t);
        line.appendChild(tick); line.appendChild(el('div', 'x-text', it.t));
        var x = btn('tool', '✕', function () { change('paper_list_edit', { p_device: app.me.device, p_action: 'delete', p_id: it.id }).catch(function () {}); }); x.setAttribute('aria-label', words.remove);
        line.appendChild(x); at.appendChild(line);
      });
      at.appendChild(adder(words.list_ph, words.add, 120, function (text) { return change('paper_list_edit', { p_device: app.me.device, p_action: 'add', p_text: text }); }));
      if (items.some(function (i) { return i.x; })) at.appendChild(btn('link', words.clear, function () { change('paper_list_edit', { p_device: app.me.device, p_action: 'clear_done' }).catch(function () {}); }));
    });
  }
  function drawPoll() {
    var p = info.po;
    part('poll', p, function (at) {
      if (p && p.o) {
        at.appendChild(el('p', '', p.q));
        var votes = p.v || {}, o = other();
        p.o.forEach(function (text, i) {
          var who = [votes[app.me.device] === i ? '🙂' : '', o && votes[o.d] === i ? '❤' : ''].join(' ').trim();
          at.appendChild(btn('tool x-opt' + (votes[app.me.device] === i ? ' on' : ''), text + (who ? '  ' + who : ''), function () { change('paper_poll_vote', { p_device: app.me.device, p_option: i }, 'vote').catch(function () {}); }));
        });
      }
      var form = el('form', p ? 'hidden' : ''), inputs = [words.poll_q, words.poll_o + ' 1', words.poll_o + ' 2', words.poll_o + ' 3'].map(function (hint, i) {
        var input = el('input'); input.placeholder = hint; input.maxLength = i ? 30 : 80; form.appendChild(input); return input;
      });
      form.appendChild(el('button', 'tool', words.ask));
      form.onsubmit = function (e) {
        e.preventDefault();
        var q = inputs[0].value.trim(), opts = inputs.slice(1).map(function (i) { return i.value.trim(); }).filter(Boolean);
        if (!q || opts.length < 2) { inputs[!q ? 0 : 1].focus(); return; }
        change('paper_poll_set', { p_device: app.me.device, p_question: q, p_options: opts }, 'poll').then(function () { inputs.forEach(function (i) { i.value = ''; i.blur(); }); }, function () {});
      };
      if (p) at.appendChild(btn('link', words.poll_new, function (e) { form.classList.remove('hidden'); e.target.classList.add('hidden'); inputs[0].focus(); }));
      at.appendChild(form);
    });
  }
  function drawGame() {
    var g = info.g || { b: '.........', t: 'X', w: '', l: '' };
    part('game', g, function (at) {
      var board = el('div', 'x-board'), me = g.x === app.me.device ? 'X' : g.o === app.me.device ? 'O' : (g.x ? 'O' : 'X');
      for (var i = 0; i < 9; i++) (function (cell) {
        var mark = g.b.charAt(cell), b = btn((g.l || '').indexOf(String(cell)) >= 0 ? 'win' : '', mark === '.' ? '' : mark, function () {
          if (!g.w && (mark !== '.' || g.t !== me)) return;
          change('paper_game_move', { p_device: app.me.device, p_cell: cell }, 'game').catch(function () {});
        });
        b.setAttribute('aria-label', (cell + 1) + ' ' + (mark === '.' ? '' : mark)); board.appendChild(b);
      })(i);
      at.appendChild(board);
      var say = g.w === 'draw' ? words.draw : g.w ? (g.w === me ? words.won : w('lost', theirName())) : g.t === me ? words.turn_me : w('turn_them', theirName());
      at.appendChild(el('p', 'x-note', say + (g.w ? '. ' + words.again : '')));
    });
  }
  function loadDreams() {
    return app.rpc('paper_dreams_list', { p_code: app.me.code }).then(function (res) { dreams = res || { items: [] }; drawDreams(); }).catch(function () {});
  }
  function drawDreams() {
    if (!dreams) return;
    var items = dreams.items || [], open = items.filter(function (d) { return !d.done; }).length;
    part('dreams', dreams, function (at) {
      function edit(name, args) { return change(name, args).then(loadDreams, function () {}); }
      items.forEach(function (d) {
        var line = el('div', 'x-line' + (d.done ? ' x-done' : ''));
        line.appendChild(el('div', 'x-text', d.t));
        if (!d.done) line.appendChild(btn('tool', words.done, function () { edit('paper_dream_done', { p_device: app.me.device, p_id: d.id }); }));
        var x = btn('tool', '✕', function () { edit('paper_dream_delete', { p_device: app.me.device, p_id: d.id }); }); x.setAttribute('aria-label', words.remove);
        line.appendChild(x); at.appendChild(line);
      });
      if (!dreams.plus && open >= FREE_DREAMS) at.appendChild(el('p', 'x-note', words.limit));
      else at.appendChild(adder(words.dream_ph, words.add, 80, function (text) { return change('paper_dream_add', { p_device: app.me.device, p_text: text }).then(loadDreams); }));
    });
  }

  function draw() {
    if (!info || !box) return;
    drawQuestion(); drawGreet(); drawCountdowns(); drawList(); drawPoll(); drawGame();
  }

  window.togetherExtras = {
    open: function (context) {
      app = context; words = W[app.lang] || W.en; box = app.box; info = app.info; parts = {}; dreams = null;
      if (!document.getElementById('x-css')) { var style = el('style'); style.id = 'x-css'; style.textContent = CSS; document.head.appendChild(style); }
      box.textContent = '';
      box.appendChild(btn('tool', '‹ ' + words.back, app.close));
      box.appendChild(el('h1', '', words.title));
      [['q', words.q], ['greet', words.greet], ['cds', words.cds], ['list', words.list], ['poll', words.poll], ['game', words.game], ['dreams', words.dreams]].forEach(function (p) {
        var card = el('div', 'x-card x-' + p[0]); card.appendChild(el('h2', '', p[1]));
        var body = el('div'); card.appendChild(body); box.appendChild(card);
        parts[p[0]] = { body: body };
      });
      draw();
      loadDreams();
      (questions ? Promise.resolve(questions) : fetch('/j/questions.json').then(function (r) { return r.json(); })).then(function (all) { questions = all; draw(); }).catch(function () {});
    },
    update: function (fresh) { info = fresh; draw(); }
  };
})();
