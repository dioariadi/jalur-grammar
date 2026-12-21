registerUnit({
  "id": "u119",
  "hook": "In Indonesian you say *selama* for everything: *selama tiga jam*, *selama film*, *selama aku menunggu*. English uses three different words: **for** three hours, **during** the film, **while** I was waiting. The word you need depends on what comes after it.",
  "hook_id": "Dalam bahasa Indonesia, kita bilang *selama* untuk semuanya: selama tiga jam, selama film, selama aku menunggu. Bahasa Inggris memakai tiga kata berbeda: **for** three hours, **during** the film, **while** I was waiting. Pilihannya tergantung apa yang datang sesudahnya.",
  "explain": [
    {
      "heading": "during + noun = at some time inside a period",
      "en": "**During** means *at a time between the start and the end of something*. After during we put a **noun**: during the film, during the meeting, during our holiday. With time words (the night, the morning, the summer) you can usually say **in** or **during**.",
      "form": "**during** + noun (the film / the flight / my holiday)",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "span", "from": -2.6, "to": -0.4, "label": "the film" },
          { "kind": "point", "at": -1.4, "label": "I fell asleep" }
        ],
        "caption": "The film had a start and an end. I fell asleep at some point inside it.",
        "caption_id": "Filmnya punya awal dan akhir. Aku tertidur di satu titik di dalamnya."
      },
      "examples": [
        { "en": "I fell asleep during the film.", "note": "at some point inside the film" },
        { "en": "We made a lot of friends during our trip to Lombok." },
        { "en": "The streets are wet. It rained during the night.", "note": "or: in the night" },
        { "en": "Please don't talk during the exam." }
      ],
      "id": "**during** + kata benda = **selama / di tengah-tengah** suatu acara atau periode. *I fell asleep during the film* = aku tertidur waktu film diputar (di satu titik di dalamnya, bukan sepanjang film). Untuk kata waktu seperti *the night, the summer*, boleh pakai **in** atau **during**."
    },
    {
      "heading": "for + length of time = how long",
      "en": "Use **for** + a period of time (two hours, a week, ten years) to say **how long** something goes on. Do **not** use during with a length of time. Say *for three days*, not *during three days*. A quick test: *When?* → during the film. *How long?* → for half an hour.",
      "form": "**for** + two hours / a week / ten years / ages",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "span", "from": -2.5, "to": -0.5, "label": "for two hours" }
        ],
        "caption": "for = the whole length of the action, from start to end.",
        "caption_id": "for = panjang waktunya, dari awal sampai akhir."
      },
      "examples": [
        { "en": "We watched TV for two hours last night.", "note": "how long" },
        { "en": "It rained for three days without stopping.", "note": "not during three days" },
        { "en": "I haven't seen you for ages!" },
        { "en": "'When did you fall asleep?' 'During the film.' 'How long did you sleep?' 'For about twenty minutes.'" }
      ],
      "id": "**for** + lama waktu = **selama** (berapa lama). *for two hours* = selama dua jam. Jangan pakai *during* dengan angka waktu: *during three days* salah, yang benar **for three days**. Tips: kalau pertanyaannya *Kapan?* → during. Kalau *Berapa lama?* → for."
    },
    {
      "heading": "while + subject + verb",
      "en": "**During** is followed by a noun. **While** is followed by a **subject + verb**. They can say the same thing in two ways: *during our holiday* = *while we were on holiday*. While often joins two actions that happen at the same time.",
      "form": "**during** + noun  /  **while** + subject + verb",
      "visual": {
        "type": "compare",
        "left": { "title": "during + noun", "items": ["during the film", "during our holiday", "during the exam", "during lunch"] },
        "right": { "title": "while + subject + verb", "items": ["while I was watching the film", "while we were on holiday", "while she was doing the exam", "while they were having lunch"] },
        "caption": "Same idea, different grammar."
      },
      "examples": [
        { "en": "Someone called while you were out.", "note": "while + you + were" },
        { "en": "Rina read a novel while Bayu played games.", "note": "two actions at the same time" },
        { "en": "I hurt my back while I was lifting the box." }
      ],
      "id": "**during** diikuti **kata benda**, **while** diikuti **subjek + kata kerja**. *during our holiday* = *while we were on holiday*, artinya sama, hanya bentuknya berbeda. Jangan bilang *during we were …*. *while* sering dipakai untuk dua kegiatan yang berlangsung bersamaan."
    },
    {
      "heading": "while + present for the future",
      "en": "When you talk about the **future**, use the **present** after while, not *will*. *While I'm in Tokyo*, not *while I will be in Tokyo*. (This is the same rule as after when, before, after, until; see unit 25.)",
      "form": "future sentence + **while** + present (while I'm there / while you're waiting)",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "span", "from": 0.6, "to": 2.6, "label": "while I'm in Tokyo (next week)" },
          { "kind": "point", "at": 1.6, "label": "I'll visit my friend" }
        ],
        "caption": "The time is future, but the verb after while is present.",
        "caption_id": "Waktunya masa depan, tapi kata kerja setelah while tetap bentuk sekarang."
      },
      "examples": [
        { "en": "I'm going to Tokyo next week. I'll visit my old friend while I'm there.", "note": "not while I will be there" },
        { "en": "What are you going to do while you're waiting?" },
        { "en": "I'll cook dinner while you have a shower." }
      ],
      "id": "Untuk **masa depan**, setelah *while* pakai **bentuk sekarang**, bukan *will*. *I'll visit my friend while I'm there* = aku akan mengunjungi temanku selama aku di sana. Jangan bilang *while I will be there*."
    }
  ],
  "when": {
    "uses": [
      { "en": "Something happens **at some point inside** an event or period → during + noun.", "example": "My phone rang during the meeting.", "id": "Sesuatu terjadi **di dalam** suatu acara/periode → during + kata benda." },
      { "en": "You say **how long** something lasts → for + length of time.", "example": "The meeting went on for three hours.", "id": "Menyebut **berapa lama** → for + lama waktu." },
      { "en": "You link two actions with a **subject + verb** → while.", "example": "I listened to music while I was cooking.", "id": "Menghubungkan dua kegiatan dengan **kalimat** (subjek + kata kerja) → while." },
      { "en": "You talk about the **future** with while → present tense after it.", "example": "I'll look after the kids while you're at the doctor's.", "id": "Masa depan dengan while → setelah while pakai **present**." }
    ],
    "signals": ["When? → during", "How long? → for", "subject + verb → while", "for + hours / days / years / ages", "during + the film / the night / the holiday"],
    "pairs": [
      { "a": "I slept during the flight.", "b": "I slept for three hours.", "diff": "Left: **when** (inside the flight). Right: **how long**.", "diff_id": "Kiri: kapan (di tengah penerbangan). Kanan: berapa lama (tiga jam). Dalam bahasa Indonesia keduanya bisa *selama*." },
      { "a": "We met him during our holiday.", "b": "We met him while we were on holiday.", "diff": "Same meaning. Left: during + **noun**. Right: while + **subject + verb**.", "diff_id": "Artinya sama. Kiri: during + kata benda. Kanan: while + kalimat." },
      { "a": "I'll call you while I'm in Bali.", "b": "I called you while I was in Bali.", "diff": "Left: future, but **present** after while. Right: past.", "diff_id": "Kiri: masa depan, tapi setelah while pakai bentuk sekarang (*I'm*). Kanan: masa lampau." }
    ]
  },
  "sim": {
    "title": "Simulation: during, for or while?",
    "intro": "Choose what you want to say and when. Watch the word and the verb change.",
    "controls": [
      { "name": "kind", "label": "What do you want to say?", "options": [ { "value": "during", "label": "When, inside an event (+ noun)" }, { "value": "for", "label": "How long" }, { "value": "while", "label": "At the same time (+ subject + verb)" } ] },
      { "name": "time", "label": "Past or future?", "options": [ { "value": "past", "label": "Past" }, { "value": "future", "label": "Future" } ] }
    ],
    "results": {
      "during|past": { "en": "Bayu fell asleep **during** the film.", "note": "during + noun: at some point inside the film", "id": "Bayu tertidur waktu film diputar." },
      "during|future": { "en": "Please switch off your phones **during** the film.", "note": "during + noun", "id": "Tolong matikan HP selama film diputar." },
      "for|past": { "en": "Bayu slept **for** about forty minutes.", "note": "for + length of time: how long", "id": "Bayu tidur selama sekitar empat puluh menit." },
      "for|future": { "en": "The film will run **for** two and a half hours.", "note": "for + length of time", "id": "Filmnya akan berlangsung selama dua setengah jam." },
      "while|past": { "en": "Bayu fell asleep **while** he was watching the film.", "note": "while + subject + verb", "id": "Bayu tertidur ketika sedang menonton film." },
      "while|future": { "en": "I'll buy the popcorn **while** you're parking the car.", "note": "Future → present after while (not while you will be parking)", "id": "Aku akan beli popcorn sementara kamu parkir mobil." }
    }
  },
  "mistakes": [
    { "wrong": "I lived in Bandung during five years.", "right": "I lived in Bandung **for** five years.", "why": "A length of time (how long) → **for**. Indonesian *selama* does not tell you which one.", "why_id": "Lama waktu (berapa lama) → **for**. Kata *selama* dalam bahasa Indonesia tidak membedakannya." },
    { "wrong": "During we were waiting, it started to rain.", "right": "**While** we were waiting, it started to rain.", "why": "Subject + verb (we were waiting) → **while**. During needs a noun.", "why_id": "Ada subjek + kata kerja → **while**. *during* hanya untuk kata benda." },
    { "wrong": "What will you do while you will be in Japan?", "right": "What will you do while you**'re** in Japan?", "why": "Future meaning, but after while use the **present**.", "why_id": "Masa depan, tapi setelah *while* pakai **present**." },
    { "wrong": "I fell asleep for the movie.", "right": "I fell asleep **during** the movie.", "why": "*the movie* is an event, not a length of time → **during**.", "why_id": "*the movie* adalah acara, bukan lama waktu → **during**." }
  ],
  "vocab": [
    { "word": "during the night", "meaning": "pada malam hari / selama malam", "example": "The baby woke up twice during the night." },
    { "word": "for ages", "meaning": "lama sekali", "example": "I haven't seen you for ages." },
    { "word": "fall asleep", "meaning": "tertidur", "example": "I always fall asleep on the bus." },
    { "word": "without stopping", "meaning": "tanpa henti", "example": "It rained for two days without stopping." },
    { "word": "while you were out", "meaning": "waktu kamu sedang keluar", "example": "Your mum called while you were out." },
    { "word": "on holiday", "meaning": "sedang liburan", "example": "We met them while we were on holiday." },
    { "word": "interval / break", "meaning": "jeda / istirahat", "example": "We bought drinks during the break." },
    { "word": "go on (= last)", "meaning": "berlangsung", "example": "The party went on for hours." }
  ],
  "listening": [
    { "task": "type", "say": "We watched TV for two hours." },
    { "task": "type", "say": "Somebody called while you were out." },
    { "task": "mcq", "say": "It rained during the night.", "q": "When did it rain?", "options": ["At some time in the night.", "For the whole week.", "Only in the morning."], "answer": 0, "explain": "*during the night* = at some time between evening and morning." },
    { "task": "mcq", "say": "I'll read a book while you're shopping.", "q": "When will the speaker read?", "options": ["Before you go shopping.", "At the same time as you shop.", "After you finish shopping."], "answer": 1, "explain": "*while you're shopping* = during the time you shop." },
    { "task": "mcq", "say": "How long did you wait? For about an hour.", "q": "What does 'for about an hour' tell you?", "options": ["When the waiting happened.", "How long the waiting lasted.", "Why they waited."], "answer": 1 }
  ],
  "practice": [
    { "type": "mcq", "q": "I fell asleep ___ the film.", "options": ["during", "for", "while"], "answer": 0, "explain": "*the film* is a noun (an event) → **during**.", "explain_id": "*the film* kata benda (acara) → **during**." },
    { "type": "mcq", "q": "We waited ___ two hours.", "options": ["during", "for", "while"], "answer": 1, "explain": "Length of time → **for**.", "explain_id": "Lama waktu → **for**." },
    { "type": "mcq", "q": "Somebody called ___ you were out.", "options": ["during", "for", "while"], "answer": 2, "explain": "Subject + verb (*you were out*) → **while**.", "explain_id": "Subjek + kata kerja → **while**." },
    { "type": "gap", "q": "It rained ___ three days without stopping.", "answer": ["for"], "explain": "How long → **for** three days (not during).", "explain_id": "Berapa lama → **for**." },
    { "type": "gap", "q": "Rina felt sick ___ the flight.", "answer": ["during", "on", "throughout"], "explain": "*the flight* is a noun → **during**.", "explain_id": "*the flight* kata benda → **during**." },
    { "type": "gap", "q": "Rina felt sick ___ she was on the plane.", "answer": ["while", "when"], "explain": "Subject + verb (*she was*) → **while** (when is also fine).", "explain_id": "Ada subjek + kata kerja → **while**." },
    { "type": "gap", "q": "The ground is wet. It must have rained ___ the night.", "answer": ["during", "in", "throughout"], "explain": "With time words like *the night* you can use **during** or **in**.", "explain_id": "Dengan kata waktu seperti *the night*, boleh **during** atau **in**." },
    { "type": "gap", "q": "I'll make dinner while you ___ (have) a shower.", "answer": ["have", "'re having", "are having", "you have", "you're having", "you are having"], "explain": "Future meaning → **present** after while: *you have* / *you're having*. Not *will have*.", "explain_id": "Masa depan → setelah while pakai **present**." },
    { "type": "mcq", "q": "'When did the lights go off?' '___'", "options": ["During the storm.", "For the storm.", "While the storm."], "answer": 0, "explain": "*When?* + noun → **During** the storm.", "explain_id": "Pertanyaan *kapan* + kata benda → **During**." },
    { "type": "mcq", "q": "'How long were the lights off?' '___'", "options": ["During an hour.", "For about an hour.", "While an hour."], "answer": 1, "explain": "*How long?* → **For** about an hour.", "explain_id": "Pertanyaan *berapa lama* → **For**." },
    { "type": "order", "words": ["we", "met", "some", "nice", "people", "while", "we", "were", "on", "holiday"], "answer": ["We met some nice people while we were on holiday."], "explain": "**while** + subject + verb (*we were*).", "explain_id": "**while** + subjek + kata kerja." },
    { "type": "fix", "q": "I lived in Bandung during five years.", "answer": ["I lived in Bandung for five years."], "explain": "Length of time → **for**.", "explain_id": "Lama waktu → **for**." },
    { "type": "fix", "q": "What will you do while you will be in Japan?", "answer": ["What will you do while you're in Japan?", "What will you do while you are in Japan?"], "explain": "After while, use the **present** for the future.", "explain_id": "Setelah while, pakai **present** untuk masa depan." }
  ],
  "test": [
    { "type": "mcq", "q": "My phone rang ___ the meeting.", "options": ["during", "for", "while", "since"], "answer": 0, "explain": "*the meeting* is a noun → **during**." },
    { "type": "mcq", "q": "We stayed in Yogyakarta ___ a week.", "options": ["during", "for", "while", "in"], "answer": 1, "explain": "How long → **for** a week." },
    { "type": "gap", "q": "Don't use your phone ___ you are driving.", "answer": ["while", "when"], "explain": "Subject + verb → **while** (when is also fine)." },
    { "type": "gap", "q": "Several people left ___ the speech.", "answer": ["during"], "explain": "*the speech* is a noun → **during**." },
    { "type": "gap", "q": "I hope it doesn't rain while we ___ (be) at the beach tomorrow.", "answer": ["are", "'re", "we're", "we are"], "explain": "Future → **present** after while: *while we're at the beach*." },
    { "type": "gap", "q": "The concert went on ___ almost four hours.", "answer": ["for"], "explain": "How long → **for**." },
    { "type": "order", "words": ["nobody", "spoke", "during", "the", "exam"], "answer": ["Nobody spoke during the exam."], "explain": "**during** + noun." },
    { "type": "fix", "q": "During we were waiting, it started to rain.", "answer": ["While we were waiting, it started to rain.", "When we were waiting, it started to rain."], "explain": "Subject + verb → **while**, not during." },
    { "type": "listen", "task": "type", "say": "I fell asleep during the lesson.", "explain": "*during the lesson* = at some point inside the lesson." },
    { "type": "mcq", "q": "How do you say *selama tiga jam* in English?", "options": ["for three hours", "during three hours", "while three hours", "since three hours"], "answer": 0, "explain": "A length of time → **for** three hours." }
  ],
  "summary": {
    "en": [
      "**during** + noun = at some time inside an event: *during the film*.",
      "**for** + length of time = how long: *for two hours* (never *during two hours*).",
      "*When?* → during. *How long?* → for.",
      "**while** + subject + verb: *while I was waiting* (= during my wait).",
      "Future: **while** + present: *while I'm there*, not *while I will be there*."
    ],
    "id": [
      "*selama* bisa jadi tiga kata: **for**, **during**, **while**.",
      "**during** + kata benda: *during the film* (di tengah film).",
      "**for** + lama waktu: *for two hours* (selama dua jam).",
      "**while** + subjek + kata kerja: *while I was waiting*.",
      "Masa depan: *while I'm there*, bukan *while I will be there*."
    ]
  }
});
