/* Neurosurgery Intelligent Learning – case player shared by all modules. Plain JavaScript, no dependencies.
   The page sets <body data-module="aneurysms" data-label="Aneurysm"> and loads data/cases.js, config.js, tracker.js, app.js. */
(function () {
  "use strict";
  const CASES = window.CASES || [];
  const MOD = document.body.dataset.module || "cases";
  const LABEL = document.body.dataset.label || "Case";
  const T = window.NIL;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s || "").toLowerCase();

  let st = T.load(MOD);
  const save = () => T.save(MOD, st);
  document.addEventListener("nil:state-changed", () => { st = T.load(MOD); route(); });

  // ---------- index ----------
  const themes = [...new Set(CASES.map((c) => c.theme))];
  $("#f-theme").insertAdjacentHTML("beforeend", themes.map((t) => `<option>${esc(t)}</option>`).join(""));
  function renderIndex() {
    const q = norm($("#q").value), th = $("#f-theme").value, lv = $("#f-level").value;
    const list = CASES.filter((c) =>
      (!th || c.theme === th) && (!lv || c.level === lv) &&
      (!q || norm([c.title, c.theme, c.subtheme, c.source.title, c.stages.map((s) => s.text).join(" ")].join(" ")).includes(q)));
    const done = CASES.filter((c) => st.cases[c.id] && st.cases[c.id].done).length;
    const open = CASES.filter((c) => st.open[c.id]).length;
    $("#progress-line").textContent = `${CASES.length} cases · completed ${done}` + (open ? ` · ${open} in progress` : "");
    $("#case-grid").innerHTML = list.map((c) => {
      const p = st.cases[c.id], o = st.open[c.id];
      const tag = o ? `<span class="tag open">In progress · stage ${o.step + 1}</span>`
        : p && p.done ? `<span class="tag done">Done · ${p.right}/${p.total}</span>` : "";
      return `<button class="ccard" data-id="${esc(c.id)}">
        <span class="theme">${esc(c.subtheme)}</span>
        <h3>${esc(c.title)}</h3>
        <span class="src">Based on ${esc(c.source.authors.split(",")[0])} ${esc(c.source.year)}, ${esc(c.source.journal)}</span>
        <span class="row"><span class="tag level-${esc(c.level)}">${esc(c.level)}</span><span class="tag">${c.minutes} min</span>${tag}</span></button>`;
    }).join("") || `<p class="muted">No cases match.</p>`;
    const fb = $("#feedback-link"), url = T.formUrl(MOD);
    if (fb) { fb.hidden = !url; if (url) fb.href = url; }
  }
  ["#q", "#f-theme", "#f-level"].forEach((s) => $(s).addEventListener("input", renderIndex));
  $("#case-grid").addEventListener("click", (e) => { const b = e.target.closest(".ccard"); if (b) location.hash = b.dataset.id; });

  // ---------- case player ----------
  let cur = null, run = null, stageStart = 0;
  // run = {step, answers:{stageIndex: optionKey}, ms:{stageIndex: ms}, started, attempt}
  const nQ = (c) => c.stages.filter((s) => s.q).length;
  const rightOf = (c, answers) => Object.keys(answers).filter((i) => c.stages[i].q.options[answers[i]].ok).length;

  let forceNew = false;
  function openCase(id) {
    cur = CASES.find((c) => c.id === id);
    if (!cur) { location.hash = ""; return; }
    $("#view-index").hidden = true; $("#view-case").hidden = false;
    $("#c-title").textContent = cur.title;
    $("#c-meta").innerHTML = `Case ${cur.n} · ${esc(cur.theme)} · ${esc(cur.subtheme)} · <span class="tag level-${esc(cur.level)}">${esc(cur.level)}</span>`;
    $("#c-body").innerHTML = "";
    const saved = st.open[cur.id];
    if (saved) {
      run = saved;
      $("#c-body").insertAdjacentHTML("beforeend", `<div class="resume-note">Welcome back. You are continuing where you left off.
        <button class="link-btn" id="restart">Start this case again</button></div>`);
      for (let i = 0; i <= Math.min(run.step, cur.stages.length - 1); i++) showStage(i, false);
      if (run.step >= cur.stages.length) showTeaching(false);
      const last = document.getElementById(run.step >= cur.stages.length ? "teach" : "stage-" + run.step);
      if (last) last.scrollIntoView({ block: "start" });
    } else if (st.cases[cur.id] && st.cases[cur.id].done && !forceNew) {
      // review a finished case: your answers, the teaching points and every question's discussion; nothing is recorded
      const done = st.cases[cur.id];
      const answers = {};
      cur.stages.forEach((s, i) => {
        if (!s.q) return;
        answers[i] = done.answers && done.answers[i] !== undefined ? done.answers[i] : s.q.options.findIndex((o) => o.ok);
      });
      run = { step: cur.stages.length, answers, ms: {}, started: Date.now(), attempt: done.attempts || 1, review: true };
      $("#c-body").insertAdjacentHTML("beforeend", `<div class="resume-note">You completed this case${done.right !== undefined ? ` (${done.right}/${done.total})` : ""}. ${done.answers ? "Your answers" : "The treating team's answers"} are shown below, with the discussion under each question.
        <button class="link-btn" id="again">Try this case again</button></div>`);
      cur.stages.forEach((s, i) => showStage(i, false));
      showTeaching(false);
      window.scrollTo({ top: 0 });
    } else {
      const prev = st.cases[cur.id];
      run = { step: 0, answers: {}, ms: {}, started: Date.now(), attempt: (prev ? prev.attempts || 1 : 0) + 1 };
      st.open[cur.id] = run; save();
      T.event(MOD, "case_start", { caseId: cur.id, attempt: run.attempt });
      showStage(0, true);
      window.scrollTo({ top: 0 });
    }
    forceNew = false;
    stageStart = Date.now();
    renderSteps(); updateNext();
  }
  function restart() {
    delete st.open[cur.id]; save();
    T.event(MOD, "case_restart", { caseId: cur.id });
    forceNew = true;
    openCase(cur.id);
  }
  function renderSteps() {
    const n = cur.stages.length;
    $("#c-steps").innerHTML = cur.stages.map((s, i) => `<span class="${i === run.step ? "on" : i < run.step ? "past" : ""}">${i + 1}. ${esc(s.h)}</span>`).join("") +
      `<span class="${run.step >= n ? "on" : ""}">Teaching points</span>`;
  }
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function markAnswered(box, q, k) {
    box.querySelectorAll(".opt").forEach((el) => {
      el.disabled = true;
      const j = +el.dataset.k, o = q.options[j];
      if (o.ok) el.classList.add("right");
      if (j === k && !o.ok) el.classList.add("wrong");
      if (o.ok || j === k) el.insertAdjacentHTML("beforeend", `<span class="fb">${o.ok ? "✓ " : "✗ "}${esc(o.fb)}</span>`);
    });
    if (q.explain) box.insertAdjacentHTML("beforeend", `<div class="explain">${esc(q.explain)}</div>`);
    addDiscussion(box, +box.dataset.i);
  }

  // ---------- moderated discussion (shown only after answering) ----------
  let commentCache = {};
  function getComments(caseId) {
    if (!commentCache[caseId]) commentCache[caseId] = T.fetchComments(MOD, caseId).catch(() => []);
    return commentCache[caseId];
  }
  function addDiscussion(box, i) {
    if (!T.configured) return;
    const stage = i + 1, caseId = cur.id;
    const d = document.createElement("details");
    d.className = "discuss";
    d.innerHTML = `<summary>Discussion <span class="dcount"></span></summary>
      <div class="dlist"><p class="muted">Loading…</p></div>
      <form class="dform">
        <p class="dnote">Disagree, or have a point to add? Comments appear after the moderator approves them. Do not include patient details or anything that identifies you or anyone else. No links.</p>
        <input class="dnick" maxlength="30" placeholder="Nickname (optional)" aria-label="Nickname (optional)">
        <textarea class="dtext" maxlength="1500" rows="3" placeholder="Your comment on this question" aria-label="Your comment"></textarea>
        <div class="drow"><button class="btn small" type="submit">Send for approval</button><span class="dmsg muted"></span></div>
      </form>`;
    box.appendChild(d);
    getComments(caseId).then((all) => {
      const list = all.filter((c) => Number(c.stage) === stage);
      d.querySelector(".dcount").textContent = list.length ? `(${list.length})` : "";
      const el = d.querySelector(".dlist");
      el.innerHTML = list.length ? "" : `<p class="muted">No comments yet.</p>`;
      list.forEach((c) => {
        const div = document.createElement("div"); div.className = "dcomment";
        const meta = document.createElement("div"); meta.className = "dmeta"; meta.textContent = `${c.nickname} · ${c.date}`;
        const txt = document.createElement("p"); txt.textContent = c.text;
        div.append(meta, txt);
        if (c.reply) {
          const r = document.createElement("div"); r.className = "dreply";
          const rm = document.createElement("div"); rm.className = "dmeta"; rm.textContent = "Moderator · Dr G Narenthiran";
          const rt = document.createElement("p"); rt.textContent = c.reply;
          r.append(rm, rt); div.appendChild(r);
        }
        el.appendChild(div);
      });
    });
    d.querySelector(".dform").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = e.currentTarget, msg = f.querySelector(".dmsg");
      const text = f.querySelector(".dtext").value.trim(), nick = f.querySelector(".dnick").value.trim();
      if (text.length < 5) { msg.textContent = "Please write a little more."; return; }
      if (/https?:|www\./i.test(text + " " + nick)) { msg.textContent = "Please remove links."; return; }
      T.postComment(MOD, caseId, stage, nick, text);
      f.querySelector(".dtext").value = "";
      msg.textContent = "Thank you. Your comment will appear here once the moderator has approved it.";
    });
  }
  function showStage(i, scroll) {
    const s = cur.stages[i];
    const qHtml = s.q ? `<div class="qbox" data-i="${i}"><div class="prompt">${esc(s.q.prompt)}</div>` +
      shuffle(s.q.options.map((o, k) => k)).map((k) => `<button class="opt" data-k="${k}">${esc(s.q.options[k].t)}</button>`).join("") + `</div>` : "";
    $("#c-body").insertAdjacentHTML("beforeend",
      `<div class="stage" id="stage-${i}"><h3>${esc(s.h)} ${s.src === "paper" ? '<span class="tag paper">from the report</span>' : '<span class="tag">added</span>'}</h3><p>${esc(s.text)}</p>${qHtml}</div>`);
    if (s.q && run.answers[i] !== undefined) markAnswered(document.querySelector(`#stage-${i} .qbox`), s.q, run.answers[i]);
    if (scroll) document.getElementById("stage-" + i).scrollIntoView({ behavior: "smooth", block: "start" });
  }
  $("#c-body").addEventListener("click", (e) => {
    if (e.target.id === "restart") { restart(); return; }
    if (e.target.id === "again") { forceNew = true; openCase(cur.id); return; }
    const b = e.target.closest(".opt"); if (!b) return;
    const box = b.closest(".qbox"), i = +box.dataset.i;
    if (run.answers[i] !== undefined) return;
    const q = cur.stages[i].q, k = +b.dataset.k;
    run.answers[i] = k;
    const ms = Date.now() - stageStart;
    run.ms[i] = (run.ms[i] || 0) + ms;
    save();
    T.event(MOD, "answer", { caseId: cur.id, attempt: run.attempt, stage: i + 1, option: String.fromCharCode(65 + k), correct: !!q.options[k].ok, ms: run.ms[i] });
    markAnswered(box, q, k);
    updateNext();
  });
  function updateNext() {
    const n = cur.stages.length, s = cur.stages[run.step];
    const needAnswer = s && s.q && run.answers[run.step] === undefined;
    $("#next").disabled = !!needAnswer;
    $("#next").textContent = run.step < n - 1 ? "Continue →" : run.step === n - 1 ? "Teaching points →" : "Back to all cases";
  }
  $("#next").addEventListener("click", () => {
    const n = cur.stages.length;
    if (run.step <= n - 1) {
      const s = cur.stages[run.step];
      if (!s.q) run.ms[run.step] = (run.ms[run.step] || 0) + (Date.now() - stageStart);
      stageStart = Date.now();
    }
    if (run.step < n - 1) { run.step++; save(); renderSteps(); showStage(run.step, true); updateNext(); }
    else if (run.step === n - 1) { run.step++; renderSteps(); showTeaching(true); updateNext(); }
    else { location.hash = ""; }
  });
  function showTeaching(fresh) {
    const done = st.cases[cur.id];
    const total = nQ(cur), right = run.review && done && done.right !== undefined ? done.right : rightOf(cur, run.answers);
    if (fresh) {
      const durationS = Math.round((Date.now() - run.started) / 1000);
      const prev = st.cases[cur.id] || {};
      st.cases[cur.id] = { done: true, right, total, when: Date.now(), attempts: run.attempt, firstRight: prev.firstRight ?? right, answers: Object.assign({}, run.answers) };
      delete st.open[cur.id]; save();
      T.event(MOD, "case_complete", { caseId: cur.id, attempt: run.attempt, right, total, durationS });
    }
    const s = cur.source, fbUrl = T.formUrl(MOD);
    $("#c-body").insertAdjacentHTML("beforeend", `<div class="teach" id="teach">
      <h3>Teaching points</h3>
      <p class="score">You chose the team's answer in ${right} of ${total} decisions.</p>
      <ul>${cur.teaching.map((t) => `<li class="${/^Added:/.test(t) ? "added" : ""}">${esc(t)}</li>`).join("")}</ul>
      <p class="cite"><strong>Source:</strong> ${esc(s.authors)} ${esc(s.title)}. <em>${esc(s.journal)}</em> ${esc(s.year)}.
      <a href="https://doi.org/${encodeURI(s.doi)}" target="_blank" rel="noopener">doi:${esc(s.doi)}</a> ·
      <a href="https://pmc.ncbi.nlm.nih.gov/articles/${esc(s.pmcid)}/" target="_blank" rel="noopener">Free full text (PubMed Central)</a></p>
      <p class="cite">${esc(cur.status)}. Spotted an error? <a href="mailto:g.narenthiran@gmail.com?subject=${encodeURIComponent(LABEL + " case " + cur.n + ": " + cur.title)}">Tell us</a>.
      ${fbUrl ? ` · <a href="${esc(fbUrl)}" target="_blank" rel="noopener">Give feedback on these cases</a>` : ""}</p>
    </div>`);
    if (fresh) document.getElementById("teach").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  $("#back").addEventListener("click", () => { location.hash = ""; });

  // ---------- routing ----------
  function route() {
    const id = location.hash.slice(1).replace(/^case=/, "");
    if (id && CASES.some((c) => c.id === id)) openCase(id);
    else { $("#view-case").hidden = true; $("#view-index").hidden = false; renderIndex(); }
  }
  window.addEventListener("hashchange", route);
  route();
})();
