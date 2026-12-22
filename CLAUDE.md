# Jalur Grammar: project rules
Revised 2026-12-22 (search, glossary, lesson numbers, Indonesian feedback). Created 2026-12-21.

Static English-grammar course for Indonesian learners, published on GitHub Pages from `main` in `dioariadi/jalur-grammar`: https://datawizart.co/jalur-grammar/ (the account's custom domain). No build step, and every push to `main` goes live.

## Structure
- `index.html`, `unit.html?u=<id>`, `test.html?m=<module>` / `?placement=1`: all rendering happens in `assets/app.js`.
- `data/syllabus.js` is the single source of course order: levels → modules → units. 155 units: s01–s10 starter (not in the PDF), u001–u145 = Murphy *English Grammar in Use* 5th ed. units 1–145.
- `glossary.html` + `data/glossary.js`: grammar terms in Indonesian, plus the Indonesian search keywords. `data/search.js` is generated: run `python3 tools/build_search.py` after any lesson change, never edit it by hand.
- `data/units/<id>.js` = one lesson, `registerUnit({strict JSON});`. Schema and writing rules: `CONTENT_GUIDE.md`. Gold example: `u001.js`.

## Rules that must not drift
- PDF reference: Murphy unit N = PDF pages 2N+12 to 2N+13 = book pages 2N to 2N+1 (checked for all 145 units on 2026-12-21). This is computed in `pdfRef()` in app.js. Do not hard-code it anywhere else.
- Content is original. `_source/` holds the extracted book text and a unit map, used only to set coverage. It is git-ignored and must never be published.
- Pass mark: lesson test and module test 80%. Placement has no pass mark: it suggests the first level under 75%.
- Lesson text refers to other lessons as "unit 21" (book number). `lessonRefs()` in app.js turns that into a link with the lesson number on screen. Learners see "pelajaran", never "unit", except in the book reference.
- Every quiz item has `explain_id`. Every title in `data/syllabus.js` has an Indonesian gloss.
- Indonesian explanations show by default in Level 1 and stay hidden in Levels 2 and 3 until the learner presses the switch. The choice is stored in `localStorage` (`jg-id`). Quiz feedback always shows Indonesian first.
- Progress lives only in `localStorage` (`jg-progress`): best score per lesson and module as `[correct, questions]`, plus the last opened lesson. 80% or more counts as passed. The map, module test and lesson page show "Belum ambil", "Belum lulus 9/20" or "✓ Lulus 16/20". The backup code (`JG1-…`) stores one byte per lesson in sorted id order plus 366 days of streak, so adding or removing a lesson or module breaks old codes: raise the code version and keep reading the old one.
- A lesson shows one step at a time, and Pahami and Kapan dipakai fold into parts: all titles visible, one open, "Buka semua" opens them all. The address holds the place (`#latihan`, `#pahami-2`), so the back button works. An unfinished lesson reopens where the learner stopped.
- Dengar, Latihan and every test show one question at a time (`deck()` in app.js). A test gives no feedback until the end. After it, wrong answers come first and right ones are folded (`review()`).
- The home page folds the modules and opens only the current one. Voice speed, accent, Indonesian text, animation and sound live in one settings dialog.
- Buttons are at least 44px high on phones, react to a press, and hover styles sit inside `@media (hover:hover)`. No UI library: the site has no build step and no React.
- The step numbers (not the part numbers) fill like a pie (`pie()`, `mark()`, `measure()` in app.js). Reading follows the scroll and never goes down. A step with parts fills by the average of its parts. Dengar, Latihan and Tes follow the number of answered questions. Saved per lesson in `jg-a:<id>` under `p`.
- Saved answers: `localStorage` `jg-a:<lesson or module>` keeps the best test attempt plus the Dengar and Latihan answers. A taken test opens as finished, with "Ulangi tes". Each answer carries a fingerprint of its question, so editing a question hides the old answer. Answers are not in the backup code.
- Stamps: one per module, earned by passing its module test. Key words are `stamp` in `data/syllabus.js`; shape and ink follow the level (`stamp()` in app.js).
- Streak: a day counts after one finished test (at least half answered) or 10 practice answers. One missed day is forgiven, at most once in any 7 days. Rules and tests live in `Streak.calc()`. The site cannot send reminders.
- Celebration on a pass: confetti, count-up and the line to the next station. Motion respects `prefers-reduced-motion` and the learner's own switch. Sound is off until the learner turns it on.
- Typed answers: `words()` in app.js treats full and short forms as equal (we are / we're), but not in question tags (hasn't she). Dictation also ignores commas, hyphens and digits versus number words. `diffText()` names the missing or wrong word.
- Default voice is British, because the course follows British English.
- Audio: one file per sentence, `audio/<2 letters>/<key>.mp3`, two Google Cloud voices: E = `en-GB-Neural2-C` (main), G = `en-GB-Chirp3-HD-Algieba` (second speaker). The key comes from `audioKey()` in app.js, so any change to a spoken sentence needs a new recording: `list_speech.js`, `google_voice.py make`, `check_audio.py`, `google_voice.py install`. Use `~/lemo-opuscar/.venv/bin/python`.
- Google Cloud: only through the gcloud profile `jalur-grammar` (the personal account), never the default work login. `google_voice.py` counts characters and stops at 900,000 a month, under the free 1,000,000. A full recording costs about 303,000.
- `build_audio.py` decides how a sentence is read (names, *read*, years, times, who speaks). Its Kokoro voices were dropped on 2026-12-22 because final consonants got an extra vowel ("studen-te"). `check_audio.py` tests the words and the length of that tail.
- A wrong example never has a sound button: use ✘ in a simulation, or `wrong: "b"` in a pair.
- Prose follows `WRITING_STYLE.md`. Edit prose through `tools/prose.py`, which cannot touch questions or answers.
- After changing app.js, style.css, syllabus.js or glossary.js, raise `?v=` in all four HTML files.
- Every unit file passes `python3 tools/validate.py` before it ships.

## Check sequence
1. `python3 tools/validate.py` (all OK), then `python3 tools/build_search.py`
2. Serve: `python3 -m http.server 8765`, then open index, one unit per module, one module test and the placement test. The browser console must show no errors.
