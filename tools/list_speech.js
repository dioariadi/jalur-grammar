// Lists every sentence that has a sound button, exactly as assets/app.js passes it to Speech.say().
// Usage: node tools/list_speech.js  -> JSON array of { key, text, where } on stdout
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
globalThis.window = globalThis; globalThis.location = { search: "" };
globalThis.document = { querySelectorAll: () => [], createElement: () => ({}), head: { append() {} } };
const run = (f) => (0, eval)(fs.readFileSync(path.join(root, f), "utf8"));
["data/syllabus.js", "data/glossary.js", "assets/app.js"].forEach(run);
const seen = new Map(), add = (t, where) => { if (!t || /✘/.test(t)) return; const k = JG.plain(t).trim(); if (!seen.has(k)) seen.set(k, where); };
SYLLABUS.modules.flatMap((m) => m.units.map((u) => u[0])).forEach((id) => {
  run(`data/units/${id}.js`); const d = __UNITS[id];
  d.listening.concat(d.practice, d.test).forEach((x) => add(x.say, "listen"));
  d.explain.forEach((b) => (b.examples || []).forEach((x) => add(x.en || x, "example")));
  (d.when.uses || []).forEach((u) => add(u.example, "example"));
  (d.when.pairs || []).forEach((p) => { ["a", "b"].forEach((k) => { if (p.wrong !== k) add(p[k], "example"); }); });
  if (d.sim) Object.values(d.sim.results).forEach((r) => add(r.en, "sim"));
  d.vocab.forEach((v) => add(v.example ? v.word + ". " + v.example : v.word, "vocab"));
});
process.stdout.write(JSON.stringify([...seen].map(([text, where]) => ({ key: JG.audioKey(text), text, where })), null, 0));
