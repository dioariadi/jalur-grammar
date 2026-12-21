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
  function rich(s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/==(.+?)==/g, "<mark>$1</mark>")
      .replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, "$1<i>$2</i>");
  }
  const R = (tag, text, attrs = {}) => el(tag, Object.assign({ html: rich(text) }, attrs));
  const plain = (s) => String(s ?? "").replace(/\*\*|==|\*/g, "");
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const arr = (x) => (x == null ? [] : Array.isArray(x) ? x : [x]);
  function norm(s, loose) {
    let t = String(s ?? "").toLowerCase().replace(/[’‘`´]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();
    t = t.replace(/\s+([,.!?;:])/g, "$1").replace(/[.!?]+$/, "").trim();
    if (loose) t = t.replace(/[,;:"]/g, "").replace(/\s+/g, " ").trim();
    return t;
  }
  function params() { return new URLSearchParams(location.search); }
  function loadScript(src) {
    return new Promise((res, rej) => { const s = el("script", { src }); s.onload = res; s.onerror = () => rej(new Error(src)); document.head.append(s); });
  }
  async function loadUnit(id) { if (!U[id]) await loadScript(`data/units/${id}.js`); return U[id]; }

  // Where each unit sits in the source PDF (English Grammar in Use, 5th ed., 2019).
  // Verified for all 145 units: unit N = PDF pages 2N+12 (explanation) and 2N+13 (exercises) = book pages 2N–2N+1.
  function pdfRef(id) {
    if (id[0] !== "u") return { short: "Tambahan · tidak ada di PDF", long: "Unit tambahan untuk pemula. Tidak ada di PDF Murphy." };
    const n = +id.slice(1);
    return { n, short: `Murphy Unit ${n} · PDF hal. ${2 * n + 12}–${2 * n + 13}`,
      long: `Referensi: Murphy, English Grammar in Use (5th ed.), Unit ${n}. Halaman PDF ${2 * n + 12}–${2 * n + 13} (halaman buku ${2 * n}–${2 * n + 1}).` };
  }

  // ---------- course index ----------
  function courseIndex() {
    const S = window.SYLLABUS, list = [];
    S.modules.forEach((m) => m.units.forEach(([id, title]) => list.push({ id, title, module: m, level: S.levels.find((l) => l.id === m.level) })));
    list.forEach((u, i) => (u.no = i + 1));
    return list;
  }

  // ---------- speech ----------
  const Speech = {
    rate: 0.9, accent: "en-US", voices: [],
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
    say(text, btn, rate) {
      if (!this.ok) { alert("Browser ini tidak mendukung suara. Coba Chrome, Edge, atau Safari."); return; }
      speechSynthesis.cancel();
      document.querySelectorAll(".say.playing").forEach((b) => b.classList.remove("playing"));
      const u = new SpeechSynthesisUtterance(plain(text));
      const v = this.voice(); if (v) u.voice = v;
      u.lang = v ? v.lang : this.accent; u.rate = rate || this.rate;
      if (btn) { btn.classList.add("playing"); u.onend = u.onerror = () => btn.classList.remove("playing"); }
      speechSynthesis.speak(u);
    }
  };
  Speech.init();
  const sayBtn = (text, label) => { const b = el("button", { class: "say", type: "button", "aria-label": label || "Dengarkan: " + plain(text), title: "Dengarkan" }, "🔊"); b.onclick = () => Speech.say(text, b); return b; };
  function voiceBar() {
    const rate = el("select", { "aria-label": "Kecepatan suara", onchange: (e) => (Speech.rate = +e.target.value) },
      el("option", { value: "0.7" }, "Pelan"), el("option", { value: "0.9", selected: true }, "Normal"), el("option", { value: "1.05" }, "Cepat"));
    const acc = el("select", { "aria-label": "Aksen", onchange: (e) => (Speech.accent = e.target.value) },
      el("option", { value: "en-US" }, "Amerika"), el("option", { value: "en-GB" }, "Inggris"));
    return el("div", { class: "voice-bar" }, "🔊 Suara:", rate, "Aksen:", acc,
      Speech.ok ? null : el("span", null, "— browser ini tidak mendukung suara."));
  }

  // ---------- Indonesian toggle ----------
  function idToggle(text, label) {
    if (!text || (Array.isArray(text) && !text.length)) return [];
    const box = Array.isArray(text) ? el("div", { class: "id-text", lang: "id" }, el("ul", { style: "margin:0;padding-left:20px" }, text.map((t) => R("li", t))))
      : R("div", text, { class: "id-text", lang: "id" });
    const b = el("button", { class: "id-btn", type: "button", "aria-expanded": "false" }, label || "Jelaskan dalam Bahasa Indonesia");
    b.onclick = () => { const o = box.classList.toggle("open"); b.setAttribute("aria-expanded", o); b.textContent = o ? "Sembunyikan Bahasa Indonesia" : label || "Jelaskan dalam Bahasa Indonesia"; };
    return [b, box];
  }
  function topbar(active) {
    const t = el("button", { class: "lang-toggle", type: "button", "aria-pressed": "false", title: "Tampilkan semua penjelasan Bahasa Indonesia" }, "ID: semua");
    t.onclick = () => { const on = document.body.classList.toggle("lang-id"); t.setAttribute("aria-pressed", on); };
    return el("header", { class: "topbar" }, el("div", { class: "wrap" },
      el("a", { class: "brand", href: "index.html" }, el("span", { class: "brand-mark", "aria-hidden": "true" },
        el("i", { style: "background:#2E6BE6" }), el("i", { style: "background:#D98A00" }), el("i", { style: "background:#B8306F" })), "Jalur Grammar"),
      el("nav", null,
        el("a", { href: "index.html#peta" }, "Peta belajar"),
        el("a", { href: "test.html?placement=1" }, "Tes penempatan"), t)));
  }
  const footer = () => el("footer", { class: "site" }, el("div", { class: "wrap" },
    "Materi, contoh, dan soal ditulis khusus untuk situs ini. Suara memakai text-to-speech bawaan browser."));

  // ---------- visuals ----------
  function timeline(v) {
    const W = 700, pad = 50, x = (t) => pad + ((t + 3) / 6) * (W - 2 * pad);
    const marks = arr(v.marks), rowH = 34, H = 70 + marks.length * rowH;
    const axisY = H - 34, s = [];
    s.push(`<line x1="${pad - 20}" y1="${axisY}" x2="${W - pad + 20}" y2="${axisY}" stroke="#1A2238" stroke-width="2"/>`);
    s.push(`<polygon points="${W - pad + 20},${axisY - 6} ${W - pad + 32},${axisY} ${W - pad + 20},${axisY + 6}" fill="#1A2238"/>`);
    s.push(`<text x="${pad - 20}" y="${axisY + 24}" font-size="13" fill="#4A5470">past · lampau</text>`);
    s.push(`<text x="${W - pad + 30}" y="${axisY + 24}" font-size="13" fill="#4A5470" text-anchor="end">future · nanti</text>`);
    s.push(`<line x1="${x(0)}" y1="14" x2="${x(0)}" y2="${axisY + 8}" stroke="#C93C3C" stroke-width="2" stroke-dasharray="5 4"/>`);
    s.push(`<text x="${x(0)}" y="${axisY + 24}" font-size="13" font-weight="700" fill="#C93C3C" text-anchor="middle">now · sekarang</text>`);
    marks.forEach((m, i) => {
      const y = 30 + i * rowH, c = m.color || "var(--line)";
      const lab = (lx, anchor = "middle") => `<text x="${lx}" y="${y - 8}" font-size="14" font-weight="700" fill="#1A2238" stroke="#fff" stroke-width="4" paint-order="stroke" text-anchor="${anchor}">${esc(m.label || "")}</text>`;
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
        if (m.open) s.push(`<line x1="${b}" y1="${y}" x2="${Math.min(W - pad, b + 70)}" y2="${y}" stroke="${c}" stroke-width="4" stroke-dasharray="4 5"/>`);
        s.push(lab((a + b) / 2));
      }
    });
    return el("figure", { class: "visual timeline" }, el("div", { html: `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(plain(v.caption || "timeline"))}">${s.join("")}</svg>` }),
      v.caption ? R("figcaption", v.caption) : null, ...idToggle(v.caption_id, "Arti gambar (Bahasa Indonesia)"));
  }
  function scene(v) {
    return el("figure", { class: "visual" }, el("div", { class: "scene" }, arr(v.items).map((it) =>
      el("div", null, el("span", { class: "emo", "aria-hidden": "true" }, it.emoji || "•"), R("b", it.en), it.id ? el("small", { lang: "id" }, it.id) : null))),
      v.caption ? R("figcaption", v.caption) : null);
  }
  function table(v) {
    return el("figure", { class: "visual" }, el("div", { class: "table-scroll" }, el("table", { class: "grid" },
      el("thead", null, el("tr", null, arr(v.headers).map((h) => R("th", h)))),
      el("tbody", null, arr(v.rows).map((r) => el("tr", null, r.map((c) => R("td", c))))))),
      v.caption ? R("figcaption", v.caption) : null);
  }
  function compare(v) {
    const side = (s) => el("div", null, R("h3", s.title), el("ul", null, arr(s.items).map((t) => R("li", t))));
    return el("figure", { class: "visual" }, el("div", { class: "compare" }, side(v.left), side(v.right)), v.caption ? R("figcaption", v.caption) : null);
  }
  function sim(v) {
    const state = {}; arr(v.controls).forEach((c) => (state[c.name] = c.options[0].value));
    const out = el("div", { class: "out", "aria-live": "polite" });
    const draw = () => {
      const key = v.controls.map((c) => state[c.name]).join("|"), r = v.results[key];
      out.replaceChildren();
      if (!r) { out.append(el("div", null, "—")); return; }
      out.append(sayBtn(r.en), el("div", null, R("div", r.en, { class: "sent" }), r.note ? R("div", r.note, { class: "note" }) : null, r.id ? el("div", { class: "note", lang: "id" }, "🇮🇩 " + r.id) : null));
    };
    const ctrls = v.controls.map((c) => {
      const btns = c.options.map((o) => { const b = el("button", { type: "button", "aria-pressed": String(o.value === state[c.name]) }, o.label);
        b.onclick = () => { state[c.name] = o.value; btns.forEach((x) => x.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", "true"); draw(); }; return b; });
      return el("div", { class: "ctrl" }, el("div", { class: "ctrl-label" }, c.label), el("div", { class: "opts" }, btns));
    });
    draw();
    return el("div", { class: "sim block" }, R("h3", "🎛️ " + (v.title || "Simulasi")), v.intro ? R("p", v.intro) : null, ctrls, out);
  }
  function visual(v) {
    if (!v) return null;
    return ({ timeline, scene, table, compare, sim }[v.type] || (() => null))(v);
  }

  // ---------- quiz engine ----------
  const KIND = { mcq: "Pilih jawaban", gap: "Isi bagian kosong", order: "Susun kata", fix: "Perbaiki kalimat", listen: "Dengarkan" };
  function makeItem(item, i, mode) {
    const q = el("div", { class: "q" });
    let getAnswer, mark, answered = false;
    const fb = el("div", { class: "fb", "aria-live": "polite" });
    const head = el("div", { class: "q-head" }, el("span", { class: "q-no" }, i + 1 + "."),
      el("div", { class: "q-text" }, el("div", { class: "q-kind" }, item.type === "listen" ? "Dengarkan, lalu jawab" : KIND[item.type] || ""), item.q ? R("div", item.q) : null));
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
      getAnswer = () => picked;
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
      mark = (ok) => built.classList.add(ok ? "is-ok" : "is-no");
      item._right = arr(item.answer)[0];
    } else { // gap, fix, listen-type
      if (item.type === "listen") body.append(el("div", { class: "row" }, sayBtn(item.say, "Putar audio"), el("span", { class: "q-kind" }, item.q ? "" : "Tulis kalimat yang kamu dengar.")));
      const inp = el("input", { type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": "Jawaban soal " + (i + 1), placeholder: item.type === "fix" ? "Tulis kalimat yang benar" : "Jawaban…" });
      if (item.type === "fix" && item.prefill !== false) inp.value = "";
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && mode === "practice") check(); });
      body.append(inp);
      getAnswer = () => inp.value;
      mark = (ok) => inp.classList.add(ok ? "is-ok" : "is-no");
      const acc = arr(arr(item.answer).length ? item.answer : item.say);
      item._right = acc.find((a) => !/^['’]/.test(a.trim())) || acc[0];
    }
    const isRight = () => {
      const a = getAnswer();
      if (a == null || a === "") return false;
      if (item.type === "mcq" || (item.type === "listen" && item.task === "mcq")) return a === item.answer;
      const loose = item.type === "listen" || item.type === "order"; // commas never decide a word-order answer
      const accept = arr(item.answer).length ? arr(item.answer) : arr(item.say);
      return accept.some((x) => norm(x, loose) === norm(a, loose));
    };
    function check() {
      if (answered) return;
      if (mode === "practice" && (getAnswer() == null || getAnswer() === "")) { fb.className = "fb show no"; fb.textContent = "Jawab dulu, ya."; return; }
      answered = true; const ok = isRight(); mark(ok);
      fb.className = "fb show " + (ok ? "ok" : "no"); fb.replaceChildren();
      fb.append(el("div", null, ok ? "✓ Benar. " : "✗ Belum tepat. ", ok ? null : el("span", null, "Jawaban: ", R("span", item._right, { class: "ans" }))));
      if (item.type === "listen") fb.append(el("div", null, "Audio: ", el("i", null, plain(item.say))));
      if (item.explain) fb.append(R("div", item.explain));
      fb.append(...idToggle(item.explain_id));
      if (cb) cb(ok);
      return ok;
    }
    let cb = null;
    if (mode === "practice" && !(item.type === "mcq" || (item.type === "listen" && item.task === "mcq")))
      q.append(el("button", { class: "btn small ghost check", type: "button", onclick: check }, "Cek jawaban"));
    q.append(fb);
    return { node: q, check, isAnswered: () => getAnswer() != null && getAnswer() !== "", onResult: (f) => (cb = f) };
  }

  function practice(items) {
    const box = el("div");
    let right = 0, done = 0;
    const tally = el("p", { class: "step-intro", "aria-live": "polite" }, `0 dari ${items.length} soal dijawab.`);
    items.forEach((it, i) => { const q = makeItem(it, i, "practice"); q.onResult((ok) => { done++; if (ok) right++; tally.textContent = `${done} dari ${items.length} soal dijawab · ${right} benar.`; }); box.append(q.node); });
    return el("div", null, tally, box);
  }

  function test(items, opts = {}) {
    const pass = opts.pass ?? 0.8, holder = el("div");
    function run() {
      holder.replaceChildren();
      const pick = opts.noShuffle ? items : shuffle(items);
      const qs = pick.map((it, i) => makeItem(it, i, "test"));
      const result = el("div", { "aria-live": "polite" });
      const submit = el("button", { class: "btn", type: "button" }, opts.submitLabel || "Selesai, lihat nilai");
      submit.onclick = () => {
        const empty = qs.filter((q) => !q.isAnswered()).length;
        if (empty && !confirm(`${empty} soal belum dijawab dan akan dihitung salah. Lanjut?`)) return;
        let ok = 0; const per = [];
        qs.forEach((q, i) => { const r = q.check(); if (r) ok++; per.push({ item: pick[i], ok: !!r }); });
        submit.disabled = true;
        const pct = Math.round((ok / qs.length) * 100), passed = ok / qs.length >= pass;
        const again = el("button", { class: "btn", type: "button", onclick: () => { run(); holder.scrollIntoView(); } }, "Ulangi dengan urutan baru");
        result.replaceChildren(el("div", { class: "result " + (passed ? "pass" : "fail") },
          el("div", { class: "score" }, pct + "%"),
          el("p", null, el("b", null, passed ? "Lulus! " : "Belum lulus. "), `${ok} dari ${qs.length} benar. Batas lulus ${Math.round(pass * 100)}%.`),
          el("p", null, passed ? (opts.passMsg || "Lanjut ke materi berikutnya.") : (opts.failMsg || "Baca penjelasan di soal yang salah, lalu coba tes sekali lagi.")),
          opts.extra ? opts.extra(per) : null, again));
        result.scrollIntoView({ block: "center" });
        if (opts.onDone) opts.onDone({ ok, total: qs.length, passed, per });
      };
      holder.append(...qs.map((q) => q.node), el("div", { class: "row" }, submit), result);
    }
    run();
    return holder;
  }

  // ---------- UNIT PAGE ----------
  const STEPS = [["pahami", "Pahami"], ["kapan", "Kapan dipakai"], ["hindari", "Hindari salah"], ["kosakata", "Kosakata"], ["dengar", "Dengar"], ["latihan", "Latihan"], ["ringkasan", "Ringkasan"], ["tes", "Tes unit"]];

  async function unitPage(root) {
    const id = params().get("u") || "u001";
    const idx = courseIndex(), meta = idx.find((x) => x.id === id);
    document.body.prepend(topbar());
    if (!meta) { root.append(el("div", { class: "wrap" }, el("p", { class: "notice" }, "Unit tidak ditemukan. "), el("a", { href: "index.html" }, "Kembali ke peta belajar"))); return; }
    document.documentElement.style.setProperty("--line", meta.level.color);
    let d;
    try { d = await loadUnit(id); } catch (e) { d = null; }
    document.title = `${meta.title} · Jalur Grammar`;
    const hero = el("section", { class: "unit-hero" }, el("div", { class: "wrap" },
      el("div", { class: "crumbs" }, el("a", { href: "index.html#" + meta.module.id }, meta.module.name), "  /  Pelajaran " + meta.no + " dari " + idx.length),
      el("p", { class: "pdf-ref" }, pdfRef(id).long),
      el("h1", null, el("span", { class: "tag" }, meta.level.cefr), meta.title),
      d && d.hook ? R("p", d.hook, { class: "hook" }) : null, d ? idToggle(d.hook_id, "Situasinya dalam Bahasa Indonesia") : null, voiceBar()));
    root.append(hero);
    if (!d) { root.append(el("div", { class: "wrap" }, el("p", { class: "notice" }, "Materi unit ini belum tersedia."))); return; }

    const sec = {};
    const S = (key, title, intro) => (sec[key] = el("section", { class: "step", id: key }, el("h2", null, title), intro ? el("p", { class: "step-intro" }, intro) : null));

    // 1 explain
    S("pahami", "Pahami", "Baca polanya, dengarkan contohnya.");
    arr(d.explain).forEach((b) => {
      sec.pahami.append(el("div", { class: "block" }, b.heading ? R("h3", b.heading) : null, R("div", b.en || ""),
        b.form ? R("div", b.form, { class: "formula" }) : null, visual(b.visual),
        b.examples ? el("ul", { class: "examples" }, arr(b.examples).map((x) => { const ex = typeof x === "string" ? { en: x } : x; return el("li", null, sayBtn(ex.en), el("div", null, R("span", ex.en), ex.note ? R("span", ex.note, { class: "ex-note" }) : null)); })) : null,
        ...idToggle(b.id)));
    });
    // 2 when to use
    S("kapan", "Kapan dipakai", "Kenali situasinya, lalu pilih bentuk yang tepat.");
    const w = d.when || {};
    if (w.uses) sec.kapan.append(el("div", { class: "block" }, el("h3", null, "Pakai saat…"),
      el("ul", { class: "uses" }, arr(w.uses).map((u) => el("li", null, el("div", null, R("div", u.en), u.example ? el("div", { class: "row" }, sayBtn(u.example), R("i", u.example)) : null, ...idToggle(u.id, "Bahasa Indonesia"))))),
      w.signals ? el("div", null, el("p", { style: "margin:14px 0 0;font-weight:700" }, "Kata petunjuk:"), el("div", { class: "signals" }, arr(w.signals).map((s) => el("span", null, s)))) : null));
    if (d.sim) sec.kapan.append(sim(d.sim));
    if (w.pairs) sec.kapan.append(el("h3", null, "Bandingkan"), el("div", { class: "pairs" }, arr(w.pairs).map((p) => el("div", { class: "pair" },
      el("div", { class: "row", style: "margin:0" }, sayBtn(p.a), R("span", p.a)), el("div", { class: "row", style: "margin:0" }, sayBtn(p.b), R("span", p.b)),
      el("div", { class: "pair-diff" }, R("div", p.diff), ...idToggle(p.diff_id))))));
    // 3 mistakes
    S("hindari", "Hindari salah", "Kesalahan yang paling sering muncul kalau kita berpikir dalam bahasa Indonesia.");
    arr(d.mistakes).forEach((m) => sec.hindari.append(el("div", { class: "mistake" },
      el("div", { class: "wrong" }, "✗ ", el("s", null, plain(m.wrong))), el("div", { class: "right" }, "✓ ", R("span", m.right)),
      el("div", { class: "why" }, R("div", m.why || ""), ...idToggle(m.why_id)))));
    // 4 vocab
    S("kosakata", "Kosakata", "Kata yang sering muncul dengan pola ini. Klik 🔊 untuk mendengar.");
    sec.kosakata.append(el("div", { class: "vocab" }, arr(d.vocab).map((v) => el("div", { class: "v" }, el("b", null, v.word), sayBtn(v.example || v.word), el("span", { class: "vm", lang: "id" }, v.meaning), v.example ? R("span", v.example, { class: "ve" }) : null))));
    // 5 listening
    S("dengar", "Dengar", "Dengarkan dulu, lalu jawab. Pakai kecepatan “Pelan” kalau perlu.");
    sec.dengar.append(practice(arr(d.listening).map((x) => Object.assign({ type: "listen" }, x))));
    // 6 practice
    S("latihan", "Latihan", "Jawab satu per satu. Penjelasan muncul setelah kamu cek.");
    sec.latihan.append(practice(arr(d.practice)));
    // 7 summary
    S("ringkasan", "Ringkasan", "Kartu ringkas buat diingat. Kamu bisa screenshot, salin, atau cetak.");
    const sm = d.summary || {};
    const card = el("div", { class: "summary", id: "summary-card" }, el("h3", null, meta.title),
      el("ul", null, arr(sm.en).map((t) => R("li", t))), ...idToggle(arr(sm.id), "Ringkasan dalam Bahasa Indonesia"),
      el("div", { class: "sum-foot" }, el("span", null, "Jalur Grammar · " + meta.module.name), el("span", null, pdfRef(id).short + " · " + meta.level.cefr)));
    const copy = el("button", { class: "btn small ghost", type: "button" }, "Salin ringkasan");
    copy.onclick = async () => { const txt = meta.title + "\n" + arr(sm.en).map((t) => "- " + plain(t)).join("\n") + (sm.id ? "\n\n" + arr(sm.id).map((t) => "- " + plain(t)).join("\n") : "");
      try { await navigator.clipboard.writeText(txt); copy.textContent = "Tersalin"; } catch { copy.textContent = "Gagal menyalin"; } setTimeout(() => (copy.textContent = "Salin ringkasan"), 1800); };
    sec.ringkasan.append(card, el("div", { class: "summary-actions" }, copy, el("button", { class: "btn small ghost", type: "button", onclick: () => window.print() }, "Cetak")));
    // 8 test
    S("tes", "Tes unit", `${arr(d.test).length} soal tanpa petunjuk. Lulus kalau benar minimal 80%.`);
    const next = idx[meta.no] || null;
    sec.tes.append(test(arr(d.test), { passMsg: next ? `Lanjut ke pelajaran berikutnya: ${next.title}.` : "Kamu sudah sampai di unit terakhir." }));

    const nav = el("ol", { class: "steps", "aria-label": "Langkah belajar" }, STEPS.map(([k, t]) => el("li", null, el("a", { href: "#" + k, "data-k": k }, t))));
    const prev = idx[meta.no - 2];
    const pager = el("nav", { class: "pager", "aria-label": "Pelajaran lain" },
      prev ? el("a", { href: "unit.html?u=" + prev.id }, el("small", null, "Sebelumnya"), el("b", null, prev.title)) : el("span"),
      next ? el("a", { href: "unit.html?u=" + next.id, style: "text-align:right" }, el("small", null, "Berikutnya"), el("b", null, next.title)) : el("span"));
    root.append(el("div", { class: "wrap unit-layout" }, nav, el("main", null, STEPS.map(([k]) => sec[k]), pager)));
    root.append(footer());
    const links = nav.querySelectorAll("a");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.dataset.k === e.target.id)); }), { rootMargin: "-30% 0px -60% 0px" });
    STEPS.forEach(([k]) => io.observe(sec[k]));
  }

  // ---------- HOME ----------
  function homePage(root) {
    const S = window.SYLLABUS, idx = courseIndex();
    document.body.prepend(topbar());
    root.append(el("section", { class: "hero" }, el("div", { class: "wrap" },
      el("h1", null, "Belajar grammar Inggris, satu stasiun demi satu stasiun."),
      el("p", { class: "lead" }, `${idx.length} pelajaran, dari nol sampai level menengah-atas. Di tiap pelajaran kamu belajar polanya dan kapan dipakai, latihan sambil mendengar, lalu ikut tes untuk tahu sudah lulus atau belum.`),
      el("div", { class: "hero-actions" },
        el("a", { class: "btn", href: "unit.html?u=" + idx[0].id }, "Mulai dari pelajaran 1"),
        el("a", { class: "btn ghost", href: "test.html?placement=1" }, "Tes penempatan: cari titik mulaimu")),
      el("div", { class: "method", "aria-label": "Cara belajar di tiap pelajaran" },
        [["Pahami", "pola + contoh bersuara"], ["Kapan dipakai", "situasi, simulasi, perbandingan"], ["Latihan", "jawaban langsung dicek"], ["Dengar", "dikte dan soal audio"], ["Tes", "lulus kalau ≥ 80%"]]
          .map(([a, b]) => el("div", null, el("b", null, a), el("span", null, b)))))));
    const map = el("div", { class: "wrap", id: "peta" });
    S.levels.forEach((L) => {
      const sec = el("section", { class: "level", style: `--line:${L.color}` },
        el("div", { class: "level-head" }, el("h2", null, L.name), el("span", { class: "cefr" }, "CEFR " + L.cefr), el("p", null, L.blurb)));
      S.modules.filter((m) => m.level === L.id).forEach((m) => {
        sec.append(el("div", { class: "module", id: m.id },
          el("div", null, el("h3", null, m.name), el("p", { class: "goal" }, m.goal), el("a", { class: "btn small ghost mod-test", href: "test.html?m=" + m.id }, "Tes modul")),
          el("ol", { class: "stations" }, m.units.map(([id, t]) => { const u = idx.find((x) => x.id === id);
            return el("li", null, el("a", { href: "unit.html?u=" + id }, el("span", { class: "no" }, u.no), el("span", null, t), el("span", { class: "ref" }, id[0] === "u" ? "Murphy " + +id.slice(1) : "Tambahan"))); }))));
      });
      map.append(sec);
    });
    root.append(map, footer());
  }

  // ---------- TEST PAGE (module test / placement) ----------
  async function testPage(root) {
    const S = window.SYLLABUS, idx = courseIndex(), p = params();
    document.body.prepend(topbar());
    const wrap = el("div", { class: "wrap", style: "padding-top:32px;padding-bottom:80px;max-width:820px" });
    root.append(wrap, footer());
    const load = async (ids) => { const out = []; await Promise.all(ids.map(async (id) => { try { out.push(await loadUnit(id)); } catch (e) {} })); return out; };

    if (p.get("m")) {
      const m = S.modules.find((x) => x.id === p.get("m"));
      if (!m) { wrap.append(el("p", { class: "notice" }, "Modul tidak ditemukan.")); return; }
      const L = S.levels.find((l) => l.id === m.level);
      document.documentElement.style.setProperty("--line", L.color);
      document.title = "Tes " + m.name + " · Jalur Grammar";
      wrap.append(el("div", { class: "crumbs" }, el("a", { href: "index.html#" + m.id }, "Peta belajar")), el("h1", null, "Tes " + m.name),
        el("p", { class: "lead" }, `Soal campuran dari ${m.units.length} pelajaran di modul ini. Lulus kalau benar minimal 80%.`), voiceBar());
      const units = await load(m.units.map((u) => u[0]));
      const per = Math.max(2, Math.ceil(12 / Math.max(1, units.length)));
      const items = units.flatMap((u) => shuffle(arr(u.test)).slice(0, per).map((it) => Object.assign({}, it, { _unit: u.id })));
      if (!items.length) { wrap.append(el("p", { class: "notice" }, "Soal modul ini belum tersedia.")); return; }
      wrap.append(test(items, {
        failMsg: "Lihat daftar pelajaran yang perlu diulang di bawah.",
        extra: (res) => { const weak = [...new Set(res.filter((r) => !r.ok).map((r) => r.item._unit))];
          if (!weak.length) return null;
          return el("p", null, "Ulangi: ", ...weak.map((id, k) => { const u = idx.find((x) => x.id === id); return [k ? ", " : "", el("a", { href: "unit.html?u=" + id, style: "color:#fff" }, u ? u.title : id)]; }).flat()); }
      }));
      return;
    }
    // placement
    document.title = "Tes penempatan · Jalur Grammar";
    wrap.append(el("h1", null, "Tes penempatan"),
      el("p", { class: "lead" }, "30 soal, dari yang paling mudah sampai yang paling sulit. Kalau tidak tahu jawabannya, lewati saja. Di akhir, kamu dapat saran mulai dari level mana."), voiceBar());
    const pick = [];
    for (const L of S.levels) {
      const ids = shuffle(idx.filter((u) => u.level.id === L.id).map((u) => u.id)).slice(0, 14);
      const units = await load(ids);
      units.filter((u) => arr(u.test).length).slice(0, 10).forEach((u) => { const t = shuffle(u.test)[0]; pick.push(Object.assign({}, t, { _unit: u.id, _level: L.id })); });
    }
    if (!pick.length) { wrap.append(el("p", { class: "notice" }, "Soal belum tersedia.")); return; }
    wrap.append(test(pick, {
      noShuffle: true, pass: 0.75, submitLabel: "Lihat hasil penempatan",
      passMsg: "Grammar dasarmu sudah kuat. Lihat saran level di bawah.", failMsg: "Tidak apa-apa. Saran titik mulai ada di bawah.",
      extra: (res) => {
        const rows = S.levels.map((L) => { const r = res.filter((x) => x.item._level === L.id), ok = r.filter((x) => x.ok).length; return { L, ok, n: r.length, pct: r.length ? ok / r.length : 1 }; });
        const start = rows.find((r) => r.pct < 0.75);
        const mod = start ? S.modules.find((m) => m.level === start.L.id) : null;
        const first = mod ? idx.find((u) => u.id === mod.units[0][0]) : null;
        return el("div", null, el("p", null, rows.map((r) => `${r.L.name}: ${r.ok}/${r.n}`).join("  ·  ")),
          start ? el("p", null, el("b", null, "Saran: "), `mulai dari ${start.L.name}. `, el("a", { href: "unit.html?u=" + first.id, style: "color:#fff" }, "Buka " + first.title))
                : el("p", null, el("b", null, "Saran: "), "semua level di atas 75%. Pilih modul yang menurutmu paling lemah dan kerjakan tes modulnya."));
      }
    }));
  }

  window.JG = { unitPage, homePage, testPage, rich, norm, pdfRef };
})();
