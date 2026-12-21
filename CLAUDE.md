# Jalur Grammar: project rules
Revised 2026-12-21 (created).

Static English-grammar course for Indonesian learners, published on GitHub Pages. No build step.

## Structure
- `index.html`, `unit.html?u=<id>`, `test.html?m=<module>` / `?placement=1`: all rendering happens in `assets/app.js`.
- `data/syllabus.js` is the single source of course order: levels → modules → units. 155 units: s01–s10 starter (not in the PDF), u001–u145 = Murphy *English Grammar in Use* 5th ed. units 1–145.
- `data/units/<id>.js` = one lesson, `registerUnit({strict JSON});`. Schema and writing rules: `CONTENT_GUIDE.md`. Gold example: `u001.js`.

## Rules that must not drift
- PDF reference: Murphy unit N = PDF pages 2N+12 to 2N+13 = book pages 2N to 2N+1 (checked for all 145 units on 2026-12-21). This is computed in `pdfRef()` in app.js. Do not hard-code it anywhere else.
- Content is original. `_source/` holds the extracted book text and a unit map, used only to set coverage. It is git-ignored and must never be published.
- Pass mark: unit test and module test 80%, placement 75% per level.
- Every unit file passes `python3 tools/validate.py` before it ships.

## Check sequence
1. `python3 tools/validate.py` (all OK)
2. Serve: `python3 -m http.server 8765`, then open index, one unit per module, one module test and the placement test. The browser console must show no errors.
