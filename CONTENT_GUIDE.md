# Content guide for unit files

Each lesson is one file: `data/units/<id>.js`. The file holds exactly `registerUnit({ ...strict JSON... });`. The gold example is `data/units/u001.js`. Copy its shape and its level of care.

## Who reads this

Indonesian learners, from beginner up. They read English slowly. They press "Jelaskan dalam Bahasa Indonesia" when they get stuck.

- English text: short sentences, common words, active voice. One idea per sentence. Explain any grammar word the first time you use it.
- Indonesian text (`*_id` fields): natural, friendly standard Indonesian ("kamu"). It is not a word-for-word translation. Explain the idea the way an Indonesian teacher would. Point out where Indonesian works differently from English, e.g. Indonesian has no tense, plurals are optional, and *sedang* is not compulsory.
- All content is original. The PDF map (`_source/map/*.json`) and text chunks (`_source/chunk_*.txt`) tell you WHAT to cover. Never copy the book's sentences, examples or exercise items. Write your own.
- Use Indonesian names and settings where natural (Rina, Bayu, Dani, Jakarta, Bandung, ojek, nasi goreng). Mix them with international ones.

## Light markup inside strings

`**bold**` for the key form, `==text==` for a highlighter mark, `*italic*` for quoted example words. No HTML.

## Fields

| field | what |
|---|---|
| `id` | file id, e.g. `"u012"` |
| `hook`, `hook_id` | one real-life situation that shows why this grammar exists (EN + ID) |
| `explain[]` | 2–5 blocks. Each: `heading`, `en`, optional `form` (formula), optional `visual`, `examples[]` (2–4, `{en, note?}`), `id` (Indonesian explanation). Cover EVERY lettered point of the source unit in the map. |
| `when.uses[]` | 2–5 situations: `{en, example, id}`. This is the heart of the lesson: WHEN to use it. |
| `when.signals[]` | signal words or contexts (optional when none exist) |
| `when.pairs[]` | 2–4 minimal pairs vs the form it is confused with: `{a, b, diff, diff_id, wrong?}` (`wrong: "b"` marks a sentence that is a mistake: it shows ✗ and has no sound) |
| `sim` | optional interactive simulation (see below). Use it for every unit where the learner must CHOOSE between forms (tenses, modals, if, articles, prepositions, -ing/to). |
| `mistakes[]` | 3–5: `{wrong, right, why, why_id}`. Prefer mistakes Indonesian speakers make. |
| `vocab[]` | 6–10: `{word, meaning (Indonesian), example}` |
| `listening[]` | 4–6: dictation `{task:"type", say}` (≤ 10 words) and comprehension `{task:"mcq", say, q, options, answer, explain?}`. At least 2 of each. |
| `practice[]` | 10–14 items, at least 3 item types, easy → harder, with `explain` and `explain_id` |
| `test[]` | exactly 10 NEW items (never reuse practice items), at least 3 types, may include `{"type":"listen", ...}` |
| `summary` | `{en:[3–6 bullets], id:[3–6 bullets]}`: the "capture card" learners screenshot |

### Visual types (inside an explain block)

- `timeline`: `{type, marks:[...], caption, caption_id}`. The axis runs from -3 (past) to 3 (future), with now = 0. Marks: `{kind:"point", at, label}`, `{kind:"span", from, to, open?, label}` (open = continues past `to`), `{kind:"repeat", from, to, count?, label}` (habits). Use it for every tense and time unit.
- `table`: `{type, headers:[], rows:[[]], caption?}`. Use it for forms, conjugations and lists of verb + preposition.
- `scene`: `{type, items:[{emoji, en, id}], caption?}`. Use it for place prepositions, vocab, situations. Emoji act as the pictures.
- `compare`: `{type, left:{title, items:[]}, right:{title, items:[]}, caption?}`

### Simulation (`sim`, top-level)

```json
{"title":"…","intro":"…",
 "controls":[{"name":"time","label":"When?","options":[{"value":"now","label":"Right now"},{"value":"habit","label":"Every day"}]}],
 "results":{"now":{"en":"…","note":"why this form","id":"Indonesian meaning"}}}
```

Result keys = option values of each control, in control order, joined by `|`. Every combination needs a result. Keep it to at most 2 controls and at most 12 combinations.

### Quiz items

- `mcq`: `{type, q, options[3–4], answer: index, explain, explain_id}`. Exactly ONE option is correct. Make the distractors the real mistakes learners make.
- `gap`: `q` contains `___`. Put the verb or hint in brackets when the answer depends on it: `"She ___ (not / like) coffee."`. `answer` lists EVERY acceptable string: full and contracted forms, and a version with the subject when learners may type it. The checker ignores case and the final punctuation, and treats ’ the same as '. It also accepts full and short forms of the same words, except in question tags.
- `order`: `{type, words[], answer:[sentence]}`. The words must be exactly the words of `answer[0]` (punctuation attached to a word is fine; the first word may be capitalized in answer only).
- `fix`: `{type, q: wrong sentence, answer:[correct versions], explain, explain_id}`
- `listen` (in test): `{type:"listen", task:"type"|"mcq", say, …}`

Self-check every item before you move on. Is exactly one answer correct? Are all the natural correct variants listed? Could a strong learner give a correct answer that you have not accepted? If yes, add it, or rewrite the item so the context leaves only one answer.

Every quiz item, including tests and listening, needs `explain_id`. The app opens it right after the answer.

## Done means

`python3 tools/validate.py <ids>` prints OK for every one of your units. Then `python3 tools/build_search.py` refreshes the search index. You touch only your own unit files.
