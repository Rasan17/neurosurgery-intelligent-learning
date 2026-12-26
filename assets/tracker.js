/* Neurosurgery Intelligent Learning – anonymous progress and outcome recording.
   - Each learner gets a random code (no name, email or login). It is shared by all modules on this site.
   - Progress is kept in this browser and, if recording is on, sent to the organiser's Google Sheet
     under the code only, so the learner can resume on another device by entering the code.
   - The learner can switch recording off at any time; progress then stays in this browser only. */
(function () {
  "use strict";
  const CFG = window.NIL_CONFIG || {};
  const SITE_ROOT = (function () {
    try { const src = document.currentScript && document.currentScript.src; if (src) return src.replace(/assets\/tracker\.js.*$/, ""); } catch (e) { /* ignore */ }
    return "./";
  })();
  const MODULE_NAMES = { hydrocephalus: "Complex Hydrocephalus", aneurysms: "Cerebral Aneurysms" };
  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } },
  };
  const ALPHA = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no I, L, O, 0, 1
  const CODE_RE = /^NIL-[A-HJKMNP-Z2-9]{4}-[A-HJKMNP-Z2-9]{4}$/;

  function newCode() {
    const b = new Uint8Array(8);
    (window.crypto || window.msCrypto).getRandomValues(b);
    const c = Array.from(b, (x) => ALPHA[x % ALPHA.length]).join("");
    return "NIL-" + c.slice(0, 4) + "-" + c.slice(4);
  }
  function normCode(s) {
    let t = String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (t.startsWith("NIL")) t = t.slice(3);
    return t.length === 8 ? "NIL-" + t.slice(0, 4) + "-" + t.slice(4) : "";
  }

  function clearLocalStates() {
    try { Object.keys(localStorage).filter((k) => k.indexOf("nil.state.") === 0).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* ignore */ }
  }

  let code = LS.get("nil.code", "");
  if (!CODE_RE.test(code)) { code = newCode(); LS.set("nil.code", code); }

  const T = {
    get code() { return code; },
    get recording() { return LS.get("nil.record", true) && !!CFG.endpoint; },
    set recording(v) { LS.set("nil.record", !!v); },
    get configured() { return !!CFG.endpoint; },
    get role() { return LS.get("nil.role", ""); },
    set role(v) { LS.set("nil.role", String(v || "").slice(0, 60)); },
    isValid: (s) => CODE_RE.test(normCode(s)),
    normCode,

    /* module state: {cases: {id: {done, right, total, when, attempts}}, open: {id: {step, answers:{i:k}, ms:{i:n}, started}}} */
    load(mod) { return LS.get("nil.state." + mod, { cases: {}, open: {} }); },
    save(mod, st) { LS.set("nil.state." + mod, st); T.syncState(mod, st); },

    send(payload) {
      if (!T.recording) return;
      const body = JSON.stringify(Object.assign({ code, role: T.role, client: new Date().toISOString() }, payload));
      try {
        // text/plain avoids a CORS pre-flight; the response is not needed
        fetch(CFG.endpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body, keepalive: body.length < 60000 });
      } catch (e) { /* offline: progress is still kept in this browser */ }
    },
    event(mod, ev, data) { T.send(Object.assign({ kind: "event", module: mod, event: ev }, data || {})); },
    _syncTimers: {},
    syncState(mod, st) {
      clearTimeout(T._syncTimers[mod]);
      T._syncTimers[mod] = setTimeout(() => T.send({ kind: "state", module: mod, state: st }), 800);
    },

    /* fetch saved progress for a code (all modules) from the Sheet */
    async fetchState(c) {
      if (!CFG.endpoint) throw new Error("Recording is not set up on this site.");
      const url = CFG.endpoint + "?action=state&code=" + encodeURIComponent(c);
      const r = await fetch(url, { method: "GET" });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error || "Could not load progress.");
      return j.states || {}; // {module: state}
    },
    /* switch this browser to another code and merge its saved progress */
    async adopt(input) {
      const c = normCode(input);
      if (!CODE_RE.test(c)) throw new Error("That does not look like a code. It should look like NIL-ABCD-2345.");
      const states = await T.fetchState(c);
      if (c !== code) clearLocalStates();
      code = c; LS.set("nil.code", c);
      Object.keys(states).forEach((m) => { if (states[m] && states[m].cases) LS.set("nil.state." + m, states[m]); });
      return Object.keys(states).length;
    },
    reset() { code = newCode(); LS.set("nil.code", code); return code; },

    /* moderated discussion: approved comments for a case; posting needs the organiser's approval before it shows */
    async fetchComments(mod, caseId) {
      if (!CFG.endpoint) return [];
      const r = await fetch(CFG.endpoint + "?action=comments&module=" + encodeURIComponent(mod) + "&case=" + encodeURIComponent(caseId));
      const j = await r.json();
      return j.ok ? j.comments || [] : [];
    },
    async fetchReplies() {
      if (!CFG.endpoint) return [];
      const r = await fetch(CFG.endpoint + "?action=replies&code=" + encodeURIComponent(code));
      const j = await r.json();
      return j.ok ? j.replies || [] : [];
    },
    postComment(mod, caseId, stage, nickname, text) {
      if (!CFG.endpoint) return false;
      const body = JSON.stringify({ kind: "comment", code, module: mod, caseId, stage, nickname: String(nickname || "").slice(0, 30), text: String(text || "").slice(0, 1500) });
      fetch(CFG.endpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body });
      return true;
    },

    /* personal resume link: this page plus ?code=… (holds only the random code) */
    resumeUrl() {
      const u = new URL(location.href);
      u.hash = ""; u.search = "";
      u.searchParams.set("code", code);
      return u.toString();
    },

    formUrl(mod) {
      const f = (CFG.forms || {})[mod];
      if (!f || !f.url) return "";
      if (!f.entry) return f.url;
      return f.url + "?usp=pp_url&" + encodeURIComponent(f.entry) + "=" + encodeURIComponent(code);
    },
  };
  window.NIL = T;

  /* opened from a resume link? switch to that code, load its progress, then tidy the address bar */
  (function () {
    let incoming = "";
    try { incoming = new URL(location.href).searchParams.get("code") || ""; } catch (e) { return; }
    if (!incoming) return;
    const c = normCode(incoming);
    const tidy = () => {
      try { const u = new URL(location.href); u.searchParams.delete("code"); history.replaceState(null, "", u.pathname + u.search + u.hash); } catch (e) { /* ignore */ }
    };
    if (!CODE_RE.test(c) || c === code) { tidy(); return; }
    clearLocalStates();
    code = c; LS.set("nil.code", c); tidy();
    if (!CFG.endpoint) return;
    T.fetchState(c).then((states) => {
      Object.keys(states).forEach((m) => { if (states[m] && states[m].cases) LS.set("nil.state." + m, states[m]); });
      document.dispatchEvent(new CustomEvent("nil:state-changed"));
    }).catch(() => { /* offline: the code is kept; progress loads next time */ });
  })();

  /* ---- learner panel (code, resume, recording switch) ---- */
  function el(tag, attrs, html) { const e = document.createElement(tag); Object.assign(e, attrs || {}); if (html) e.innerHTML = html; return e; }
  window.addEventListener("DOMContentLoaded", () => {
    const host = document.getElementById("learner-panel");
    if (!host) return;
    function render() {
      const rec = T.configured
        ? `<label class="switch"><input type="checkbox" id="nil-rec" ${T.recording ? "checked" : ""}> Record my answers anonymously (helps improve the cases)</label>`
        : `<span class="muted">Progress is saved in this browser.</span>`;
      host.innerHTML = `
        <div class="lp-row">
          <div><span class="lp-label">Your learner code</span><code class="lp-code" id="nil-code"></code>
            <button class="link-btn" id="nil-copy" type="button">Copy</button></div>
          <div class="lp-actions">
            ${T.configured ? `<button class="link-btn" id="nil-resume" type="button">Continue with another code…</button>` : ""}
            <button class="link-btn" id="nil-info" type="button">What is recorded?</button>
          </div>
        </div>
        <div class="lp-replies" id="nil-replies" hidden></div>
        <div class="lp-row small lp-link">
          <span>Your resume link: open it on any device to carry on where you left off.</span>
          <span><button class="link-btn" id="nil-copy-link" type="button">Copy link</button> ·
          <a class="link-btn" id="nil-mail-link" href="#">Email it to myself</a></span>
        </div>
        <div class="lp-row small">${rec}
          <label>Role (optional)
            <select id="nil-role"><option value="">Prefer not to say</option>
              <option>Medical student</option><option>Junior trainee / resident</option><option>Senior trainee / resident</option>
              <option>Fellow</option><option>Consultant / attending</option><option>Nurse / allied health</option><option>Other</option></select></label>
        </div>
        <div class="lp-info" id="nil-info-box" hidden>
          <p><strong>Anonymous.</strong> Your code is random and is not linked to your name, email or device. Keep a note of it to continue on another device or to finish later.</p>
          <p>If recording is on, the following is sent under your code only: the module and case, each answer you choose and whether it matched the treating team's choice, time spent on each stage, when you started and finished, and the role you select (if any). Nothing else is collected; no cookies or advertising trackers are used.</p>
          <p><strong>Discussion.</strong> A comment you post is stored with your learner code, only to limit spam; the code is never shown. Comments appear after the organiser approves them, under the nickname you choose (or "Anonymous learner").</p>
          <p>The resume link contains only your code. <em>Email it to myself</em> opens your own email app with the link written in; your email address is never sent to or stored by this site. Anyone you give the link to can see and continue your progress.</p>
          <p>The results are used by the organiser to improve the cases and may be reported, in grouped form only, in an educational study. Switch recording off at any time; your progress then stays in this browser only.</p>
        </div>
        <form class="lp-resume" id="nil-resume-box" hidden>
          <label>Enter your code <input id="nil-code-in" placeholder="NIL-ABCD-2345" autocomplete="off" spellcheck="false"></label>
          <button class="btn small" type="submit">Load my progress</button>
          <span class="muted" id="nil-resume-msg"></span>
        </form>`;
      host.querySelector("#nil-code").textContent = T.code;
      const roleSel = host.querySelector("#nil-role"); roleSel.value = T.role;
      roleSel.addEventListener("change", () => { T.role = roleSel.value; });
      const recBox = host.querySelector("#nil-rec");
      if (recBox) recBox.addEventListener("change", () => { T.recording = recBox.checked; });
      host.querySelector("#nil-copy").addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(T.code); host.querySelector("#nil-copy").textContent = "Copied"; } catch (e) { /* ignore */ }
      });
      host.querySelector("#nil-copy-link").addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(T.resumeUrl()); host.querySelector("#nil-copy-link").textContent = "Link copied"; } catch (e) { /* ignore */ }
      });
      const mail = host.querySelector("#nil-mail-link");
      mail.addEventListener("click", () => {
        mail.href = "mailto:?subject=" + encodeURIComponent("My Neurosurgery Intelligent Learning resume link") +
          "&body=" + encodeURIComponent("Open this link to continue where I left off:\n" + T.resumeUrl() + "\n\nLearner code: " + T.code);
      });
      host.querySelector("#nil-info").addEventListener("click", () => { const b = host.querySelector("#nil-info-box"); b.hidden = !b.hidden; });
      const rb = host.querySelector("#nil-resume");
      if (rb) rb.addEventListener("click", () => { const b = host.querySelector("#nil-resume-box"); b.hidden = !b.hidden; });
      const form = host.querySelector("#nil-resume-box");
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const msg = host.querySelector("#nil-resume-msg");
        msg.textContent = "Loading…";
        try {
          const n = await T.adopt(host.querySelector("#nil-code-in").value);
          msg.textContent = n ? "Progress loaded." : "Code accepted; no saved progress found yet.";
          document.dispatchEvent(new CustomEvent("nil:state-changed"));
          host.querySelector("#nil-code").textContent = T.code;
        } catch (err) { msg.textContent = err.message; }
      });
    }
    render();
    showReplies();
  });

  /* "the moderator has replied to your comment" notice, until the learner opens or dismisses it */
  async function showReplies() {
    const box = document.getElementById("nil-replies");
    if (!box || !T.configured) return;
    let list = [];
    try { list = await T.fetchReplies(); } catch (e) { return; }
    const seen = LS.get("nil.repliesSeen", []);
    list = list.filter((r) => seen.indexOf(r.id) < 0);
    if (!list.length) return;
    box.hidden = false;
    box.innerHTML = "";
    const h = document.createElement("strong");
    h.textContent = list.length === 1 ? "The moderator has replied to your comment" : "The moderator has replied to " + list.length + " of your comments";
    box.appendChild(h);
    list.forEach((r) => {
      const row = document.createElement("div"); row.className = "lp-reply";
      const a = document.createElement("a");
      a.href = SITE_ROOT + encodeURIComponent(r.module) + "/#" + encodeURIComponent(r.caseId);
      a.textContent = (MODULE_NAMES[r.module] || r.module) + " · question " + r.stage + ": \u201c" + r.comment + (r.comment.length >= 90 ? "\u2026" : "") + "\u201d";
      const x = document.createElement("button"); x.type = "button"; x.className = "link-btn"; x.textContent = "Dismiss";
      const mark = () => { const s2 = LS.get("nil.repliesSeen", []); if (s2.indexOf(r.id) < 0) { s2.push(r.id); LS.set("nil.repliesSeen", s2); } };
      a.addEventListener("click", mark);
      x.addEventListener("click", () => { mark(); row.remove(); if (!box.querySelector(".lp-reply")) box.hidden = true; });
      row.append(a, document.createTextNode(" "), x);
      box.appendChild(row);
    });
  }
})();
