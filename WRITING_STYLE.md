# Writing style for lesson prose

This guide covers the prose fields only: hooks, explanations, captions, notes, "why" lines, quiz explanations and summaries. `tools/prose.py` extracts exactly these fields. Example sentences, questions, options and answers are content, not prose. Do not change them.

The reader is an Indonesian learner, from beginner up. They read English slowly. When they get stuck, they press "Jelaskan dalam Bahasa Indonesia". The Indonesian text must feel like a good tutor talking to them, not like a translated manual.

## Rules for both languages

- Keep the grammar fact exactly the same. Do not add rules, exceptions or claims, and do not remove a fact the learner needs.
- Do not change the quoted English examples inside `*...*`. You may cut an example from prose. Do not rewrite its words.
- Bold (`**...**`) marks only the target form: at most two bold spans per field, and fewer is better. Never bold whole phrases for emphasis.
- No arrows (`→`) or `=` signs as a replacement for a verb in a sentence. Write the verb. Arrows are allowed only inside a very short quiz explanation of five words or fewer, and not more than once in it.
- No filler and no importance words. State the fact.
- Vary sentence length. Two short sentences beat one long one. Avoid three sentences in a row with the same shape.
- No "Itulah inti…", "Ini penting", "This is the key point", "Remember:" as an opener on every field. Use each at most once per unit, if at all.

## English prose (Simple English, Plain mode)

- Short sentences: 20 words at most. One idea per sentence.
- Simple tenses and active voice in YOUR explanations. Use "You use…", "We say…". Avoid present perfect in the explaining voice ("has a link" is fine; "has been shown" is not).
- No contractions in the explaining voice: "do not", "it is", "you are". Contractions inside quoted examples stay as they are.
- In your own voice, use "can", "must" and "do not". Do not use should, may, might, could or would to give advice. These modals are fine when they are the grammar being taught.
- Condition first: "If the place comes after the verb, use *into*."
- No semicolons, no em dashes, no "e.g.". Write "for example".
- Define a grammar term the first time you use it, in under ten words: "a *clause* (part of a sentence with its own verb)".
- One word, one meaning. Always call it "the -ing form", "the base verb" and "the past participle (V3)". Do not rotate synonyms.
- Banned words: simply, just (as filler), actually, basically, crucial, key (as an adjective), essential, robust, leverage, seamless, "it is worth noting", "in order to", "not only … but also", "in conclusion".
- Hooks are a real scene in the present simple. "You sit on an ojek. Suddenly you think: …" Do not write "You're on the ojek and you suddenly think…".

Before: *Result now (I can't open the door) → **have lost**. *I* goes with **have**.*
After: *The result is true now: he cannot open the door. After *I*, use **have lost**.*

## Indonesian prose (`*_id` fields, `meaning`)

Write the way a friendly, clear teacher talks to a student in class: everyday standard Indonesian, addressing the reader as "kamu". Do not use slang (gue, lo, banget-banget) or stiff formal words.

- Address the reader as "kamu" every time. Never "Anda" or "kalian".
- Use everyday words:
  - "bisa", not "dapat"
  - "kalau", not "apabila" or "jika"
  - "tapi", not "namun"
  - "pakai", not "menggunakan" (except where "menggunakan" reads more naturally)
  - "jadi", not "oleh karena itu"
  - "ini" or "itu", not "tersebut"
  - "adalah" only where it is needed, and never "merupakan"
- Banned phrases: "Dalam konteks ini", "Secara keseluruhan", "Oleh karena itu", "Penting untuk dicatat", "Perlu diingat bahwa", "Hal ini", "Dengan kata lain" (more than once per unit), "menyatakan keberadaan", "digunakan untuk menyatakan".
- Write full sentences, not notes. "Satu supermarket → **There is**." becomes "Supermarketnya cuma satu, jadi pakai **there is**."
- Explain with the Indonesian the learner already uses. Name the Indonesian word they reach for (sudah, sedang, pernah, ada, yang, -nya) and say how English handles it differently.
- Mix sentence lengths. A short sentence after a long one reads more naturally. You may sometimes open with a short question ("Bingung pilih *in* atau *into*?"), at most once per unit.
- Do not translate the English sentence word for word. Say the idea the way an Indonesian speaker would.
- No deliberate typos or grammar mistakes. This is teaching material.

Before: *Dalam bahasa Inggris, *ada* untuk menyatakan keberadaan = **there is / there are**.*
After: *Kalau *ada* artinya "ada di suatu tempat", bahasa Inggrisnya **there is** atau **there are**.*

Before: *Kenangan → **putting**.*
After: *Ini kenangan, kejadiannya sudah lewat. Jadi pakai **putting**.*

Before: *Kata kerjanya sama, polanya beda, artinya juga beda.*
After: *Kata kerjanya sama, tapi polanya beda, dan artinya ikut berubah.*

## Per field

| field | length and shape |
|---|---|
| hook / hook_id | 2–4 sentences: a real scene with the English line, then one sentence on what the grammar does. The Indonesian version retells the scene naturally and gives the meaning of the English line in brackets. |
| explain.*.en / .id | 2–5 sentences. The .id text explains the same point. It may add one sentence comparing with Indonesian. |
| heading | a short noun phrase or question in plain English, no bold |
| caption / caption_id, examples note | one short sentence |
| when.uses en / id | one sentence starting with the situation: "When something is happening now." / "Kalau sesuatu sedang terjadi sekarang." |
| pairs diff / diff_id | one or two sentences: "The first sentence is about…, the second is about…" / "Kalimat pertama…, kalimat kedua…" |
| mistakes why / why_id | one or two sentences that say WHY, not just the rule name |
| quiz explain / explain_id | one or two sentences: the clue in the sentence, then the form. "*Look!* means it is happening now, so use **is coming**." / "*Look!* tandanya sedang terjadi, jadi pakai **is coming**." |
| sim note / id | the note says why this form fits. The id is a natural Indonesian translation of the sentence. |
| summary en / id | 3–6 bullets, each one full, short sentence. These form the screenshot card, so keep them tight. |
| vocab meaning | the natural Indonesian equivalent, 1–4 words |

## Self-check before saving

1. English: find `'` (contractions in your voice), `→`, `;`, `—`, `e.g.`, `should`, `just`, `simply`. Fix every hit in your own voice.
2. Indonesian: find `→`, ` = `, `tersebut`, `merupakan`, `Anda`, `kalian`, `dapat`, `apabila`, `namun`, `Oleh karena itu`, `Hal ini`. Fix every hit.
3. Count bold spans per field: two at most.
4. Read three Indonesian fields aloud in your head. If one sounds like a translation, rewrite it.

## Indonesian feedback for tests and listening (`explain_id`, written through `tools/feedback.py`)

The learner reads this right after a wrong answer, often on a phone. One or two short sentences, 30 words at most.

- **Test items:** name the clue in the sentence, then the form. Say why, not only what. "*Yesterday* menunjukkan waktunya sudah selesai, jadi pakai **went**."
- **mcq with a tempting distractor:** say in a few words why the tempting one is wrong.
- **Dictation (`listen:type`):** give the natural Indonesian meaning first ("Artinya: …"), then one listening tip about that sentence, for example a contraction that sounds short (*I'm*, *they're*), or a final -s or -ed that is easy to miss. Leave the tip out if there is nothing worth hearing.
- **Listening questions (`listen:mcq`):** quote the words in the audio that give the answer, and say what they mean.
- Explain English grammar words the first time in a unit's feedback: "past participle (V3)", "clause (anak kalimat)".
- Do not write "Jawaban yang benar adalah…". The screen already shows the answer.
- Do not refer to "opsi A" or "pilihan kedua". The app shuffles the options.
