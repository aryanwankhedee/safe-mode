/* =====================================================================
   SAFE MODE · engine
   Reads window.STORY (story.js) and runs it. You should not need to
   edit this file to add or change storylines.
   ===================================================================== */
(() => {
"use strict";
const S = window.STORY;

/* ---------------------------------------------------------------
   1. Tiny helpers
   --------------------------------------------------------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function el(html) { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; }
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const clamp = (v, lo, hi) => Math.max(lo ?? -Infinity, Math.min(hi ?? Infinity, v));
/* localStorage can be blocked (private mode, some embeds): fail quietly */
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* not saved */ } },
};

/* ---------------------------------------------------------------
   2. Pixel sprites (16x16 grids → data URLs)
   --------------------------------------------------------------- */
const PAL = {
  k: "#1a1c2c", w: "#f4f4f4", g: "#94b0c2", d: "#566c86", s: "#333c57", y: "#ffcd75", o: "#ef7d57",
  r: "#b13e53", G: "#38b764", l: "#a7f070", b: "#3b5dc9", B: "#29366f", c: "#41a6f6", C: "#73eff7", p: "#5d275d", t: "#257179",
};
const SPRITES = {
  mail: [
    "................",
    "................",
    ".kkkkkkkkkkkkkk.",
    ".kgwwwwwwwwwwgk.",
    ".kwgwwwwwwwwgwk.",
    ".kwwgwwwwwwgwwk.",
    ".kwwwgwwwwgwwwk.",
    ".kwwwwggggwwwwk.",
    ".kwwwwwwwwwwwwk.",
    ".kwwwwwwwwwrrrk.",
    ".kwwwwwwwwwryrk.",
    ".kwwwwwwwwwrrrk.",
    ".kggggggggggggk.",
    ".kkkkkkkkkkkkkk.",
    "................",
    "................",
  ],
  sms: [
    "................",
    "..kkkkkkkkkkkk..",
    ".kllllllllllllk.",
    ".klGGGGGGGGGGlk.",
    ".klGGGGGGGGGGlk.",
    ".klGwwGwwGwwGlk.",
    ".klGwwGwwGwwGlk.",
    ".klGGGGGGGGGGlk.",
    ".klGGGGGGGGGGlk.",
    ".kllllllllllllk.",
    "..kkkklkkkkkkk..",
    "....klk.........",
    "....kk..........",
    "................",
    "................",
    "................",
  ],
  notes: [
    "................",
    "...kkkkkkkkkk...",
    "..kyyyyyyyyyyk..",
    "..kykkkkkkkkyk..",
    "..kyyyyyyyyyyk..",
    "..kykkkkkkyyyk..",
    "..kyyyyyyyyyyk..",
    "..kykkkkkkkkyk..",
    "..kyyyyyyyyyyk..",
    "..kykkkkkyyyyk..",
    "..kyyyyyyyyook..",
    "..kyyyyyyyyoyk..",
    "..kyyyyyyyook...",
    "..kkkkkkkkkk....",
    "................",
    "................",
  ],
  shield: [
    "................",
    "....kkkkkkkk....",
    "...kCCCCcccck...",
    "..kCCCCCccccck..",
    "..kCCCCCccccck..",
    "..kCCCCCccccck..",
    "..kCCCCCccccck..",
    "..kCCCCCccccck..",
    "...kCCCCcccck...",
    "...kCCCCcccck...",
    "....kCCCccck....",
    ".....kCCcck.....",
    "......kkkk......",
    "................",
    "................",
    "................",
  ],
  coin: [
    "................",
    ".....kkkkkk.....",
    "....kyyyyyyk....",
    "...kyyoooooyk...",
    "..kyyoyyyyyoyk..",
    "..kyoyyyyyyyok..",
    "..kyoyyyyyyyok..",
    "..kyoyyyyyyyok..",
    "..kyoyyyyyyyok..",
    "..kyyoyyyyyoyk..",
    "...kyyoooooyk...",
    "....kyyyyyyk....",
    ".....kkkkkk.....",
    "................",
    "................",
    "................",
  ],
  heart: [
    "................",
    "................",
    "..kkkk...kkkk...",
    ".krrwrk.krrrrk..",
    ".krwrrrkrrrrrk..",
    ".krrrrrrrrrrrk..",
    ".krrrrrrrrrrrk..",
    "..krrrrrrrrrk...",
    "...krrrrrrrk....",
    "....krrrrrk.....",
    ".....krrrk......",
    "......krk.......",
    ".......k........",
    "................",
    "................",
    "................",
  ],
  lens: [
    "................",
    "....kkkkk.......",
    "...kCCCCCk......",
    "..kCwwCCCCk.....",
    "..kCwCCCCCk.....",
    "..kCCCCCCCk.....",
    "..kCCCCCCCk.....",
    "...kCCCCCk......",
    "....kkkkkok.....",
    ".........kook...",
    "..........kook..",
    "...........kook.",
    "............kk..",
    "................",
    "................",
    "................",
  ],
  warn: [
    "................",
    ".......kk.......",
    "......kyyk......",
    "......kyyk......",
    ".....kyyyyk.....",
    ".....kykkyk.....",
    "....kyykkyyk....",
    "....kyykkyyk....",
    "...kyyykkyyyk...",
    "...kyyyyyyyyk...",
    "..kyyyykkyyyyk..",
    "..kyyyyyyyyyyk..",
    ".kkkkkkkkkkkkkk.",
    "................",
    "................",
    "................",
  ],
};
const spriteCache = {};
function sprite(name) {
  if (spriteCache[name]) return spriteCache[name];
  const grid = SPRITES[name] || SPRITES.warn;
  const c = document.createElement("canvas"); c.width = 16; c.height = 16;
  const ctx = c.getContext("2d");
  grid.forEach((row, y) => [...row].forEach((ch, x) => {
    if (PAL[ch]) { ctx.fillStyle = PAL[ch]; ctx.fillRect(x, y, 1, 1); }
  }));
  return (spriteCache[name] = c.toDataURL());
}
const img = (name, cls = "") => `<img class="px ${cls}" src="${sprite(name)}" alt="">`;

/* ---------------------------------------------------------------
   3. Sound (tiny square-wave beeps, can be muted)
   --------------------------------------------------------------- */
let audio = null, muted = store.get("sm-muted") === "1";
function beep(notes) {
  if (muted) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    let t = audio.currentTime;
    for (const [freq, dur] of notes) {
      const o = audio.createOscillator(), g = audio.createGain();
      o.type = "square"; o.frequency.value = freq; g.gain.value = 0.04;
      o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + dur); t += dur;
    }
  } catch (e) { /* audio not available */ }
}
const SFX = {
  click: () => beep([[660, 0.03]]),
  notify: () => beep([[880, 0.06], [1320, 0.08]]),
  clue: () => beep([[523, 0.05], [784, 0.05], [1046, 0.08]]),
  good: () => beep([[523, 0.07], [659, 0.07], [784, 0.12]]),
  bad: () => beep([[330, 0.1], [247, 0.18]]),
  tick: () => beep([[1200, 0.02]]),
};

/* ---------------------------------------------------------------
   4. Saved progress (endings found, choices ever made)
   --------------------------------------------------------------- */
const SAVE_KEY = `sm-progress-${S.meta.id}`;
let progress;
try { progress = JSON.parse(store.get(SAVE_KEY)) || { endings: [], choices: [] }; } catch (e) { progress = { endings: [], choices: [] }; }
function saveProgress() { store.set(SAVE_KEY, JSON.stringify(progress)); }
function remember(list, v) { if (!progress[list].includes(v)) { progress[list].push(v); saveProgress(); } }

/* ---------------------------------------------------------------
   5. Game state
   --------------------------------------------------------------- */
let st = null;
function newState(name) {
  const stats = {};
  for (const [k, def] of Object.entries(S.stats)) stats[k] = def.start;
  return {
    name, stats, flags: new Set(), clues: new Set(),
    chapter: null, scene: null, time: "",
    inbox: [],            // [{ id, unread }]
    sent: [],             // [{ to: messageId, text, time }]
    history: [],          // [{ scene, choice }] this chapter
    decided: false,       // has the current scene's decision been made
    deadline: null,       // timer end (ms)
    open: { mail: null, sms: null },
  };
}

/* ---------------------------------------------------------------
   6. Text formatting:  {name}, \n, [[clueId|text]]
   --------------------------------------------------------------- */
function fmt(text) {
  let out = esc(text).replace(/\{name\}/g, esc(st ? st.name : ""));
  out = out.replace(/\[\[([\w-]+)\|(.+?)\]\]/g, (_, id, shown) =>
    `<button class="clue ${st && st.clues.has(id) ? "found" : ""}" data-clue="${id}">${shown}</button>`);
  return out.replace(/\n/g, "<br>");
}
const plain = (text) => String(text).replace(/\[\[[\w-]+\|(.+?)\]\]/g, "$1").replace(/\{name\}/g, st ? st.name : "");
const cluesIn = (msg) => [...new Set([...`${msg.from} ${msg.address || ""} ${msg.subject || ""} ${msg.body}`.matchAll(/\[\[([\w-]+)\|/g)].map((m) => m[1]))];

/* ---------------------------------------------------------------
   7. Screen scaffolding
   --------------------------------------------------------------- */
const screen = $("#screen");
function clearScreen() { screen.innerHTML = ""; stopTimer(); }
function overlay(html, cls = "") { const o = el(`<div class="overlay ${cls}">${html}</div>`); screen.appendChild(o); return o; }

/* ---------------------------------------------------------------
   8. Boot + title
   --------------------------------------------------------------- */
async function boot() {
  const o = overlay("", "boot");
  const lines = ["SAFE-OS BIOS v1.6", "Checking memory ........ OK", "Network ................ CONNECTED", "Phone link ............. PAIRED", "Loading desktop ........"];
  for (const l of lines) { o.appendChild(el(`<div>${esc(l)}</div>`)); await wait(220); }
  await wait(300);
  titleScreen();
}

function totalEndings() { return Object.values(S.scenes).filter((s) => s.ending).length; }

function titleScreen() {
  clearScreen();
  const o = overlay(`
    <div class="label">A CYBERSECURITY GAME</div>
    <div class="title-logo">${esc(S.meta.title)}</div>
    <div class="title-sub">${esc(S.meta.subtitle)}</div>
    <div style="margin-top:1em" class="label">WHAT SHOULD WE CALL YOU?</div>
    <input class="input px-box" id="nm" maxlength="16" value="${esc(store.get("sm-name") || S.meta.defaultName)}">
    <div class="row" style="margin-top:1em">
      <button class="btn px-box" id="go">▶ START</button>
      ${S.chapters.length > 1 ? `<button class="btn alt" id="pick">CHAPTERS</button>` : ""}
    </div>
    <div class="small" style="margin-top:1em">Endings found: ${progress.endings.length} / ${totalEndings()}${HAS_CLUES ? " · Click words in messages to inspect them" : ""}</div>
  `);
  const start = (chapterId) => {
    SFX.good();
    const name = ($("#nm", o).value || S.meta.defaultName).trim();
    store.set("sm-name", name);
    st = newState(name);
    S.meta.prefill.forEach((id) => st.inbox.push({ id, unread: !S.messages[id].read && S.messages[id].app === "mail" }));
    chapterCard(chapterId || S.chapters[0].id);
  };
  $("#go", o).onclick = () => start();
  $("#nm", o).onkeydown = (e) => { if (e.key === "Enter") start(); };
  const pick = $("#pick", o);
  if (pick) pick.onclick = () => {
    pick.parentElement.innerHTML = S.chapters.map((c) => `<button class="btn alt" data-ch="${c.id}">CH ${esc(c.number)}</button>`).join("");
    o.querySelectorAll("[data-ch]").forEach((b) => (b.onclick = () => start(b.dataset.ch)));
  };
}

/* ---------------------------------------------------------------
   9. Chapter card
   --------------------------------------------------------------- */
function chapterCard(chId) {
  const ch = S.chapters.find((c) => c.id === chId);
  st.chapter = ch.id; st.history = [];
  /* messages from an earlier day get that day's label (e.g. "Sat 9:15 PM") */
  if (st.day && st.day !== ch.day) {
    for (const m of st.inbox) if (!m.day) m.day = st.day;
    for (const x of st.sent) if (!x.day) x.day = st.day;
  }
  st.day = ch.day;
  if (ch.resetStats) for (const [k, def] of Object.entries(S.stats)) st.stats[k] = def.start;
  clearScreen();
  const o = overlay(`
    <div class="chapter-num">CHAPTER ${esc(ch.number)}</div>
    <div class="chapter-title">${esc(ch.title)}</div>
    <div class="chapter-time">${esc(ch.time)}</div>
    <div class="chapter-intro">${fmt(ch.intro)}</div>
    <button class="btn px-box" style="margin-top:1.2em">BEGIN</button>
  `);
  $("button", o).onclick = () => { SFX.click(); buildDesktop(); goToScene(ch.start); };
}

/* ---------------------------------------------------------------
   10. Desktop, taskbar, windows
   --------------------------------------------------------------- */
const APPS = {
  mail: { title: "MAIL", icon: "mail", label: "Mail" },
  sms: { title: "MESSAGES", icon: "sms", label: "Messages" },
  notes: { title: "CLUE NOTES", icon: "notes", label: "Clue Notes" },
};
const HAS_CLUES = Object.keys(S.clues || {}).length > 0;
if (!HAS_CLUES) delete APPS.notes;
let desk;
function buildDesktop() {
  clearScreen();
  desk = el(`<div class="desktop">
    <div class="wallpaper-mark">${esc(S.meta.title)}</div>
    <div class="icons">${Object.entries(APPS).map(([k, a]) =>
      `<button class="icon" data-app="${k}">${img(a.icon)}<span>${a.label}</span></button>`).join("")}</div>
    <div class="toasts"></div>
    <div class="statfx"></div>
    <div class="taskbar"></div>
  </div>`);
  screen.appendChild(desk);
  desk.querySelectorAll(".icon").forEach((b) => (b.onclick = () => { SFX.click(); openApp(b.dataset.app); }));
  renderTaskbar();
}

function renderTaskbar() {
  const tb = $(".taskbar", desk);
  const stats = Object.entries(S.stats).filter(([, d]) => !d.hidden).map(([k, d]) => {
    const v = st.stats[k];
    const hasRange = d.max !== undefined;
    const pct = hasRange ? ((v - (d.min || 0)) / (d.max - (d.min || 0))) * 100 : 0;
    return `<div class="stat ${hasRange && pct < 30 ? "low" : ""}" title="${esc(d.label)}">${img(d.icon || "shield")}
      ${hasRange ? `<div class="bar"><i style="width:${pct}%"></i></div>` : ""}<span>${esc(d.prefix || "")}${fmtNum(v)}</span></div>`;
  }).join("");
  const sc = S.scenes[st.scene];
  const waiting = sc && sc.decisionOn && !st.decided;
  tb.innerHTML = `<span class="start">${esc(S.meta.title)}</span>${stats}<span class="spacer"></span>
    ${waiting ? `<button class="decision-hint" id="hint">! DECISION WAITING</button>` : ""}
    <button class="tb-btn" id="mute" title="Sound">${muted ? "♪ off" : "♪ on"}</button>
    <span class="clock">${esc(st.time)}</span>`;
  $("#mute", tb).onclick = () => { muted = !muted; store.set("sm-muted", muted ? "1" : "0"); renderTaskbar(); };
  const hint = $("#hint", tb);
  if (hint) hint.onclick = () => { const m = S.messages[sc.decisionOn]; openApp(m.app, sc.decisionOn); };
  // unread badges + attention on icons
  for (const app of ["mail", "sms"]) {
    const icon = desk.querySelector(`.icon[data-app="${app}"]`);
    const n = st.inbox.filter((m) => m.unread && S.messages[m.id].app === app).length;
    icon.querySelector(".badge")?.remove();
    if (n) icon.appendChild(el(`<span class="badge px-box">${n}</span>`));
    icon.classList.toggle("attention", !!(waiting && S.messages[sc.decisionOn].app === app && n));
  }
  const notesIcon = desk.querySelector('.icon[data-app="notes"]');
  notesIcon?.querySelector(".badge")?.remove();
  if (notesIcon && st.clues.size) notesIcon.appendChild(el(`<span class="badge px-box" style="background:var(--teal)">${st.clues.size}</span>`));
}
const fmtNum = (v) => (Math.abs(v) >= 1000 ? v.toLocaleString("en-IN") : String(v));

const LAYOUT = { mail: [16, 3, 80, 76], sms: [22, 3, 64, 76], notes: [58, 8, 38, 62] }; // left, top, width, height (%)
function openApp(app, msgId) {
  let w = desk.querySelector(`.window[data-app="${app}"]`);
  if (!w) {
    const [l, t, wd, ht] = LAYOUT[app];
    w = el(`<div class="window px-box" data-app="${app}" style="left:${l}%;top:${t}%;width:${wd}%;height:${ht}%">
      <div class="titlebar">${img(APPS[app].icon)}<span class="t">${APPS[app].title}</span><button class="x" title="Close">X</button></div>
      <div class="win-body"></div></div>`);
    desk.appendChild(w);
    $(".x", w).onclick = (e) => { e.stopPropagation(); SFX.click(); w.remove(); };
    w.addEventListener("pointerdown", () => focusWin(w));
    makeDraggable(w);
  }
  if (msgId) st.open[app] = msgId;
  focusWin(w);
  renderApp(app);
}
function focusWin(w) { desk.querySelectorAll(".window").forEach((x) => x.classList.toggle("focus", x === w)); }
function makeDraggable(w) {
  const bar = $(".titlebar", w);
  bar.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".x")) return;
    const r = screen.getBoundingClientRect(), sx = e.clientX, sy = e.clientY, ol = w.offsetLeft, ot = w.offsetTop;
    const move = (ev) => {
      w.style.left = `${clamp(ol + ev.clientX - sx, -w.offsetWidth + 60, r.width - 60)}px`;
      w.style.top = `${clamp(ot + ev.clientY - sy, 0, r.height - 60)}px`;
    };
    const up = () => { removeEventListener("pointermove", move); removeEventListener("pointerup", up); };
    addEventListener("pointermove", move); addEventListener("pointerup", up);
  });
}
function renderAll() { ["mail", "sms", "notes"].forEach((a) => desk.querySelector(`.window[data-app="${a}"]`) && renderApp(a)); renderTaskbar(); }
function renderApp(app) {
  const w = desk.querySelector(`.window[data-app="${app}"]`);
  if (!w) return;
  const body = $(".win-body", w);
  const keepScroll = $(".pane", body)?.scrollTop;
  if (app === "mail") renderMail(body);
  if (app === "sms") renderSms(body);
  if (app === "notes") renderNotes(body);
  const pane = $(".pane", body);
  if (pane && keepScroll !== undefined && !body.dataset.jump) pane.scrollTop = keepScroll;
  delete body.dataset.jump;
  wireClues(body);
}

/* ---- Time helpers ---- */
const hasDay = (t) => /^[A-Za-z]/.test(String(t || ""));
const withDay = (day, t) => (day && !hasDay(t) ? `${day} ${t}` : t);
const tmOf = (id) => withDay(st.inbox.find((m) => m.id === id)?.day, S.messages[id]?.time);
function addMin(t, n) {
  const m = String(t || "").match(/^(.*?)(\d{1,2}):(\d{2}) ?(AM|PM)$/i);
  if (!m) return t;
  let mins = ((+m[2] % 12) + (m[4].toUpperCase() === "PM" ? 12 : 0)) * 60 + +m[3] + n;
  mins = ((mins % 1440) + 1440) % 1440;
  const h = Math.floor(mins / 60), mm = String(mins % 60).padStart(2, "0");
  return `${m[1]}${h % 12 || 12}:${mm} ${h < 12 ? "AM" : "PM"}`;
}
const attachChip = (id) => {
  const a = S.messages[id]?.attach;
  if (!a) return "";
  if (a.kind === "voice") return `<div class="voice-note vn" data-src="${esc(a.audio)}" data-len="${esc(a.length || "")}"><button class="vn-btn px-box" aria-label="Play voice note">${VN_ICON.play}</button><div class="vn-bar px-box"><i></i></div><span class="vn-time">${esc(a.length || "")}</span></div>`;
  if (a.kind === "qr") return `<button class="attach-chip qr-chip" data-msg="${id}">${qrSvg(a.seed || 7)}<span>Tap to view</span></button>`;
  return `<button class="attach-chip px-box" data-msg="${id}">${a.kind === "pdf" ? "📄" : "🔗"} ${esc(a.label || a.file || "Attachment")}</button>`;
};

/* ---- Mail ---- */
function renderMail(body) {
  const items = st.inbox.filter((m) => S.messages[m.id].app === "mail").slice().reverse();
  const openId = st.open.mail;
  const list = items.map((m) => {
    const msg = S.messages[m.id];
    return `<button class="list-item ${m.unread ? "unread" : ""} ${m.id === openId ? "active" : ""}" data-id="${m.id}">
      <span class="tm">${esc(tmOf(m.id))}</span><span class="who">${msg.mine ? "To: " : ""}${esc(plain(msg.from))}</span><span class="sub">${esc(plain(msg.subject))}</span></button>`;
  }).join("");
  let pane = `<div class="empty">${items.length ? "Select an email to read it." : "No mail yet."}</div>`;
  if (openId) {
    const msg = S.messages[openId];
    const sent = st.sent.filter((s) => s.to === openId).map((s) =>
      `<div class="sent-mail px-box"><span class="label">YOUR REPLY · ${esc(withDay(s.day, s.time))}</span><div class="mail-body">${fmt(s.text)}</div></div>`).join("");
    pane = `<button class="back-btn">◀ Inbox</button>
      <div class="mail-subject">${fmt(msg.subject)}</div>
      <div class="mail-meta">${msg.mine ? `From: <b>${esc(st.name)}</b> (you)<br>To: <b>${fmt(msg.from)}</b> &lt;${fmt(msg.address || "")}&gt; · ${esc(tmOf(openId))}`
        : `From: <b>${fmt(msg.from)}</b> &lt;${fmt(msg.address || "")}&gt;<br>To: <b>${esc(st.name)}</b> · ${esc(tmOf(openId))}`}</div>
      <div class="mail-body">${fmt(msg.body)}</div>${attachChip(openId)}${sent}${decisionPanel(openId)}`;
  }
  body.innerHTML = `<div class="list">${list}</div><div class="pane">${pane}</div>`;
  body.classList.toggle("reading", !!openId);
  wireList(body, "mail");
}

/* ---- SMS (grouped by sender) ---- */
function renderSms(body) {
  const threads = [];
  for (const m of st.inbox) {
    const msg = S.messages[m.id];
    if (msg.app !== "sms") continue;
    const key = plain(msg.from);
    let th = threads.find((t) => t.key === key);
    if (!th) threads.push((th = { key, ids: [] }));
    th.ids.push(m.id);
  }
  threads.sort((a, b) => st.inbox.findIndex((m) => m.id === b.ids.at(-1)) - st.inbox.findIndex((m) => m.id === a.ids.at(-1)));
  const openKey = st.open.sms ? plain(S.messages[st.open.sms].from) : null;
  const list = threads.map((th) => {
    const last = S.messages[th.ids.at(-1)];
    const unread = th.ids.some((id) => st.inbox.find((m) => m.id === id).unread);
    return `<button class="list-item ${unread ? "unread" : ""} ${th.key === openKey ? "active" : ""}" data-id="${th.ids.at(-1)}">
      <span class="tm">${esc(tmOf(th.ids.at(-1)))}</span><span class="who">${esc(th.key)}</span><span class="sub">${esc(plain(last.body))}</span></button>`;
  }).join("");
  let pane = `<div class="empty">${threads.length ? "Select a conversation." : "No messages yet."}</div>`;
  const th = threads.find((t) => t.key === openKey);
  if (th) {
    /* ✓✓ grey = delivered, ✓✓ blue = read (they wrote back after it) */
    const items = [];
    for (const id of th.ids) {
      const msg = S.messages[id];
      items.push({ me: !!msg.mine, call: !!msg.call, text: msg.body, time: tmOf(id), id });
      for (const s of st.sent.filter((x) => x.to === id)) items.push({ me: true, text: s.text, time: withDay(s.day, s.time) });
    }
    const bubbles = items.map((it, i) => {
      const read = it.me && items.slice(i + 1).some((x) => !x.me);
      const ticks = it.me && !it.call ? ` <span class="ticks ${read ? "read" : ""}" title="${read ? "Read" : "Delivered"}">✓✓</span>` : "";
      return `<div class="bubble ${it.me ? "me" : ""} px-box">${it.text ? fmt(it.text) : ""}${it.id ? attachChip(it.id) : ""}<span class="tm">${esc(it.time)}${ticks}</span></div>`;
    }).join("");
    const decisionId = th.ids.find((id) => isLiveDecision(id));
    pane = `<button class="back-btn">◀ Chats</button><div class="sms-head">${fmt(S.messages[th.ids[0]].from)}</div>${bubbles}${decisionId ? decisionPanel(decisionId) : ""}`;
  }
  body.innerHTML = `<div class="list">${list}</div><div class="pane sms-pane">${pane}</div>`;
  body.classList.toggle("reading", !!th);
  wireList(body, "sms");
}

/* voice notes: one shared player outside the DOM, so re-rendering the chat doesn't cut it off */
const VN_ICON = {
  play: `<svg viewBox="0 0 7 7" shape-rendering="crispEdges"><path fill="currentColor" d="M1 0h1v7H1zM2 1h1v5H2zM3 1h1v5H3zM4 2h1v3H4zM5 3h1v1H5z"/></svg>`,
  pause: `<svg viewBox="0 0 7 7" shape-rendering="crispEdges"><path fill="currentColor" d="M1 0h2v7H1zM4 0h2v7H4z"/></svg>`,
};
const vn = { a: null, src: null, raf: 0 };
const vnClock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
function vnSync() {
  document.querySelectorAll(".vn").forEach((box) => {
    const on = vn.a && vn.src === box.dataset.src, playing = on && !vn.a.paused;
    const btn = $(".vn-btn", box), want = playing ? "pause" : "play";
    if (btn.dataset.icon !== want) { btn.innerHTML = VN_ICON[want]; btn.dataset.icon = want; btn.setAttribute("aria-label", playing ? "Pause voice note" : "Play voice note"); }
    const dur = on && isFinite(vn.a.duration) ? vn.a.duration : 0;
    const pct = dur ? Math.round((vn.a.currentTime / dur) * 12) / 12 : 0;   // 12 chunky steps
    $(".vn-bar i", box).style.width = `${pct * 100}%`;
    $(".vn-time", box).textContent = on && vn.a.currentTime > 0 ? vnClock(vn.a.currentTime) : box.dataset.len;
    box.classList.toggle("playing", playing);
  });
}
function vnTick() { vnSync(); vn.raf = vn.a && !vn.a.paused ? requestAnimationFrame(vnTick) : 0; }
function vnToggle(src) {
  if (!vn.a || vn.src !== src) { if (vn.a) vn.a.pause(); vn.a = new Audio(src); vn.src = src; vn.a.onended = () => { vn.a.currentTime = 0; vnSync(); }; }
  if (vn.a.paused) vn.a.play().catch(() => {}).finally(() => { if (!vn.raf) vnTick(); }); else { vn.a.pause(); vnSync(); }
}

function wireList(body, app) {
  body.querySelectorAll(".list-item").forEach((b) => (b.onclick = () => {
    SFX.click(); st.open[app] = b.dataset.id; body.dataset.jump = "1"; markRead(app, b.dataset.id); renderApp(app); renderTaskbar();
  }));
  const back = $(".back-btn", body);
  if (back) back.onclick = () => { st.open[app] = null; renderApp(app); };
  if (st.open[app]) markRead(app, st.open[app]);
  body.querySelectorAll(".choice[data-choice]").forEach((b) => (b.onclick = () => choose(b.dataset.choice)));
  body.querySelectorAll(".vn .vn-btn").forEach((b) => (b.onclick = (e) => { e.stopPropagation(); vnToggle(b.closest(".vn").dataset.src); }));
  vnSync();
  body.querySelectorAll(".attach-chip[data-msg]").forEach((b) => (b.onclick = (e) => {
    e.stopPropagation(); SFX.click();
    modal(`<div class="label">${esc(S.messages[b.dataset.msg].attach.label || "PREVIEW")}</div>${previewHtml(S.messages[b.dataset.msg].attach)}`, "CLOSE", null, false, "preview");
  }));
  if (body.querySelector(".decide")) startTimerIfNeeded();
}
function markRead(app, id) {
  let changed = false;
  const key = app === "sms" ? plain(S.messages[id].from) : null;
  for (const m of st.inbox) {
    const msg = S.messages[m.id];
    const same = app === "sms" ? msg.app === "sms" && plain(msg.from) === key : m.id === id;
    if (same && m.unread) { m.unread = false; changed = true; }
  }
  if (changed) setTimeout(renderTaskbar);
}

/* ---- Clue notes ---- */
function renderNotes(body) {
  const found = [...st.clues].map((id) => S.clues[id]).filter(Boolean);
  body.innerHTML = `<div class="notes-body"><h3>RED FLAGS SPOTTED (${found.length})</h3>
    ${found.length ? found.map((c) => `<div class="note"><b>${esc(c.title)}:</b> ${esc(c.text)}</div>`).join("")
      : `<div class="note">Nothing yet. Click underlined words in emails and texts to inspect them. What you find shows up here.</div>`}</div>`;
}

/* ---------------------------------------------------------------
   11. Clues
   --------------------------------------------------------------- */
function wireClues(root) {
  root.querySelectorAll(".clue").forEach((b) => (b.onclick = (e) => { e.stopPropagation(); inspect(b.dataset.clue); }));
}
function inspect(id) {
  const clue = S.clues[id];
  if (!clue) return;
  const isNew = !st.clues.has(id);
  st.clues.add(id);
  isNew ? SFX.clue() : SFX.click();
  modal(`<div class="label">${img("lens")}${isNew ? "RED FLAG FOUND" : "CLUE"}</div>
    <p><b style="color:var(--yellow)">${esc(clue.title)}</b><br>${esc(clue.text)}</p>`, "OK", null, false);
  renderAll();
}

/* ---------------------------------------------------------------
   12. Scenes, decisions, timer
   --------------------------------------------------------------- */
function isLiveDecision(msgId) { const sc = S.scenes[st.scene]; return sc && sc.decisionOn === msgId && !st.decided; }

function decisionPanel(msgId) {
  if (!isLiveDecision(msgId)) return "";
  const sc = S.scenes[st.scene];
  const visible = sc.choices.filter((c) => !c.hidden && (!c.needsFlag || st.flags.has(c.needsFlag)));
  const allClues = cluesIn(S.messages[msgId]);
  const foundHere = allClues.filter((c) => st.clues.has(c)).length;
  const rows = visible.map((c, i) => {
    const missing = (c.needs || []).filter((n) => !st.clues.has(n));
    const locked = missing.length > 0;
    return `<button class="choice px-box" ${locked ? "disabled" : `data-choice="${c.id}"`}>
      <span class="key">${i + 1}</span><span>${locked ? "???" : fmt(c.text)}</span>
      ${locked ? `<span class="lock">🔒 find ${missing.length} more clue${missing.length > 1 ? "s" : ""}</span>` : ""}</button>`;
  }).join("");
  return `${allClues.length ? `<div class="clue-counter">${img("lens")}CLUES IN THIS MESSAGE: ${foundHere}/${allClues.length}</div>` : ""}
    <div class="decide px-box"><div class="label"><span>WHAT DO YOU DO?</span>${sc.timer ? `<span id="tleft"></span>` : ""}</div>
    ${sc.timer ? `<div class="timer" id="tbar"><i></i></div>` : ""}${rows}</div>`;
}

let timerId = null;
function startTimerIfNeeded() {
  const sc = S.scenes[st.scene];
  if (!sc.timer || st.decided) return;
  if (!st.deadline) st.deadline = Date.now() + sc.timer * 1000;
  if (timerId) return;
  let lastSec = null;
  timerId = setInterval(() => {
    const left = Math.max(0, st.deadline - Date.now());
    const sec = Math.ceil(left / 1000);
    desk.querySelectorAll("#tbar").forEach((b) => { b.querySelector("i").style.width = `${(left / (sc.timer * 1000)) * 100}%`; b.classList.toggle("urgent", sec <= 5); });
    desk.querySelectorAll("#tleft").forEach((t) => (t.textContent = `${sec}s`));
    if (sec !== lastSec && sec <= 5 && sec > 0) SFX.tick();
    lastSec = sec;
    if (left <= 0) { stopTimer(); closeModal(); choose(sc.onTimeout, true); }
  }, 100);
}
function stopTimer() { clearInterval(timerId); timerId = null; }

async function goToScene(id) {
  const sc = S.scenes[id];
  if (!sc) { console.error("Missing scene", id); return; }
  st.scene = id; st.decided = !sc.decisionOn; st.deadline = null;
  if (sc.time) st.time = sc.time;
  if (sc.ending) return showEnding(id);
  for (const mid of sc.background || []) if (!st.inbox.some((m) => m.id === mid)) st.inbox.push({ id: mid, unread: !S.messages[mid].read });
  renderAll();
  if (sc.narration) narrate(sc.narration);
  for (const mid of sc.deliver || []) {
    await wait(900);
    if (st.scene !== id) return;
    st.inbox.push({ id: mid, unread: true });
    notify(mid);
    renderAll();
  }
}

function notify(mid) {
  const msg = S.messages[mid];
  SFX.notify();
  const t = el(`<div class="toast px-box">${img(msg.app === "mail" ? "mail" : "sms")}<div>
    <b>${msg.app === "mail" ? "NEW EMAIL" : "NEW MESSAGE"}</b><span>${esc(plain(msg.from))}</span>
    <span>${esc(plain(msg.subject || msg.body))}</span></div></div>`);
  t.onclick = () => { t.remove(); openApp(msg.app, mid); };
  const box = $(".toasts", desk);
  box.appendChild(t);
  while (box.children.length > 2) box.firstElementChild.remove();
  setTimeout(() => t.remove(), 4000);
}
function narrate(text) {
  desk.querySelector(".narration")?.remove();
  const n = el(`<div class="narration px-box">${fmt(text)}</div>`);
  desk.appendChild(n);
  setTimeout(() => n.remove(), 4500);
}

async function choose(choiceId, timedOut = false) {
  const sc = S.scenes[st.scene];
  const c = sc.choices.find((x) => x.id === choiceId);
  if (!c || st.decided) return;
  st.decided = true; stopTimer();
  st.history.push({ scene: st.scene, choice: c.id });
  remember("choices", `${st.scene}:${c.id}`);
  const srcTime = S.messages[sc.decisionOn].time;
  if (c.reply) st.sent.push({ to: sc.decisionOn, text: c.reply, time: addMin(srcTime, 1) });
  (c.setFlags || []).forEach((f) => st.flags.add(f));
  renderAll();
  /* response: "text" or { from, body } or a list of them. Shown as incoming messages
     in the same app (same chat for texts, a "Re:" email for mail). */
  const responses = [].concat(c.response || []);
  if (responses.length) {
    await wait(c.reply ? 900 : 400);
    const src = S.messages[sc.decisionOn];
    responses.forEach((r, i) => {
      const o = typeof r === "string" ? { body: r } : r;
      const rid = `${st.scene}__${c.id}__${i}`;
      S.messages[rid] = { app: o.app || src.app, address: o.address || src.address, time: o.time || addMin(srcTime, (c.reply ? 2 : 1) + i), from: o.from || src.from, attach: o.attach,
        subject: o.subject || (src.subject ? `Re: ${src.subject}` : undefined), body: o.body, mine: !!o.mine, call: !!o.call };
      st.inbox.push({ id: rid, unread: false });
      if (S.messages[rid].app === "mail") st.open.mail = rid;
    });
    SFX.notify();
    renderAll();
  }
  const changes = applyEffects(c.effects || {});
  const good = changes.reduce((s, x) => s + Math.sign(x.delta) * (x.key === "savings" ? 2 : 1), 0) >= 0;
  good ? SFX.good() : SFX.bad();
  showStatFx(changes);
  await wait(c.reply ? 700 : 250);
  modal(`<div class="label">${img(timedOut ? "warn" : "shield")}${timedOut ? "TIME RAN OUT" : "CONSEQUENCE"}</div>
    ${timedOut ? "" : `<div class="choice-echo">▶ ${fmt(c.text)}</div>`}
    ${c.card ? previewHtml(c.card) : ""}${c.preview ? previewHtml(c.preview) : ""}<p>${fmt(c.result || "")}</p>`, "CONTINUE", () => goToScene(resolveNext(c.next)), true, "result");
}
/* preview: what a link, PDF, page, payment or call actually looks like.
   kinds: profile, linkedin, pdf, web, upi, call, qr */
function previewHtml(p) {
  if (!p) return "";
  const lines = (arr, cls) => (arr || []).map((l) => `<div class="${cls}">${fmt(l)}</div>`).join("");
  if (p.kind === "pdf") return `<div class="pv pv-pdf px-box"><div class="pv-bar">📄 ${esc(p.file || "document.pdf")}<span>${esc(p.pages || "1 page")}</span></div>
    <div class="pv-paper">${p.letterhead ? `<div class="pv-letterhead">${fmt(p.letterhead)}</div>` : ""}${p.title ? `<div class="pv-title">${fmt(p.title)}</div>` : ""}
    ${lines(p.lines, "pv-line")}${p.table ? `<table class="pv-table">${p.table.map((r) => `<tr>${r.map((c) => `<td>${fmt(c)}</td>`).join("")}</tr>`).join("")}</table>` : ""}
    ${p.sign ? `<div class="pv-sign">${fmt(p.sign)}</div>` : ""}${p.stamp ? `<div class="pv-stamp">${esc(p.stamp)}</div>` : ""}</div></div>`;
  if (p.kind === "web") return `<div class="pv pv-web px-box"><div class="pv-bar"><span class="pv-lock">${p.secure === false ? "⚠" : "🔒"}</span><span class="pv-url">${esc(p.url)}</span></div>
    <div class="pv-page ${esc(p.theme || "")}">${p.brand ? `<div class="pv-brand">${fmt(p.brand)}</div>` : ""}${p.title ? `<div class="pv-title">${fmt(p.title)}</div>` : ""}
    ${lines(p.lines, "pv-line")}${(p.fields || []).map((f) => `<div class="pv-field"><span>${esc(f[0])}</span><div>${esc(f[1] || "")}</div></div>`).join("")}
    ${(p.buttons || []).map((b) => `<div class="pv-btn">${fmt(b)}</div>`).join("")}${lines(p.foot, "pv-foot")}</div></div>`;
  if (p.kind === "upi") return `<div class="pv pv-upi px-box"><div class="pv-tick">✔</div><div class="pv-amt">₹${esc(p.amount)}</div>
    <div class="pv-line">Paid to <b>${esc(p.to)}</b></div><div class="pv-foot">${esc(p.upi || "")}</div><div class="pv-foot">UPI Ref: ${esc(p.ref || "4471" + String(p.amount).replace(/\D/g, "") + "02")} · ${esc(p.time || "")}</div></div>`;
  if (p.kind === "call") return `<div class="pv pv-call px-box${p.audio ? " ringing" : ""}"><div class="pv-label">${esc(p.label || "📞 CALL")}</div><div class="pv-ring">📳</div><div class="pv-avatar">${esc(p.avatar || "👤")}</div>
    <div class="pv-name">${esc(p.who)}</div><div class="pv-foot">${esc(p.number || "")}</div>
    ${p.audio ? `<audio autoplay preload="auto" src="${esc(p.audio)}" onended="this.closest('.pv-call').classList.add('ended')"></audio>` : ""}</div>`;
  if (p.kind === "qr") return `<div class="pv pv-web px-box"><div class="pv-page" style="text-align:center">${qrSvg(p.seed || 7, 9)}${lines(p.lines, "pv-line")}</div></div>`;
  return cardHtml(p);
}
function qrSvg(seed, size = 5) {
  let x = seed * 9973, cells = "";
  const n = 21, fin = (r, c) => [[0, 0], [0, 14], [14, 0]].some(([a, b]) => r >= a && r < a + 7 && c >= b && c < b + 7);
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    let on;
    if (fin(r, c)) { const rr = r % 14 % 7, cc = c % 14 % 7; on = rr === 0 || rr === 6 || cc === 0 || cc === 6 || (rr > 1 && rr < 5 && cc > 1 && cc < 5); }
    else { x = (x * 1103515245 + 12345) % 2147483648; on = x % 100 < 48; }
    if (on) cells += `<rect x="${c}" y="${r}" width="1" height="1"/>`;
  }
  return `<svg class="qr" viewBox="-1 -1 23 23" style="width:${size}em;height:${size}em"><rect x="-1" y="-1" width="23" height="23" fill="#fff"/><g fill="#111">${cells}</g></svg>`;
}
/* card: a mock "screenshot" of a profile shown in the result popup.
   { kind, avatar, name, handle, badge, stats: [["18.2k","followers"]], bio, lines: ["..."] } */
function cardHtml(k) {
  const stats = (k.stats || []).map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("");
  const lines = (k.lines || []).map((l) => `<div class="pc-line">${fmt(l)}</div>`).join("");
  return `<div class="profile-card px-box ${esc(k.kind || "")}">
    <div class="pc-label">${esc(k.label || "SCREENSHOT")}</div>
    <div class="pc-head"><div class="pc-avatar">${esc(k.avatar || "🙂")}</div>
      <div><div class="pc-name">${esc(k.name)}${k.badge ? ` <span class="pc-badge">${esc(k.badge)}</span>` : ""}</div><div class="pc-handle">${esc(k.handle || "")}</div></div></div>
    ${stats ? `<div class="pc-stats">${stats}</div>` : ""}
    ${k.bio ? `<div class="pc-bio">${fmt(k.bio)}</div>` : ""}${lines}</div>`;
}
/* next can be "sceneId" or [{ ifFlag: "x", go: "a" }, { ifStat: { security: 80 }, go: "b" }, { go: "c" }]
   (first match wins; ifStat means "this stat is at least this number") */
function resolveNext(next) {
  if (!Array.isArray(next)) return next;
  const statOk = (n) => !n.ifStat || Object.entries(n.ifStat).every(([k, min]) => st.stats[k] >= min);
  const hit = next.find((n) => (!n.ifFlag || st.flags.has(n.ifFlag)) && statOk(n));
  return hit && hit.go;
}
const nextTargets = (next) => (Array.isArray(next) ? next.map((n) => n.go) : [next]);
function applyEffects(fx) {
  const out = [];
  for (const [k, d] of Object.entries(fx)) {
    const def = S.stats[k];
    if (!def) continue;
    const before = st.stats[k];
    st.stats[k] = clamp(before + d, def.min, def.max);
    if (st.stats[k] !== before) out.push({ key: k, delta: st.stats[k] - before });
  }
  renderTaskbar();
  return out;
}
function showStatFx(changes) {
  const box = $(".statfx", desk);
  for (const ch of changes) {
    const def = S.stats[ch.key];
    if (def.hidden) continue;
    const n = el(`<div class="px-box ${ch.delta > 0 ? "up" : "down"}">${ch.delta > 0 ? "▲" : "▼"} ${esc(def.label.toUpperCase())} ${ch.delta > 0 ? "+" : "−"}${esc(def.prefix || "")}${fmtNum(Math.abs(ch.delta))}</div>`);
    box.appendChild(n);
    setTimeout(() => n.remove(), 3500);
  }
}

/* ---------------------------------------------------------------
   13. Modal popup
   --------------------------------------------------------------- */
function modal(inner, btnText, onClose, blocking = true, cls = "") {
  closeModal();
  const m = el(`<div class="modal-wrap"><div class="modal px-box ${cls}">${inner}<div class="row" style="justify-content:flex-end"><button class="btn px-box">${btnText}</button></div></div></div>`);
  screen.appendChild(m);
  const done = () => { m.querySelectorAll("audio").forEach((x) => x.pause()); m.remove(); SFX.click(); onClose && onClose(); };
  $(".btn", m).onclick = done;
  if (!blocking) m.onclick = (e) => { if (e.target === m) done(); };
  $(".btn", m).focus();
}
function closeModal() { const w = screen.querySelector(".modal-wrap"); if (!w) return; w.querySelectorAll("audio").forEach((a) => a.pause()); w.remove(); }

/* ---------------------------------------------------------------
   14. Endings + flowchart
   --------------------------------------------------------------- */
function showEnding(id) {
  const sc = S.scenes[id], e = sc.ending;
  remember("endings", id);
  stopTimer();
  const ch = S.chapters.find((c) => c.id === st.chapter);
  const extra = (e.extra || []).filter((x) => st.flags.has(x.ifFlag)).map((x) => `<div class="ending-text">${fmt(x.text)}</div>`).join("");
  const stats = Object.entries(S.stats).filter(([, d]) => !d.hidden).map(([k, d]) => `<span>${img(d.icon || "shield")} ${esc(d.label)}: ${esc(d.prefix || "")}${fmtNum(st.stats[k])}</span>`).join("");
  const next = e.nextChapter && S.chapters.find((c) => c.id === e.nextChapter);
  setTimeout(() => {
    e.grade === "BAD" ? SFX.bad() : SFX.good();
    clearScreen();
    const o = overlay(`
      <div class="chapter-num">CHAPTER ${esc(ch.number)} · ENDING</div>
      <div class="grade px-box ${esc(e.grade || "")}">${esc(e.grade || "END")}</div>
      <div class="ending-title">${fmt(sc.title)}</div>
      <div class="ending-text">${fmt(e.text)}</div>${extra}
      ${e.lessons?.length ? `<ul class="lessons px-box">${e.lessons.map((l) => `<li>${fmt(l)}</li>`).join("")}</ul>` : ""}
      <div class="final-stats">${stats}</div>
      <div class="row" style="margin-top:0.6em">
        ${next ? `<button class="btn px-box" id="next">NEXT: CHAPTER ${esc(next.number)}</button>` : ""}
        <button class="btn ${next ? "alt" : ""} px-box" id="flow">FLOWCHART</button>
        <button class="btn alt px-box" id="again">REPLAY CHAPTER</button>
        <button class="btn alt px-box" id="menu">MAIN MENU</button>
      </div>
      <div class="small">Endings found: ${progress.endings.length} / ${totalEndings()}</div>`, "ending-wrap");
    $("#flow", o).onclick = () => { SFX.click(); flowchart(id); };
    $("#again", o).onclick = () => { SFX.click(); replayChapter(); };
    $("#menu", o).onclick = () => { SFX.click(); titleScreen(); };
    if (next) $("#next", o).onclick = () => { SFX.click(); chapterCard(next.id); };
  }, 900);
}

let chapterSnapshot = null; // state at chapter start, for replay
function replayChapter() {
  const snap = chapterSnapshot;
  st = { ...snap, stats: { ...snap.stats }, flags: new Set(snap.flags), clues: new Set(snap.clues), inbox: snap.inbox.map((m) => ({ ...m })), sent: [...snap.sent], open: { mail: null, sms: null } };
  chapterCard(snap.chapter);
}

function chapterScenes(startId) {
  const order = [], seen = new Set([startId]), queue = [startId];
  while (queue.length) {
    const id = queue.shift(); order.push(id);
    for (const c of S.scenes[id]?.choices || []) for (const n of nextTargets(c.next)) if (n && !seen.has(n)) { seen.add(n); queue.push(n); }
  }
  return order;
}

function flowchart(endingId) {
  const ch = S.chapters.find((c) => c.id === st.chapter);
  const ids = chapterScenes(ch.start);
  const taken = new Set(st.history.map((h) => `${h.scene}:${h.choice}`));
  const visited = new Set([...st.history.map((h) => h.scene), endingId]);
  const nodes = ids.filter((id) => !S.scenes[id].ending).map((id) => {
    const sc = S.scenes[id];
    const known = visited.has(id) || sc.choices.some((c) => progress.choices.includes(`${id}:${c.id}`));
    const edges = sc.choices.map((c) => {
      const key = `${id}:${c.id}`;
      const cls = taken.has(key) ? "taken" : progress.choices.includes(key) ? "seen" : "";
      const label = cls ? plain(c.hidden ? `(${c.text})` : c.text) : "??? undiscovered";
      const target = cls ? nextTargets(c.next).map((n) => S.scenes[n]?.title || n).join(" / ") : "???";
      return `<div class="edge ${cls}"><span>${taken.has(key) ? "■" : cls ? "□" : "·"}</span><span>${esc(label)}</span><span class="arrow">→ ${esc(target)}</span></div>`;
    }).join("");
    return `<div class="node px-box ${visited.has(id) ? "visited" : known ? "" : "unseen"}"><h4>${esc(known ? sc.title : "???")}</h4>${edges}</div>`;
  });
  const endings = ids.filter((id) => S.scenes[id].ending).map((id) =>
    `<span class="end-chip px-box ${id === endingId ? "now" : progress.endings.includes(id) ? "got" : ""}">${esc(progress.endings.includes(id) ? S.scenes[id].title : "??? LOCKED")}</span>`).join("");
  clearScreen();
  const o = overlay(`
    <div class="chapter-num">CHAPTER ${esc(ch.number)} · FLOWCHART</div>
    <div class="small">■ this run · □ an earlier run · ??? not found yet</div>
    <div class="flow">${nodes.join('<div class="flow-link"></div>')}</div>
    <div class="label" style="margin-top:1em">ENDINGS</div><div class="endings-row">${endings}</div>
    <div class="row" style="margin-top:1em"><button class="btn px-box" id="back">BACK</button><button class="btn alt px-box" id="again">REPLAY CHAPTER</button></div>`, "ending-wrap");
  $("#back", o).onclick = () => showEnding(endingId);
  $("#again", o).onclick = () => replayChapter();
}

/* snapshot state when a chapter starts so it can be replayed */
const _chapterCard = chapterCard;
chapterCard = function (chId) {
  _chapterCard(chId);
  chapterSnapshot = { ...st, stats: { ...st.stats }, flags: new Set(st.flags), clues: new Set(st.clues), inbox: st.inbox.map((m) => ({ ...m })), sent: [...st.sent] };
};

/* ---------------------------------------------------------------
   15. Keyboard: 1-9 picks a choice, Esc closes popups
   --------------------------------------------------------------- */
addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT") return;
  if (e.key === "Escape") closeModal();
  const n = parseInt(e.key, 10);
  if (n && !screen.querySelector(".modal-wrap")) {
    const btns = [...screen.querySelectorAll(".window.focus .choice")];
    const b = btns[n - 1];
    if (b && !b.disabled) b.click();
  }
});

/* ---------------------------------------------------------------
   16. Story checker: shows a red bar if story.js has broken links
   --------------------------------------------------------------- */
function validate() {
  const errs = [];
  const scenes = S.scenes, msgs = S.messages;
  const clueRefs = (txt) => [...String(txt || "").matchAll(/\[\[([\w-]+)\|/g)].map((m) => m[1]);
  for (const id of S.meta.prefill || []) if (!msgs[id]) errs.push(`meta.prefill: no message "${id}"`);
  for (const ch of S.chapters) if (!scenes[ch.start]) errs.push(`chapter ${ch.id}: start scene "${ch.start}" not found`);
  for (const [id, m] of Object.entries(msgs)) {
    if (!["mail", "sms"].includes(m.app)) errs.push(`message ${id}: app must be "mail" or "sms"`);
    for (const c of clueRefs(`${m.from} ${m.address} ${m.subject} ${m.body}`)) if (!S.clues[c]) errs.push(`message ${id}: clue "${c}" is not defined in clues`);
  }
  for (const [id, sc] of Object.entries(scenes)) {
    if (sc.ending) {
      if (sc.ending.nextChapter && !S.chapters.find((c) => c.id === sc.ending.nextChapter)) errs.push(`scene ${id}: nextChapter "${sc.ending.nextChapter}" not found`);
      continue;
    }
    for (const mid of sc.deliver || []) if (!msgs[mid]) errs.push(`scene ${id}: delivers missing message "${mid}"`);
    for (const mid of sc.background || []) if (!msgs[mid]) errs.push(`scene ${id}: background message "${mid}" not found`);
    if (!sc.decisionOn) errs.push(`scene ${id}: needs decisionOn (or an ending)`);
    else if (!msgs[sc.decisionOn]) errs.push(`scene ${id}: decisionOn message "${sc.decisionOn}" not found`);
    if (!sc.choices?.length) errs.push(`scene ${id}: has no choices`);
    for (const c of sc.choices || []) {
      for (const n of nextTargets(c.next)) if (!scenes[n]) errs.push(`scene ${id} → choice ${c.id}: next scene "${n}" not found`);
      for (const n of c.needs || []) if (!S.clues[n]) errs.push(`scene ${id} → choice ${c.id}: needs unknown clue "${n}"`);
      for (const k of Object.keys(c.effects || {})) if (!S.stats[k]) errs.push(`scene ${id} → choice ${c.id}: unknown stat "${k}"`);
    }
    if (sc.timer && !sc.choices?.find((c) => c.id === sc.onTimeout)) errs.push(`scene ${id}: timer set but onTimeout choice "${sc.onTimeout}" not found`);
    if (sc.choices && !sc.choices.some((c) => !c.hidden && !(c.needs || []).length && !c.needsFlag)) errs.push(`scene ${id}: every choice is locked; add at least one that needs no clues`);
  }
  if (errs.length) {
    console.warn("STORY PROBLEMS:\n" + errs.join("\n"));
    document.body.appendChild(el(`<div class="story-errors" style="position:fixed">⚠ story.js has ${errs.length} problem(s):<br>${errs.map(esc).join("<br>")}</div>`));
  }
}

/* ---------------------------------------------------------------
   17. Start
   --------------------------------------------------------------- */
validate();
const jump = new URLSearchParams(location.search).get("scene");
if (jump && S.scenes[jump]) {
  st = newState(S.meta.defaultName);
  S.meta.prefill.forEach((id) => st.inbox.push({ id, unread: false }));
  const ch = S.chapters.find((c) => chapterScenes(c.start).includes(jump)) || S.chapters[0];
  st.chapter = ch.id;
  chapterSnapshot = { ...st, stats: { ...st.stats }, flags: new Set(), clues: new Set(), inbox: st.inbox.map((m) => ({ ...m })), sent: [] };
  buildDesktop(); goToScene(jump);
} else {
  boot();
}
})();
