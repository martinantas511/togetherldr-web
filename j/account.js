// Being yourself on any device: a short code from a device that already is you, or (optionally) a sign-in.
// Server: v63 (paper_link_*, paper_account_*). Nothing here runs until someone asks for it.
(function () {
  'use strict';
  var W = {
    en: { back: 'Back', in_title: 'Sign in', in_sub: 'You keep your paper, your diary and Together+.', in_code: 'On a device where you already are: open Together, “Connect another device”, and type the code here.', code_ph: 'Code', go: 'Connect', bad: 'That code is wrong or too old', rate: 'Too many tries, wait an hour', google_in: 'Sign in with Google', google_note: 'Works if you turned on Google sign-in earlier.', nothing: "There's no paper under this Google account yet", replace: 'This browser already has a paper. Switch to yours? Without its personal link you will not get the other one back.', dev_title: 'My devices', add: 'Connect another device', add_note: 'On the other device open togetherldr.app/j/ and type this code. It works for 10 minutes, once. Never give it to anyone else: it lets them be you.', others: 'Sign out my other devices', others_ask: 'Your other phones and browsers will lose access. Continue?', others_done: 'Only this device is signed in now', acc_title: 'Sign in without your old device', acc_sub: 'Optional. If you lose your phone, Google brings you back to your paper.', acc_on: 'Turn on Google sign-in', acc_done: 'Done. From now on “Sign in with Google” brings you back.', acc_move: 'This Google account belongs to another Together profile. Move it to this one?', del: 'Delete my account', del_note: 'Removes your Google sign-in from Together. The paper stays.', del_done: 'Account deleted', offline: 'No connection, try again' },
    sk: { back: 'Späť', in_title: 'Prihlásiť sa', in_sub: 'Ostane ti tvoj papier, denník aj Together+.', in_code: 'Na zariadení, kde už si: otvor Together, „Pripojiť ďalšie zariadenie“ a kód napíš sem.', code_ph: 'Kód', go: 'Pripojiť', bad: 'Kód je nesprávny alebo už neplatí', rate: 'Priveľa pokusov, počkaj hodinu', google_in: 'Prihlásiť sa cez Google', google_note: 'Funguje, ak si si prihlásenie cez Google zapol skôr.', nothing: 'Pod týmto Google účtom zatiaľ nie je žiadny papier', replace: 'V tomto prehliadači už je jeden papier. Prepnúť na tvoj? Bez jeho osobného odkazu sa k nemu už nedostaneš.', dev_title: 'Moje zariadenia', add: 'Pripojiť ďalšie zariadenie', add_note: 'Na druhom zariadení otvor togetherldr.app/j/ a napíš tento kód. Platí 10 minút a jeden raz. Nikomu inému ho nedávaj: stal by sa tebou.', others: 'Odhlásiť moje ostatné zariadenia', others_ask: 'Tvoje ostatné mobily a prehliadače stratia prístup. Pokračovať?', others_done: 'Prihlásené je už len toto zariadenie', acc_title: 'Prihlásenie aj bez starého zariadenia', acc_sub: 'Nepovinné. Keď prídeš o mobil, cez Google sa vrátiš k svojmu papieru.', acc_on: 'Zapnúť prihlásenie cez Google', acc_done: 'Hotovo. Odteraz ťa vráti „Prihlásiť sa cez Google“.', acc_move: 'Tento Google účet patrí k inému profilu v Together. Presunúť ho k tomuto?', del: 'Zmazať môj účet', del_note: 'Odstráni prihlásenie cez Google z Together. Papier zostane.', del_done: 'Účet je zmazaný', offline: 'Bez pripojenia, skús znova' },
    cs: { back: 'Zpět', in_title: 'Přihlásit se', in_sub: 'Zůstane ti tvůj papír, deník i Together+.', in_code: 'Na zařízení, kde už jsi: otevři Together, „Připojit další zařízení“ a kód napiš sem.', code_ph: 'Kód', go: 'Připojit', bad: 'Kód je špatný nebo už neplatí', rate: 'Příliš mnoho pokusů, počkej hodinu', google_in: 'Přihlásit se přes Google', google_note: 'Funguje, pokud sis přihlášení přes Google zapnul dřív.', nothing: 'Pod tímto Google účtem zatím není žádný papír', replace: 'V tomto prohlížeči už jeden papír je. Přepnout na tvůj? Bez jeho osobního odkazu se k němu už nedostaneš.', dev_title: 'Moje zařízení', add: 'Připojit další zařízení', add_note: 'Na druhém zařízení otevři togetherldr.app/j/ a napiš tento kód. Platí 10 minut a jednou. Nikomu jinému ho nedávej: stal by se tebou.', others: 'Odhlásit moje ostatní zařízení', others_ask: 'Tvoje ostatní mobily a prohlížeče ztratí přístup. Pokračovat?', others_done: 'Přihlášené je už jen toto zařízení', acc_title: 'Přihlášení i bez starého zařízení', acc_sub: 'Nepovinné. Když přijdeš o mobil, přes Google se vrátíš ke svému papíru.', acc_on: 'Zapnout přihlášení přes Google', acc_done: 'Hotovo. Od teď tě vrátí „Přihlásit se přes Google“.', acc_move: 'Tento Google účet patří k jinému profilu v Together. Přesunout ho k tomuto?', del: 'Smazat můj účet', del_note: 'Odstraní přihlášení přes Google z Together. Papír zůstane.', del_done: 'Účet je smazaný', offline: 'Bez připojení, zkus znovu' },
    de: { back: 'Zurück', in_title: 'Anmelden', in_sub: 'Dein Blatt, dein Tagebuch und Together+ bleiben.', in_code: 'Auf einem Gerät, auf dem du schon bist: öffne Together, „Weiteres Gerät verbinden“, und tippe den Code hier ein.', code_ph: 'Code', go: 'Verbinden', bad: 'Der Code ist falsch oder zu alt', rate: 'Zu viele Versuche, warte eine Stunde', google_in: 'Mit Google anmelden', google_note: 'Geht, wenn du die Google-Anmeldung früher eingeschaltet hast.', nothing: 'Unter diesem Google-Konto gibt es noch kein Blatt', replace: 'In diesem Browser gibt es schon ein Blatt. Zu deinem wechseln? Ohne seinen persönlichen Link kommst du nicht mehr zurück.', dev_title: 'Meine Geräte', add: 'Weiteres Gerät verbinden', add_note: 'Öffne auf dem anderen Gerät togetherldr.app/j/ und tippe diesen Code ein. Er gilt 10 Minuten, einmal. Gib ihn niemandem: damit wäre er du.', others: 'Meine anderen Geräte abmelden', others_ask: 'Deine anderen Handys und Browser verlieren den Zugang. Weiter?', others_done: 'Nur noch dieses Gerät ist angemeldet', acc_title: 'Anmelden auch ohne altes Gerät', acc_sub: 'Freiwillig. Wenn du dein Handy verlierst, bringt dich Google zu deinem Blatt zurück.', acc_on: 'Google-Anmeldung einschalten', acc_done: 'Fertig. Ab jetzt bringt dich „Mit Google anmelden“ zurück.', acc_move: 'Dieses Google-Konto gehört zu einem anderen Together-Profil. Zu diesem verschieben?', del: 'Mein Konto löschen', del_note: 'Entfernt deine Google-Anmeldung aus Together. Das Blatt bleibt.', del_done: 'Konto gelöscht', offline: 'Keine Verbindung, versuch es noch einmal' },
    es: { back: 'Atrás', in_title: 'Iniciar sesión', in_sub: 'Conservas tu papel, tu diario y Together+.', in_code: 'En un dispositivo donde ya estás: abre Together, «Conectar otro dispositivo», y escribe aquí el código.', code_ph: 'Código', go: 'Conectar', bad: 'El código es incorrecto o ha caducado', rate: 'Demasiados intentos, espera una hora', google_in: 'Entrar con Google', google_note: 'Funciona si activaste antes la entrada con Google.', nothing: 'Aún no hay ningún papel en esta cuenta de Google', replace: 'Este navegador ya tiene un papel. ¿Cambiar al tuyo? Sin su enlace personal no podrás recuperarlo.', dev_title: 'Mis dispositivos', add: 'Conectar otro dispositivo', add_note: 'En el otro dispositivo abre togetherldr.app/j/ y escribe este código. Vale 10 minutos, una vez. No se lo des a nadie: sería tú.', others: 'Cerrar sesión en mis otros dispositivos', others_ask: 'Tus otros móviles y navegadores perderán el acceso. ¿Continuar?', others_done: 'Solo queda este dispositivo', acc_title: 'Entrar también sin el dispositivo antiguo', acc_sub: 'Opcional. Si pierdes el móvil, Google te devuelve a tu papel.', acc_on: 'Activar la entrada con Google', acc_done: 'Listo. Desde ahora «Entrar con Google» te trae de vuelta.', acc_move: 'Esta cuenta de Google pertenece a otro perfil de Together. ¿Moverla a este?', del: 'Eliminar mi cuenta', del_note: 'Quita tu entrada con Google de Together. El papel se queda.', del_done: 'Cuenta eliminada', offline: 'Sin conexión, inténtalo otra vez' }
  };
  var PENDING = 'together_oauth', VERIFIER = 'together_pkce';
  var app, words;   // app: { box, lang, supa, key, live(), take(session), toast(text), close() }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
  function btn(cls, text, action) { var b = el('button', cls, text); b.type = 'button'; b.onclick = action; return b; }
  function hex(n) { var a = new Uint8Array(n); crypto.getRandomValues(a); return Array.prototype.map.call(a, function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }
  function label() { var u = navigator.userAgent; return /iPhone|iPad/.test(u) ? 'iPhone' : /Android/.test(u) ? 'Android' : /Mac/.test(u) ? 'Mac' : 'PC'; }
  function call(name, args, secret, token) {
    var headers = { 'Content-Type': 'application/json', apikey: app.key };
    if (secret) headers['x-device-secret'] = secret;
    if (token) headers.Authorization = 'Bearer ' + token;
    return fetch(app.supa + '/rest/v1/rpc/' + name, { method: 'POST', headers: headers, body: JSON.stringify(args) })
      .then(function (r) { return r.text().then(function (s) { if (!r.ok) throw new Error(/rate_limited/.test(s) ? 'rate' : r.status); return s ? JSON.parse(s) : null; }); });
  }
  /** Sign-in providers the server has switched on: none until then, so no dead buttons. */
  function providers() {
    return fetch(app.supa + '/auth/v1/settings', { headers: { apikey: app.key } }).then(function (r) { return r.json(); })
      .then(function (s) { return ['google'].filter(function (p) { return s.external && s.external[p]; }); }).catch(function () { return []; });
  }
  // PKCE: what comes back in the address is a code that only this tab, which holds the verifier, can use.
  function leave(provider, intent) {
    var verifier = hex(32);
    crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)).then(function (sum) {
      var challenge = btoa(String.fromCharCode.apply(null, new Uint8Array(sum))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      sessionStorage.setItem(PENDING, intent); sessionStorage.setItem(VERIFIER, verifier);
      location.assign(app.supa + '/auth/v1/authorize?provider=' + provider + '&code_challenge=' + challenge + '&code_challenge_method=s256&redirect_to=' + encodeURIComponent(location.origin + '/j/'));
    });
  }
  /** Becomes the person the server answered with: their paper, this browser's own new secret. */
  function become(res, secret) {
    var now = app.live(), codes = (res && res.papers) || [];
    if (!res || !codes.length) return false;
    if (now && now.device !== res.device && !confirm(words.replace)) return true;
    app.take({ code: codes[0], device: res.device, secret: secret, partner: '' });
    return true;
  }
  function redeem(code) {
    var secret = hex(32);
    return call('paper_link_redeem', { p_code: code, p_secret: secret, p_label: label() }, secret).then(function (res) {
      if (!become(res, secret)) app.toast(words.bad);
    }).catch(function (e) { app.toast(e.message === 'rate' ? words.rate : words.offline); });
  }

  function screen(title) {
    app.box.textContent = '';
    app.box.appendChild(btn('tool', '‹ ' + words.back, app.close));
    app.box.appendChild(el('h1', '', title));
  }
  function signIn(prefill) {
    screen(words.in_title);
    app.box.appendChild(el('p', '', words.in_sub));
    app.box.appendChild(el('p', '', words.in_code));
    var form = el('form'), input = el('input'); input.placeholder = words.code_ph; input.maxLength = 14; input.autocomplete = 'off'; input.setAttribute('autocapitalize', 'characters'); input.value = prefill || '';
    var go = el('button', 'btn', words.go); form.appendChild(input); form.appendChild(go); app.box.appendChild(form);
    form.onsubmit = function (e) {
      e.preventDefault(); if (!input.value.trim()) return;
      go.disabled = true; redeem(input.value).then(function () { go.disabled = false; });
    };
    var more = el('div'); app.box.appendChild(more);
    providers().then(function (on) {
      if (!on.length) return;
      more.appendChild(btn('btn alt', words.google_in, function () { leave('google', 'restore'); }));
      more.appendChild(el('p', 'note', words.google_note));
    });
  }
  function devices() {
    var me = app.live();
    screen(words.dev_title);
    var shown = el('div');
    var add = btn('btn', words.add, function () {
      add.disabled = true;
      call('paper_link_start', { p_device: me.device, p_secret: me.secret }, me.secret).then(function (code) {
        add.disabled = false; if (!code) throw new Error('no');
        shown.textContent = '';
        var big = el('h1', 'link-code', code.slice(0, 5) + '-' + code.slice(5)); big.style.textAlign = 'center'; big.style.letterSpacing = '.08em';
        shown.appendChild(big); shown.appendChild(el('p', 'note', words.add_note));
      }).catch(function () { add.disabled = false; app.toast(words.offline); });
    });
    app.box.appendChild(add); app.box.appendChild(shown);
    app.box.appendChild(btn('btn alt', words.others, function () {
      if (!confirm(words.others_ask)) return;
      call('paper_sign_out_others', { p_device: me.device, p_secret: me.secret }, me.secret).then(function (ok) {
        if (ok !== true) throw new Error('no');
        app.toast(words.others_done);
      }).catch(function () { app.toast(words.offline); });
    }));
    var account = el('div', 'card hidden'); app.box.appendChild(account);
    providers().then(function (on) {
      if (!on.length) return;
      account.classList.remove('hidden');
      account.appendChild(el('h2', '', words.acc_title)); account.appendChild(el('p', '', words.acc_sub));
      account.appendChild(btn('btn', words.acc_on, function () { leave('google', 'link'); }));
      account.appendChild(btn('link', words.del, function () { leave('google', 'delete'); }));
      account.appendChild(el('p', 'note', words.del_note));
    });
  }
  /** Back from Google with ?code=…: trades it for a token, does what was asked, keeps neither. */
  function returned(search) {
    var code = new URLSearchParams(search).get('code'), intent = sessionStorage.getItem(PENDING), verifier = sessionStorage.getItem(VERIFIER);
    sessionStorage.removeItem(PENDING); sessionStorage.removeItem(VERIFIER);
    // Only what this tab itself started: a link with someone else's code must not do anything.
    if (!code || !intent || !verifier) return Promise.resolve();
    return fetch(app.supa + '/auth/v1/token?grant_type=pkce', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: app.key }, body: JSON.stringify({ auth_code: code, code_verifier: verifier }) })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
      .then(function (s) { return act(intent, s.access_token); }).catch(function () { app.toast(words.offline); });
  }
  function act(intent, token) {
    var me = app.live();
    if (intent === 'restore') {
      var secret = hex(32);
      return call('paper_account_restore', { p_secret: secret, p_label: label() }, secret, token).then(function (res) {
        if (!become(res, secret)) app.toast(words.nothing);
      }).catch(function () { app.toast(words.offline); });
    }
    if (intent === 'delete') {
      if (!confirm(words.del + '?')) return Promise.resolve();
      return call('paper_account_delete', {}, me && me.secret, token).then(function () { app.toast(words.del_done); }).catch(function () { app.toast(words.offline); });
    }
    if (!me) return Promise.resolve();
    function linkIt(replace) { return call('paper_account_link', { p_device: me.device, p_secret: me.secret, p_replace: replace }, me.secret, token); }
    return linkIt(false).then(function (res) {
      if (res === 'other') return confirm(words.acc_move) ? linkIt(true) : null;
      return res;
    }).then(function (res) { if (res === 'ok') app.toast(words.acc_done); else if (res === 'no') app.toast(words.offline); }).catch(function () { app.toast(words.offline); });
  }

  window.togetherAccount = {
    init: function (context) { app = context; words = W[app.lang] || W.en; },
    signIn: signIn, devices: devices, returned: returned
  };
})();
