/* Jalur Grammar — shared engine: rendering, speech, quizzes. No build step, works on file:// and GitHub Pages. */
(function () {
  "use strict";
  const U = (window.__UNITS = window.__UNITS || {});
  window.registerUnit = function (data) { U[data.id] = data; };

  // ---------- helpers ----------
  const $ = (s, r = document) => r.querySelector(s);
  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "html") n.innerHTML = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (const c of kids.flat()) if (c != null && c !== false) n.append(c.nodeType ? c : document.createTextNode(String(c)));
    return n;
  }
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // light markup: **bold**, ==highlight==, *italic*
  function rich(s, lang) {
    return lessonRefs(esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/==(.+?)==/g, "<mark>$1</mark>")
      .replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, "$1<i>$2</i>"), lang, true);
  }
  const R = (tag, text, attrs = {}) => el(tag, Object.assign({ html: rich(text, attrs.lang) }, attrs));
  const plain = (s, lang) => lessonRefs(String(s ?? "").replace(/\*\*|==|\*/g, ""), lang, false);
  // Lesson files say "unit 21" (the source-book number). Learners see lesson numbers, so show "lesson 25" / "pelajaran 25".
  let LESSONS = null;
  function lessonRefs(text, lang, link) {
    if (!/unit/i.test(text) || !window.SYLLABUS) return text;
    LESSONS = LESSONS || Object.fromEntries(courseIndex().map((u) => [u.id, u]));
    const idn = lang === "id", cap = (U, w) => (U === "U" ? w[0].toUpperCase() + w.slice(1) : w);
    return text
      .replace(/\b([Uu])nits? ((?:s\d\d|\d{1,3})(?:(?:[–-]|, (?:and |dan )?| and | dan | or | atau )(?:s\d\d|\d{1,3}))*)/g, (all, U, list) => {
        const t = list.split(/([–-]|, (?:and |dan )?| and | dan | or | atau )/), ids = [];
        const uid = (x) => (x[0] === "s" ? x : "u" + x.padStart(3, "0"));
        for (let i = 0; i < t.length; i += 2) {
          if (i && /^[–-]$/.test(t[i - 1])) for (let n = +t[i - 2] + 1; n < +t[i]; n++) ids.push(uid(String(n)));
          ids.push(uid(t[i]));
        }
        if (ids.some((x) => !LESSONS[x])) return all;
        const or = / or | atau /.test(list), join = idn ? (or ? " atau " : " dan ") : or ? " or " : " and ";
        const out = ids.map((x) => LESSONS[x]).sort((a, b) => a.no - b.no).map((u) => (link ? `<a class="lref" href="unit.html?u=${u.id}" title="${esc(u.title)}">${u.no}</a>` : u.no));
        const last = out.pop();
        return cap(U, idn ? "pelajaran" : out.length ? "lessons" : "lesson") + " " + (out.length ? out.join(", ") + join : "") + last;
      })
      .replace(/\b([Uu])nit ini\b/g, (m, U) => cap(U, "pelajaran") + " ini").replace(/\b([Tt]his) unit\b/g, "$1 lesson");
  }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const arr = (x) => (x == null ? [] : Array.isArray(x) ? x : [x]);
  function norm(s, loose) {
    let t = String(s ?? "").toLowerCase().replace(/[’‘`´]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();
    t = t.replace(/\s+([,.!?;:])/g, "$1").replace(/[.!?]+$/, "").trim();
    if (loose) t = t.replace(/[,;:"]/g, "").replace(/\s+/g, " ").trim();
    return t;
  }
  // ---------- same sentence, written another way ----------
  // "we're" = "we are", "six" = "6", "apologised" = "apologized". Used for dictation and for corrected sentences.
  const NUM = Object.fromEntries("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split(" ").map((w, i) => [w, String(i)]).concat([["thirty", "30"], ["forty", "40"], ["fifty", "50"], ["sixty", "60"]]));
  const SPELL = [[/^(apolog|real|organ|recogn)iz/, "$1is"], [/^(neighb|col|fav|behavi)or/, "$1our"], [/^(cancel|travel)(ed|ing)$/, "$1l$2"], [/^center/, "centre"], [/^theater/, "theatre"], [/^gray/, "grey"], [/^ok$/, "okay"]];
  const V3 = /^(been|got|had|sent|gone|left|eaten|seen|written|bought|forgotten|known|become|taken|given|met|told|heard|spoken|driven|found|come|drunk|slept)$/;
  const ADV = /^(never|always|just|already|only|also|still|ever|not)$/, PRON = /^(i|you|he|she|it|we|they)$/;
  const WHO = /^(he|she|it|that|there|here|what|who|where|when|how|somebody|someone|everybody|everyone|nobody|something|everything|nothing)'s$/;
  // written = true keeps commas and hyphens, because the learner sees the sentence and those can be the point
  function words(text, written) {
    let t = String(text ?? "").toLowerCase().replace(/[’‘`´]/g, "'").replace(/\b(mr|mrs|ms|dr)\./g, "$1").replace(/["“”]/g, "");
    t = written ? t.replace(/\s*,\s*/g, " , ").replace(/[.!?;:]+/g, " ") : t.replace(/[.,!?;:–—-]+/g, " ");
    const w = t.replace(/\bcannot\b/g, "can not").replace(/\banymore\b/g, "any more").replace(/\balright\b/g, "all right").split(/\s+/).filter(Boolean), out = [];
    w.forEach((x, i) => {
      let j = i + 1; while (ADV.test(w[j] || "")) j++;
      const next = w[j] || "";
      if (x === "let's") out.push("let", "us");
      // "hasn't she?" cannot be written "has not she?", so a tag or question keeps its short form
      else if (/n't$/.test(x) && x !== "n't") { if (PRON.test(w[i + 1] || "")) out.push(x); else out.push({ "can't": "can", "won't": "will", "shan't": "shall" }[x] || x.slice(0, -3), "not"); }
      else if (/^i'm$/.test(x)) out.push("i", "am");
      else if (/'re$/.test(x)) out.push(x.slice(0, -3), "are");
      else if (/'ve$/.test(x)) out.push(x.slice(0, -3), "have");
      else if (/'ll$/.test(x)) out.push(x.slice(0, -3), "will");
      else if (/'d$/.test(x)) out.push(x.slice(0, -2), next === "better" || V3.test(next) || (/ed$/.test(next) && !/^(need|feed|speed|succeed)$/.test(next)) ? "had" : "would");
      else if (WHO.test(x)) out.push(x.slice(0, -2), V3.test(next) ? "has" : "is");
      else { x = NUM[x] || x; SPELL.forEach(([a, b]) => (x = x.replace(a, b))); out.push(x); }
    });
    return out;
  }
  // What is different, word by word: [{ got: [...], want: [...] }]
  function wordDiff(a, b) {
    const n = a.length, m = b.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0)), out = [];
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    let i = 0, j = 0, cur = null;
    while (i < n || j < m) {
      if (i < n && j < m && a[i] === b[j]) { cur = null; i++; j++; continue; }
      if (!cur) out.push((cur = { got: [], want: [] }));
      if (j < m && (i >= n || L[i][j + 1] >= L[i + 1][j])) cur.want.push(b[j++]); else cur.got.push(a[i++]);
    }
    return out;
  }
  function diffText(typed, right, written) {
    const a = words(typed, written), b = words(right, written), d = wordDiff(a, b), miss = [], extra = [], swap = [];
    if (a.length === b.length && a.slice().sort().join(" ") === b.slice().sort().join(" ")) return "Katanya sudah lengkap, tapi urutannya belum tepat.";
    if (!d.length || d.reduce((k, x) => k + Math.max(x.got.length, x.want.length), 0) > Math.max(3, b.length / 2)) return null; // too different to explain word by word
    const show = (x) => (x === "," ? "tanda koma" : `**${x === "i" ? "I" : x}**`);
    d.forEach(({ got, want }) => {
      if (got.length && got.length === want.length) got.forEach((g, k) => swap.push(`kamu tulis ${show(g)}, seharusnya ${show(want[k])}`));
      else if (got.length && want.length) swap.push(`kamu tulis **${got.join(" ")}**, seharusnya **${want.join(" ")}**`);
      else if (want.length) miss.push(...want); else extra.push(...got);
    });
    const parts = [];
    if (miss.length) parts.push("kurang " + miss.map(show).join(", "));
    if (extra.length) parts.push(extra.map(show).join(", ") + " tidak perlu");
    return "Yang perlu diperbaiki: " + parts.concat(swap).join("; ") + ".";
  }

  function params() { return new URLSearchParams(location.search); }
  function loadScript(src) {
    return new Promise((res, rej) => { const s = el("script", { src }); s.onload = res; s.onerror = () => rej(new Error(src)); document.head.append(s); });
  }
  async function loadUnit(id) { if (!U[id]) await loadScript(`data/units/${id}.js`); return U[id]; }

  // Where each unit sits in the source PDF (English Grammar in Use, 5th ed., 2019).
  // Verified for all 145 units: unit N = PDF pages 2N+12 (explanation) and 2N+13 (exercises) = book pages 2N–2N+1.
  function pdfRef(id) {
    if (id[0] !== "u") return { short: "Pelajaran tambahan", long: "pelajaran tambahan untuk pemula, tidak ada di buku Murphy." };
    const n = +id.slice(1);
    return { n, short: `Murphy Unit ${n} · PDF hal. ${2 * n + 12}–${2 * n + 13}`,
      long: `Murphy, English Grammar in Use (5th ed.), Unit ${n}. Halaman ${2 * n}–${2 * n + 1} di buku cetak, atau halaman ${2 * n + 12}–${2 * n + 13} kalau kamu membuka file PDF-nya.` };
  }

  // ---------- course index ----------
  function courseIndex() {
    const S = window.SYLLABUS, list = [];
    S.modules.forEach((m) => m.units.forEach(([id, title, gloss]) => list.push({ id, title, gloss, module: m, level: S.levels.find((l) => l.id === m.level) })));
    list.forEach((u, i) => (u.no = i + 1));
    return list;
  }

  // ---------- speech ----------
  // Name of the recording for a sentence. tools/build_audio.py gets the same key through tools/list_speech.js.
  function audioKey(text) {
    const t = plain(text).trim(); let a = 0x811c9dc5, b = 0x9e3779b9;
    for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = Math.imul(a ^ c, 0x01000193); b = Math.imul(b ^ c, 0x85ebca6b); b ^= b >>> 13; }
    return (a >>> 0).toString(16).padStart(8, "0") + (b >>> 0).toString(16).padStart(8, "0");
  }
  // Choices kept on this device. The first allowed value is the default.
  const Store = {
    get(k, allowed) { try { const v = localStorage.getItem("jg-" + k); return allowed.includes(v) ? v : allowed[0]; } catch (e) { return allowed[0]; } },
    set(k, v) { try { localStorage.setItem("jg-" + k, v); } catch (e) {} }
  };
  const Speech = {
    rate: Store.get("rate", ["1", "0.75", "1.15"]) * 1, accent: Store.get("accent", ["en-GB", "en-US"]), voices: [],
    ok: "speechSynthesis" in window,
    init() {
      if (!this.ok) return;
      const load = () => (this.voices = speechSynthesis.getVoices().filter((v) => /^en[-_]/i.test(v.lang)));
      load(); speechSynthesis.onvoiceschanged = load;
    },
    voice() {
      const want = this.accent.toLowerCase();
      const vs = this.voices.filter((v) => v.lang.replace("_", "-").toLowerCase().startsWith(want));
      return vs.find((v) => /natural|premium|enhanced|samantha|daniel|google/i.test(v.name)) || vs[0] || this.voices[0] || null;
    },
    // British = the recordings in audio/ (two Google Cloud voices). American, or a missing file = the voice of this device.
    player: null, turn: 0,
    say(text, btn) {
      const turn = ++this.turn, off = () => btn && btn.classList.remove("playing", "loading");
      if (this.player) this.player.pause();
      if (this.ok) speechSynthesis.cancel();
      document.querySelectorAll(".say.playing, .say.loading").forEach((b) => b.classList.remove("playing", "loading"));
      if (this.accent !== "en-GB") return this.device(text, btn, off);
      const key = audioKey(text), p = (this.player = this.player || new Audio()), fail = () => { if (turn === this.turn) { off(); this.device(text, btn, off); } };
      if (btn) btn.classList.add("loading");
      p.onplaying = () => { if (btn && turn === this.turn) { btn.classList.remove("loading"); btn.classList.add("playing"); } };
      p.onended = () => { if (turn === this.turn) off(); }; p.onerror = fail;
      p.src = `audio/${key.slice(0, 2)}/${key}.mp3`;
      p.preservesPitch = true; p.defaultPlaybackRate = p.playbackRate = this.rate;
      const go = p.play(); if (go) go.catch((e) => { if (e.name !== "AbortError" && !p.error) fail(); });
    },
    stop() { this.turn++; if (this.player) this.player.pause(); if (this.ok) speechSynthesis.cancel(); document.querySelectorAll(".say.playing, .say.loading").forEach((b) => b.classList.remove("playing", "loading")); },
    device(text, btn, off) {
      if (!this.ok) { alert("Suara tidak bisa diputar. Cek koneksi internetmu, lalu coba lagi."); return; }
      const u = new SpeechSynthesisUtterance(plain(text)), v = this.voice(); if (v) u.voice = v;
      u.lang = v ? v.lang : this.accent; u.rate = this.rate * 0.9;
      if (btn) { btn.classList.add("playing"); u.onend = u.onerror = off; }
      speechSynthesis.speak(u);
    }
  };
  Speech.init();
  const SPEAKER = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/><path d="M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const sayBtn = (text, label) => { if (/✘/.test(text)) return null; /* never read a wrong example aloud */ const b = el("button", { class: "say", type: "button", "aria-label": label || "Dengarkan: " + plain(text), html: SPEAKER }); b.onclick = () => Speech.say(text, b); return b; };
  // A row of choices. Every copy on the page follows when one of them changes.
  function seg(label, options, get, set) {
    const btns = options.map(([v, t]) => el("button", { type: "button", onclick: () => { set(v); document.dispatchEvent(new Event("jg-set")); } }, t));
    const draw = () => btns.forEach((b, i) => b.setAttribute("aria-pressed", String(options[i][0] === get())));
    document.addEventListener("jg-set", draw); draw();
    return el("div", { class: "seg", role: "group", "aria-label": label }, el("span", { class: "seg-label" }, label), el("div", { class: "seg-opts" }, btns));
  }
  const speedRow = () => seg("Kecepatan suara", [["0.75", "Pelan"], ["1", "Normal"], ["1.15", "Cepat"]], () => String(Speech.rate), (v) => { Speech.rate = +v; Store.set("rate", v); });
  function openSettings() {
    let box = document.getElementById("setelan");
    if (!box) {
      const onOff = (label, get, set) => seg(label, [["1", "Nyala"], ["0", "Mati"]], () => (get() ? "1" : "0"), (v) => set(v === "1"));
      box = el("dialog", { id: "setelan", "aria-labelledby": "setelan-judul" }, el("h2", { id: "setelan-judul" }, "Setelan"),
        speedRow(),
        seg("Aksen", [["en-GB", "Inggris (British)"], ["en-US", "Amerika (suara HP)"]], () => Speech.accent, (v) => { Speech.accent = v; Store.set("accent", v); }),
        seg("Penjelasan bahasa Indonesia", [["auto", "Hanya di Level 1"], ["1", "Selalu"], ["0", "Lewat tombol"]], () => Pref.get() ?? "auto", (v) => (v === "auto" ? Pref.auto() : setIndo(v === "1"))),
        onOff("Animasi waktu lulus", () => Fx.get("fx"), (v) => Fx.set("fx", v)),
        onOff("Suara waktu lulus", () => Fx.get("snd"), (v) => { Fx.set("snd", v); if (v) Fx.chime(); }),
        el("p", { class: "fine" }, "Pilihanmu disimpan di browser ini."),
        el("button", { class: "btn", type: "button", onclick: () => box.close() }, "Selesai"));
      box.addEventListener("click", (e) => { if (e.target === box) box.close(); }); // a tap outside closes it
      document.body.append(box);
    }
    document.dispatchEvent(new Event("jg-set")); box.showModal();
  }

  // ---------- Indonesian toggle ----------
  function idToggle(text, label, open) {
    if (!text || (Array.isArray(text) && !text.length)) return [];
    const box = Array.isArray(text) ? el("div", { class: "id-text", lang: "id" }, el("ul", { style: "margin:0;padding-left:20px" }, text.map((t) => R("li", t, { lang: "id" }))))
      : R("div", text, { class: "id-text", lang: "id" });
    const b = el("button", { class: "id-btn", type: "button", "aria-expanded": "false" }, label || "Jelaskan dalam Bahasa Indonesia");
    b.onclick = () => { const o = box.classList.toggle("open"); b.setAttribute("aria-expanded", o); b.textContent = o ? "Sembunyikan Bahasa Indonesia" : label || "Jelaskan dalam Bahasa Indonesia"; };
    if (open) b.onclick();
    return [b, box];
  }
  // One switch for every Indonesian explanation on the page. The choice is remembered on this device.
  const Pref = { get() { try { return localStorage.getItem("jg-id"); } catch (e) { return null; } }, set(v) { try { localStorage.setItem("jg-id", v ? "1" : "0"); } catch (e) {} }, auto() { try { localStorage.removeItem("jg-id"); } catch (e) {} document.body.classList.toggle("lang-id", document.body.dataset.level === "L1"); } };
  // Until the learner chooses, Level 1 shows the Indonesian explanations and higher levels hide them.
  function setIndo(on) { Pref.set(on); document.body.classList.toggle("lang-id", on); document.dispatchEvent(new Event("jg-set")); }
  function idPill(level) {
    document.body.dataset.level = level;
    document.body.classList.toggle("lang-id", Pref.get() === null ? level === "L1" : Pref.get() === "1");
    const b = el("button", { class: "pill", type: "button", onclick: () => setIndo(!document.body.classList.contains("lang-id")) });
    const draw = () => { const on = document.body.classList.contains("lang-id"); b.setAttribute("aria-pressed", on); b.textContent = "Indonesia: " + (on ? "nyala" : "mati"); b.title = "Penjelasan bahasa Indonesia"; };
    document.addEventListener("jg-set", draw); draw();
    return b;
  }
  function topbar() {
    return el("header", { class: "topbar" }, el("div", { class: "wrap" },
      el("a", { class: "brand", href: "index.html" }, el("span", { class: "brand-mark", "aria-hidden": "true" },
        el("i", { style: "background:#2E6BE6" }), el("i", { style: "background:#D98A00" }), el("i", { style: "background:#B8306F" })), "Jalur Grammar"),
      el("nav", { "aria-label": "Menu utama" },
        el("a", { href: "index.html#peta" }, "Peta belajar"),
        el("a", { href: "glossary.html" }, "Istilah"),
        el("a", { href: "test.html?placement=1" }, "Tes penempatan"),
        el("button", { class: "gear", type: "button", onclick: openSettings, "aria-label": "Setelan", html: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/></svg><span>Setelan</span>' }))));
  }
  // ---------- PROGRESS ----------
  // Best test score per lesson and module as [correct, questions], plus the last opened lesson. Kept in this browser only (localStorage), never sent anywhere.
  const moduleSize = (m) => m.units.length * Math.max(2, Math.ceil(12 / m.units.length)); // questions in a module test
  // ---------- STREAK ----------
  // days = sorted local day numbers (days since 1970) on which the learner finished a test or answered 10 practice questions.
  // One missed day is forgiven, at most once in any 7 days. Rest days do not add to the count.
  const Streak = {
    GOAL: 10,
    today() { const t = new Date(); return Math.floor((t.getTime() - t.getTimezoneOffset() * 60000) / 864e5); },
    calc(days, today) {
      let run = 0, best = 0, prev = null, rest = -99; const rests = [];
      const free = (d) => d - rest >= 7; // may day d be a rest day?
      days.filter((d) => d <= today).forEach((d) => {
        if (prev != null && d - prev === 1) run++;
        else if (prev != null && d - prev === 2 && free(d - 1)) { rest = d - 1; rests.push(rest); run++; }
        else { run = 1; rest = -99; }
        prev = d; best = Math.max(best, run);
      });
      const gap = prev == null ? 99 : today - prev;
      if (gap === 2 && free(today - 1)) { rest = today - 1; rests.push(rest); } else if (gap > 1) { run = 0; rest = -99; }
      return { run, best, done: gap === 0, rests, restLeft: today - rest >= 7 };
    },
    // Adds activity for today. Returns the new streak the moment today starts to count, otherwise null.
    add(questions) {
      const d = Progress.load(), t = this.today();
      if (d.days.includes(t)) return null;
      const n = (d.count[0] === t ? d.count[1] : 0) + questions;
      d.count = [t, Math.min(n, this.GOAL)];
      if (n >= this.GOAL) d.days = d.days.concat(t).sort((a, b) => a - b);
      const s = this.calc(d.days, t); d.record = Math.max(d.record, s.best);
      return Progress.save(d) && n >= this.GOAL ? s.run : null;
    }
  };

  const Progress = {
    KEY: "jg-progress",
    slots() { const S = window.SYLLABUS; return S.modules.flatMap((m) => m.units.map((u) => u[0])).sort().concat(S.modules.map((m) => m.id).sort()); },
    clean(d) { // trust nothing that comes from storage or a pasted code
      const best = {}, ok = this.slots();
      if (d && typeof d.best === "object" && d.best) ok.forEach((id) => { const v = d.best[id]; if (Array.isArray(v) && v.length === 2 && v.every(Number.isInteger) && v[0] >= 0 && v[1] > 0 && v[1] <= 250 && v[0] <= v[1]) best[id] = [v[0], v[1]]; });
      const day = (x) => Number.isInteger(x) && x > 20000 && x < 60000;
      const days = d && Array.isArray(d.days) ? [...new Set(d.days.filter(day))].sort((a, b) => a - b).slice(-1500) : [];
      const record = d && Number.isInteger(d.record) && d.record > 0 && d.record < 10000 ? d.record : 0;
      const count = d && Array.isArray(d.count) && day(d.count[0]) && Number.isInteger(d.count[1]) && d.count[1] >= 0 ? [d.count[0], d.count[1]] : [0, 0];
      return { best, last: d && ok.includes(d.last) && d.last[0] !== "M" ? d.last : null, days, record, count };
    },
    load() { try { return this.clean(JSON.parse(localStorage.getItem(this.KEY))); } catch (e) { return this.clean(null); } },
    save(d) { try { localStorage.setItem(this.KEY, JSON.stringify(d)); return true; } catch (e) { return false; } },
    clear() { try { localStorage.removeItem(this.KEY); } catch (e) {} },
    works() { try { localStorage.setItem("jg-test", "1"); localStorage.removeItem("jg-test"); return true; } catch (e) { return false; } },
    open(id) { const d = this.load(); d.last = id; this.save(d); },
    // returns the line shown under a test result
    better(a, b) { return !b || a[0] / a[1] > b[0] / b[1]; },
    record(id, now) {
      const d = this.load(), old = d.best[id], up = this.better(now, old);
      if (up) d.best[id] = now;
      if (!this.save(d)) return "Browser ini tidak mengizinkan penyimpanan, jadi nilai ini tidak tersimpan.";
      return up ? "Nilai ini tersimpan di browser ini." : `Nilai terbaikmu tetap ${old[0]}/${old[1]}.`;
    },
    any(d) { return !!d.last || d.days.length > 0 || Object.keys(d.best).length > 0; },
    passed(d, id) { const b = d.best[id]; return !!b && b[0] / b[1] >= 0.8; },
    label(d, id) { const b = d.best[id]; return !b ? "Belum ambil" : (this.passed(d, id) ? "✓ Lulus " : "Belum lulus ") + b[0] + "/" + b[1]; },
    state(d, id) { return !d.best[id] ? "none" : this.passed(d, id) ? "ok" : "try"; },
    // the last opened lesson, or the next one that is not passed yet
    next(d, idx) {
      const at = idx.findIndex((u) => u.id === d.last), from = at < 0 ? 0 : at;
      return idx.slice(from).concat(idx.slice(0, from)).find((u) => !this.passed(d, u.id)) || null;
    },
    // backup code: version, last lesson, one byte per slot (0 = not taken, otherwise correct answers + 1),
    // streak record (2 bytes), newest active day (2 bytes), the 365 days before it as bits (46 bytes), checksum.
    // The number of questions is not in the code: a lesson test has 10, a module test has moduleSize(m).
    toCode(d) {
      const ids = this.slots(), top = d.days[d.days.length - 1] || 0, bits = new Array(46).fill(0);
      d.days.forEach((x) => { const k = top - x; if (k < 368) bits[k >> 3] |= 1 << (k & 7); });
      const b = [2, d.last ? ids.indexOf(d.last) + 1 : 0, ...ids.map((id) => (d.best[id] ? d.best[id][0] + 1 : 0)), d.record >> 8, d.record & 255, top >> 8, top & 255, ...bits];
      b.push(b.reduce((a, x, i) => (a + x * (i + 1)) % 251, 0));
      return "JG1-" + btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    },
    fromCode(code) {
      const t = String(code).replace(/\s+/g, ""), ids = this.slots();
      if (!/^JG1-[\w-]+$/.test(t)) return null;
      let b; try { b = [...atob(t.slice(4).replace(/-/g, "+").replace(/_/g, "/"))].map((c) => c.charCodeAt(0)); } catch (e) { return null; }
      if (b.length !== ids.length + 53 || b[0] !== 2) return null;
      const sum = b.pop(); if (b.reduce((a, x, i) => (a + x * (i + 1)) % 251, 0) !== sum) return null;
      const best = {}; const size = (id) => (id[0] === "M" ? moduleSize(window.SYLLABUS.modules.find((m) => m.id === id)) : 10);
      ids.forEach((id, i) => { if (b[i + 2]) best[id] = [Math.min(b[i + 2] - 1, size(id)), size(id)]; });
      const x = b.slice(ids.length + 2), top = x[2] * 256 + x[3], days = [];
      if (top) x.slice(4).forEach((v, i) => { for (let k = 0; k < 8; k++) if (v & (1 << k)) days.push(top - i * 8 - k); });
      return this.clean({ best, last: ids[b[1] - 1], days, record: x[0] * 256 + x[1] });
    },
    merge(a, b) { const best = Object.assign({}, a.best); for (const id in b.best) if (this.better(b.best[id], best[id])) best[id] = b.best[id];
      return this.clean({ best, last: b.last || a.last, days: a.days.concat(b.days), record: Math.max(a.record, b.record), count: a.count }); }
  };

  // ---------- SAVED ANSWERS ----------
  // One entry per lesson or module: t = the best test attempt, d = Dengar, l = Latihan. Each answer carries a fingerprint
  // of its question, so an answer is never shown under a question that was changed later. Not part of the backup code.
  const Answers = {
    KEY: "jg-a:",
    print: (it) => audioKey([it.type || "listen", it.q, it.say, arr(it.words).join(" "), arr(it.options).join("|")].join("~")).slice(0, 8),
    get(id) { try { const d = JSON.parse(localStorage.getItem(this.KEY + id)); return d && typeof d === "object" ? d : {}; } catch (e) { return {}; } },
    set(id, part, v) { const d = this.get(id); if (v == null) delete d[part]; else d[part] = v; try { localStorage.setItem(this.KEY + id, JSON.stringify(d)); } catch (e) {} },
    clear() { try { Object.keys(localStorage).filter((k) => k.startsWith(this.KEY)).forEach((k) => localStorage.removeItem(k)); } catch (e) {} }
  };

  // ---------- CELEBRATION ----------
  // Learner's choice, kept on this device: fx = moving effects (on), snd = sound (off). The system setting for less motion always wins.
  const Fx = {
    get(k) { try { const v = localStorage.getItem("jg-" + k); return v == null ? k === "fx" : v === "1"; } catch (e) { return k === "fx"; } },
    set(k, on) { try { localStorage.setItem("jg-" + k, on ? "1" : "0"); } catch (e) {} },
    moving() { return this.get("fx") && !matchMedia("(prefers-reduced-motion: reduce)").matches; },
    confetti(perfect) {
      if (!this.moving()) return;
      const c = el("canvas", { class: "confetti", "aria-hidden": "true" }), W = innerWidth, H = innerHeight, r = Math.min(devicePixelRatio || 1, 2), g = c.getContext("2d");
      c.width = W * r; c.height = H * r; g.scale(r, r); document.body.append(c);
      const colors = perfect ? ["#FFC928", "#FFE27A", "#D98A00", "#2E6BE6", "#fff"] : ["#2E6BE6", "#D98A00", "#B8306F", "#FFE27A", "#12805C"];
      // two bursts from the lower corners, falling like paper
      const bits = Array.from({ length: perfect ? 170 : 110 }, (_, i) => { const left = i % 2, a = (left ? -60 : -120) * Math.PI / 180 + (Math.random() - 0.5) * 0.9, v = (0.55 + Math.random() * 0.6) * Math.min(H, 900) * 1.25;
        return { x: left ? -10 : W + 10, y: H * 0.8, vx: Math.cos(a) * v * (W < 600 ? 0.55 : 1), vy: Math.sin(a) * v, w: 6 + Math.random() * 6, h: 4 + Math.random() * 5, t: Math.random() * 6, s: 3 + Math.random() * 7, c: colors[i % colors.length] }; });
      const life = perfect ? 3000 : 2400; let start = null, last = null;
      const step = (now) => { start ??= now; const dt = Math.min((now - (last ?? now)) / 1000, 0.05), age = now - start; last = now;
        g.clearRect(0, 0, W, H); g.globalAlpha = Math.max(0, Math.min(1, (life - age) / 500));
        bits.forEach((b) => { b.vy += 1100 * dt; b.vx *= 1 - 1.1 * dt; b.vy = Math.min(b.vy, 260); b.x += b.vx * dt; b.y += b.vy * dt; b.t += b.s * dt;
          g.save(); g.translate(b.x, b.y); g.rotate(b.t); g.scale(1, Math.cos(b.t * 1.7)); g.fillStyle = b.c; g.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); g.restore(); });
        if (age < life) requestAnimationFrame(step); else c.remove(); };
      requestAnimationFrame(step); setTimeout(() => c.remove(), life + 1500);
    },
    chime(perfect) {
      if (!this.get("snd")) return;
      try { const A = new (window.AudioContext || window.webkitAudioContext)(); (perfect ? [523, 659, 784, 1047] : [523, 659, 784]).forEach((f, i) => { const o = A.createOscillator(), v = A.createGain(), t = A.currentTime + i * 0.11;
        o.type = "triangle"; o.frequency.value = f; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(0.16, t + 0.02); v.gain.exponentialRampToValueAtTime(0.001, t + 0.45); o.connect(v).connect(A.destination); o.start(t); o.stop(t + 0.5); });
        setTimeout(() => A.close(), 1500); } catch (e) {}
    },
    countUp(node, to) { // the final number is in the page from the start, so nothing is lost if the animation is off
      if (!this.moving() || !to) return;
      const t0 = performance.now(), step = (t) => { const k = Math.min(1, (t - t0) / 800); node.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + "%"; if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step); setTimeout(() => (node.textContent = to + "%"), 1200);
    }
  };
  const streakText = (n) => (n === 1 ? "Hari ini tercatat. Streak-mu mulai dari hari ini." : `Hari ini tercatat. Streak-mu sekarang ${n} hari.`);
  function toast(text) {
    document.querySelectorAll(".toast").forEach((x) => x.remove());
    const t = el("div", { class: "toast", role: "status" }, el("span", { "aria-hidden": "true" }, "🔥"), text); document.body.append(t); setTimeout(() => t.remove(), 5000);
  }

  const footer = () => el("footer", { class: "site" }, el("div", { class: "wrap" },
    "Materi, contoh, dan soal ditulis khusus untuk situs ini. Suaranya dibuat dengan AI dari Google Cloud, bukan rekaman orang."));

  // ---------- visuals ----------
  function timeline(v) {
    const small = window.innerWidth < 600, W = small ? 360 : 700, pad = small ? 26 : 50, F = small ? 15 : 14, f = small ? 13.5 : 13; // phones get a narrower drawing so the text stays readable
    const x = (t) => pad + ((t + 3) / 6) * (W - 2 * pad);
    const max = Math.floor((W - 12) / (F * 0.56)); // characters that fit on one line
    const lines = (t) => { const out = [""]; String(t || "").split(" ").forEach((w) => { const k = out.length - 1; if (out[k] && (out[k] + " " + w).length > max) out.push(w); else out[k] = (out[k] + " " + w).trim(); }); return out; };
    const marks = arr(v.marks), rows = []; let top = 14;
    marks.forEach((m) => { const L = lines(m.label); top += 18 * L.length; rows.push({ L, y: top }); top += 18; });
    const H = top + 48;
    const axisY = H - 34, s = [];
    s.push(`<line x1="${pad - 20}" y1="${axisY}" x2="${W - pad + 12}" y2="${axisY}" stroke="#1A2238" stroke-width="2"/>`);
    s.push(`<polygon points="${W - pad + 12},${axisY - 6} ${W - pad + 24},${axisY} ${W - pad + 12},${axisY + 6}" fill="#1A2238"/>`);
    s.push(`<text x="${pad - 20}" y="${axisY + 24}" font-size="${f}" fill="#4A5470">past · lampau</text>`);
    s.push(`<text x="${W - pad + (small ? 24 : 30)}" y="${axisY + 24}" font-size="${f}" fill="#4A5470" text-anchor="end">future · nanti</text>`);
    s.push(`<line x1="${x(0)}" y1="14" x2="${x(0)}" y2="${axisY + 8}" stroke="#C93C3C" stroke-width="2" stroke-dasharray="5 4"/>`);
    s.push(`<text x="${x(0)}" y="${axisY + 24}" font-size="${f}" font-weight="700" fill="#C93C3C" text-anchor="middle">now · sekarang</text>`);
    marks.forEach((m, i) => {
      const { L, y } = rows[i], c = m.color || "var(--line)";
      const lab = (lx) => L.map((t, k) => { const half = (t.length * F * 0.56) / 2, px = Math.min(Math.max(lx, half + 4), W - half - 4); // keep the label inside the drawing
        return `<text x="${px}" y="${y - 10 - 18 * (L.length - 1 - k)}" font-size="${F}" font-weight="700" fill="#1A2238" stroke="#fff" stroke-width="4" paint-order="stroke" text-anchor="middle">${esc(t)}</text>`; }).join("");
      if (m.kind === "point") {
        s.push(`<line x1="${x(m.at)}" y1="${y}" x2="${x(m.at)}" y2="${axisY}" stroke="${c}" stroke-width="1.5" stroke-dasharray="2 3"/>`);
        s.push(`<circle cx="${x(m.at)}" cy="${y}" r="7" fill="${c}"/>`); s.push(lab(x(m.at)));
      } else if (m.kind === "repeat") {
        const n = m.count || 7;
        for (let k = 0; k < n; k++) { const xx = x(m.from + ((m.to - m.from) * k) / (n - 1)); s.push(`<text x="${xx}" y="${y + 5}" font-size="18" font-weight="800" fill="${c}" text-anchor="middle">×</text>`); }
        s.push(lab((x(m.from) + x(m.to)) / 2));
      } else { // span
        const a = x(m.from), b = x(m.to);
        s.push(`<rect x="${a}" y="${y - 6}" width="${Math.max(4, b - a)}" height="12" rx="6" fill="${c}"/>`);
        if (m.open) s.push(`<line x1="${b}" y1="${y}" x2="${Math.min(W - pad, b + W / 10)}" y2="${y}" stroke="${c}" stroke-width="4" stroke-dasharray="4 5"/>`);
        s.push(lab((a + b) / 2));
      }
    });
    return el("figure", { class: "visual timeline" }, el("div", { html: `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(plain(v.caption || "timeline"))}">${s.join("")}</svg>` }),
      v.caption ? R("figcaption", v.caption) : null, ...idToggle(v.caption_id, "Arti gambar (Bahasa Indonesia)"));
  }
  function scene(v) {
    return el("figure", { class: "visual" }, el("div", { class: "scene" }, arr(v.items).map((it) =>
      el("div", null, el("span", { class: "emo", "aria-hidden": "true" }, it.emoji || "•"), R("b", it.en), it.id ? R("small", it.id, { lang: "id" }) : null))),
      v.caption ? R("figcaption", v.caption) : null, ...idToggle(v.caption_id, "Arti gambar (Bahasa Indonesia)"));
  }
  function table(v) {
    return el("figure", { class: "visual" }, el("div", { class: "table-scroll" }, el("table", { class: "grid" },
      el("thead", null, el("tr", null, arr(v.headers).map((h) => R("th", h)))),
      el("tbody", null, arr(v.rows).map((r) => el("tr", null, r.map((c) => R("td", c))))))),
      v.caption ? R("figcaption", v.caption) : null, ...idToggle(v.caption_id, "Arti gambar (Bahasa Indonesia)"));
  }
  function compare(v) {
    const side = (s) => el("div", null, R("h3", s.title), el("ul", null, arr(s.items).map((t) => R("li", t))));
    return el("figure", { class: "visual" }, el("div", { class: "compare" }, side(v.left), side(v.right)), v.caption ? R("figcaption", v.caption) : null, ...idToggle(v.caption_id, "Arti gambar (Bahasa Indonesia)"));
  }
  function sim(v) {
    const state = {}; arr(v.controls).forEach((c) => (state[c.name] = c.options[0].value));
    const out = el("div", { class: "out", "aria-live": "polite" });
    const draw = () => {
      const key = v.controls.map((c) => state[c.name]).join("|"), r = v.results[key];
      out.replaceChildren();
      if (!r) { out.append(el("div", null, "—")); return; }
      out.append(sayBtn(r.en) || "", el("div", null, R("div", r.en, { class: "sent" }), r.note ? R("div", r.note, { class: "note" }) : null, r.id ? R("div", "🇮🇩 " + r.id, { class: "note", lang: "id" }) : null));
    };
    const ctrls = v.controls.map((c) => {
      const btns = c.options.map((o) => { const b = el("button", { type: "button", "aria-pressed": String(o.value === state[c.name]) }, o.label);
        b.onclick = () => { state[c.name] = o.value; btns.forEach((x) => x.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", "true"); draw(); }; return b; });
      return el("div", { class: "ctrl" }, el("div", { class: "ctrl-label" }, c.label), el("div", { class: "opts" }, btns));
    });
    draw();
    return el("div", { class: "sim block" }, R("h3", (v.title || "Simulasi").replace(/^Simulation:\s*/i, "").replace(/^./, (c) => c.toUpperCase())),
      el("p", { class: "sim-how", lang: "id" }, "Simulasi: ganti pilihannya, lalu lihat kalimatnya berubah. Catatan di bawah kalimat menjelaskan alasannya."), v.intro ? R("p", v.intro) : null, ctrls, out);
  }
  function visual(v) {
    if (!v) return null;
    return ({ timeline, scene, table, compare, sim }[v.type] || (() => null))(v);
  }

  // ---------- quiz engine ----------
  const KIND = { mcq: "Pilih jawaban", gap: "Isi bagian kosong", order: "Susun kata", fix: "Perbaiki kalimat", listen: "Dengarkan" };
  function makeItem(item, i, mode) {
    const q = el("div", { class: "q" });
    let getAnswer, mark, raw, fill, outcome = "", answered = false; // raw / fill: the answer in a form that can be stored and put back
    const fb = el("div", { class: "fb", "aria-live": "polite" });
    const head = el("div", { class: "q-head" }, el("span", { class: "q-no" }, i + 1 + "."),
      el("div", { class: "q-text" }, el("div", { class: "q-kind" }, item.type === "listen" ? (item.task === "mcq" ? "Dengarkan, lalu pilih jawaban" : "Dikte: tulis kalimat yang kamu dengar") : KIND[item.type] || ""), item.q ? R("div", item.q) : null));
    q.append(head);
    const body = el("div");
    q.append(body);

    if (item.type === "mcq" || (item.type === "listen" && item.task === "mcq")) {
      if (item.type === "listen") body.append(el("div", { class: "row" }, sayBtn(item.say, "Putar audio"), el("span", { class: "q-kind" }, "Putar audio (boleh diulang)")));
      const order = shuffle(item.options.map((o, k) => k));
      let picked = null;
      const btns = order.map((k) => { const b = el("button", { class: "opt", type: "button", "aria-pressed": "false" }, R("span", item.options[k]));
        b.onclick = () => { if (answered) return; picked = k; btns.forEach((x) => x.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", "true"); if (mode === "practice") check(); };
        b._k = k; return b; });
      body.append(el("div", { class: "opts" }, btns));
      getAnswer = raw = () => picked;
      fill = (v) => { if (item.options[v] == null) return; picked = v; btns.forEach((b) => b.setAttribute("aria-pressed", String(b._k === v))); };
      mark = (ok) => btns.forEach((b) => { if (b._k === item.answer) b.classList.add("is-ok"); else if (b._k === picked && !ok) b.classList.add("is-no"); });
      item._right = item.options[item.answer];
    } else if (item.type === "order") {
      const built = el("div", { class: "built", "aria-label": "Kalimat yang kamu susun" }), chips = el("div", { class: "chips" });
      const picked = [];
      const src = shuffle(item.words.map((w, k) => ({ w, k })));
      const redraw = () => { built.replaceChildren(...picked.map((p, idx) => { const c = el("button", { class: "chip", type: "button" }, p.w); c.onclick = () => { if (answered) return; picked.splice(idx, 1); redraw(); }; return c; }));
        chips.querySelectorAll(".chip").forEach((c) => c.classList.toggle("used", picked.some((p) => p.k === c._k))); };
      src.forEach((s) => { const c = el("button", { class: "chip", type: "button" }, s.w); c._k = s.k; c.onclick = () => { if (answered || picked.some((p) => p.k === s.k)) return; picked.push(s); redraw(); }; chips.append(c); });
      body.append(built, chips);
      getAnswer = () => picked.map((p) => p.w).join(" ");
      raw = () => picked.map((p) => p.k);
      fill = (v) => { arr(v).forEach((k) => { const x = src.find((y) => y.k === k); if (x && !picked.includes(x)) picked.push(x); }); redraw(); };
      mark = (ok) => built.classList.add(ok ? "is-ok" : "is-no");
      item._right = arr(item.answer)[0];
    } else { // gap, fix, listen-type
      if (item.type === "listen") body.append(el("div", { class: "row" }, sayBtn(item.say, "Putar audio"), el("span", { class: "q-kind" }, "Putar audio (boleh diulang)")));
      const inp = el("input", { type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": "Jawaban soal " + (i + 1), placeholder: item.type === "fix" ? "Tulis kalimat yang benar" : "Jawaban…" });
      if (item.type === "fix" && item.prefill !== false) inp.value = "";
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && mode === "practice") check(); });
      body.append(inp);
      getAnswer = raw = () => inp.value;
      fill = (v) => (inp.value = String(v ?? "").slice(0, 300));
      mark = (ok) => { inp.readOnly = true; inp.classList.add(ok ? "is-ok" : "is-no"); };
      const acc = arr(arr(item.answer).length ? item.answer : item.say);
      item._right = acc.find((a) => !/^['’]/.test(a.trim())) || acc[0];
      if (/^___/.test(item.q || "")) item._right = item._right[0].toUpperCase() + item._right.slice(1); // the gap starts the sentence
    }
    const isRight = () => {
      const a = getAnswer();
      if (a == null || a === "") return false;
      if (item.type === "mcq" || (item.type === "listen" && item.task === "mcq")) return a === item.answer;
      const loose = item.type === "listen" || item.type === "order"; // commas never decide a word-order answer
      const accept = arr(item.answer).length ? arr(item.answer) : arr(item.say);
      if (accept.some((x) => norm(x, loose) === norm(a, loose))) return true;
      if (item.type === "listen") return accept.some((x) => words(x).join(" ") === words(a).join(" "));
      // A corrected sentence may use the full or the short form, unless that is the very thing being corrected.
      if (item.type === "fix") { const same = (x, y) => words(x, true).join(" ") === words(y, true).join(" "); return accept.some((x) => same(x, a) && !same(x, item.q)); }
      // A gap is compared inside its sentence, because "didn't ___ they?" and "'s" depend on the next word.
      if (item.type === "gap" && !/spell|short|full form|a number/i.test(item.q)) { const same = (x) => words(item.q.replace("___", () => x), true).join(" "); return accept.some((x) => same(x) === same(a)); }
      return false;
    };
    // for typed sentences: the accepted answer closest to what the learner wrote, and what differs
    const hint = () => {
      const a = getAnswer(), typed = (item.type === "listen" && item.task !== "mcq") || item.type === "fix";
      if (!typed || !a || !a.trim()) return null;
      const keep = item.type === "fix", accept = arr(item.answer).length ? arr(item.answer) : arr(item.say);
      const size = (x) => wordDiff(words(a, keep), words(x, keep)).reduce((k, y) => k + y.got.length + y.want.length, 0);
      const best = accept.slice().sort((x, y) => size(x) - size(y))[0];
      if (keep && norm(a) === norm(item.q)) return { best, text: "Kalimatnya masih sama dengan soal." };
      return { best, text: diffText(a, best, keep) };
    };
    function check(silent) {
      if (answered) return;
      if (mode === "practice" && (getAnswer() == null || getAnswer() === "")) { fb.className = "fb show no"; fb.textContent = "Jawab dulu, ya."; return; }
      const blank = getAnswer() == null || getAnswer() === "";
      answered = true; const ok = isRight(); mark(ok); outcome = ok ? "ok" : "no";
      fb.className = "fb show " + (ok ? "ok" : "no"); fb.replaceChildren();
      const h = ok ? null : hint();
      if (h) item._right = h.best;
      fb.append(el("div", null, ok ? "✓ Benar. " : blank ? "Belum dijawab. " : "✗ Belum tepat. ", ok ? null : el("span", null, "Jawaban: ", R("span", item._right, { class: "ans" }))));
      if (h && h.text) fb.append(R("div", h.text, { class: "fb-diff", lang: "id" }));
      if (item.type === "listen" && (ok || item.task === "mcq")) fb.append(el("div", null, "Audio: ", el("i", null, plain(item.say))));
      if (item.explain_id) fb.append(R("div", item.explain_id, { class: "fb-id", lang: "id" })); // Indonesian first: the learner needs it right now
      if (item.explain) fb.append(R("div", item.explain, { class: "fb-en", lang: "en" }));
      if (btn) btn.hidden = true;
      if (cb && silent !== true) cb(ok);
      return ok;
    }
    let cb = null, btn = null;
    if (mode === "practice" && !(item.type === "mcq" || (item.type === "listen" && item.task === "mcq")))
      q.append((btn = el("button", { class: "btn small ghost check", type: "button", onclick: () => check() }, "Cek jawaban")));
    q.append(fb);
    return { node: q, check, raw, fill, state: () => outcome, isAnswered: () => getAnswer() != null && getAnswer() !== "", onResult: (f) => (cb = f) };
  }

  // A number that fills like a pie: white = not opened, light blue = opened, dark = how far the learner is, tick = done.
  function pie(n) {
    const lo = el("span", { class: "lo" }, n), hi = el("span", { class: "hi" }, n), node = el("span", { class: "pie new", "aria-hidden": "true" }, lo, hi);
    node.fill = (p, opened) => { p = Math.max(0, Math.min(100, Math.round(p))); node.classList.toggle("new", !opened && !p); node.style.setProperty("--p", p); lo.textContent = hi.textContent = p === 100 ? "✓" : n; };
    return node;
  }
  // One question at a time. Numbered buttons jump to any question.
  // o.test: no feedback until the end, the last button calls o.finish. Otherwise o.end() builds the closing card.
  function deck(qs, o) {
    const n = qs.length, count = el("p", { class: "deck-count", "aria-live": "polite" }), stage = el("div", { class: "stage" });
    const back = el("button", { class: "btn ghost", type: "button", onclick: () => show(at - 1) }, "Sebelumnya"), next = el("button", { class: "btn", type: "button" });
    const dots = qs.map((q, i) => el("button", { type: "button", onclick: () => show(i) }, i + 1)); let at = 0;
    const label = (q) => (o.test ? (q.isAnswered() ? "sudah dijawab" : "belum dijawab") : { ok: "benar", no: "belum tepat" }[q.state()] || "belum dijawab");
    function draw() {
      if (o.tick) o.tick(qs.filter((q) => q.isAnswered()).length, n);
      dots.forEach((b, i) => { b.className = o.test ? (qs[i].isAnswered() ? "on" : "") : qs[i].state(); if (i === at) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); b.setAttribute("aria-label", `Soal ${i + 1}, ${label(qs[i])}`); });
      const end = at === n, ready = !end && (o.test ? qs[at].isAnswered() : !!qs[at].state());
      count.textContent = end ? "Semua soal sudah dilewati" : `Soal ${at + 1} dari ${n}`;
      back.hidden = at === 0 || end; next.hidden = end;
      next.textContent = at === n - 1 ? (o.test ? o.last : ready ? "Selesai" : "Lewati") : ready ? "Soal berikutnya" : "Lewati";
      next.classList.toggle("ghost", !ready && !(o.test && at === n - 1));
    }
    function show(i, quiet) {
      if (i > n || i < 0) return;
      Speech.stop(); at = i; stage.replaceChildren(i === n ? o.end() : qs[i].node); draw();
      if (o.moved) o.moved(i === n);
      if (!quiet) { const top = node.getBoundingClientRect().top; if (top < 0 || top > innerHeight * 0.5) node.scrollIntoView({ block: "start" }); }
    }
    next.onclick = () => (o.test && at === n - 1 ? o.finish() : show(at + 1));
    if (o.test) { stage.addEventListener("input", draw); stage.addEventListener("click", () => setTimeout(draw)); stage.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.tagName === "INPUT") next.click(); }); }
    const node = el("div", { class: "deck" }, el("div", { class: "dots", role: "group", "aria-label": "Pilih soal", style: `--cols:${n <= 12 ? n : Math.ceil(n / Math.ceil(n / 12))}` }, dots), count, stage, el("div", { class: "deck-act" }, back, next));
    return { node, show, draw, next, start: (i) => show(i, true) };
  }
  // Questions that went wrong come first and open. The right ones wait behind one button.
  function review(list) {
    const wrong = list.filter((x) => !x.ok), right = list.filter((x) => x.ok);
    return el("div", { class: "review" }, wrong.length ? [el("h3", null, `Soal yang belum tepat (${wrong.length})`), ...wrong.map((x) => x.node)] : null,
      right.length ? el("details", null, el("summary", null, `Lihat ${right.length} jawaban yang benar`), right.map((x) => x.node)) : null);
  }

  function practice(items, id, part, moved, tick) {
    const holder = el("div");
    function run(fresh) {
      const saved = Answers.get(id)[part] || {}; let right = 0, done = 0, d;
      const qs = items.map((it, i) => {
        const q = makeItem(it, i, "practice"), old = saved[i], sign = Answers.print(it);
        if (old && old[0] === sign) { q.fill(old[1]); if (q.isAnswered()) { done++; if (q.check(true)) right++; } }
        q.onResult((ok) => { done++; if (ok) right++; saved[i] = [sign, q.raw()]; Answers.set(id, part, saved); const n = Streak.add(1); if (n) toast(streakText(n)); d.draw(); d.next.focus({ preventScroll: true }); });
        return q;
      });
      const end = () => { const left = qs.findIndex((q) => !q.state());
        return el("div", { class: "end-card" }, el("p", { class: "end-score" }, el("b", null, `${right} dari ${items.length} benar`)),
          el("p", null, left < 0 ? (right === items.length ? "Semuanya tepat. Kamu siap lanjut." : "Tekan nomor yang merah di atas untuk membaca lagi penjelasannya.") : `Masih ada ${items.length - done} soal yang belum dijawab.`),
          el("div", { class: "row wrap-row" }, left >= 0 ? el("button", { class: "btn", type: "button", onclick: () => d.show(left) }, "Jawab yang terlewat") : null,
            done ? el("button", { class: "btn small ghost", type: "button", onclick: () => { Answers.set(id, part, null); run(true); } }, "Kosongkan dan ulangi") : null)); };
      d = deck(qs, { end, moved, tick: tick && (() => tick(done, items.length)) }); holder.replaceChildren(d.node);
      const first = qs.findIndex((q) => !q.state()); d.start(first < 0 ? qs.length : first);
      if (fresh) holder.scrollIntoView({ block: "start" });
    }
    run();
    return holder;
  }

  function test(items, opts = {}) {
    const pass = opts.pass ?? 0.8, holder = el("div", { class: "test" }), redo = () => { run(); holder.scrollIntoView({ block: "start" }); };
    // A finished test opens as finished: the best score, the answers that earned it, and a button to start over.
    function finished() {
      const pr = Progress.load(), best = opts.id && pr.best[opts.id];
      if (!best) return false;
      const t = Answers.get(opts.id).t, ok = Progress.passed(pr, opts.id);
      const rows = t && Array.isArray(t.r) && t.s && t.s[0] / t.s[1] === best[0] / best[1] ? t.r.map(([ref, sign, v]) => { const it = opts.find(ref); return it && Answers.print(it) === sign ? { it, v } : null; }) : [];
      const show = rows.length > 0 && rows.every(Boolean); if (opts.tick) opts.tick(1, 1);
      holder.replaceChildren(el("div", { class: "done-bar " + (ok ? "ok" : "try") },
        el("p", null, el("b", null, `Tes ini sudah kamu kerjakan: ${best[0]}/${best[1]}, ${ok ? "lulus" : "belum lulus"}.`)),
        el("p", null, show ? "Di bawah ini jawabanmu yang nilainya paling tinggi." : "Jawabanmu waktu itu tidak tersimpan di browser ini, jadi hanya nilainya yang tampil."),
        el("div", { class: "row wrap-row" }, ok && opts.go ? opts.go() : null, el("button", { class: "btn" + (ok && opts.go ? " ghost" : ""), type: "button", onclick: redo }, "Ulangi tes")), el("p", { class: "fine" }, "Kalau kamu mengulang dan hasilnya lebih rendah, nilai terbaikmu tidak berubah.")));
      if (show) holder.append(review(rows.map(({ it, v }, i) => { const q = makeItem(it, i, "test"); q.fill(v); return { node: q.node, ok: !!q.check(true) }; })));
      return true;
    }
    function run() {
      const from = typeof items === "function" ? items() : items, pick = opts.noShuffle ? from : shuffle(from);
      const qs = pick.map((it, i) => makeItem(it, i, "test"));
      const d = deck(qs, { test: true, last: opts.submitLabel || "Selesai, lihat nilai", finish, tick: opts.tick });
      function finish() {
        const empty = qs.filter((q) => !q.isAnswered()).length;
        if (empty && !opts.neutral && !confirm(`${empty} soal masih kosong. Kalau lanjut, soal itu dihitung salah. Lihat nilai sekarang?`)) return d.show(qs.findIndex((q) => !q.isAnswered()));
        Speech.stop(); if (opts.tick) opts.tick(1, 1);
        let ok = 0; const per = [];
        qs.forEach((q, i) => { const r = q.check(); if (r) ok++; per.push({ item: pick[i], ok: !!r }); });
        const pct = Math.round((ok / qs.length) * 100), passed = ok / qs.length >= pass;
        if (opts.id) { const b = Progress.load().best[opts.id]; if (!b || ok / qs.length >= b[0] / b[1]) Answers.set(opts.id, "t", { s: [ok, qs.length], r: pick.map((it, i) => [it._ref, Answers.print(it), qs[i].raw()]) }); }
        const saved = opts.save ? opts.save([ok, qs.length]) : null, perfect = ok === qs.length, need = Math.ceil(pass * qs.length - 1e-9) - ok;
        const streak = qs.length - empty >= qs.length / 2 ? Streak.add(Streak.GOAL) : null; // a mostly blank test does not count as a day
        const score = el("div", { class: "score", "aria-hidden": "true" }, pct + "%"), won = passed && !opts.neutral;
        const again = el("button", { class: "btn", type: "button", onclick: () => (opts.neutral ? location.reload() : redo()) }, opts.neutral ? "Coba lagi dengan soal baru" : "Ulangi tes");
        const result = el("div", { class: "result " + (opts.neutral ? "info" : passed ? "pass" : "fail"), tabindex: "-1" },
          score,
          opts.neutral ? el("p", null, `${ok} dari ${qs.length} benar` + (empty ? `, ${empty} dikosongkan.` : ".")) : el("p", null, el("b", null, won ? (perfect ? "Sempurna, semua benar! " : "Lulus! ") : "Belum lulus. "), `${ok} dari ${qs.length} benar. `, won ? null : `Kurang ${need} soal lagi untuk lulus.`),
          opts.neutral ? null : el("p", null, passed ? (opts.passMsg !== undefined ? opts.passMsg : "Kamu sudah menguasai modul ini.") : (opts.failMsg || "Baca penjelasan soal yang salah di bawah, lalu coba tes sekali lagi.")),
          won && opts.route ? opts.route() : null, streak ? el("p", { class: "streak-line" }, el("span", { "aria-hidden": "true" }, "🔥 "), streakText(streak)) : null,
          opts.extra ? opts.extra(per) : null, saved ? el("p", { class: "saved" }, saved) : null, again);
        holder.replaceChildren(result, review(qs.map((q, i) => ({ node: q.node, ok: per[i].ok }))));
        holder.scrollIntoView({ block: "start" }); result.focus({ preventScroll: true });
        if (won) { Fx.countUp(score, pct); Fx.confetti(perfect); Fx.chime(perfect); }
        if (opts.onDone) opts.onDone({ ok, total: qs.length, passed, per });
      }
      holder.replaceChildren(d.node); d.start(0);
    }
    if (!finished()) run();
    return holder;
  }

  // ---------- UNIT PAGE ----------
  const STEPS = [["pahami", "Pahami"], ["kapan", "Kapan dipakai"], ["hindari", "Hindari salah"], ["kosakata", "Kosakata"], ["dengar", "Dengar"], ["latihan", "Latihan"], ["ringkasan", "Ringkasan"], ["tes", "Tes"]];

  // The line runs from this station to the next one. The next station is the button to go there.
  function routeTo(from, to) {
    return el("div", { class: "route" + (Fx.moving() ? " run" : "") }, el("span", { class: "stop here" }, "✓"), el("span", { class: "rail", "aria-hidden": "true" }), el("span", { class: "stop next", "aria-hidden": "true" }),
      el("span", { class: "name" }, "Pelajaran " + from.no), el("a", { class: "btn go", href: "unit.html?u=" + to.id }, `Lanjut ke pelajaran ${to.no}: ${to.title}`));
  }

  // Grammar words used in this lesson, with plain Indonesian definitions.
  function termBox(id) {
    const terms = arr(window.GLOSSARY).filter((g) => g.units.includes(id));
    if (!terms.length) return null;
    return el("details", { class: "terms" }, el("summary", null, "Istilah di pelajaran ini: " + terms.map((g) => g.term).join(", ")),
      el("dl", null, terms.map((g) => [el("dt", null, el("b", null, g.term), ": " + g.id), R("dd", g.def, { lang: "id" })]).flat()));
  }

  async function unitPage(root) {
    const id = params().get("u") || "u001";
    const idx = courseIndex(), meta = idx.find((x) => x.id === id);
    document.body.prepend(topbar());
    if (!meta) { root.append(el("div", { class: "wrap" }, el("p", { class: "notice" }, "Pelajaran tidak ditemukan. "), el("a", { href: "index.html" }, "Kembali ke peta belajar"))); return; }
    document.documentElement.style.setProperty("--line", meta.level.color);
    document.documentElement.style.setProperty("--deep", INK[meta.level.id]); // dark enough for white numbers
    let d;
    try { d = await loadUnit(id); } catch (e) { d = null; }
    document.title = `${meta.title} · Jalur Grammar`;
    const hero = el("section", { class: "unit-hero" }, el("div", { class: "wrap" },
      el("div", { class: "hero-top" }, el("a", { class: "to-map", href: "index.html#" + meta.module.id, "aria-label": "Kembali ke peta belajar" }, el("span", { "aria-hidden": "true" }), "Peta"),
      el("div", { class: "crumbs" }, meta.module.name + "  /  Pelajaran " + meta.no + " dari " + idx.length)),
      el("h1", null, el("span", { class: "tag" }, meta.level.cefr), meta.title),
      el("p", { class: "gloss", lang: "id" }, meta.gloss),
      d ? el("div", { class: "hero-tools" }, el("a", { class: "badge", href: "#tes" }), idPill(meta.level.id)) : null));
    root.append(hero);
    const drawBadge = () => { const pr = Progress.load(); document.querySelectorAll(".badge").forEach((b) => { b.className = "badge " + Progress.state(pr, id); b.textContent = "Nilai tes: " + Progress.label(pr, id); }); };
    if (d) Progress.open(id);
    if (!d) { root.append(el("div", { class: "wrap" }, el("p", { class: "notice" }, "Materi pelajaran ini belum tersedia."))); return; }

    // How far the learner is, in percent: one number per part. Reading only goes up. Questions follow the answers exactly.
    const saved = Answers.get(id).p, prog = {}, pies = {}, size = {}; let saving; // size: how many parts a step has
    STEPS.forEach(([k]) => (prog[k] = arr(saved && saved[k]).map((x) => (Number.isFinite(x) ? Math.max(0, Math.min(100, x)) : null))));
    const total = (k) => { const n = size[k] || 1; return Array.from({ length: n }, (_, i) => prog[k][i] || 0).reduce((a, b) => a + b, 0) / n; };
    const keep = () => Answers.set(id, "p", prog);
    function paint(k) {
      const t = total(k), opened = sec[k] && !sec[k].hidden;
      if (pies[k]) { pies[k].fill(t, opened || prog[k].some((x) => x != null)); pies[k].parentElement.setAttribute("aria-label", `${STEPS.find((x) => x[0] === k)[1]}, ${Math.round(t)}% selesai`); }
    }
    function mark(k, i, p, exact) {
      const old = prog[k][i], now = exact ? p : Math.max(old || 0, p >= 98 ? 100 : p);
      if (old == null ? exact && !p : Math.abs(old - now) < 0.5) return;
      for (let j = 0; j < i; j++) if (prog[k][j] === undefined) prog[k][j] = null; // a part that was skipped stays "not opened"
      prog[k][i] = now; paint(k); clearTimeout(saving); saving = setTimeout(keep, 400);
    }
    const sec = {}, foot = {}, over = {}, ready = (k, end) => { over[k] = end; if (foot[k]) foot[k].classList.toggle("ghost", !end); }; // the way on stands out once all questions are done
    const S = (key, title, intro) => (sec[key] = el("section", { class: "step", id: key }, el("h2", { tabindex: "-1" }, title), intro ? el("p", { class: "step-intro" }, intro) : null));

    // 1 explain
    S("pahami", "Pahami", "Baca polanya, dengarkan contohnya.");
    if (d.hook) sec.pahami.append(el("div", { class: "story" }, R("p", d.hook), ...idToggle(d.hook_id, "Situasinya dalam Bahasa Indonesia")));
    arr(d.explain).forEach((b) => {
      sec.pahami.append(el("div", { class: "block" }, b.heading ? R("h3", b.heading) : null, R("div", b.en || ""),
        b.form ? R("div", b.form, { class: "formula" }) : null, visual(b.visual),
        b.examples ? el("ul", { class: "examples" }, arr(b.examples).map((x) => { const ex = typeof x === "string" ? { en: x } : x; return el("li", null, sayBtn(ex.en), el("div", null, R("span", ex.en), ex.note ? R("span", ex.note, { class: "ex-note" }) : null)); })) : null,
        ...idToggle(b.id)));
    });
    sec.pahami.append(termBox(id) || "", el("p", { class: "pdf-ref" }, "Referensi buku (opsional): " + pdfRef(id).long));
    // 2 when to use
    S("kapan", "Kapan dipakai", "Kenali situasinya, lalu pilih bentuk yang tepat.");
    const w = d.when || {};
    if (w.uses) sec.kapan.append(el("div", { class: "block" }, el("h3", null, "Kapan bentuk ini dipakai?"),
      el("ul", { class: "uses" }, arr(w.uses).map((u) => el("li", null, el("div", null, R("div", u.en), u.example ? el("div", { class: "row" }, sayBtn(u.example), R("i", u.example)) : null, ...idToggle(u.id, "Bahasa Indonesia"))))),
      w.signals ? el("div", null, el("p", { style: "margin:14px 0 0;font-weight:700" }, "Kata petunjuk"), el("p", { class: "step-intro", style: "margin:0" }, "Kata atau situasi yang sering muncul bersama pola ini."), el("div", { class: "signals" }, arr(w.signals).map((s) => R("span", s)))) : null));
    if (d.sim) sec.kapan.append(sim(d.sim));
    if (w.pairs) sec.kapan.append(el("h3", null, "Bandingkan"), el("div", { class: "pairs" }, arr(w.pairs).map((p) => el("div", { class: "pair" },
      ...["a", "b"].map((k) => p.wrong === k ? el("div", { class: "row bad", style: "margin:0" }, el("span", { class: "x", "aria-label": "Salah:" }, "✗"), el("s", null, plain(p[k]))) : el("div", { class: "row", style: "margin:0" }, sayBtn(p[k]), R("span", p[k]))),
      el("div", { class: "pair-diff" }, R("div", p.diff), ...idToggle(p.diff_id))))));
    // 3 mistakes
    S("hindari", "Hindari salah", "Kesalahan yang paling sering muncul kalau kita berpikir dalam bahasa Indonesia.");
    arr(d.mistakes).forEach((m) => sec.hindari.append(el("div", { class: "mistake" },
      el("div", { class: "wrong" }, "✗ ", el("s", null, plain(m.wrong))), el("div", { class: "right" }, "✓ ", R("span", m.right)),
      el("div", { class: "why" }, R("div", m.why || ""), ...idToggle(m.why_id)))));
    // 4 vocab
    S("kosakata", "Kosakata", "Kata yang sering muncul dengan pola ini. Ketuk tombol suaranya untuk mendengar kata dan contohnya.");
    sec.kosakata.append(el("div", { class: "vocab" }, arr(d.vocab).map((v) => el("div", { class: "v" }, el("b", null, v.word), sayBtn(v.example ? v.word + ". " + v.example : v.word), el("span", { class: "vm", lang: "id" }, v.meaning), v.example ? R("span", v.example, { class: "ve" }) : null))));
    // 5 listening
    S("dengar", "Dengar", "Dengarkan dulu, lalu jawab. Kalau terlalu cepat, pilih Pelan.");
    sec.dengar.append(speedRow(), practice(arr(d.listening).map((x) => Object.assign({ type: "listen" }, x)), id, "d", (end) => ready("dengar", end), (a, b) => mark("dengar", 0, (a / b) * 100, true)));
    // 6 practice
    S("latihan", "Latihan", "Jawab satu per satu. Penjelasannya muncul begitu kamu menjawab.");
    sec.latihan.append(practice(arr(d.practice), id, "l", (end) => ready("latihan", end), (a, b) => mark("latihan", 0, (a / b) * 100, true)));
    // 7 summary
    S("ringkasan", "Ringkasan", "Kartu ringkas buat diingat. Kamu bisa screenshot, salin, atau cetak.");
    const sm = d.summary || {};
    const card = el("div", { class: "summary", id: "summary-card" }, el("h3", null, meta.title),
      el("ul", null, arr(sm.en).map((t) => R("li", t))), ...idToggle(arr(sm.id), "Ringkasan dalam Bahasa Indonesia"),
      el("div", { class: "sum-foot" }, el("span", null, "Jalur Grammar · " + meta.module.name), el("span", null, pdfRef(id).short + " · " + meta.level.cefr)));
    const copy = el("button", { class: "btn small ghost", type: "button" }, "Salin ringkasan");
    copy.onclick = async () => { const txt = meta.title + "\n" + arr(sm.en).map((t) => "- " + plain(t)).join("\n") + (sm.id ? "\n\n" + arr(sm.id).map((t) => "- " + plain(t, "id")).join("\n") : "");
      try { await navigator.clipboard.writeText(txt); copy.textContent = "Tersalin"; } catch { copy.textContent = "Gagal menyalin"; } setTimeout(() => (copy.textContent = "Salin ringkasan"), 1800); };
    sec.ringkasan.append(card, el("div", { class: "summary-actions" }, copy, el("button", { class: "btn small ghost", type: "button", onclick: () => window.print() }, "Cetak")));
    // 8 test
    S("tes", "Tes pelajaran", `${arr(d.test).length} soal tanpa petunjuk. Lulus kalau benar minimal 80%.`);
    const next = idx[meta.no] || null;
    sec.tes.append(el("p", null, el("span", { class: "badge" })));
    const testItems = arr(d.test).map((it, i) => Object.assign({}, it, { _ref: i }));
    sec.tes.append(test(testItems, { id, tick: (a, b) => mark("tes", 0, (a / b) * 100, true), find: (ref) => testItems[ref], go: next ? () => el("a", { class: "btn", href: "unit.html?u=" + next.id }, `Lanjut ke pelajaran ${next.no}`) : null, save: (now) => { const t = Progress.record(id, now); drawBadge(); return t; }, route: next ? () => routeTo(meta, next) : null, passMsg: next ? null : "Ini pelajaran terakhir. Coba tes modulnya untuk memastikan semuanya masih ingat." }));

    // The two reading steps are long, so they fold into parts. Every title is visible, one part is open, and "Lanjut" opens the next.
    const parts = {};
    const split = (k, groups) => {
      size[k] = groups.filter((g) => g.length).length;
      const list = groups.filter((g) => g.length).map((g, i) => {
        const h = g.map((x) => (x.tagName === "H3" ? x : x.querySelector("h3"))).find(Boolean); // its title moves to the part's own bar
        const sum = el("summary", null, el("span", { class: "part-no", "aria-hidden": "true" }, i + 1), h || el("h3", null, "Bagian " + (i + 1)));
        sum.addEventListener("click", (e) => { e.preventDefault(); if (parts[k].all || box.open) { box.open = !box.open; parts[k].label(); forget(); measure(); } else if (location.hash === link(k, i + 1)) show([k, i + 1]); else location.hash = link(k, i + 1); });
        const box = el("details", { class: "part" }, sum, el("div", { class: "part-in" }, g.filter((x) => x !== h)));
        return box; });
      const all = el("button", { class: "text-btn", type: "button", onclick: () => { const open = list.some((x) => !x.open); list.all = open; list.forEach((x) => (x.open = open)); if (!open) list[0].open = true; list.label(); list.foot(); forget(); measure(); } });
      list.label = () => (all.textContent = list.some((x) => !x.open) ? "Buka semua" : "Lipat lagi");
      parts[k] = list; sec[k].children[1].after(el("div", { class: "part-top" }, el("span", null, `${list.length} bagian`), all)); sec[k].append(...list);
    };
    const notes = [];
    { const kids = [...sec.pahami.children].slice(2), groups = [[]]; // the story goes with the first idea
      kids.forEach((x) => { const g = groups[groups.length - 1]; if (x.matches(".terms, .pdf-ref")) notes.push(x); else if (x.classList.contains("block") && g.some((y) => y.classList.contains("block"))) groups.push([x]); else g.push(x); });
      split("pahami", groups);
      const more = [...sec.kapan.children].slice(2), cutAt = more.findIndex((x) => x.tagName === "H3"), top = cutAt < 0 ? more : more.slice(0, cutAt);
      split("kapan", [...top.map((x) => [x]), cutAt < 0 ? [] : more.slice(cutAt)]); }
    const nav = el("ol", { class: "steps", "aria-label": "Langkah belajar" }, STEPS.map(([k, t], i) => el("li", null, el("a", { href: "#" + k, "data-k": k }, (pies[k] = pie(i + 1)), el("span", { class: "name" }, t)))));
    const backs = {};
    STEPS.forEach(([k], i) => { const quiz = k === "dengar" || k === "latihan";
      backs[k] = el("a", { class: "btn ghost" }, "Kembali"); foot[k] = i < STEPS.length - 1 ? el("a", { class: "btn" + (quiz && !over[k] ? " ghost" : "") }) : null;
      sec[k].append(el("div", { class: "step-foot" }, backs[k], foot[k])); });
    sec.pahami.append(el("div", { class: "notes" }, notes));
    const prev = idx[meta.no - 2];
    const pager = el("nav", { class: "pager", "aria-label": "Pelajaran lain" },
      prev ? el("a", { href: "unit.html?u=" + prev.id }, el("small", null, "Sebelumnya: pelajaran " + prev.no), el("b", null, prev.title)) : el("span"),
      next ? el("a", { href: "unit.html?u=" + next.id, style: "text-align:right" }, el("small", null, "Berikutnya: pelajaran " + next.no), el("b", null, next.title)) : el("span"));
    sec.tes.append(pager);
    root.append(el("div", { class: "wrap unit-layout" }, nav, el("main", null, STEPS.map(([k]) => sec[k]))));
    root.append(footer());
    drawBadge();
    // One step on the screen at a time. The address holds the step, so the back button works and a step can be shared.
    const keys = STEPS.map(([k]) => k);
    const read = (h) => { const [k, n] = h.split("-"); return keys.includes(k) ? [k, Math.min(Math.max(1, +n || 1), parts[k] ? parts[k].length : 1)] : null; }; // "pahami-2" = step, part
    const link = (k, n) => "#" + k + (n > 1 ? "-" + n : "");
    function show([k, n], first) {
      const at = keys.indexOf(k), last = parts[k] ? parts[k].length : 1; Speech.stop();
      const list = parts[k], same = list && !sec[k].hidden && !first; // moving inside a step keeps the page in place
      keys.forEach((x) => (sec[x].hidden = x !== k)); document.body.classList.toggle("later", at > 0 || n > 1);
      if (list) { if (!list.all) list.forEach((x, i) => (x.open = i === n - 1)); list.label(); }
      const a = STEPS[at - 1], b = STEPS[at + 1];
      backs[k].hidden = !a && n === 1; backs[k].href = n > 1 ? link(k, n - 1) : a ? "#" + a[0] : "#"; backs[k].setAttribute("aria-label", n > 1 ? "Kembali ke bagian sebelumnya" : a ? "Kembali ke " + a[1] : "Kembali");
      const onward = () => { const more = n < last && !(list && list.all); if (foot[k]) { foot[k].href = more ? link(k, n + 1) : "#" + b[0]; foot[k].textContent = more ? "Lanjut" : "Lanjut: " + b[1]; } };
      if (list) list.foot = onward;
      onward();
      nav.querySelectorAll("a").forEach((x, i) => { x.classList.toggle("active", i === at); if (i === at) x.setAttribute("aria-current", "step"); else x.removeAttribute("aria-current"); });
      Answers.set(id, "s", link(k, n).slice(1)); forget();
      if (same) { list[n - 1].scrollIntoView({ block: "start", behavior: "instant" }); list[n - 1].querySelector("summary").focus({ preventScroll: true }); }
      else if (!first) { scrollTo({ top: 0, behavior: "instant" }); sec[k].querySelector("h2").focus({ preventScroll: true }); }
      requestAnimationFrame(measure); keys.forEach(paint);
    }
    // Filling follows the way down: 0% where the part opened, 100% once its end is on the screen.
    // A part that fits on the screen has nothing to scroll: it starts light and fills after a moment, if it is still open.
    const base = new Map(), waits = new Map(), forget = () => { base.clear(); waits.forEach(clearTimeout); waits.clear(); };
    function measure() {
      const k = keys.find((x) => !sec[x].hidden), list = parts[k];
      const follow = (box, end, i) => { const left = Math.max(0, end - innerHeight), tall = box.offsetHeight; base.set(box, Math.max(base.get(box) || 0, left)); const way = Math.min(base.get(box), tall); if (way >= 24) return mark(k, i, Math.max(0, (1 - left / way) * 100));
        mark(k, i, 0); if (left < 24 && !waits.has(box)) waits.set(box, setTimeout(() => mark(k, i, 100), 1500)); };
      if (list) list.forEach((x, i) => { if (x.open) { const r = x.getBoundingClientRect(); if (list.all && r.top > innerHeight) return; follow(x, r.bottom, i); } });
      else if (["hindari", "kosakata", "ringkasan"].includes(k)) follow(sec[k], sec[k].querySelector(".step-foot").getBoundingClientRect().top, 0);
    }
    let due = false; const soon = () => { if (!due) { due = true; requestAnimationFrame(() => { due = false; measure(); }); } };
    addEventListener("scroll", soon, { passive: true }); addEventListener("resize", soon); addEventListener("pagehide", keep);
    const asked = read(location.hash.slice(1)), left = Answers.get(id).s, resume = !Progress.passed(Progress.load(), id) && typeof left === "string" && read(left);
    show(asked || resume || ["pahami", 1], true);
    if (asked) { history.scrollRestoration = "manual"; requestAnimationFrame(() => scrollTo({ top: 0, behavior: "instant" })); } // the browser would jump past the title
    addEventListener("hashchange", () => show(read(location.hash.slice(1)) || ["pahami", 1]));
  }

  // ---------- STAMPS ----------
  // One stamp per module, earned by passing the module test. The shape and ink follow the level: circle, scalloped edge, octagon.
  const INK = { L1: "#2E6BE6", L2: "#A86500", L3: "#B8306F" };
  function stamp(m, pr) {
    const got = Progress.passed(pr, m.id), n = +m.id.slice(1), c = got ? INK[m.level] : "#8A93A8", text = got ? c : "#5B6478";
    const edge = (r, w, extra) => { const a = `fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${extra || ""}`;
      if (m.level === "L1") return `<circle cx="50" cy="50" r="${r}" ${a}/>`;
      const k = m.level === "L2" ? 40 : 8, pts = Array.from({ length: k }, (_, i) => { const t = (i / k) * 2 * Math.PI + Math.PI / 8, q = k === 40 && i % 2 ? r - 3.5 : r; return (50 + q * Math.cos(t)).toFixed(1) + "," + (50 + q * Math.sin(t)).toFixed(1); });
      return `<polygon points="${pts.join(" ")}" ${a}/>`; };
    const line = (y, size, weight, t) => `<text x="50" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${weight}" fill="${text}">${esc(t)}</text>`;
    const turn = [-7, 5, -3, 8, -5, 3][n % 6], b = pr.best[m.id];
    const art = got ? edge(46, 3) + edge(39.5, 1.2) + `<path d="M26 36H74M26 62H74" stroke="${c}"/>` : edge(46, 1.5, 'stroke-dasharray="4 4"');
    return el("span", { class: "stamp" + (got ? " got" : ""), "aria-hidden": "true", html: `<svg viewBox="0 0 100 100"><g ${got ? `transform="rotate(${turn} 50 50)"` : ""}>${art}${line(31, 11, 400, "Modul " + n)}${line(55, m.stamp.length > 8 ? 14 : 17, 700, m.stamp)}${line(74, 11, 400, got ? b[0] + "/" + b[1] : "kosong")}</g></svg>` });
  }
  function stampBook(pr) {
    const S = window.SYLLABUS, have = S.modules.filter((m) => Progress.passed(pr, m.id)).length;
    return el("details", { class: "stamps", id: "stempel" }, el("summary", null, "Buku stempel", el("span", { class: "sum-n" }, `${have} dari ${S.modules.length}`)),
      el("p", null, have === S.modules.length ? "Semua stempel sudah kamu kumpulkan. Selamat, kamu menamatkan semua modul!" : have ? `${have} dari ${S.modules.length} stempel terkumpul. Lulus tes modul untuk dapat stempel berikutnya.` : "Belum ada stempel. Lulus tes modul untuk dapat stempel pertamamu."),
      S.levels.flatMap((L) => [el("h3", null, L.name), el("ul", null, S.modules.filter((m) => m.level === L.id).map((m) =>
        el("li", null, el("a", { href: "test.html?m=" + m.id, "aria-label": `Tes ${m.name}: ${Progress.passed(pr, m.id) ? "stempel sudah didapat, " : "stempel belum didapat, "}${Progress.label(pr, m.id)}` }, stamp(m, pr)))))]));
  }

  // ---------- HOME ----------
  const scoreTag = (pr, id) => el("span", { class: "score-tag " + Progress.state(pr, id) }, Progress.label(pr, id));
  function streakBox(pr) {
    const t = Streak.today(), k = Streak.calc(pr.days, t), left = Streak.GOAL - (pr.count[0] === t ? pr.count[1] : 0);
    const now = k.done ? k.run : k.run + 1, first = Math.floor((now - 1) / 7) * 7 + 1; // seven days at a time: Day 1–7, then Day 8–14
    const day = (n) => el("li", { class: (n <= k.run ? "on" : "") + (n === now ? " today" : "") }, el("span", { class: "dot", "aria-hidden": "true" }, n <= k.run ? "✓" : ""), el("span", null, "Day "), el("b", null, n), el("span", { class: "sr" }, n <= k.run ? ", selesai" : n === now ? ", hari ini" : ", belum"));
    const best = Math.max(pr.record, k.best);
    return el("div", { class: "streak" }, el("p", { class: "streak-now" }, el("span", { class: k.run ? "flame" : "flame off", "aria-hidden": "true" }, "🔥"), el("b", null, k.run), k.run ? " hari streak" : " hari", best > k.run ? el("span", { class: "record" }, `Rekor ${best} hari`) : null),
      el("ol", { class: "week", "aria-label": "Hari streak" }, Array.from({ length: 7 }, (_, i) => day(first + i))),
      k.rests.includes(t - 1) ? el("p", null, "Kemarin dihitung libur, jadi streak-mu tetap aman.") : null,
      el("p", null, k.done ? "Hari ini sudah tercatat. Sampai ketemu besok!" : `Hari ini belum tercatat. Selesaikan satu tes, atau jawab ${left} soal latihan${left < Streak.GOAL ? " lagi" : ""}.`),
      el("details", null, el("summary", null, "Cara kerja streak"), el("p", { class: "fine" }, "Streak adalah jumlah hari kamu belajar tanpa putus. Satu hari dihitung kalau kamu menyelesaikan satu tes atau menjawab 10 soal latihan. Bolong satu hari tidak memutus streak, paling banyak sekali dalam 7 hari."),
        el("p", { class: "fine" }, k.restLeft ? "Jatah liburmu masih ada." : "Jatah liburmu sudah terpakai dalam 7 hari terakhir.")));
  }
  function progressBox(pr, idx) {
    const S = window.SYLLABUS, count = (l) => l.filter((u) => Progress.passed(pr, u.id)).length;
    const msg = el("p", { class: "backup-msg", role: "status" });
    const code = el("textarea", { class: "code", readonly: true, rows: 3, "aria-label": "Kode progres", hidden: true });
    const inp = el("textarea", { class: "code", rows: 3, id: "kode", placeholder: "Tempel kode yang diawali JG1-", autocapitalize: "off", spellcheck: "false" });
    const btn = (t, f, c = "") => el("button", { class: "btn small ghost " + c, type: "button", onclick: f }, t);
    const make = async () => { const t = Progress.toCode(Progress.load()); code.value = t; code.hidden = false;
      try { await navigator.clipboard.writeText(t); msg.textContent = "Kode sudah disalin. Sekarang kirim ke dirimu sendiri."; } catch (e) { code.focus(); code.select(); msg.textContent = "Salin kode di atas, lalu kirim ke dirimu sendiri."; } };
    const restore = () => { const d = Progress.fromCode(inp.value);
      if (!d) { msg.textContent = "Kode ini tidak bisa dibaca. Pastikan kodenya disalin lengkap, dari JG1- sampai akhir."; return; }
      if (!Progress.save(Progress.merge(Progress.load(), d))) { msg.textContent = "Browser ini tidak mengizinkan penyimpanan, jadi progres tidak bisa dipulihkan di sini."; return; }
      location.reload(); };
    const wipe = () => { if (confirm("Hapus semua nilai dan progres di browser ini? Ini tidak bisa dibatalkan, kecuali kamu sudah menyalin kode progresnya.")) { Progress.clear(); Answers.clear(); location.reload(); } };
    const started = Progress.any(pr);
    return el("div", { class: "progress" + (started ? "" : " empty") },
      started ? [streakBox(pr), el("h2", null, "Progresmu"), el("p", { class: "total" }, el("b", null, count(idx)), ` dari ${idx.length} pelajaran lulus`),
        el("div", { class: "bars" }, S.levels.map((L) => { const l = idx.filter((u) => u.level.id === L.id), n = count(l);
          return el("div", { class: "bar", style: `--line:${L.color}` }, el("span", null, L.name), el("progress", { max: l.length, value: n, "aria-label": L.name }), el("span", { class: "n" }, `${n}/${l.length}`)); })), stampBook(pr)] : null,
      Progress.works() ? null : el("p", { class: "notice" }, "Browser ini tidak mengizinkan penyimpanan, jadi progresmu tidak akan tersimpan. Coba buka tanpa mode penyamaran."),
      el("details", { class: "backup" }, el("summary", null, started ? "Pindahkan progres ke HP atau browser lain" : "Sudah pernah belajar di HP atau browser lain?"),
        el("p", { class: "fine" }, "Progresmu hanya tersimpan di browser ini. Kalau kamu cuma belajar di sini, bagian ini boleh dilewati. Kodenya berguna kalau kamu ganti HP, pindah ke laptop, atau mau berjaga-jaga kalau data browser terhapus."),
        started ? el("div", { class: "backup-part" }, el("b", null, "1. Di sini: ambil kodenya"), el("p", { class: "fine" }, "Tekan tombol ini, lalu kirim kodenya ke dirimu sendiri, misalnya lewat WhatsApp."), btn("Salin kode progres", make), code) : null,
        el("div", { class: "backup-part" }, el("label", { for: "kode" }, started ? "2. Di HP atau browser lain: tempel kodenya" : "Tempel kode progresmu di sini"),
          el("p", { class: "fine" }, started ? "Buka situs ini di sana, cari bagian yang sama, tempel kodenya, lalu tekan Pulihkan." : "Kodenya ada di HP atau browser yang lama: buka beranda situs ini di sana, lalu tekan “Pindahkan progres ke HP atau browser lain”."), inp, btn("Pulihkan", restore)),
        msg, started ? el("div", { class: "backup-part" }, btn("Hapus semua progres", wipe, "danger")) : null));
  }
  function homePage(root) {
    const S = window.SYLLABUS, idx = courseIndex();
    document.body.prepend(topbar());
    const pr = Progress.load(), nextUp = Progress.next(pr, idx), started = Progress.any(pr);
    // coming back with the back button: show the new score, not the cached page
    window.addEventListener("pageshow", (e) => { if (e.persisted) location.reload(); });
    if (started && nextUp) root.append(el("section", { class: "hero back" }, el("div", { class: "wrap" },
      el("p", { class: "crumbs" }, `Pelajaran ${nextUp.no} dari ${idx.length}, ${nextUp.module.name}`), el("h1", null, nextUp.title), el("p", { class: "gloss", lang: "id" }, nextUp.gloss),
      el("div", { class: "hero-actions" }, el("a", { class: "btn big", href: "unit.html?u=" + nextUp.id }, "Lanjutkan belajar"), Object.keys(pr.best).length ? null : el("a", { class: "btn ghost", href: "test.html?placement=1" }, "Tes penempatan")))));
    else root.append(el("section", { class: "hero" }, el("div", { class: "wrap" },
      el("h1", null, started ? "Semua pelajaran sudah kamu lulusi." : "Belajar grammar Inggris dari nol, satu pelajaran demi satu pelajaran."),
      el("p", { class: "lead" }, started ? "Ulangi modul yang paling membuatmu ragu, atau kumpulkan stempel yang belum kamu punya." : `${idx.length} pelajaran, dari nol sampai level menengah-atas. Tiap pelajaran punya 8 langkah pendek: belajar polanya, latihan, mendengar, lalu tes.`),
      el("div", { class: "hero-actions" }, started ? null : el("a", { class: "btn big", href: "unit.html?u=" + idx[0].id }, "Mulai dari pelajaran 1"),
        el("a", { class: "btn ghost", href: "test.html?placement=1" }, "Tes penempatan: cari tahu mulai dari mana")))));
    root.append(el("section", { class: "wrap" }, progressBox(pr, idx), searchBox(idx)));
    const map = el("div", { class: "wrap", id: "peta" }, el("div", { class: "map-intro" }, el("h2", null, "Peta belajar"),
      el("p", null, "Tekan nama modul untuk melihat pelajarannya. Kerjakan berurutan, atau langsung ke topik yang kamu butuhkan."),
      el("details", { class: "about" }, el("summary", null, "Arti A1, B2, dan Murphy"), el("p", { class: "fine" }, "A1 sampai B2 adalah skala kemampuan bahasa yang dipakai di seluruh dunia (CEFR). Label kecil seperti “Murphy 12” menunjuk nomor unit di buku English Grammar in Use, kalau kamu punya bukunya. Urutan pelajaran di sini berbeda dari buku, jadi untuk mencari unit tertentu, ketik “murphy 12” di kotak Cari topik."))));
    // Modules fold. The one you are working on is open, or the one the address asks for.
    const asked = location.hash.slice(1), current = S.modules.some((m) => m.id === asked) ? asked : nextUp ? nextUp.module.id : null, boxes = [];
    S.levels.forEach((L) => {
      const sec = el("section", { class: "level", style: `--line:${L.color}` },
        el("div", { class: "level-head" }, el("h2", null, L.name), el("span", { class: "cefr" }, L.cefr), el("p", null, L.blurb)));
      S.modules.filter((m) => m.level === L.id).forEach((m) => {
        const [num, ...rest] = m.name.split(" · "), done = m.units.filter((u) => Progress.passed(pr, u[0])).length;
        const box = el("details", { class: "module", id: m.id, open: m.id === current },
          el("summary", null, el("span", { class: "mod-name" }, el("small", null, num), el("b", null, rest.join(" · "))), el("span", { class: "sum-n" + (done === m.units.length ? " all" : "") }, `${done}/${m.units.length}`)),
          el("p", { class: "goal" }, m.goal),
          el("ol", { class: "stations" }, m.units.map(([id, t, g]) => { const u = idx.find((x) => x.id === id);
            return el("li", Progress.passed(pr, id) ? { class: "done" } : null, el("a", { href: "unit.html?u=" + id }, el("span", { class: "no" }, u.no), el("span", null, t, el("small", { class: "gloss", lang: "id" }, g), pr.best[id] ? scoreTag(pr, id) : null), id[0] === "u" ? el("span", { class: "ref" }, "Murphy " + +id.slice(1)) : null)); })),
          el("div", { class: "mod-foot" }, Progress.passed(pr, m.id) ? el("div", { class: "mod-stamp" }, stamp(m, pr)) : null, el("a", { class: "btn small ghost mod-test", href: "test.html?m=" + m.id }, "Tes modul"), scoreTag(pr, m.id)));
        boxes.push(box); sec.append(box);
      });
      map.append(sec);
    });
    const all = el("button", { class: "btn small ghost", type: "button", onclick: () => { const open = boxes.some((b) => !b.open); boxes.forEach((b) => (b.open = open)); label(); } });
    const label = () => (all.textContent = boxes.some((b) => !b.open) ? "Buka semua modul" : "Tutup semua modul");
    boxes.forEach((b) => b.addEventListener("toggle", label)); label(); map.querySelector(".map-intro").append(all);
    root.append(map, footer());
    const jump = () => { const t = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (t) { if (t.tagName === "DETAILS") t.open = true; t.scrollIntoView({ block: "start", behavior: "instant" }); } };
    jump(); addEventListener("hashchange", jump);
  }

  // ---------- SEARCH ----------
  const low = (s) => String(s ?? "").toLowerCase().replace(/[’‘`´]/g, "'").replace(/\*|=/g, "").replace(/\s+/g, " ").trim();
  // word match: whole word for short queries ("to", "di", "the"), start of a word otherwise
  const hit = (text, q) => (" " + text.replace(/[^\p{L}\p{N}'-]+/gu, " ") + " ").includes(" " + q + (q.length < 4 ? " " : ""));
  function near(a, b) { // edit distance ≤ 2, for typos such as "gerun" or "infinitve"
    if (Math.abs(a.length - b.length) > 2) return false;
    let row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { const r = [i]; for (let j = 1; j <= b.length; j++) r[j] = Math.min(r[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); row = r; }
    return row[b.length] <= 2;
  }
  function findTerms(q) {
    const G = arr(window.GLOSSARY);
    const rank = (g) => (low(g.term) === q || low(g.term) + "s" === q ? 0 : hit(low(g.term), q) ? 1 : low(g.id).startsWith(q) ? 2 : hit(low(g.alias), q) ? 3 : 9);
    const m = G.map((g) => ({ g, r: rank(g) })).filter((x) => x.r < 9).sort((a, b) => a.r - b.r);
    if (m.length || q.length < 5) return m.map((x) => x.g);
    return G.filter((g) => near(low(g.term), q));
  }
  function search(raw, idx) {
    const q = low(raw).replace(/[?.!]+$/, ""), score = {};
    if (!q) return { terms: [], strong: 0, lessons: [] };
    const add = (id, n) => (score[id] = Math.max(score[id] || 0, n));
    const num = q.match(/^(murphy|unit|pelajaran|lesson)? ?(\d{1,3})$/);
    if (num) idx.forEach((u) => { const book = u.id[0] === "u" && +u.id.slice(1) === +num[2];
      if (/murphy|unit/.test(num[1] || "") ? book : num[1] ? u.no === +num[2] : book || u.no === +num[2]) add(u.id, 100); });
    let terms = findTerms(q);
    const cue = (window.KEYWORDS || {})[q]; // an Indonesian cue word: keep only the term that belongs to its main lesson
    if (cue) terms = terms.filter((g) => g.units.includes(cue[0])).slice(0, 1);
    terms.slice(0, 3).forEach((g, k) => g.units.forEach((id, i) => add(id, 70 - k * 10 - i * 0.5)));
    Object.entries(window.KEYWORDS || {}).forEach(([w, ids]) => { if (w === q || (q.length > 3 && hit(w, q))) ids.forEach((id, i) => add(id, 80 - i)); });
    const words = q.split(" "), all = (t) => words.every((w) => hit(t, w));
    idx.forEach((u) => { const [head, body] = (window.SEARCH || {})[u.id] || ["", ""];
      if (all(low(u.title))) add(u.id, 60); if (all(low(u.gloss))) add(u.id, 55); if (all(head)) add(u.id, 40); if (hit(body, q)) add(u.id, q.includes(" ") && (" | " + body + " | ").includes(" | " + q + " | ") ? (u.module.id === "M24" ? 78 : 65) : 25); });
    return { terms: terms.slice(0, 2), strong: idx.filter((u) => score[u.id] >= 40).length, lessons: idx.filter((u) => score[u.id]).sort((a, b) => score[b.id] - score[a.id] || a.no - b.no) };
  }
  const termCard = (g) => el("div", { class: "term-card" }, el("div", null, el("b", null, g.term), " · " + g.id), R("p", g.def, { lang: "id" }), R("p", g.ex, { class: "term-ex" }));
  function searchBox(idx) {
    const inp = el("input", { type: "search", id: "cari", placeholder: "Contoh: gerund, passive, sudah, yang", autocomplete: "off", autocapitalize: "off", spellcheck: "false" });
    const out = el("div", { class: "results", "aria-live": "polite" });
    const link = (u) => el("li", null, el("a", { href: "unit.html?u=" + u.id }, el("span", { class: "no" }, u.no), el("span", null, u.title, el("small", { class: "gloss", lang: "id" }, u.gloss)), u.id[0] === "u" ? el("span", { class: "ref" }, "Murphy " + +u.id.slice(1)) : null));
    let all = false;
    const draw = () => {
      const q = inp.value.trim(); out.replaceChildren(); if (!q) return;
      const { terms, lessons, strong } = search(q, idx), show = all ? lessons : lessons.slice(0, Math.min(8, strong || 8));
      if (!terms.length && !lessons.length) { out.append(el("p", { class: "none" }, `Tidak ada hasil untuk “${q}”. Coba kata lain, misalnya kata Indonesianya (sudah, kalau, paling), atau buka `, el("a", { href: "glossary.html" }, "daftar istilah"), ".")); return; }
      out.append(...terms.map(termCard), el("p", { class: "count" }, show.length < lessons.length ? "Pelajaran yang paling cocok" : `${lessons.length} pelajaran`), el("ul", null, show.map(link)));
      if (show.length < lessons.length) out.append(el("button", { class: "btn small ghost", type: "button", onclick: () => { all = true; draw(); } }, `Tampilkan juga yang kurang cocok (${lessons.length - show.length})`));
    };
    inp.addEventListener("input", () => { all = false; draw(); });
    inp.addEventListener("focus", () => { if (!window.SEARCH) loadScript("data/search.js").then(draw, () => {}); }, { once: true });
    const q = params().get("q"); if (q) { inp.value = q; loadScript("data/search.js").then(draw, draw); }
    return el("div", { class: "search", role: "search" }, el("label", { for: "cari" }, "Cari topik"), el("p", { class: "fine" }, "Ketik istilah grammar, kata Inggris, atau kata Indonesia."), inp, out);
  }

  // ---------- GLOSSARY ----------
  function glossaryPage(root) {
    const idx = courseIndex(), G = arr(window.GLOSSARY);
    document.body.prepend(topbar()); document.title = "Daftar istilah · Jalur Grammar";
    const list = el("div", { class: "glossary" }), none = el("p", { class: "none", hidden: true }, "Istilah itu belum ada di daftar. Coba kata lain.");
    const cards = G.map((g) => { const us = g.units.map((id) => idx.find((u) => u.id === id));
      const c = termCard(g); c.id = g.term.replace(/ /g, "-");
      c.append(el("div", { class: "term-links" }, "Pelajaran: ", us.slice(0, 8).map((u) => el("a", { href: "unit.html?u=" + u.id, title: u.title }, u.no)), us.length > 8 ? el("a", { href: "index.html?q=" + encodeURIComponent(g.term) }, `lihat semua (${us.length})`) : null));
      list.append(c); return [g, c]; });
    const inp = el("input", { type: "search", id: "saring", placeholder: "Contoh: gerund, kata sifat", autocomplete: "off", autocapitalize: "off", spellcheck: "false" });
    inp.addEventListener("input", () => { const q = low(inp.value), ok = q ? findTerms(q) : G; cards.forEach(([g, c]) => (c.hidden = !ok.includes(g))); none.hidden = !!ok.length; });
    root.append(el("div", { class: "wrap", style: "padding-top:32px;padding-bottom:64px;max-width:860px" }, el("h1", null, "Daftar istilah"),
      el("p", { class: "lead" }, `${G.length} istilah grammar yang sering muncul, dijelaskan dengan bahasa Indonesia sehari-hari. Kamu tidak perlu menghafalnya. Buka halaman ini kalau ketemu istilah yang asing.`),
      el("div", { class: "search" }, el("label", { for: "saring" }, "Cari istilah"), inp), none, list), footer());
  }

  // ---------- TEST PAGE (module test / placement) ----------
  async function testPage(root) {
    const S = window.SYLLABUS, idx = courseIndex(), p = params();
    document.body.prepend(topbar());
    const wrap = el("div", { class: "wrap", style: "padding-top:32px;padding-bottom:80px;max-width:820px" });
    root.append(wrap, footer());
    const load = async (ids) => (await Promise.all(ids.map((id) => loadUnit(id).catch(() => null)))).filter(Boolean); // keeps course order

    if (p.get("m")) {
      const m = S.modules.find((x) => x.id === p.get("m"));
      if (!m) { wrap.append(el("p", { class: "notice" }, "Modul tidak ditemukan.")); return; }
      const L = S.levels.find((l) => l.id === m.level);
      document.documentElement.style.setProperty("--line", L.color);
      document.title = "Tes " + m.name + " · Jalur Grammar";
      wrap.append(el("div", { class: "crumbs" }, el("a", { href: "index.html#" + m.id }, "Peta belajar")), el("h1", { class: "mid" }, "Tes " + m.name),
        el("p", { class: "lead" }, `Soal campuran dari ${m.units.length} pelajaran di modul ini. Lulus kalau benar minimal 80%.`));
      const lead = wrap.querySelector(".lead");
      let tag = scoreTag(Progress.load(), m.id);
      lead.after(el("p", { class: "mod-score" }, "Nilai terbaikmu: ", tag));
      const units = await load(m.units.map((u) => u[0]));
      const per = moduleSize(m) / m.units.length;
      const tagged = (u) => arr(u.test).map((it, i) => Object.assign({}, it, { _unit: u.id, _ref: u.id + "." + i }));
      const draw = () => units.flatMap((u) => shuffle(tagged(u)).slice(0, per)), items = draw(); // new questions on every attempt
      if (!items.length) { wrap.append(el("p", { class: "notice" }, "Soal modul ini belum tersedia.")); return; }
      lead.textContent = `${items.length} soal campuran dari ${m.units.length} pelajaran di modul ini. Lulus kalau benar minimal 80%.`;
      wrap.append(test(draw, {
        id: m.id, find: (ref) => { const [u, i] = String(ref).split("."), x = units.find((y) => y.id === u); return x && tagged(x)[+i]; },
        route: () => el("div", { class: "won-stamp" + (Fx.moving() ? " hit" : "") }, stamp(m, Progress.load()), el("div", null, el("b", null, "Stempel " + m.name.split(" · ")[0].toLowerCase() + " jadi milikmu."), el("a", { href: "index.html#stempel" }, "Lihat buku stempel"))),
        save: (now) => { const t = Progress.record(m.id, now), pr = Progress.load(); tag.replaceWith((tag = scoreTag(pr, m.id))); return t; },
        failMsg: "Baca lagi soal yang salah di bawah, lalu ulangi pelajarannya.",
        extra: (res) => { const weak = [...new Set(res.filter((r) => !r.ok).map((r) => r.item._unit))];
          if (!weak.length) return null;
          return el("p", null, "Pelajaran yang soalnya masih salah: ", ...weak.map((id, k) => { const u = idx.find((x) => x.id === id); return [k ? ", " : "", el("a", { href: "unit.html?u=" + id, style: "color:#fff" }, u ? u.title : id)]; }).flat()); }
      }));
      return;
    }
    // placement
    document.title = "Tes penempatan · Jalur Grammar";
    wrap.append(el("h1", { class: "mid" }, "Tes penempatan"),
      el("p", { class: "lead" }, "30 soal: 10 dari Level 1, 10 dari Level 2, lalu 10 dari Level 3. Kalau tidak tahu jawabannya, kosongkan saja, jangan menebak. Soal kosong berarti materinya belum kamu kuasai, jadi sarannya lebih tepat."));
    const pick = [];
    for (const L of S.levels) {
      const all = idx.filter((u) => u.level.id === L.id).map((u) => u.id); // one random lesson from each tenth of the level, in course order
      const ids = Array.from({ length: 10 }, (_, k) => { const a = Math.floor((k * all.length) / 10), b = Math.floor(((k + 1) * all.length) / 10); return all[a + Math.floor(Math.random() * (b - a))]; });
      (await load(ids)).filter((u) => arr(u.test).length).forEach((u) => { const t = shuffle(u.test)[0]; pick.push(Object.assign({}, t, { _unit: u.id, _level: L.id })); });
    }
    if (!pick.length) { wrap.append(el("p", { class: "notice" }, "Soal belum tersedia.")); return; }
    wrap.append(test(pick, {
      noShuffle: true, neutral: true, submitLabel: "Lihat hasil penempatan",
      extra: (res) => {
        const rows = S.levels.map((L) => { const r = res.filter((x) => x.item._level === L.id), ok = r.filter((x) => x.ok).length; return { L, ok, n: r.length, pct: r.length ? ok / r.length : 1 }; });
        const start = rows.find((r) => r.pct < 0.75);
        const mod = start ? S.modules.find((m) => m.level === start.L.id) : null;
        const first = mod ? idx.find((u) => u.id === mod.units[0][0]) : null;
        const pr = Progress.load(); // a new learner continues from the suggested lesson
        if (first && !Object.keys(pr.best).length) Progress.open(first.id);
        return el("div", null, el("p", null, rows.map((r) => `${r.L.name}: ${r.ok}/${r.n}`).join("  ·  ")),
          start ? el("p", null, el("b", null, "Saran: "), `mulai dari ${start.L.name}. `, el("a", { href: "unit.html?u=" + first.id, style: "color:#fff" }, "Buka " + first.title))
                : el("p", null, el("b", null, "Saran: "), "semua levelmu sudah 75% ke atas. Pilih modul yang paling membuatmu ragu, lalu kerjakan tes modulnya."));
      }
    }));
  }

  window.JG = { audioKey, Progress, Streak, Fx, words, diffText, unitPage, homePage, testPage, glossaryPage, search, courseIndex, rich, plain, norm, pdfRef };
})();
