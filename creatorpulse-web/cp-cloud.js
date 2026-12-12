/* CreatorPulse cloud sync (Supabase).
   Does nothing unless cp-config.js has a url and anonKey, or the page is in ?demo= mode. */
(function () {
  var KEY = 'creatorpulse-web-all-v6', OWNER = 'cp-cloud-owner', PULLED = 'cp-cloud-pulled';
  var cfg = window.CP_SUPABASE || {};
  var demo = /[?&]demo=/.test(location.search);
  var enabled = !!(cfg.url && cfg.anonKey) && !demo;
  var onDash = /\/dashboard(\.html)?$/.test(location.pathname);
  var client = null, user = null, queued = null, timer = null, waiting = [];

  var api = window.CPCloud = {
    enabled: enabled,
    ready: function (fn) { client ? fn(client) : waiting.push(fn); },
    push: function (state) {           // called by the dashboard's save()
      if (!enabled) return;
      queued = state; clearTimeout(timer); timer = setTimeout(flush, 800);
    },
    flush: flush,
    token: function () {               // current session's access token, for /api calls
      return new Promise(function (res) {
        if (!enabled) return res(null);
        api.ready(function (c) { c.auth.getSession().then(function (r) { res(r.data.session && r.data.session.access_token); }); });
      });
    }
  };

  // Demo visitors (not inside an embed): say plainly that nothing is saved.
  if (demo && onDash && window.self === window.top && cfg.url && cfg.anonKey) {
    document.addEventListener('DOMContentLoaded', function () {
      var n = document.createElement('div');
      n.className = 'cp-demo-note'; n.setAttribute('role', 'note');
      n.innerHTML = 'Sample dashboard · changes aren’t saved <a href="/signin">Sign in to save yours</a>';
      n.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:50;display:flex;gap:12px;align-items:center;flex-wrap:wrap;max-width:calc(100% - 32px);background:#262626;color:#fff;padding:10px 16px;border-radius:10px;font:600 14px/1.4 system-ui,sans-serif;box-shadow:0 10px 24px -12px rgba(0,0,0,.4)';
      n.querySelector('a').style.cssText = 'color:#feda75;text-decoration:underline;text-underline-offset:3px';
      document.body.appendChild(n);
    });
  }

  if (!enabled) return;

  if (onDash) document.documentElement.classList.add('cp-syncing');

  var s = document.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';
  s.onload = start;
  s.onerror = function () { fail('Could not reach the sync service. Working offline in this browser.'); };
  document.head.appendChild(s);

  function start() {
    client = window.supabase.createClient(cfg.url, cfg.anonKey);
    waiting.splice(0).forEach(function (fn) { fn(client); });
    if (onDash) boot();
  }

  function boot() {
    client.auth.getSession().then(function (r) {
      var sess = r.data && r.data.session;
      if (!sess) { location.replace('/signin'); return; }
      user = sess.user;
      wireSignOut();
      var owner = localStorage.getItem(OWNER);
      // Never carry another account's local data into this one.
      if (owner && owner !== user.id) { localStorage.removeItem(KEY); sessionStorage.removeItem(PULLED); }
      localStorage.setItem(OWNER, user.id);
      if (sessionStorage.getItem(PULLED) === user.id) { done(); if (queued) flush(); return; }

      client.from('workspaces').select('data').eq('user_id', user.id).maybeSingle().then(function (q) {
        if (q.error) { fail('Could not load your saved data: ' + q.error.message); return; }
        sessionStorage.setItem(PULLED, user.id);
        var local = localStorage.getItem(KEY);
        if (q.data && q.data.data) {
          var cloud = JSON.stringify(q.data.data);
          if (cloud !== local) { localStorage.setItem(KEY, cloud); location.reload(); return; }
          done();
        } else {
          // First sign-in: upload what this browser already has (or the starter data).
          if (local) { try { queued = JSON.parse(local); } catch (e) {} }
          done(); flush();
        }
      });
    });
  }

  function flush() {
    clearTimeout(timer);
    if (!client || !user || !queued) return;
    var data = queued; queued = null;
    client.from('workspaces').upsert({ user_id: user.id, data: data }).then(function (r) {
      if (r.error) { queued = queued || data; note('Not saved to the cloud yet: ' + r.error.message); }
    });
  }

  function wireSignOut() {
    var a = document.getElementById('signout');
    if (!a) return;
    a.addEventListener('click', function (e) {
      e.preventDefault();
      flush();
      client.auth.signOut().finally(function () {
        localStorage.removeItem(KEY); localStorage.removeItem(OWNER); sessionStorage.removeItem(PULLED);
        location.href = '/';
      });
    });
  }

  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flush(); });

  function done() { document.documentElement.classList.remove('cp-syncing'); }
  function fail(msg) { done(); note(msg); }
  function note(msg) {
    console.warn("[CreatorPulse]", msg);
    var t = document.getElementById("cp-cloud-note");
    if (!t) {
      t = document.createElement("div"); t.id = "cp-cloud-note"; t.setAttribute("role", "status");
      t.style.cssText = "position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:99;max-width:calc(100% - 32px);background:#262626;color:#fff;padding:12px 18px;border-radius:10px;font:600 14px/1.4 system-ui,sans-serif";
      document.body.appendChild(t);
    }
    t.textContent = msg; clearTimeout(t._h); t._h = setTimeout(function () { t.remove(); }, 6000);
  }
})();
