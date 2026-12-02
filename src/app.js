/* Diritto Pubblico – app di ripasso. Tutto gira nel browser; i progressi restano sul dispositivo
   (localStorage) e, se l'app è aperta come artifact di Claude, vengono sincronizzati nel tuo spazio privato. */
(function () {
"use strict";

const CH = window.CH.slice().sort((a, b) => a.id - b.id);
const EXAM = window.EXAM;
const NUMBERS = window.NUMBERS;
const PLAN = window.PLAN;
const GEN = window.GEN;
const EXAM_DAY = "2026-12-15";
const DAY = 864e5;
const MIN = 6e4;

const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const chById = (id) => CH.find((c) => c.id === +id);
const exById = (n) => EXAM.find((e) => e.n === +n);
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const todayKey = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const daysTo = (iso) => Math.round((new Date(iso + "T00:00:00") - new Date(todayKey() + "T00:00:00")) / DAY);
const fmtDay = (iso) => new Date(iso + "T12:00:00").toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long" });
const exTitle = (n) => (GEN.answers[n] ? GEN.answers[n].title : "Domanda " + n);
const stripHtml = (h) => { const d = document.createElement("div"); d.innerHTML = h; return d.textContent.replace(/\s+/g, " ").trim(); };

/* ------------------------------------------------------------------ carte */
const CARDS = {};
CH.forEach((ch) => {
  ch.mcq.forEach((m, i) => { CARDS["m" + ch.id + "." + i] = { id: "m" + ch.id + "." + i, type: "mcq", ch: ch.id, q: m[0], o: m[1], e: m[2], ex: m[3] || null }; });
  ch.open.forEach((o, i) => { if (!o[2]) CARDS["o" + ch.id + "." + i] = { id: "o" + ch.id + "." + i, type: "open", ch: ch.id, q: o[0], a: o[1] }; });
});
EXAM.forEach((e) => {
  CARDS["e" + e.n] = { id: "e" + e.n, type: "exam", n: e.n, ch: e.ch[0], ex: e.n };
  e.mcq.forEach((m, i) => { CARDS["x" + e.n + "." + i] = { id: "x" + e.n + "." + i, type: "mcq", ch: e.ch[0], q: m[0], o: m[1], e: m[2], ex: e.n }; });
});
NUMBERS.forEach((n, i) => { CARDS["n" + i] = { id: "n" + i, type: "num", q: n[0], a: n[1] }; });
const isExamRelated = (id) => !!CARDS[id].ex;
const chapterMcq = (chId) => Object.values(CARDS).filter((c) => c.type === "mcq" && (c.ch === chId || (c.id[0] === "x" && exById(c.ex).ch.includes(chId)))).map((c) => c.id);

/* ------------------------------------------------------------------ stato */
const LS = "dp-ripasso-v1";
let S = null;
let mem = null;
function blank() { return { v: 1, cards: {}, plan: {}, read: {}, sims: [], log: {}, t: 0 }; }
function loadLocal() {
  try { const r = localStorage.getItem(LS); if (r) return JSON.parse(r); } catch (e) { if (mem) return JSON.parse(mem); }
  return null;
}
function saveLocal() {
  const s = JSON.stringify(S);
  try { localStorage.setItem(LS, s); } catch (e) { mem = s; }
}
function save() { S.t = Date.now(); saveLocal(); remotePush(); }
S = Object.assign(blank(), loadLocal() || {});

function logAnswer(ok) {
  const k = todayKey();
  const l = S.log[k] || (S.log[k] = { n: 0, ok: 0 });
  l.n++; if (ok) l.ok++;
}

// Ripetizione dilazionata: chi sbaglia torna presto, chi indovina torna sempre più tardi.
const INTERVAL = [0, 1, 2, 3, 5, 8]; // giorni per box 1..5
function grade(id, r) { // r: 'ok' | 'part' | 'wrong'
  const now = Date.now();
  const c = S.cards[id] || (S.cards[id] = { b: 0, due: 0, c: 0, w: 0, s: 0, last: "" });
  c.seen = now;
  if (r === "wrong") { c.w++; c.s = 0; c.b = 1; c.due = now + 10 * MIN; c.last = "w"; }
  else if (r === "part") { c.s = 0; c.b = Math.max(1, Math.min(c.b, 2)); c.due = now + 8 * 3600e3; c.last = "p"; }
  else {
    c.c++; c.s++; c.b = Math.min(5, c.b + 1); c.last = "o";
    let days = INTERVAL[c.b];
    if (c.w > 0) days = Math.max(1, Math.round(days * 0.6)); // le domande sbagliate in passato tornano più spesso
    if (isExamRelated(id)) days = Math.max(1, Math.round(days * 0.8)); // e anche quelle d'esame
    const left = daysTo(EXAM_DAY);
    if (left > 1) days = Math.min(days, Math.max(1, left - 1)); // tutto torna almeno una volta prima dell'esame
    c.due = now + days * DAY - 2 * 3600e3;
  }
  logAnswer(r === "ok");
  save();
}
function status(id) {
  const c = S.cards[id];
  if (!c || !c.seen) return "new";
  if (c.last === "w") return "red";
  if (c.s >= 2 && c.b >= 3) return "green";
  return "orange";
}
const isError = (id) => { const c = S.cards[id]; return c && c.w > 0 && c.s < 3; };
const errorIds = () => Object.keys(CARDS).filter(isError).sort((a, b) => priority(b) - priority(a));
const dueIds = () => { const now = Date.now(); return Object.keys(CARDS).filter((id) => S.cards[id] && S.cards[id].seen && S.cards[id].due <= now); };
function priority(id) {
  const c = S.cards[id] || { w: 0, due: Date.now() };
  return (c.w || 0) * 2 + (c.last === "w" ? 4 : 0) + (CARDS[id].type === "exam" ? 4 : 0) + (isExamRelated(id) ? 2 : 0) + Math.min(5, Math.max(0, (Date.now() - c.due) / DAY));
}

/* ------------------------------------------------------------------ piano */
function planDayIndex() { const t = todayKey(); let idx = PLAN.findIndex((d) => d.d === t); if (idx < 0) idx = t < PLAN[0].d ? 0 : PLAN.length - 1; return idx; }
const taskDone = (d, i) => !!S.plan[d + ":" + i];
function dayProgress(day) { const n = day.tasks.length; const k = day.tasks.filter((_, i) => taskDone(day.d, i)).length; return [k, n]; }

/* ------------------------------------------------------------------ remoto (artifact Claude) */
let remote = { ref: null, busy: false, again: false, timer: null, ok: false, sample: null };
async function initRemote() {
  const C = window.claude;
  if (!C || typeof C.use !== "function" || remote.started) return;
  remote.started = true;
  try {
    C.use("sample").then((s) => { remote.sample = s || null; }).catch(() => {});
    const [user, db] = await Promise.all([C.use("user"), C.use("db")]);
    if (!user || !db) return;
    const uid = await user.id();
    if (!uid) return;
    remote.ref = db.doc("data/users/" + uid + "/progress");
    const snap = await remote.ref.get();
    if (snap.exists) {
      const d = snap.data();
      const r = d && d.state ? JSON.parse(d.state) : null;
      if (r && (r.t || 0) > (S.t || 0)) { S = Object.assign(blank(), r); saveLocal(); render(); toast("Progressi sincronizzati ☁️"); }
      else if ((S.t || 0) > ((r && r.t) || 0)) remotePush(true);
    } else if (S.t) remotePush(true);
    remote.ok = true;
  } catch (e) { /* niente sync: si continua in locale */ }
}
function remotePush(now) {
  if (!remote.ref) return;
  clearTimeout(remote.timer);
  remote.timer = setTimeout(doPush, now ? 0 : 2500);
}
async function doPush() {
  if (remote.busy) { remote.again = true; return; }
  remote.busy = true;
  try { await remote.ref.set({ state: JSON.stringify(S), t: S.t }); } catch (e) { /* riprova al prossimo cambiamento */ }
  remote.busy = false;
  if (remote.again) { remote.again = false; doPush(); }
}

/* ------------------------------------------------------------------ UI helpers */
function toast(msg) { const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2200); }
function setTop(title, back) {
  const left = daysTo(EXAM_DAY);
  const cd = left > 0 ? `📅 −${left} ${left === 1 ? "giorno" : "giorni"}` : left === 0 ? "🍀 Oggi l'esame!" : "";
  $("#top").innerHTML = `<div class="wrap">${back ? `<button class="back" data-back>‹</button>` : ""}<div class="ttl">${esc(title)}</div><div class="cd">${cd}</div></div>`;
}
function setTab(name) { $$(".tabs a").forEach((a) => a.classList.toggle("on", a.dataset.tab === name)); }
function speak(text) {
  if (!("speechSynthesis" in window)) { toast("Sintesi vocale non disponibile"); return; }
  const ss = window.speechSynthesis;
  if (ss.speaking) { ss.cancel(); return; }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "it-IT"; u.rate = 1.0;
  const v = ss.getVoices().find((v) => /^it/i.test(v.lang));
  if (v) u.voice = v;
  ss.speak(u);
}
function statusPill(st) {
  return { new: '<span class="pill gray">da studiare</span>', red: '<span class="pill red">sbagliata</span>', orange: '<span class="pill orange">in corso</span>', green: '<span class="pill green">padroneggiata</span>' }[st];
}
function examStats() { const c = { new: 0, red: 0, orange: 0, green: 0 }; EXAM.forEach((e) => c[status("e" + e.n)]++); return c; }
function chapterProgress(chId) {
  const ids = chapterMcq(chId);
  const g = ids.filter((id) => S.cards[id] && S.cards[id].c > 0 && S.cards[id].last !== "w").length;
  return ids.length ? Math.round((g / ids.length) * 100) : 0;
}
function examGrid(nums) {
  return `<div class="eg">${(nums || EXAM.map((e) => e.n)).map((n) => `<a href="#q/${n}" class="${status("e" + n)}" title="${esc(exTitle(n))}">${n}</a>`).join("")}</div>
  <div class="legend"><span><i style="background:var(--line)"></i>da studiare</span><span><i style="background:var(--bad)"></i>sbagliata</span><span><i style="background:var(--warn)"></i>in corso</span><span><i style="background:var(--ok)"></i>padroneggiata</span></div>`;
}

/* ------------------------------------------------------------------ azioni del piano */
function actionHref(a) {
  if (!a) return "";
  const [k, v] = a.split(":");
  if (k === "read") return "#ch/" + v + "/scheda";
  if (k === "map") return v === "all" ? "#maps" : "#ch/" + v + "/mappa";
  if (k === "quiz") return "#go/quiz/" + v;
  if (k === "exam") return v === "all" ? "#go/exam/all" : "#study/" + v;
  if (k === "review") return "#review";
  if (k === "daily") return "#go/daily";
  if (k === "sim") return "#sim";
  if (k === "numbers") return "#go/numbers";
  if (k === "updates") return "#updates";
  return "";
}
function taskRow(day, t, i) {
  const done = taskDone(day.d, i);
  const href = actionHref(t[1]);
  return `<div class="task ${done ? "done" : ""}"><input type="checkbox" class="chk" data-task="${day.d}:${i}" ${done ? "checked" : ""} aria-label="fatto">
    <div class="grow tx">${esc(t[0])}</div>${href ? `<a class="btn sm sec" href="${href}">Vai</a>` : ""}</div>`;
}

/* ------------------------------------------------------------------ pagine */
const TIPS = [
  "All'orale parti sempre da: <b>definizione → articolo della Costituzione → contenuto → giurisprudenza → collegamenti</b>.",
  "Leggere non basta: <b>prova a rispondere a voce prima</b> di guardare la risposta (richiamo attivo). Ricorderai il doppio.",
  "Le domande sbagliate tornano dopo 10 minuti, poi il giorno dopo: <b>non saltare il ripasso errori</b>.",
  "Cita gli <b>aggiornamenti</b> (400/200 parlamentari, CSM di 33 membri, l. 165/2017): fanno un'ottima impressione.",
  "Ripeti la <b>risposta lampo</b> ad alta voce in 30 secondi: è l'inizio perfetto per ogni domanda d'esame.",
  "Fai pause di 5 minuti ogni 25 di studio (tecnica del pomodoro): la memoria si consolida nelle pause.",
  "Dormire bene la notte prima dell'esame vale più di un'ora di ripasso in più."
];

function pageHome() {
  setTop("Diritto Pubblico", false); setTab("home");
  const left = daysTo(EXAM_DAY);
  const di = planDayIndex();
  const day = PLAN[di];
  const [k, n] = dayProgress(day);
  const es = examStats();
  const due = dueIds().length, errs = errorIds().length;
  const late = PLAN.slice(0, di).filter((d) => d.d < todayKey() && dayProgress(d)[0] < d.tasks.length);
  const lg = S.log[todayKey()] || { n: 0, ok: 0 };
  const tip = TIPS[new Date().getDate() % TIPS.length];
  return `
  <div class="card hero"><div class="row"><div class="grow">
    <div class="muted small">Esame di Diritto Pubblico · 15 dicembre</div>
    <div class="num">${left > 0 ? left : left === 0 ? "Oggi!" : "✓"}</div>
    <div>${left > 0 ? (left === 1 ? "giorno all'esame" : "giorni all'esame") : left === 0 ? "In bocca al lupo! 🍀" : "Esame passato"}</div></div>
    <div style="text-align:right"><div class="num" style="font-size:2.2rem">${es.green}/40</div><div class="small">domande d'esame padroneggiate</div>
    <div class="small muted">Oggi: ${lg.n} risposte, ${lg.n ? Math.round((lg.ok / lg.n) * 100) : 0}% giuste</div></div></div></div>

  ${installHint()}
  <div class="grid2" style="margin-bottom:16px">
    <button class="big hl" data-go="#go/daily"><span class="e">🧠</span><b>Ripasso intelligente</b><span class="small muted">${due ? due + " carte da ripassare oggi" : "Mix di nuove carte e domande d'esame"}</span></button>
    <button class="big" data-go="#review"><span class="e">🎯</span><b>Ripassa gli errori</b><span class="small muted">${errs ? errs + " domande da consolidare" : "Nessun errore aperto 👏"}</span></button>
    <button class="big" data-go="#sim"><span class="e">🎓</span><b>Simulazione d'esame</b><span class="small muted">3 domande orali + 10 quiz, voto stimato</span></button>
    <button class="big" data-go="#go/numbers"><span class="e">🔢</span><b>Numeri chiave</b><span class="small muted">Maggioranze, termini, date da sapere</span></button>
  </div>

  <div class="card day today"><div class="row"><div class="grow"><div class="small muted">${esc(fmtDay(day.d))}${day.d !== todayKey() ? " (prossimo giorno del piano)" : ""}</div>
    <h2 style="margin:2px 0 6px">${esc(day.title)}</h2></div><span class="pill">${k}/${n}</span></div>
    <div class="bar" style="margin-bottom:6px"><i style="width:${(k / n) * 100}%"></i></div>
    ${day.tasks.map((t, i) => taskRow(day, t, i)).join("")}
  </div>
  ${late.length ? `<div class="card"><h3>⏰ Da recuperare</h3><div class="small muted">Le domande e i quiz di questi giorni che non hai ancora fatto entrano da soli nel 🧠 Ripasso intelligente.</div>${late.map((d) => `<div class="small muted" style="margin-top:8px">${esc(fmtDay(d.d))} – ${esc(d.title)}</div>${d.tasks.map((t, i) => taskDone(d.d, i) ? "" : taskRow(d, t, i)).join("")}`).join("")}</div>` : ""}

  <div class="card"><div class="row"><h3 class="grow">Le 40 domande d'esame</h3><a class="btn sm sec" href="#exam">Apri</a></div>${examGrid()}</div>
  <div class="card tight small">💡 ${tip}</div>
  <div class="card"><div class="row"><h3 class="grow">Avanzamento capitoli</h3><a class="btn sm sec" href="#chapters">Tutti</a></div>
    ${CH.map((c) => { const p = chapterProgress(c.id); return `<a href="#ch/${c.id}/scheda" class="row" style="color:var(--ink);padding:6px 0"><span style="min-width:150px" class="small">${c.id}. ${esc(c.short)}</span><div class="bar grow"><i style="width:${p}%"></i></div><span class="small muted" style="min-width:40px;text-align:right">${p}%</span></a>`; }).join("")}
  </div>`;
}

const isStandalone = () => window.navigator.standalone === true || (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches);
function installHint() {
  if (isStandalone() || S.hideInstall || location.protocol === "file:" || window.top !== window) return "";
  return `<div class="card tight"><div class="row"><span style="font-size:1.6rem">📲</span><div class="grow small"><b>Installa l'app sull'iPad:</b> in Safari tocca <b>Condividi</b> (il quadrato con la freccia in alto) → <b>Aggiungi alla schermata Home</b>. Si aprirà a tutto schermo e funzionerà anche senza internet.</div><button class="btn sm ghost" data-hideinstall>OK</button></div></div>`;
}

function pagePlan() {
  setTop("Piano di studio", false); setTab("plan");
  const t = todayKey();
  return `<p class="muted">Una checklist per ogni giorno fino all'esame. Le attività con ⭐ riguardano le domande d'esame: sono la priorità assoluta. Spunta ciò che hai fatto; quello che resta indietro compare in “Da recuperare”.</p>` +
    PLAN.map((d) => {
      const [k, n] = dayProgress(d);
      const cls = d.d === t ? "today" : d.d < t ? (k < n ? "past incomplete" : "complete") : k === n ? "complete" : "";
      return `<div class="card day ${cls}"><details ${d.d === t || (d.d < t && k < n) ? "open" : ""} style="border:0;padding:0;margin:0">
        <summary><span class="small muted">${esc(fmtDay(d.d))}</span> · ${esc(d.title)} <span class="pill ${k === n ? "green" : ""}" style="float:right">${k}/${n}</span></summary>
        ${d.tasks.map((x, i) => taskRow(d, x, i)).join("")}</details></div>`;
    }).join("");
}

function pageChapters() {
  setTop("Capitoli", false); setTab("chapters");
  return `<div class="card"><div class="chlist">${CH.map((c) => {
    const p = chapterProgress(c.id);
    return `<a href="#ch/${c.id}/scheda"><span class="chnum">${c.id}</span><span class="grow"><b>${esc(c.title)}</b><br><span class="small muted">${c.exam.length ? "⭐ domande d'esame: " + c.exam.join(", ") : ""}</span>
      <div class="bar" style="margin-top:6px"><i style="width:${p}%"></i></div></span>${S.read[c.id] ? '<span class="pill green">letto</span>' : ""}</a>`;
  }).join("")}</div></div>
  <div class="grid2"><button class="big" data-go="#maps"><span class="e">🗺️</span><b>Tutte le mappe concettuali</b></button>
  <button class="big" data-go="#updates"><span class="e">🆕</span><b>Aggiornamenti: dispense vs oggi</b></button></div>`;
}

function renderMap(m, idx) {
  const colors = ["var(--c1)", "var(--c2)", "var(--c3)", "var(--c4)", "var(--c5)", "var(--c6)"];
  return `<div class="map"><div class="root">${esc(m[0])}</div><div class="stem"></div><div class="branches">${m[1].map((b, i) => `<div class="br"><div class="bh" style="background:${colors[(i + (idx || 0)) % colors.length]}">${esc(b[0])}</div><ul>${b[1].map((l) => `<li>${esc(l)}</li>`).join("")}</ul></div>`).join("")}</div></div>`;
}

function pageChapter(id, tab) {
  const c = chById(id);
  if (!c) return pageChapters();
  tab = tab || "scheda";
  setTop(c.id + ". " + c.short, true); setTab("chapters");
  const tabs = [["scheda", "Scheda"], ["mappa", "Mappa"], ["riassunto", "Riassunto"], ["esame", "⭐ Domande d'esame"], ["quiz", "Quiz"]];
  let body = "";
  if (tab === "scheda") {
    body = `<div class="card"><h2>${esc(c.title)}</h2><p class="muted small">I punti essenziali del capitolo. Leggili, poi chiudi gli occhi e prova a ripeterli.</p><ul class="key">${c.key.map((k) => `<li>${k}</li>`).join("")}</ul>
      <div class="row"><button class="btn sec" data-speak-key="${c.id}">🔊 Ascolta</button><a class="btn" href="#ch/${c.id}/mappa">Vai alla mappa →</a></div></div>`;
  } else if (tab === "mappa") {
    body = `<div class="card">${renderMap(c.map, c.id)}</div><p class="small muted center">Prova a ridisegnarla a memoria su un foglio: è uno dei modi migliori per fissarla.</p>`;
  } else if (tab === "riassunto") {
    body = `<div class="card prose">${GEN.riassunto[c.id] || "<p>Riassunto non disponibile.</p>"}</div>
      <button class="btn block ${S.read[c.id] ? "sec" : ""}" data-read="${c.id}">${S.read[c.id] ? "✓ Capitolo letto" : "Segna come letto"}</button>`;
  } else if (tab === "esame") {
    body = c.exam.length ? `<p class="muted">Domande d'esame collegate a questo capitolo: sono quelle che chiedono di più. Studiale e poi mettiti alla prova.</p>
      <div class="card"><div class="qlist">${c.exam.map((n) => `<a href="#q/${n}"><span class="qn ${status("e" + n)}">${n}</span><span class="grow">${esc(exTitle(n))}</span>${statusPill(status("e" + n))}</a>`).join("")}</div></div>
      <div class="grid2"><a class="btn" href="#study/${c.exam.join(",")}">📖 Studia le risposte</a><a class="btn sec" href="#go/exam/${c.exam.join(",")}">🃏 Flashcard</a></div>` : `<p class="muted">Nessuna domanda d'esame collegata direttamente.</p>`;
    const extra = c.open.filter((o) => !o[2]);
    if (extra.length) body += `<h3 style="margin-top:20px">Altre domande aperte</h3>${extra.map((o) => `<details><summary>${esc(o[0])}</summary><p>${esc(o[1])}</p></details>`).join("")}`;
  } else if (tab === "quiz") {
    const ids = chapterMcq(c.id);
    const wrong = ids.filter(isError).length;
    body = `<div class="card center"><div class="e" style="font-size:2.5rem">📝</div><h2>Quiz del capitolo ${c.id}</h2>
      <p class="muted">${ids.length} domande a risposta multipla (${ids.filter(isExamRelated).length} legate alle domande d'esame ⭐). Le domande sbagliate tornano alla fine del quiz e nei giorni successivi.</p>
      <p>Completamento: <b>${chapterProgress(c.id)}%</b>${wrong ? ` · <span class="pill red">${wrong} da consolidare</span>` : ""}</p>
      <div class="grid2"><a class="btn" href="#go/quiz/${c.id}">Inizia il quiz</a>${wrong ? `<a class="btn bad" href="#go/quizerr/${c.id}">Solo gli errori</a>` : ""}</div></div>`;
  }
  return `<div class="seg">${tabs.map(([k, l]) => `<button class="${k === tab ? "on" : ""}" data-go="#ch/${c.id}/${k}">${l}</button>`).join("")}</div>${body}`;
}

function pageMaps() {
  setTop("Mappe concettuali", true); setTab("chapters");
  return CH.map((c) => `<div class="card"><h3><a href="#ch/${c.id}/mappa">${c.id}. ${esc(c.title)}</a></h3>${renderMap(c.map, c.id)}</div>`).join("");
}

function pageUpdates() {
  setTop("Aggiornamenti", true); setTab("chapters");
  return `<div class="card prose"><p>Le dispense non sono tutte aggiornate. All'esame conviene conoscere <b>sia</b> la versione delle dispense <b>sia</b> quella attuale: dire “secondo le dispense… ma oggi…” fa un'ottima impressione.</p>${GEN.updatesTable}</div>`;
}

function pageExamList(filter) {
  setTop("Le 40 domande d'esame", false); setTab("exam");
  filter = filter || "tutte";
  const es = examStats();
  const fl = [["tutte", "Tutte"], ["red", "Sbagliate (" + es.red + ")"], ["orange", "In corso (" + es.orange + ")"], ["new", "Da studiare (" + es.new + ")"], ["green", "Padroneggiate (" + es.green + ")"]];
  const list = EXAM.filter((e) => filter === "tutte" || status("e" + e.n) === filter);
  return `<div class="card"><p style="margin-top:0">Queste sono le domande che <b>chiedono di più all'esame</b> (file “domande 1” e “domande 2”). Obiettivo: tutte verdi entro il 14 dicembre.</p>${examGrid()}
    <div class="grid2" style="margin-top:14px"><a class="btn" href="#go/exam/weak">🃏 Flashcard (prima le più deboli)</a><a class="btn sec" href="#study/all">📖 Studia tutte le risposte</a></div></div>
    <div class="seg">${fl.map(([k, l]) => `<button class="${k === filter ? "on" : ""}" data-go="#exam/${k}">${l}</button>`).join("")}</div>
    <div class="card"><div class="qlist">${list.map((e) => `<a href="#q/${e.n}"><span class="qn ${status("e" + e.n)}">${e.n}</span><span class="grow">${esc(exTitle(e.n))}<br><span class="small muted">Cap. ${e.ch.join(", ")}</span></span>${statusPill(status("e" + e.n))}</a>`).join("") || '<p class="muted">Nessuna domanda in questo gruppo.</p>'}</div></div>`;
}

function examBlock(e, opts) {
  opts = opts || {};
  const a = GEN.answers[e.n];
  return `<div class="pitch"><div class="row"><b class="grow">⚡ Risposta lampo (30 secondi)</b><button class="btn sm ghost" data-speak-pitch="${e.n}">🔊</button></div>${esc(e.pitch)}</div>
    <div class="mnemo">🧩 <b>Trucco per ricordare:</b> ${esc(e.mnemo)}</div>
    ${opts.noKeys ? "" : `<h3>Cosa devi dire (parole chiave)</h3><ul class="keys">${e.keys.map((k) => `<li>${esc(k)}</li>`).join("")}</ul>`}
    <details ${opts.open ? "open" : ""}><summary>Risposta completa</summary><div class="prose">${a ? a.html : ""}</div>
    <button class="btn sm ghost" data-speak-full="${e.n}" style="margin-bottom:12px">🔊 Ascolta la risposta completa</button></details>`;
}

function pageQuestion(n) {
  const e = exById(n);
  if (!e) return pageExamList();
  setTop("Domanda " + n, true); setTab("exam");
  const c = S.cards["e" + n];
  const rel = Object.values(CARDS).filter((x) => x.type === "mcq" && x.ex === e.n).map((x) => x.id);
  return `<div class="card"><div class="row"><span class="pill star">⭐ Domanda d'esame n. ${n}</span>${statusPill(status("e" + n))}${c && c.w ? `<span class="pill red">sbagliata ${c.w} ${c.w === 1 ? "volta" : "volte"}</span>` : ""}</div>
    <h1 style="margin-top:12px">${esc(exTitle(n))}</h1>
    <p class="small muted">Capitoli: ${e.ch.map((x) => `<a href="#ch/${x}/scheda">${x}. ${esc(chById(x).short)}</a>`).join(" · ")}</p>
    <div class="grid2"><a class="btn" href="#go/one/e${n}">🎤 Interrogami su questa</a>${rel.length ? `<a class="btn sec" href="#go/rel/${n}">📝 Quiz collegati (${rel.length})</a>` : ""}</div></div>
    <div class="card">${examBlock(e, { open: true })}</div>
    <div class="row">${n > 1 ? `<a class="btn ghost" href="#q/${n - 1}">‹ ${n - 1}</a>` : ""}<span class="grow"></span>${n < 40 ? `<a class="btn ghost" href="#q/${n + 1}">${n + 1} ›</a>` : ""}</div>`;
}

function pageStudy(list) {
  const nums = list === "all" ? EXAM.map((e) => e.n) : list.split(",").map(Number).filter(exById);
  setTop("Studia: " + (list === "all" ? "tutte le 40" : "domande " + nums.join(", ")), true); setTab("exam");
  return `<p class="muted">Leggi con attenzione ogni risposta, ripeti a voce la risposta lampo e le parole chiave. Quando hai finito, mettiti alla prova con le flashcard: è lì che si memorizza davvero.</p>
    ${nums.map((n) => { const e = exById(n); return `<div class="card"><div class="row"><span class="qn ${status("e" + n)}">${n}</span><h2 class="grow" style="margin:0">${esc(exTitle(n))}</h2></div>${examBlock(e, { open: list !== "all" })}</div>`; }).join("")}
    <a class="btn block" href="#go/exam/${list === "all" ? "all" : nums.join(",")}">🃏 Ora mettiti alla prova (flashcard)</a>`;
}

function pageReview() {
  setTop("Ripasso errori", false); setTab("review");
  const errs = errorIds();
  const due = dueIds();
  const byType = (t) => errs.filter((id) => CARDS[id].type === t);
  const label = (id) => { const c = CARDS[id]; return c.type === "exam" ? "⭐ " + c.n + ". " + exTitle(c.n) : c.q; };
  return `<div class="card"><p style="margin-top:0">Qui finiscono tutte le domande che hai sbagliato. Restano qui finché non le indovini <b>3 volte di fila</b>: così ti entrano in testa. Le domande d'esame hanno la precedenza.</p>
    <div class="grid2"><a class="btn bad ${errs.length ? "" : "disabled"}" href="#go/errors">🎯 Ripassa gli errori (${errs.length})</a><a class="btn" href="#go/daily">🧠 Ripasso intelligente (${due.length} in scadenza)</a></div></div>
    ${errs.length ? `<div class="card"><h3>Domande da consolidare</h3><div class="qlist">${errs.slice(0, 80).map((id) => { const c = S.cards[id]; return `<a href="${CARDS[id].type === "exam" ? "#q/" + CARDS[id].n : "#go/one/" + id}"><span class="qn ${status(id)}">${c.w}×</span><span class="grow small">${esc(label(id))}</span><span class="small muted">${c.s}/3 ✓</span></a>`; }).join("")}</div>
      <p class="small muted">Domande d'esame: ${byType("exam").length} · quiz: ${byType("mcq").length} · numeri: ${byType("num").length} · aperte: ${byType("open").length}</p></div>` : `<div class="card center"><div style="font-size:2.5rem">🎉</div><p>Nessun errore da consolidare. Continua con il ripasso intelligente o fai una simulazione.</p></div>`}
    <div class="card"><h3>Statistiche</h3>${statsHtml()}</div>
    <div class="card"><h3>Backup dei progressi</h3><p class="small muted">${remote.ok ? "☁️ I progressi sono salvati anche nel tuo spazio privato su Claude." : "I progressi sono salvati su questo iPad, dentro l'app."} Fai ogni tanto un backup: “Esporta” ti permette di salvarlo in File o mandartelo via mail/WhatsApp.</p>
      <div class="row"><button class="btn sm sec" data-export>Esporta backup</button><label class="btn sm sec">Importa da file<input type="file" accept="application/json,.json,.txt" data-import hidden></label><button class="btn sm ghost" data-reset>Azzera tutto</button></div>
      <details><summary class="small">Importa incollando il testo del backup</summary><textarea id="pastebox" placeholder="Incolla qui il backup"></textarea><div class="sp"></div><button class="btn sm" data-paste>Importa</button><div class="sp"></div></details></div>`;
}

function statsHtml() {
  const days = Object.keys(S.log).sort().slice(-14);
  const tot = days.reduce((a, d) => a + S.log[d].n, 0);
  const ok = days.reduce((a, d) => a + S.log[d].ok, 0);
  const seen = Object.values(S.cards).filter((c) => c.seen).length;
  const sims = S.sims.slice(-5);
  return `<p>Risposte date: <b>${tot}</b> (${tot ? Math.round((ok / tot) * 100) : 0}% giuste) · Carte viste: <b>${seen}/${Object.keys(CARDS).length}</b></p>
    ${days.length ? `<div class="row" style="align-items:flex-end;height:90px;gap:4px">${days.map((d) => { const l = S.log[d]; const mx = Math.max(...days.map((x) => S.log[x].n), 1); const h = Math.max(6, Math.round((l.n / mx) * 80)); return `<div title="${d}: ${l.n}" style="flex:1;height:${h}px;background:linear-gradient(to top,var(--ok) ${l.n ? (l.ok / l.n) * 100 : 0}%,var(--bad-soft) 0);border-radius:4px"></div>`; }).join("")}</div><p class="small muted">Ultimi giorni (altezza = risposte, verde = giuste)</p>` : ""}
    ${sims.length ? `<p>Simulazioni: ${sims.map((s) => `<span class="pill ${s.v >= 24 ? "green" : s.v >= 18 ? "orange" : "red"}">${s.v}/30</span>`).join(" ")}</p>` : ""}`;
}

function pageSim() {
  setTop("Simulazione d'esame", true); setTab("review");
  return `<div class="card center"><div style="font-size:3rem">🎓</div><h2>Simulazione d'esame</h2>
    <p>3 domande d'esame da esporre (5 minuti ciascuna: rispondi <b>a voce</b> o scrivendo) + 10 domande a risposta multipla.<br>Le domande sono scelte soprattutto tra quelle che non sai ancora o che hai sbagliato.</p>
    <p class="small muted">Alla fine ottieni un voto stimato in trentesimi. Il voto è solo un'indicazione: serve a capire dove sei debole.</p>
    <a class="btn" href="#go/sim">Inizia la simulazione</a></div>
    ${S.sims.length ? `<div class="card"><h3>Storico</h3>${S.sims.slice(-10).reverse().map((s) => `<div class="row" style="padding:6px 0"><span class="grow small">${new Date(s.d).toLocaleString("it-IT", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} · domande ${s.q.join(", ")}</span><span class="pill ${s.v >= 24 ? "green" : s.v >= 18 ? "orange" : "red"}">${s.v}/30</span></div>`).join("")}</div>` : ""}`;
}

/* ------------------------------------------------------------------ sessioni (quiz/flashcard) */
let SES = null;
function weightedPick(ids, n, w) {
  const pool = ids.slice(); const out = [];
  while (out.length < n && pool.length) {
    const ws = pool.map(w); const tot = ws.reduce((a, b) => a + b, 0);
    let r = Math.random() * tot, i = 0;
    for (; i < pool.length - 1; i++) { r -= ws[i]; if (r <= 0) break; }
    out.push(pool.splice(i, 1)[0]);
  }
  return out;
}
const weakW = (id) => ({ new: 3, red: 6, orange: 3, green: 1 }[status(id)]);
function dailyQueue() {
  const due = dueIds().sort((a, b) => priority(b) - priority(a)).slice(0, 25);
  let q = due.slice();
  if (q.length < 25) {
    // carte nuove: prima le domande d'esame (oggi, poi giorni passati),
    // poi i quiz dei capitoli di oggi alternati a quelli dei giorni passati non ancora fatti
    const di = planDayIndex();
    const collect = (days) => { const ex = [], mc = []; days.forEach((d) => d.tasks.forEach((t) => {
      const [k, v] = (t[1] || "").split(":");
      if (k === "exam" && v && v !== "all") v.split(",").forEach((n) => ex.push("e" + n));
      if (k === "quiz" || k === "read") (v || "").split(",").forEach((c) => chapterMcq(+c).forEach((id) => mc.push(id)));
    })); return [ex, mc]; };
    const [exT, mcT] = collect([PLAN[di]]);
    const [exP, mcP] = collect(PLAN.slice(0, di).filter((d) => d.d < todayKey()));
    const alt = []; for (let i = 0; i < Math.max(mcT.length, mcP.length); i++) { if (i < mcT.length) alt.push(mcT[i]); if (i < mcP.length) alt.push(mcP[i]); }
    const want = exT.concat(exP, alt);
    const fresh = want.filter((id, i, a) => CARDS[id] && a.indexOf(id) === i && !(S.cards[id] && S.cards[id].seen));
    q = q.concat(fresh.slice(0, 25 - q.length));
  }
  if (q.length < 15) {
    const any = Object.keys(CARDS).filter((id) => !q.includes(id) && !(S.cards[id] && S.cards[id].seen) && isExamRelated(id));
    q = q.concat(shuffle(any).slice(0, 15 - q.length));
  }
  return interleave(q);
}
function interleave(ids) { // alterna domande aperte e quiz per non stancare
  const ex = shuffle(ids.filter((id) => CARDS[id].type !== "mcq")); const mc = shuffle(ids.filter((id) => CARDS[id].type === "mcq"));
  const out = []; while (ex.length || mc.length) { if (mc.length) out.push(mc.shift()); if (mc.length) out.push(mc.shift()); if (ex.length) out.push(ex.shift()); }
  return out;
}
function startSession(kind, arg) {
  let ids = [], title = "Ripasso", mode = "normal";
  if (kind === "daily") { ids = dailyQueue(); title = "Ripasso intelligente"; }
  else if (kind === "errors") { ids = interleave(errorIds().slice(0, 30)); title = "Ripasso errori"; }
  else if (kind === "quiz") {
    const chs = arg.split(",").map(Number);
    chs.forEach((c) => { const m = chapterMcq(c); const wrong = m.filter(isError); ids = ids.concat(wrong, shuffle(m.filter((x) => !wrong.includes(x)))); });
    ids = ids.filter((x, i, a) => a.indexOf(x) === i);
    title = "Quiz cap. " + chs.join(", ");
  } else if (kind === "quizerr") { ids = shuffle(chapterMcq(+arg).filter(isError)); title = "Errori cap. " + arg; }
  else if (kind === "exam") {
    if (arg === "all") ids = shuffle(EXAM.map((e) => "e" + e.n));
    else if (arg === "weak") ids = EXAM.map((e) => "e" + e.n).sort((a, b) => weakW(b) - weakW(a) || priority(b) - priority(a)).slice(0, 12);
    else ids = shuffle(arg.split(",").map((n) => "e" + n).filter((id) => CARDS[id]));
    title = "Flashcard domande d'esame";
  } else if (kind === "numbers") {
    const all = NUMBERS.map((_, i) => "n" + i);
    ids = all.filter(isError).concat(shuffle(all.filter((x) => !isError(x))));
    title = "Numeri chiave";
  } else if (kind === "one") { ids = [arg]; title = "Mettiti alla prova"; }
  else if (kind === "rel") { ids = shuffle(Object.values(CARDS).filter((x) => x.type === "mcq" && x.ex === +arg).map((x) => x.id)); title = "Quiz domanda " + arg; }
  else if (kind === "sim") {
    const ex = weightedPick(EXAM.map((e) => "e" + e.n), 3, weakW);
    const mc = weightedPick(Object.keys(CARDS).filter((id) => CARDS[id].type === "mcq"), 10, (id) => weakW(id) * (isExamRelated(id) ? 2 : 1));
    ids = ex.concat(mc); title = "Simulazione d'esame"; mode = "sim";
  } else if (kind === "again") { ids = shuffle(arg); title = "Ripeti gli sbagliati"; }
  if (!ids.length) { toast("Niente da ripassare qui 👍"); location.replace("#home"); return; }
  SES = { kind, title, mode, queue: ids, i: 0, res: [], requeued: {}, total: ids.length, state: null, timer: null };
  if (location.hash === "#session") { render(); window.scrollTo(0, 0); } else location.replace("#session");
}

function pageSession() {
  if (!SES) { setTimeout(() => location.replace("#home"), 0); return ""; }
  setTop(SES.title, true); setTab(null);
  if (SES.i >= SES.queue.length) return sessionSummary();
  const id = SES.queue[SES.i];
  const card = CARDS[id];
  SES.state = { id, answered: false, keys: {}, t0: Date.now() };
  const pct = Math.round((SES.i / SES.queue.length) * 100);
  const head = `<div class="qhead"><span class="small muted">${SES.i + 1}/${SES.queue.length}</span><div class="prog"><i style="width:${pct}%"></i></div>
    ${SES.mode === "sim" && card.type === "exam" ? `<span class="timer" id="timer">5:00</span>` : ""}<button class="btn sm ghost" data-end>Termina</button></div>`;
  const tag = card.ex ? `<span class="pill star">⭐ Domanda d'esame ${card.ex}</span> ` : "";
  const chTag = card.ch ? `<span class="pill">Cap. ${card.ch}</span>` : "";
  const prevWrong = S.cards[id] && S.cards[id].w ? ` <span class="pill red">sbagliata ${S.cards[id].w}×</span>` : "";
  let body = "";
  if (card.type === "mcq") {
    const opts = shuffle(card.o.map((t, k) => ({ t, k })));
    SES.state.opts = opts;
    body = `<div class="row">${tag}${chTag}${prevWrong}</div><div class="question">${esc(card.q)}</div>
      ${opts.map((o, j) => `<button class="opt" data-opt="${j}"><span class="l">${"ABCD"[j]}</span>${esc(o.t)}</button>`).join("")}<div id="after"></div>`;
  } else if (card.type === "exam") {
    const e = exById(card.n);
    body = `<div class="row"><span class="pill star">⭐ Domanda d'esame n. ${e.n}</span>${chTag}${prevWrong}</div>
      <div class="question" style="font-size:1.5rem">${esc(exTitle(e.n))}</div>
      <p class="muted small">Rispondi come all'orale: <b>ad alta voce</b> (o scrivi qui sotto; sulla tastiera dell'iPad puoi anche dettare con il microfono 🎤). Poi scopri la risposta e spunta le parole chiave che hai detto.</p>
      <textarea id="ans" placeholder="La mia risposta… (facoltativo)"></textarea>
      <div class="sp"></div><button class="btn block" data-reveal>Mostra la risposta</button><div id="after"></div>`;
  } else {
    body = `<div class="row">${card.type === "num" ? '<span class="pill">🔢 Numeri chiave</span>' : chTag}${prevWrong}</div><div class="question">${esc(card.q)}</div>
      ${card.type === "open" ? `<textarea id="ans" placeholder="Prova a rispondere… (facoltativo)"></textarea><div class="sp"></div>` : `<p class="muted small">Pensa alla risposta, poi scoprila.</p>`}
      <button class="btn block" data-reveal>Mostra la risposta</button><div id="after"></div>`;
  }
  setTimeout(() => startTimer(card), 0);
  return `<div class="card qcard">${head}${body}</div>`;
}
function startTimer(card) {
  clearInterval(SES && SES.timer);
  if (!SES || SES.mode !== "sim" || card.type !== "exam") return;
  const end = Date.now() + 5 * MIN;
  SES.timer = setInterval(() => {
    const el = $("#timer"); if (!el) { clearInterval(SES.timer); return; }
    const s = Math.max(0, Math.round((end - Date.now()) / 1000));
    el.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
    el.classList.toggle("low", s < 60);
    if (s === 0) { clearInterval(SES.timer); toast("⏱️ Tempo scaduto!"); }
  }, 500);
}
function answerMcq(j) {
  const st = SES.state; if (st.answered) return;
  st.answered = true;
  const card = CARDS[st.id];
  const ok = st.opts[j].k === 0;
  $$(".opt").forEach((b, k) => { b.disabled = true; if (st.opts[k].k === 0) b.classList.add("right"); else if (k === j) b.classList.add("wrong"); });
  finish(ok ? "ok" : "wrong");
  $("#after").innerHTML = `<div class="fb ${ok ? "ok" : "no"}"><b>${ok ? "✅ Giusto!" : "❌ Sbagliato."}</b> ${card.e ? esc(card.e) : ""}${!ok ? `<br><span class="small">Risposta corretta: <b>${esc(card.o[0])}</b>. La rivedrai fra poco.</span>` : ""}
    ${card.ex ? `<br><a class="small" href="#q/${card.ex}" target="_self">⭐ Ripassa la domanda d'esame ${card.ex}: ${esc(exTitle(card.ex))}</a>` : ""}</div>
    <button class="btn block" data-next>Avanti →</button>`;
  $("[data-next]").focus();
}
function reveal() {
  const st = SES.state; const card = CARDS[st.id];
  $("[data-reveal]").remove();
  let html = "";
  if (card.type === "exam") {
    const e = exById(card.n);
    clearInterval(SES.timer);
    html = `<h3 style="margin-top:18px">Spunta le parole chiave che hai detto:</h3>
      <div class="kchips">${e.keys.map((k, i) => `<button class="kchip" data-key="${i}">${esc(k)}</button>`).join("")}</div>
      <p class="small muted" id="kscore">0/${e.keys.length} concetti</p>
      ${remote.sample && ($("#ans") && $("#ans").value.trim().length > 30) ? `<button class="btn sec block" data-ai>🤖 Fai correggere la risposta scritta a Claude</button><div id="aiout"></div>` : ""}
      ${examBlock(e, { noKeys: true })}`;
  } else {
    html = `<div class="pitch" style="margin-top:14px"><b>Risposta:</b> ${esc(card.a)}</div>`;
    if (card.type === "open" && remote.sample && $("#ans") && $("#ans").value.trim().length > 30) html += `<button class="btn sec block" data-ai>🤖 Fai correggere la risposta a Claude</button><div id="aiout"></div>`;
  }
  html += `<p class="small muted" style="margin-top:14px">Come è andata? Sii onesto: le domande che non sapevi torneranno più spesso.</p>
    <div class="grade"><button class="btn bad" data-grade="wrong">Non la sapevo</button><button class="btn warn" data-grade="part">Parziale</button><button class="btn ok" data-grade="ok">La sapevo</button></div>`;
  $("#after").innerHTML = html;
}
function finish(r) {
  const st = SES.state; if (st.done) return; st.done = true;
  grade(st.id, r);
  SES.res.push({ id: st.id, r, keys: Object.keys(st.keys).length });
  if (r !== "ok" && SES.mode !== "sim" && (SES.requeued[st.id] || 0) < 2) { // la domanda sbagliata torna nella stessa sessione
    SES.requeued[st.id] = (SES.requeued[st.id] || 0) + 1;
    SES.queue.splice(Math.min(SES.queue.length, SES.i + 4), 0, st.id);
  }
}
function next() { SES.i++; render(); window.scrollTo(0, 0); }
async function aiCorrect() {
  const st = SES.state; const card = CARDS[st.id];
  const out = $("#aiout"); const btn = $("[data-ai]");
  const user = ($("#ans").value || "").trim();
  let q, ref;
  if (card.type === "exam") { const e = exById(card.n); q = exTitle(e.n); ref = stripHtml(GEN.answers[e.n].html).slice(0, 7000) + "\nConcetti chiave: " + e.keys.join("; "); }
  else { q = card.q; ref = card.a; }
  btn.disabled = true; out.innerHTML = `<div class="ai small muted">Claude sta leggendo la tua risposta…</div>`;
  const prompt = `Sei un docente di Diritto pubblico che interroga uno studente universitario italiano all'esame orale.
Domanda: "${q}"
Risposta di riferimento (dalle dispense): """${ref}"""
Risposta dello studente: """${user}"""
Valuta la risposta dello studente confrontandola con quella di riferimento. Rispondi SOLO con un oggetto JSON con queste chiavi:
{"voto": numero da 0 a 30, "giudizio": "una frase", "punti_giusti": ["..."], "mancanti": ["concetti importanti che mancano"], "errori": ["affermazioni sbagliate, se ci sono"], "consiglio": "come migliorare in una frase"}
Scrivi in italiano, in modo chiaro e incoraggiante ma severo come un vero esame.`;
  try {
    const res = await remote.sample(prompt, { modelTier: "default" });
    const m = (res && res.text || "").match(/\{[\s\S]*\}/);
    const j = m ? JSON.parse(m[0]) : null;
    if (!j) throw new Error("formato");
    const li = (a) => (a && a.length ? `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "<p class='small muted'>—</p>");
    out.innerHTML = `<div class="ai"><div class="row"><b class="grow">🤖 Correzione</b><span class="pill ${j.voto >= 24 ? "green" : j.voto >= 18 ? "orange" : "red"}">${esc(j.voto)}/30</span></div>
      <p>${esc(j.giudizio)}</p><b class="small">✅ Punti giusti</b>${li(j.punti_giusti)}<b class="small">➕ Cosa manca</b>${li(j.mancanti)}<b class="small">⚠️ Errori</b>${li(j.errori)}<p class="small"><b>Consiglio:</b> ${esc(j.consiglio)}</p></div>`;
  } catch (e) {
    out.innerHTML = `<div class="ai small">Correzione non disponibile in questo momento${e && e.code === "rate_limited" ? " (troppe richieste, riprova fra poco)" : ""}. Usa le parole chiave per valutarti.</div>`;
    if (e && e.code === "not_granted") remote.sample = null;
  }
}
function sessionSummary() {
  clearInterval(SES.timer);
  const res = SES.res;
  const firsts = {}; res.forEach((r) => { if (!(r.id in firsts)) firsts[r.id] = r.r; });
  const ids = Object.keys(firsts);
  const ok = ids.filter((id) => firsts[id] === "ok").length;
  const wrongIds = ids.filter((id) => firsts[id] !== "ok");
  let extra = "";
  if (SES.mode === "sim" && !SES.saved) {
    let v = 0;
    ids.forEach((id) => { const r = firsts[id]; if (CARDS[id].type === "exam") v += r === "ok" ? 8 : r === "part" ? 5 : 1.5; else v += r === "ok" ? 0.6 : 0; });
    v = Math.round(Math.min(30, v));
    S.sims.push({ d: Date.now(), v, q: ids.filter((id) => CARDS[id].type === "exam").map((id) => CARDS[id].n) }); save();
    SES.saved = true; SES.v = v;
  }
  if (SES.mode === "sim") extra = `<div class="score ${SES.v >= 18 ? "" : ""}">${SES.v}/30</div><p class="muted">${SES.v >= 27 ? "Eccellente! Sei pronto." : SES.v >= 24 ? "Molto bene: consolida gli ultimi punti deboli." : SES.v >= 18 ? "Sufficiente: ripassa gli errori e riprova domani." : "Ancora non ci siamo: concentrati sulle domande rosse e riprova."}</p>`;
  return `<div class="card center"><div style="font-size:3rem">${ok === ids.length ? "🏆" : "💪"}</div><h2>Sessione completata</h2>${extra}
    <p>Al primo tentativo: <b>${ok}/${ids.length}</b> giuste.</p>
    ${wrongIds.length ? `<div style="text-align:left"><h3>Da rivedere</h3><div class="qlist">${wrongIds.map((id) => { const c = CARDS[id]; return `<a href="${c.type === "exam" ? "#q/" + c.n : "#go/one/" + id}"><span class="qn red">✗</span><span class="grow small">${esc(c.type === "exam" ? "⭐ " + c.n + ". " + exTitle(c.n) : c.q)}</span></a>`; }).join("")}</div></div>` : "<p>Perfetto, nessun errore!</p>"}
    <div class="grid2" style="margin-top:14px">${wrongIds.length ? `<button class="btn bad" data-again>Ripeti subito gli sbagliati</button>` : ""}<a class="btn sec" href="#home">Torna alla home</a></div></div>`;
}

/* ------------------------------------------------------------------ router */
function render() {
  const h = location.hash.slice(1) || "home";
  const p = h.split("/");
  let html = "";
  clearInterval(SES && SES.timer);
  if (window.speechSynthesis && window.speechSynthesis.speaking) window.speechSynthesis.cancel();
  if (p[0] === "go") { startSession(p[1], p.slice(2).join("/")); return; }
  if (p[0] === "home") html = pageHome();
  else if (p[0] === "plan") html = pagePlan();
  else if (p[0] === "chapters") html = pageChapters();
  else if (p[0] === "ch") html = pageChapter(p[1], p[2]);
  else if (p[0] === "maps") html = pageMaps();
  else if (p[0] === "updates") html = pageUpdates();
  else if (p[0] === "exam") html = pageExamList(p[1]);
  else if (p[0] === "q") html = pageQuestion(+p[1]);
  else if (p[0] === "study") html = pageStudy(p[1] || "all");
  else if (p[0] === "review") html = pageReview();
  else if (p[0] === "sim") html = pageSim();
  else if (p[0] === "session") html = pageSession();
  else html = pageHome();
  $("#app").innerHTML = `<div class="wrap">${html}</div>`;
}
window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });

document.addEventListener("click", (ev) => {
  const t = ev.target.closest("[data-go],[data-back],[data-opt],[data-next],[data-reveal],[data-grade],[data-key],[data-end],[data-again],[data-read],[data-speak-key],[data-speak-pitch],[data-speak-full],[data-ai],[data-export],[data-reset],[data-paste],[data-hideinstall]");
  if (!t) return;
  const d = t.dataset;
  if (d.go) location.hash = d.go;
  else if ("back" in d) { if (history.length > 1) history.back(); else location.hash = "#home"; }
  else if (d.opt != null) answerMcq(+d.opt);
  else if ("next" in d) next();
  else if ("reveal" in d) reveal();
  else if (d.grade) { finish(d.grade); next(); }
  else if (d.key != null) {
    t.classList.toggle("on");
    const st = SES.state; if (t.classList.contains("on")) st.keys[d.key] = 1; else delete st.keys[d.key];
    const tot = exById(CARDS[st.id].n).keys.length; const k = Object.keys(st.keys).length; const r = k / tot;
    $("#kscore").innerHTML = `${k}/${tot} concetti · suggerimento: <b>${r >= 0.7 ? "La sapevo" : r >= 0.4 ? "Parziale" : "Non la sapevo"}</b>`;
  }
  else if ("end" in d) { SES.queue = SES.queue.slice(0, SES.i); render(); }
  else if ("again" in d) {
    const firsts = {}; SES.res.forEach((r) => { if (!(r.id in firsts)) firsts[r.id] = r.r; });
    startSession("again", Object.keys(firsts).filter((id) => firsts[id] !== "ok"));
  }
  else if (d.read) { S.read[d.read] = !S.read[d.read]; save(); render(); }
  else if (d.speakKey) speak(chById(d.speakKey).key.map(stripHtml).join(". "));
  else if (d.speakPitch) speak(exById(d.speakPitch).pitch);
  else if (d.speakFull) speak(exTitle(d.speakFull) + ". " + stripHtml(GEN.answers[d.speakFull].html));
  else if ("ai" in d) aiCorrect();
  else if ("export" in d) {
    const txt = JSON.stringify(S);
    const name = "progressi-diritto-pubblico-" + todayKey() + ".json";
    try {
      const f = new File([txt], name, { type: "application/json" });
      if (navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f], title: "Backup Diritto Pubblico" }).catch(() => {}); return; }
    } catch (e) { /* condivisione non disponibile */ }
    const dl = () => { try { const b = new Blob([txt], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = name; a.click(); } catch (e) { /* download non consentito */ } };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(() => toast("Backup copiato: incollalo in una nota per conservarlo"), dl);
    else dl();
    if (window.top === window) dl();
  }
  else if ("reset" in d) {
    if (t.dataset.armed) { S = blank(); save(); render(); toast("Progressi azzerati"); }
    else { t.dataset.armed = "1"; t.textContent = "Tocca di nuovo per confermare"; t.classList.add("bad"); setTimeout(() => { if (t.isConnected) { delete t.dataset.armed; t.textContent = "Azzera tutto"; t.classList.remove("bad"); } }, 4000); }
  }
  else if ("hideinstall" in d) { S.hideInstall = 1; save(); render(); }
  else if ("paste" in d) {
    const v = ($("#pastebox") || {}).value || "";
    try { const j = JSON.parse(v); if (!j.cards) throw 0; S = Object.assign(blank(), j); save(); render(); toast("Progressi importati"); } catch (e) { toast("Testo non valido"); }
  }
});
document.addEventListener("change", (ev) => {
  const t = ev.target;
  if (t.dataset.task) {
    if (t.checked) S.plan[t.dataset.task] = 1; else delete S.plan[t.dataset.task];
    save(); t.closest(".task").classList.toggle("done", t.checked);
    if (t.checked) toast("Fatto! ✅");
  } else if (t.dataset.import != null && t.files && t.files[0]) {
    const fr = new FileReader();
    fr.onload = () => { try { const j = JSON.parse(fr.result); if (!j.cards) throw 0; S = Object.assign(blank(), j); save(); render(); toast("Progressi importati"); } catch (e) { toast("File non valido"); } };
    fr.readAsText(t.files[0]);
  }
});
document.addEventListener("keydown", (ev) => {
  if (!SES || location.hash !== "#session" || /TEXTAREA|INPUT/.test(document.activeElement.tagName)) return;
  if (/^[1-4]$/.test(ev.key) && !SES.state.answered && $(`[data-opt="${+ev.key - 1}"]`)) answerMcq(+ev.key - 1);
  else if (ev.key === "Enter" && $("[data-next]")) next();
});

render();
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost") && window.top === window) {
  window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => {}); });
}
if (navigator.storage && navigator.storage.persist && window.top === window) navigator.storage.persist().catch(() => {});
initRemote();
setTimeout(() => { if (!remote.ref) initRemote(); }, 2000);
if (window.speechSynthesis) window.speechSynthesis.getVoices();
})();
