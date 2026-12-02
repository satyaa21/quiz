/* Fraud Fighters: client-side quiz. No backend. State lives in localStorage. */
(function () {
  "use strict";

  var KEY = "fraudfighters.v1";
  var Q = window.QUESTIONS, UI = window.UI, CATS = window.CATS;
  var main = document.getElementById("main");
  var timerEl = document.getElementById("timer");
  var progEl = document.getElementById("progress");
  var langBtns = document.querySelectorAll("[data-lang]");

  var S = load();
  var sel = null; // transient selection for the current question

  /* ---------- storage ---------- */
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      if (s && typeof s === "object") {
        if (s.lang !== "en" && s.lang !== "te") s.lang = "en";
        if (s.queue && !(Array.isArray(s.queue) && s.queue.every(function (id) { return !!byId(id); }))) return { lang: s.lang };
        if (s.last && !byId(s.last.qid)) s.last = null;
        return s;
      }
    } catch (e) { /* storage unavailable: run in memory */ }
    return { lang: "en" };
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ }
  }

  /* ---------- helpers ---------- */
  function byId(id) { for (var i = 0; i < Q.length; i++) if (Q[i].id === id) return Q[i]; return null; }
  function tx(o) { return (o && (o[S.lang] || o.en)) || ""; }
  function ui(k) { return UI[S.lang][k]; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function seedOf(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, seedStr) {
    var r = rng(seedOf(seedStr)), a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(r() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x;
    }
    return a;
  }
  function attemptsOf(id) { return (S.attempts && S.attempts[id]) || 0; }
  function seedKey(q) { return q.id + ":" + attemptsOf(q.id); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function fmt(ms) {
    var s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
    return (h ? h + ":" + pad(m) : pad(m)) + ":" + pad(s % 60);
  }
  function sameSet(a, b) {
    return a.length === b.length && a.every(function (x) { return b.indexOf(x) !== -1; });
  }

  /* ---------- header: timer is wall-clock based, so reloads never lose it ---------- */
  function tick() {
    var el = S.startedAt ? (S.finishedAt || Date.now()) - S.startedAt : 0;
    timerEl.textContent = fmt(el);
  }
  function solvedCount() {
    var left = {};
    (S.queue || []).forEach(function (id) { left[id] = 1; });
    return S.startedAt ? Q.length - Object.keys(left).length : 0;
  }
  function renderBar() {
    progEl.textContent = ui("solved") + " " + solvedCount() + "/" + Q.length;
    document.documentElement.lang = S.lang;
    langBtns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-lang") === S.lang ? "true" : "false"); });
    document.getElementById("timer-label").textContent = ui("timer");
    tick();
  }

  /* ---------- screens ---------- */
  function render() {
    var y = window.scrollY;
    renderBar();
    if (!S.startedAt) main.innerHTML = startHtml();
    else if (S.finishedAt && !S.last) main.innerHTML = doneHtml();
    else if (S.last) main.innerHTML = feedbackHtml();
    else main.innerHTML = questionHtml();
    window.scrollTo(0, y);
  }

  function startHtml() {
    var how = ui("how").map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("");
    return '<section class="card">' +
      '<h1>' + esc(ui("title")) + '</h1><p class="sub">' + esc(ui("subtitle")) + '</p>' +
      '<h2>' + esc(ui("howTitle")) + '</h2><ul class="how">' + how + '</ul>' +
      '<label class="field">' + esc(ui("team")) +
      '<input id="team" type="text" maxlength="30" autocomplete="off" value="' + esc(S.team || "") + '"></label>' +
      '<button class="primary" data-act="start">' + esc(ui("start")) + '</button></section>';
  }

  function initSel(q) {
    if (q.type === "multi" || q.type === "order") return [];
    if (q.type === "sort" || q.type === "match") return {};
    return null;
  }

  function questionHtml() {
    var id = S.queue[0], q = byId(id);
    if (!sel || sel.qid !== id) sel = { qid: id, v: initSel(q) };
    var again = attemptsOf(id) > 0;
    var h = '<section class="card"><div class="chips"><span class="chip">' + esc(tx(CATS[q.cat])) + '</span>' +
      (again ? '<span class="chip warn">' + esc(ui("retry")) + '</span>' : "") + '</div>' +
      '<h2 class="stem">' + esc(tx(q.stem)) + '</h2>';
    if (q.img) h += '<img class="pic" src="images/' + q.img + "_" + S.lang + '.svg" alt="">';
    h += '<p class="hint">' + esc(q.type === "multi" ? ui("pickMany") : q.type === "single" ? ui("pickOne") : "") + '</p>';
    h += bodyHtml(q);
    h += '<button class="primary" data-act="submit"' + (canSubmit(q) ? "" : " disabled") + '>' + esc(ui("check")) + '</button></section>';
    return h;
  }

  function bodyHtml(q) {
    var v = sel.v, h = "", list;
    if (q.type === "single" || q.type === "multi") {
      list = shuffle(q.options, seedKey(q));
      h += '<div class="opts">' + list.map(function (o) {
        var on = q.type === "single" ? v === o.id : v.indexOf(o.id) !== -1;
        return '<button class="opt' + (on ? " on" : "") + '" data-act="pick" data-id="' + o.id + '" aria-pressed="' + on + '">' +
          '<span class="mark">' + (q.type === "multi" ? (on ? "☑" : "☐") : (on ? "●" : "○")) + '</span>' +
          '<span>' + esc(tx(o.t)) + '</span></button>';
      }).join("") + '</div>';
    } else if (q.type === "sort") {
      list = shuffle(q.items, seedKey(q));
      h += '<div class="sortlist">' + list.map(function (it) {
        var cur = v[it.id];
        return '<div class="sortrow"><div class="sortlabel">' + esc(tx(it.t)) + '</div><div class="pair">' +
          ["safe", "never"].map(function (b) {
            return '<button class="opt small' + (cur === b ? " on " + b : "") + '" data-act="bucket" data-item="' + it.id + '" data-b="' + b + '">' + esc(tx(q.buckets[b])) + '</button>';
          }).join("") + '</div></div>';
      }).join("") + '</div>';
    } else if (q.type === "match") {
      var choices = shuffle(q.choices, seedKey(q));
      h += '<div class="matchlist">' + q.rows.map(function (r) {
        return '<div class="matchrow"><div class="sortlabel">' + esc(tx(r.t)) + '</div>' +
          '<select data-act="match" data-row="' + r.id + '"><option value="">' + esc(ui("choose")) + '</option>' +
          choices.map(function (c) { return '<option value="' + c.id + '"' + (v[r.id] === c.id ? " selected" : "") + '>' + esc(tx(c.t)) + '</option>'; }).join("") +
          '</select></div>';
      }).join("") + '</div>';
    } else if (q.type === "order") {
      var steps = shuffle(q.steps, seedKey(q));
      if (steps.map(function (s) { return s.id; }).join() === q.answer.join()) steps.push(steps.shift());
      h += '<div class="opts">' + steps.map(function (s) {
        var pos = v.indexOf(s.id);
        return '<button class="opt' + (pos !== -1 ? " on" : "") + '" data-act="order" data-id="' + s.id + '"' + (pos !== -1 ? " disabled" : "") + '>' +
          '<span class="mark">' + (pos !== -1 ? pos + 1 : "○") + '</span><span>' + esc(tx(s.t)) + '</span></button>';
      }).join("") + '</div>' +
      '<button class="ghost" data-act="oreset">' + esc(ui("reset")) + '</button>';
    }
    return h;
  }

  function canSubmit(q) {
    var v = sel.v;
    if (q.type === "single") return v !== null;
    if (q.type === "multi") return v.length > 0;
    if (q.type === "sort") return Object.keys(v).length === q.items.length;
    if (q.type === "match") return q.rows.every(function (r) { return !!v[r.id]; });
    if (q.type === "order") return v.length === q.steps.length;
    return false;
  }

  function isCorrect(q) {
    var v = sel.v;
    if (q.type === "single") return v === q.answer;
    if (q.type === "multi") return sameSet(v, q.answer);
    if (q.type === "sort") return q.items.every(function (it) { return v[it.id] === it.ans; });
    if (q.type === "match") return q.rows.every(function (r) { return v[r.id] === r.ans; });
    if (q.type === "order") return v.join() === q.answer.join();
    return false;
  }

  function feedbackHtml() {
    var q = byId(S.last.qid), ok = S.last.ok;
    var h = '<section class="card ' + (ok ? "good" : "bad") + '"><h2>' + (ok ? "✔ " + esc(ui("correct")) : "✖ " + esc(ui("wrong"))) + '</h2>';
    if (ok) h += '<p>' + esc(tx(q.why)) + '</p>';
    else if (S.last.fb) h += '<p>' + esc(S.last.fb[S.lang] || S.last.fb.en) + '</p>';
    var last = S.finishedAt && S.queue.length === 0;
    h += '<button class="primary" data-act="next">' + esc(last ? ui("seeResult") : ui("next")) + '</button></section>';
    return h;
  }

  function doneHtml() {
    var total = 0, retried = 0;
    Object.keys(S.attempts || {}).forEach(function (k) { total += S.attempts[k]; if (S.attempts[k] > 1) retried++; });
    var rules = ui("rules").map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("");
    return '<section class="card done"><h1>🎉 ' + esc(ui("doneTitle")) + '</h1>' +
      (S.team ? '<p class="sub">' + esc(ui("teamLabel")) + ": <b>" + esc(S.team) + "</b></p>" : "") +
      '<div class="big">' + esc(fmt(S.finishedAt - S.startedAt)) + '</div><p class="sub">' + esc(ui("totalTime")) + '</p>' +
      '<div class="stats"><div><b>' + total + '</b><span>' + esc(ui("attempts")) + '</span></div>' +
      '<div><b>' + retried + '</b><span>' + esc(ui("retried")) + '</span></div></div>' +
      '<h2>' + esc(ui("remember")) + '</h2><ol class="how">' + rules + '</ol>' +
      '<p class="help">' + esc(ui("helpline")) + '</p><p class="sub">' + esc(ui("showTrainer")) + '</p>' +
      '<button class="ghost" data-act="restart">' + esc(ui("again")) + '</button></section>';
  }

  /* ---------- actions ---------- */
  function submit() {
    var id = S.queue[0], q = byId(id);
    if (!sel || !canSubmit(q)) return;
    var ok = isCorrect(q), fb = null;
    if (!ok && q.type === "single") {
      q.options.forEach(function (o) { if (o.id === sel.v && o.fb) fb = o.fb; });
    }
    S.attempts = S.attempts || {};
    S.attempts[id] = attemptsOf(id) + 1;
    S.queue.shift();
    if (!ok) S.queue.push(id);
    if (S.queue.length === 0) S.finishedAt = Date.now();
    S.last = { qid: id, ok: ok, fb: fb };
    sel = null;
    save();
    render();
  }

  main.addEventListener("click", function (e) {
    var el = e.target.closest("[data-act]");
    if (!el || el.tagName === "SELECT") return;
    var act = el.getAttribute("data-act"), q = S.queue && S.queue.length ? byId(S.queue[0]) : null;
    if (act === "start") {
      var t = document.getElementById("team");
      S.team = t ? t.value.trim() : "";
      S.startedAt = Date.now();
      S.queue = Q.map(function (x) { return x.id; });
      S.attempts = {};
      S.finishedAt = null;
      S.last = null;
      save(); render(); return;
    }
    if (act === "next") { S.last = null; save(); render(); return; }
    if (act === "restart") {
      if (window.confirm(ui("confirmRestart"))) {
        try { localStorage.removeItem(KEY); } catch (err) { /* ignore */ }
        S = { lang: S.lang }; sel = null; render();
      }
      return;
    }
    if (act === "submit") { submit(); return; }
    if (!q || !sel) return;
    if (act === "pick") {
      var id = el.getAttribute("data-id");
      if (q.type === "single") sel.v = id;
      else { var i = sel.v.indexOf(id); if (i === -1) sel.v.push(id); else sel.v.splice(i, 1); }
    } else if (act === "bucket") {
      sel.v[el.getAttribute("data-item")] = el.getAttribute("data-b");
    } else if (act === "order") {
      sel.v.push(el.getAttribute("data-id"));
    } else if (act === "oreset") {
      sel.v = [];
    }
    render();
  });

  main.addEventListener("change", function (e) {
    var el = e.target;
    if (el.getAttribute("data-act") === "match" && sel) {
      var row = el.getAttribute("data-row");
      if (el.value) sel.v[row] = el.value; else delete sel.v[row];
      render();
    }
  });

  main.addEventListener("input", function (e) {
    if (e.target.id === "team") { S.team = e.target.value; }
  });

  langBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      S.lang = b.getAttribute("data-lang");
      save(); render();
    });
  });

  document.getElementById("restart-link").addEventListener("click", function () {
    if (S.startedAt && window.confirm(ui("confirmRestart"))) {
      try { localStorage.removeItem(KEY); } catch (err) { /* ignore */ }
      S = { lang: S.lang }; sel = null; render();
    }
  });

  window.addEventListener("storage", function (e) {
    if (e.key === KEY) { S = load(); sel = null; render(); }
  });
  document.addEventListener("visibilitychange", tick);
  setInterval(tick, 500);
  render();
})();
