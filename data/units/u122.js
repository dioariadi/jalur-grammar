registerUnit({
  "id": "u122",
  "hook": "Your train is at 7.00. It leaves at exactly 7.00: it left **on time**. You run and get on at 6.59: you were **in time** — just! Both phrases are about time, but they answer different questions.",
  "hook_id": "Keretamu jadwalnya jam 7.00 dan berangkat tepat jam 7.00: keretanya **on time** (tepat waktu). Kamu lari dan naik jam 6.59: kamu **in time** (tidak terlambat, masih sempat) — **just in time**, nyaris telat! Keduanya tentang waktu, tapi artinya berbeda.",
  "explain": [
    {
      "heading": "on time = at the planned time",
      "en": "**on time** means **punctual**: not late, at the time that was **planned**. We use it for schedules: trains, flights, meetings, classes.",
      "form": "be / arrive / start / leave **on time**",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": 0, "label": "planned 7.00 — leaves 7.00 = on time" },
          { "kind": "point", "at": 1.5, "label": "leaves 7.20 = late" }
        ],
        "caption": "on time: it happens at the time in the plan, not later.",
        "caption_id": "on time: terjadi sesuai jadwal, tidak terlambat."
      },
      "examples": [
        { "en": "The 7.00 train left on time.", "note": "= it left at 7.00" },
        { "en": "Please be on time for the meeting." },
        { "en": "The seminar was well organised. Everything started and finished on time." }
      ],
      "id": "**on time** = **tepat waktu**, sesuai jadwal. Dipakai untuk jadwal: kereta, pesawat, rapat, kelas. *The flight left on time* = pesawatnya berangkat sesuai jadwal. Lawannya: *late* (terlambat)."
    },
    {
      "heading": "in time = early enough",
      "en": "**in time** means **soon enough**, before something starts or before it is too late. Often: **in time for** + noun, or **in time to** + verb. The opposite is **too late**. **just in time** = almost too late.",
      "form": "**in time for** + noun  |  **in time to** + verb  |  **just in time**  |  opposite: **too late**",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": -1.2, "label": "you get home" },
          { "kind": "point", "at": 0, "label": "the match starts" },
          { "kind": "point", "at": 1.2, "label": "get home now = too late" }
        ],
        "caption": "in time: you arrive before the thing you need. Arrive after it → too late.",
        "caption_id": "in time: kamu sampai sebelum acaranya mulai, jadi masih sempat. Setelahnya → too late."
      },
      "examples": [
        { "en": "Will you be home in time for dinner?", "note": "in time for + noun" },
        { "en": "I want to get home in time to watch the match.", "note": "in time to + verb" },
        { "en": "I got home too late to watch the match.", "note": "opposite" },
        { "en": "A cat ran into the road, but I stopped just in time.", "note": "almost too late" }
      ],
      "id": "**in time** = **masih sempat**, cukup awal sebelum sesuatu dimulai atau sebelum terlambat. *in time for dinner* = masih sempat makan malam. *in time to watch* = masih sempat menonton. **just in time** = nyaris terlambat, pas-pasan. Lawannya: **too late** (sudah terlambat)."
    },
    {
      "heading": "at the end (of) = when something finishes",
      "en": "**at the end of** + something = at the **time when** it finishes. The opposite is **at the beginning (of)**. Don't say *in the end of…* or *in the beginning of…*.",
      "form": "**at the end of** + the month / the film / the lesson …  |  **at the beginning of** …",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "span", "from": -2.5, "to": 1.5, "label": "the month of January" },
          { "kind": "point", "at": -2.5, "label": "at the beginning of January" },
          { "kind": "point", "at": 1.5, "label": "at the end of January" }
        ],
        "caption": "at the beginning / at the end = the first or last part of a period or event.",
        "caption_id": "at the beginning / at the end = bagian awal atau akhir dari suatu periode atau acara."
      },
      "examples": [
        { "en": "I get paid at the end of the month." },
        { "en": "At the end of the concert, everybody stood up." },
        { "en": "We're moving at the beginning of March.", "note": "not *in the beginning of*" }
      ],
      "id": "**at the end of** = **di akhir** sesuatu (waktu ketika sesuatu selesai): *at the end of the month* (akhir bulan), *at the end of the film* (di akhir film). Lawannya **at the beginning of** (di awal). Jangan pakai *in the end of* — itu salah."
    },
    {
      "heading": "in the end = finally, the final result",
      "en": "**in the end** means **finally**: the final result of a situation, often after problems, changes or a long time. It is not followed by *of*. The opposite is **at first**.",
      "form": "**In the end**, + result  |  result + **in the end**  |  opposite: **at first**",
      "examples": [
        { "en": "Our old car kept breaking down. In the end, we sold it.", "note": "= finally" },
        { "en": "Rina couldn't decide where to go. She stayed at home in the end." },
        { "en": "At first I hated spicy food, but in the end I loved it.", "note": "at first ↔ in the end" }
      ],
      "id": "**in the end** = **akhirnya** (hasil akhir setelah proses panjang atau masalah). *We had many problems with the car. In the end, we sold it.* = Akhirnya kami menjualnya. Tidak diikuti *of*. Lawannya **at first** (awalnya). Jadi: *at the end of* = di akhir (waktu); *in the end* = akhirnya (hasil)."
    }
  ],
  "when": {
    "uses": [
      { "en": "Something happens at the **planned time**, not late → **on time**.", "example": "The bus is never on time.", "id": "Sesuai **jadwal** → on time." },
      { "en": "You are **early enough** for something, before it starts or before a deadline → **in time (for / to)**.", "example": "We arrived in time for the first song.", "id": "**Masih sempat**, sebelum mulai atau sebelum tenggat → in time." },
      { "en": "**Almost too late** → **just in time**.", "example": "I caught the bus just in time.", "id": "**Nyaris terlambat** → just in time." },
      { "en": "The **last part** of a period or event → **at the end of** + noun.", "example": "We'll have a test at the end of the course.", "id": "**Bagian akhir** periode atau acara → at the end of." },
      { "en": "The **final result** after a process → **in the end**.", "example": "We argued for an hour, but in the end we agreed.", "id": "**Hasil akhir** setelah proses → in the end (akhirnya)." }
    ],
    "signals": ["the train / flight / meeting (schedule) → on time", "for dinner / to see … → in time", "too late", "just", "of the month / of the film → at the end", "finally / after a long time → in the end", "at first"],
    "pairs": [
      { "a": "The flight left on time.", "b": "We got to the airport in time for the flight.", "diff": "Left: the flight followed its schedule. Right: we were early enough to catch it.", "diff_id": "Kiri: pesawatnya sesuai jadwal. Kanan: kami masih sempat naik pesawat." },
      { "a": "at the end of the film", "b": "In the end, they got married.", "diff": "Left: the time when the film finishes. Right: the final result of the story.", "diff_id": "Kiri: di akhir film (waktu). Kanan: akhirnya mereka menikah (hasil)." },
      { "a": "I got there in time.", "b": "I got there just in time.", "diff": "*just in time* = almost too late, with very little time left.", "diff_id": "*just in time* = pas-pasan, nyaris terlambat." }
    ]
  },
  "sim": {
    "title": "Simulation: which time phrase?",
    "intro": "Choose a situation. See the phrase that fits.",
    "controls": [
      { "name": "sit", "label": "What happened?", "options": [
        { "value": "schedule", "label": "The flight left at the planned time." },
        { "value": "early", "label": "You got to the cinema before the film started." },
        { "value": "almost", "label": "You got on the train one second before the doors closed." },
        { "value": "late", "label": "You got to the cinema after the film started." },
        { "value": "last", "label": "The last part of the month" },
        { "value": "first", "label": "The first part of the course" },
        { "value": "result", "label": "After many problems, you finally sold the car." },
        { "value": "start", "label": "Your feeling in the beginning, before it changed" }
      ] }
    ],
    "results": {
      "schedule": { "en": "The flight left **on time**.", "note": "Planned time, not late → on time", "id": "Pesawatnya berangkat tepat waktu." },
      "early": { "en": "We got to the cinema **in time** for the film.", "note": "Early enough → in time for + noun", "id": "Kami sampai di bioskop sebelum film mulai (masih sempat)." },
      "almost": { "en": "I got on the train **just in time**.", "note": "Almost too late → just in time", "id": "Aku naik kereta pas-pasan, nyaris ketinggalan." },
      "late": { "en": "We got there **too late** to see the start.", "note": "Opposite of in time → too late", "id": "Kami sampai terlambat, tidak sempat melihat awalnya." },
      "last": { "en": "I pay my rent **at the end of** the month.", "note": "When it finishes → at the end of", "id": "Aku bayar sewa di akhir bulan." },
      "first": { "en": "We were nervous **at the beginning of** the course.", "note": "When it starts → at the beginning of (not in the beginning of)", "id": "Kami gugup di awal kursus." },
      "result": { "en": "We had a lot of problems with the car. **In the end**, we sold it.", "note": "Final result → in the end", "id": "Banyak masalah dengan mobilnya. Akhirnya kami menjualnya." },
      "start": { "en": "**At first** I didn't like my job, but now I love it.", "note": "Opposite of in the end → at first", "id": "Awalnya aku tidak suka pekerjaanku, tapi sekarang aku suka." }
    }
  },
  "mistakes": [
    { "wrong": "I'm going on holiday in the end of July.", "right": "I'm going on holiday **at the end of** July.", "why": "The last part of a period = **at the end of**. Never *in the end of*.", "why_id": "*Akhir Juli* = **at the end of July**. *in the end* tidak pernah diikuti *of*." },
    { "wrong": "At the end, we decided to take a taxi.", "right": "**In the end**, we decided to take a taxi.", "why": "*finally / the final result* = **in the end**.", "why_id": "*Akhirnya* = **in the end**, bukan *at the end*." },
    { "wrong": "I hope the parcel arrives on time for her birthday.", "right": "I hope the parcel arrives **in time for** her birthday.", "why": "Early enough for an event = **in time for**.", "why_id": "*Masih sempat sebelum ulang tahunnya* = **in time for**. *on time* untuk jadwal." },
    { "wrong": "Our class starts in the beginning of September.", "right": "Our class starts **at the beginning of** September.", "why": "The first part of a period = **at the beginning of**.", "why_id": "*Awal September* = **at the beginning of September**." },
    { "wrong": "I always come in time to work.", "right": "I always come to work **on time**.", "why": "Punctual for your normal schedule = **on time**.", "why_id": "Untuk jadwal rutin (tepat waktu) → **on time**." }
  ],
  "vocab": [
    { "word": "on time", "meaning": "tepat waktu (sesuai jadwal)", "example": "The bus arrived on time." },
    { "word": "in time for", "meaning": "masih sempat untuk", "example": "We got home in time for dinner." },
    { "word": "just in time", "meaning": "pas-pasan, nyaris terlambat", "example": "I caught the plane just in time." },
    { "word": "too late", "meaning": "terlambat", "example": "We arrived too late to buy tickets." },
    { "word": "punctual", "meaning": "tepat waktu (orangnya)", "example": "My boss is always punctual." },
    { "word": "at the end of", "meaning": "di akhir", "example": "Pay at the end of the month." },
    { "word": "in the end", "meaning": "akhirnya", "example": "In the end, she said yes." },
    { "word": "at first", "meaning": "awalnya", "example": "At first, the work was hard." }
  ],
  "listening": [
    { "task": "type", "say": "The meeting started on time." },
    { "task": "type", "say": "In the end, we stayed at home." },
    { "task": "mcq", "say": "We got to the station just in time for our train.", "q": "What happened?", "options": ["They almost missed the train.", "They missed the train.", "They waited a long time for the train."], "answer": 0, "explain": "*just in time* = almost too late." },
    { "task": "mcq", "say": "I'll pay you back at the end of the month.", "q": "When will the speaker pay?", "options": ["In the last days of the month", "Finally, after many problems", "At the start of the month"], "answer": 0 },
    { "task": "mcq", "say": "At first, Dani didn't want the job, but in the end he took it.", "q": "What did Dani do?", "options": ["He finally took the job.", "He refused the job.", "He took the job immediately."], "answer": 0 }
  ],
  "practice": [
    { "type": "mcq", "q": "The train was ___. It left at exactly 6.15.", "options": ["on time", "in time", "in the end"], "answer": 0, "explain": "Planned time → **on time**.", "explain_id": "Sesuai jadwal → on time." },
    { "type": "mcq", "q": "Hurry! I want to get there ___ to get a good seat.", "options": ["on time", "in time", "at the end"], "answer": 1, "explain": "Early enough to do something → **in time to**.", "explain_id": "Masih sempat untuk… → in time to." },
    { "type": "gap", "q": "Will you be back ___ time for lunch?", "answer": ["in"], "explain": "**in time for** + noun.", "explain_id": "in time for + kata benda." },
    { "type": "gap", "q": "Please be ___ time tomorrow. The exam starts at 8.", "answer": ["on"], "explain": "Punctual, for a schedule → **on time**.", "explain_id": "Jangan terlambat → on time." },
    { "type": "mcq", "q": "The cat jumped onto the road, but the driver stopped ___.", "options": ["just in time", "on time", "at the end"], "answer": 0, "explain": "Almost too late → **just in time**.", "explain_id": "Nyaris terlambat → just in time." },
    { "type": "gap", "q": "I'm going to Lombok ___ the end of this month.", "answer": ["at"], "explain": "The last part of a period → **at the end of**.", "explain_id": "Akhir bulan → at the end of." },
    { "type": "gap", "q": "We looked for a hotel for hours. ___ the end, we found one near the beach.", "answer": ["In"], "explain": "Finally → **In the end**.", "explain_id": "Akhirnya → In the end." },
    { "type": "mcq", "q": "___ the beginning of the film, I was confused.", "options": ["In", "At", "On"], "answer": 1, "explain": "**At the beginning of** + noun.", "explain_id": "Di awal → At the beginning of." },
    { "type": "mcq", "q": "___ I didn't like Jakarta, but now I love it.", "options": ["At first", "In the end", "At the end"], "answer": 0, "explain": "Your first feeling, before it changed → **At first**.", "explain_id": "Perasaan awal → At first." },
    { "type": "order", "words": ["the", "end", "we", "in", "the", "won", "match"], "answer": ["In the end we won the match.", "We won the match in the end."], "explain": "**In the end** = finally.", "explain_id": "In the end = akhirnya." },
    { "type": "fix", "q": "The players shook hands in the end of the game.", "answer": ["The players shook hands at the end of the game."], "explain": "When the game finishes → **at the end of**.", "explain_id": "Saat pertandingan selesai → at the end of." },
    { "type": "fix", "q": "I got to the shop on time to buy the last ticket.", "answer": ["I got to the shop in time to buy the last ticket.", "I got to the shop just in time to buy the last ticket."], "explain": "Early enough to do something → **in time to**.", "explain_id": "Masih sempat membeli → in time to." }
  ],
  "test": [
    { "type": "mcq", "q": "Our flight was delayed. It didn't leave ___.", "options": ["on time", "in time", "in the end", "at the end"], "answer": 0, "explain": "The planned time → **on time**." },
    { "type": "mcq", "q": "The traffic was bad, but we got to the concert ___ for the first song.", "options": ["in time", "on time", "too late", "at the end"], "answer": 0, "explain": "Early enough for something → **in time for**." },
    { "type": "mcq", "q": "He couldn't decide what to order. ___ he had nasi goreng again.", "options": ["In the end", "At the end", "On time", "At first"], "answer": 0, "explain": "Final result → **In the end**." },
    { "type": "gap", "q": "We arrived too ___ to see the sunrise. The sun was already up.", "answer": ["late"], "explain": "Opposite of in time → **too late**." },
    { "type": "gap", "q": "The teacher gives us homework ___ the end of every lesson.", "answer": ["at"], "explain": "When the lesson finishes → **at the end of**." },
    { "type": "gap", "q": "I hope the rain stops in ___ for the wedding.", "answer": ["time"], "explain": "**in time for** + noun." },
    { "type": "gap", "q": "At ___ the job was difficult, but it got easier.", "answer": ["first"], "explain": "**At first** = in the beginning, before a change." },
    { "type": "fix", "q": "My contract finishes in the end of June.", "answer": ["My contract finishes at the end of June."], "explain": "**at the end of** June." },
    { "type": "listen", "task": "mcq", "say": "Don't worry, we'll get there in time for the wedding.", "q": "What does the speaker mean?", "options": ["We won't be late for the wedding.", "We will arrive exactly at the start.", "The wedding will start late."], "answer": 0, "explain": "*in time for* = early enough, not late." },
    { "type": "listen", "task": "type", "say": "We got to the airport just in time.", "explain": "*just in time* = almost too late." }
  ],
  "summary": {
    "en": [
      "**on time** = at the planned time, punctual (trains, meetings).",
      "**in time (for / to)** = early enough. Opposite: **too late**. **just in time** = almost too late.",
      "**at the end of** + noun = when something finishes. Opposite: **at the beginning of**.",
      "**in the end** = finally, the final result. Opposite: **at first**.",
      "Never say *in the end of* or *in the beginning of*."
    ],
    "id": [
      "**on time** = tepat waktu, sesuai jadwal.",
      "**in time** = masih sempat. **just in time** = pas-pasan. **too late** = terlambat.",
      "**at the end of** = di akhir (waktu). **at the beginning of** = di awal.",
      "**in the end** = akhirnya (hasil). **at first** = awalnya.",
      "*in the end of* selalu salah."
    ]
  }
});
