# Jalur Grammar

Live site: https://datawizart.co/jalur-grammar/

An interactive English grammar course for Indonesian learners, from absolute beginner (A1) to upper-intermediate (B2). It has 155 lessons in 25 modules over 3 levels. There are no accounts and nothing to install.

Test scores, answers and the last opened lesson are saved in the learner's own browser. Nothing is sent to a server. A backup code moves the scores and the streak to another browser or phone, but not the answers. The home page shows a daily streak (Day 1, Day 2 and so on) with one rest day a week.

Each lesson has eight steps:

1. **Pahami**: the pattern and examples with audio
2. **Kapan dipakai**: when to use it, signal words, minimal pairs, a simulation
3. **Hindari salah**: the mistakes Indonesian speakers make most often
4. **Kosakata**: vocabulary with audio
5. **Dengar**: dictation and listening questions
6. **Latihan**: practice; answers are checked one by one
7. **Ringkasan**: a summary card to screenshot, copy or print
8. **Tes**: 10 questions; you pass at 80%

A lesson shows one step, one idea and one question at a time. Every explanation has a "Jelaskan dalam Bahasa Indonesia" button, and one switch shows them all. In Level 1 they are open from the start. After each answer, the feedback appears in English and Indonesian. The home page has a search box that accepts grammar terms and Indonesian words (gerund, passive, sudah, yang), and a glossary explains the terms in Indonesian. Each module also has a mixed module test, and there is a 30-question placement test that suggests where to start.

Lessons u001–u145 cover the same 145 topics as *English Grammar in Use* (Murphy, 5th edition), in an order that suits beginners. Each lesson page shows the matching unit and PDF page so you can study with the book. All explanations, examples and exercises on the site were written for it. Lessons s01–s10 are extra starter lessons that are not in the book.

## Run it locally

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765. You can also open `index.html` directly from disk.

## Publish on GitHub Pages

The site is published from the `main` branch, folder `/ (root)`. Push to `main`, and the live site updates after a minute or two.

## Files

- `index.html`, `unit.html?u=<id>`, `test.html`: the pages. All rendering is in `assets/app.js`.
- `data/syllabus.js`: the course order.
- `glossary.html` and `data/glossary.js`: the glossary and the search keywords.
- `data/search.js`: the search index. Rebuild it with `python3 tools/build_search.py`.
- `data/units/<id>.js`: one file per lesson. The format is in `CONTENT_GUIDE.md`.
- `tools/validate.py`: checks every lesson file. Run it before you publish.

## Audio

The sentences are recorded with two British voices from Google Cloud Text-to-Speech: Neural2-C and Chirp 3 HD Algieba. They are AI voices. The files are in `audio/`. For the American accent, or if a file does not load, the site uses the voice of the device.

After a sentence changes, run `node tools/list_speech.js > _work/voice/list.json` and then `tools/google_voice.py make`. It records only what is missing.
