registerUnit({
  "id": "u028",
  "hook": "You ring your friend's doorbell three times. Nobody answers and the lights are off. You don't know for sure, but you can work it out: *They **must have gone** out.*",
  "hook_id": "Kamu memencet bel rumah temanmu tiga kali. Tidak ada yang membuka, lampunya mati. Kamu tidak tahu pasti, tapi kamu bisa menyimpulkan: *They must have gone out* (mereka pasti sedang pergi).",
  "explain": [
    {
      "heading": "must = I'm sure it's true (from the clues)",
      "en": "Use **must** when you look at the facts and decide that something is almost certainly true. You did not see it. You worked it out, like a detective. This is called a **deduction** (a conclusion from clues).",
      "form": "must + **be** / **be -ing** / **verb** (must be tired, must be joking, must know)",
      "visual": {
        "type": "table",
        "headers": ["How sure are you?", "Say", "Example"],
        "rows": [
          ["100% yes (from the clues)", "**must**", "She must be at home. Her car is outside."],
          ["maybe, 50/50", "might / may / could", "She might be at home. I don't know."],
          ["100% no (from the clues)", "**can't**", "She can't be at home. Her car is gone."]
        ],
        "caption": "must and can't are the two ends of the scale. might is in the middle (units 29–30)."
      },
      "examples": [
        { "en": "You worked twelve hours today. You must be exhausted.", "note": "12 hours of work → exhausted is the only logical answer" },
        { "en": "Rina must know Jakarta well. She lived there for ten years." },
        { "en": "Listen to that music next door. They must be having a party.", "note": "must be + -ing: something in progress now" }
      ],
      "id": "**must** di sini BUKAN 'harus'. Artinya **pasti** (berdasarkan bukti). Kamu tidak melihat langsung, tapi dari petunjuk yang ada kamu yakin. Contoh: *Kamu kerja 12 jam, kamu pasti capek* = **You must be exhausted.** Ingat: bahasa Indonesia tidak butuh 'be' (*kamu pasti capek*), tapi bahasa Inggris wajib: must **be** tired."
    },
    {
      "heading": "can't = I'm sure it's NOT true",
      "en": "Use **can't** when the facts tell you something is impossible. The opposite of deduction *must* is **can't**, not *mustn't*.",
      "form": "can't + **be** / **be -ing** / **verb** (can't be hungry, can't be working, can't know)",
      "examples": [
        { "en": "You just ate two plates of nasi goreng. You can't be hungry again!" },
        { "en": "That bag can't be Dani's. His bag is blue.", "note": "the clue (blue bag) makes it impossible" },
        { "en": "'Joko is the best singer in our office.' 'You must be joking! He can't sing at all.'", "note": "*You must be joking* = I'm sure you are not serious" }
      ],
      "id": "**can't** = **tidak mungkin**. Dipakai kalau buktinya menunjukkan sesuatu mustahil. Hati-hati: lawan dari 'must' (pasti) adalah **can't** (tidak mungkin), bukan *mustn't*. *Mustn't* artinya 'dilarang'."
    },
    {
      "heading": "About the past: must have done / can't have done",
      "en": "To work out what happened in the past, use **must have** or **can't have** + past participle (the third form: gone, left, seen). The clues are in the present. The event was in the past.",
      "form": "must / can't + **have** + past participle (must have left, can't have seen)",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": -1.5, "label": "something happened (you didn't see it)" },
          { "kind": "point", "at": 0, "label": "you see the clues now" }
        ],
        "caption": "Now you see the clues, so you decide what happened earlier: They must have gone out.",
        "caption_id": "Sekarang kamu melihat petunjuknya, lalu kamu menyimpulkan apa yang terjadi sebelumnya."
      },
      "examples": [
        { "en": "The floor is wet. Somebody must have washed it.", "note": "must have + washed" },
        { "en": "I can't find my keys. I must have left them in the office." },
        { "en": "Maya didn't say hello. She can't have seen me.", "note": "can't have + seen (third form)" },
        { "en": "The ground was dry. It can't have been raining for long." }
      ],
      "id": "Untuk menebak kejadian **masa lalu**, pakai **must have / can't have + verb bentuk ketiga** (V3). *Pasti sudah pergi* = **must have gone**. *Tidak mungkin sudah lihat* = **can't have seen**. Bahasa Indonesia cukup menambah 'sudah' atau 'tadi', tapi bahasa Inggris harus mengubah bentuknya: must + **have + V3**."
    },
    {
      "heading": "couldn't have = can't have; must (sure) vs must (rule)",
      "en": "For the past you can also say **couldn't have**. It means the same as can't have. Also remember that **must** has two jobs. In this unit it means 'I'm sure'. In units 31–32 it means 'it's necessary' (a rule or duty).",
      "visual": {
        "type": "compare",
        "left": { "title": "must = I'm sure (this unit)", "items": ["He must be rich. Look at his car.", "They must have left early."] },
        "right": { "title": "must = it's necessary (units 31–32)", "items": ["I must finish this report today.", "You must wear a helmet on an ojek."] },
        "caption": "Same word, different meaning. Look at the context."
      },
      "examples": [
        { "en": "Sari couldn't have taken the train. There were no trains that night.", "note": "couldn't have = can't have" },
        { "en": "He can't have finished already. He started five minutes ago." }
      ],
      "id": "**couldn't have** sama artinya dengan **can't have** (tidak mungkin sudah ...). Lalu ingat, **must** punya dua arti: di unit ini artinya **pasti** (menebak), di unit 31–32 artinya **harus** (kewajiban). Lihat konteksnya. Kalau ada bukti dan kesimpulan, artinya 'pasti'."
    }
  ],
  "when": {
    "uses": [
      { "en": "You have **clues** and you are almost sure something is true **now**.", "example": "The lights are on. She must be at home.", "id": "Ada petunjuk dan kamu yakin sesuatu benar **sekarang**: pakai **must**." },
      { "en": "The clues tell you something is **impossible** now.", "example": "He can't be asleep. I can hear him on the phone.", "id": "Petunjuknya menunjukkan sesuatu **mustahil**: pakai **can't**." },
      { "en": "You see the clues now and you work out what **happened before**.", "example": "The cake is gone. The kids must have eaten it.", "id": "Kamu menyimpulkan kejadian **masa lalu** dari bukti sekarang: **must have / can't have + V3**." },
      { "en": "You react to surprising news: you are sure the speaker is not serious.", "example": "You won the lottery? You must be joking!", "id": "Untuk reaksi kaget: *You must be joking!* = kamu pasti bercanda." }
    ],
    "signals": ["I'm sure", "so", "There's no other explanation", "Look at …", "already", "always", "You must be joking!"],
    "pairs": [
      { "a": "She must be at work.", "b": "She might be at work.", "diff": "Left: I'm **almost sure** (I have clues). Right: it's **possible**, I'm not sure.", "diff_id": "Kiri: pasti (ada bukti). Kanan: mungkin, belum yakin." },
      { "a": "He must be tired.", "b": "He can't be tired.", "diff": "Left: I'm sure it's **true**. Right: I'm sure it's **not true**.", "diff_id": "Kiri: pasti capek. Kanan: tidak mungkin capek." },
      { "a": "They must be at home.", "b": "They must have been at home.", "diff": "Left: a conclusion about **now**. Right: a conclusion about the **past**.", "diff_id": "Kiri: menebak keadaan sekarang. Kanan: menebak keadaan di masa lalu." },
      { "a": "You must be careful.", "b": "You must be cold.", "diff": "Left: **advice / rule** (it's necessary). Right: **deduction** (I'm sure, because you're shaking).", "diff_id": "Kiri: harus (nasihat). Kanan: pasti (menebak dari bukti)." }
    ]
  },
  "sim": {
    "title": "Simulation: how sure are you?",
    "intro": "Bayu isn't answering his phone. Is he in the office meeting? Choose how sure you are, and now or past.",
    "controls": [
      { "name": "sure", "label": "How sure are you?", "options": [ { "value": "yes", "label": "100% yes" }, { "value": "maybe", "label": "Maybe" }, { "value": "no", "label": "Impossible" } ] },
      { "name": "time", "label": "When?", "options": [ { "value": "now", "label": "Right now" }, { "value": "past", "label": "This morning (past)" } ] }
    ],
    "results": {
      "yes|now": { "en": "He **must be** in the meeting. It's on his calendar from 2 to 4.", "note": "Clues → almost certain → must + be", "id": "Dia pasti sedang rapat. Ada di kalendernya jam 2 sampai 4." },
      "maybe|now": { "en": "He **might be** in the meeting. I'm not sure.", "note": "No strong clue → might (unit 29)", "id": "Mungkin dia sedang rapat. Aku tidak yakin." },
      "no|now": { "en": "He **can't be** in the meeting. The meeting was cancelled.", "note": "Clue makes it impossible → can't + be", "id": "Tidak mungkin dia sedang rapat. Rapatnya dibatalkan." },
      "yes|past": { "en": "He **must have been** in the meeting this morning. It was on his calendar.", "note": "Past + almost certain → must have + V3", "id": "Tadi pagi dia pasti sedang rapat. Itu ada di kalendernya." },
      "maybe|past": { "en": "He **might have been** in the meeting this morning.", "note": "Past + not sure → might have + V3 (unit 29)", "id": "Tadi pagi mungkin dia sedang rapat." },
      "no|past": { "en": "He **can't have been** in the meeting this morning. He was at the airport.", "note": "Past + impossible → can't have / couldn't have + V3", "id": "Tidak mungkin tadi pagi dia ikut rapat. Dia sedang di bandara." }
    }
  },
  "mistakes": [
    { "wrong": "She must tired.", "right": "She must **be** tired.", "why": "With adjectives you need **be** after must.", "why_id": "Bahasa Indonesia cukup *dia pasti capek*, tapi bahasa Inggris wajib pakai **be**: must be tired." },
    { "wrong": "He must to be at home.", "right": "He must be at home.", "why": "No **to** after must. Use the base verb.", "why_id": "Setelah must langsung kata kerja dasar, tanpa *to*." },
    { "wrong": "I can't find my phone. I must leave it in the taxi.", "right": "I must **have left** it in the taxi.", "why": "The leaving happened in the past, so use **must have + past participle**.", "why_id": "Kejadiannya sudah lewat (tadi di taksi), jadi pakai **must have + V3**: must have left." },
    { "wrong": "He mustn't be hungry. He just ate.", "right": "He **can't** be hungry. He just ate.", "why": "For 'I'm sure it's not true', use **can't**. *Mustn't* usually means 'it's not allowed'.", "why_id": "Untuk 'tidak mungkin', pakai **can't**. *Mustn't* biasanya berarti 'dilarang'." },
    { "wrong": "They always stay in five-star hotels. They must be poor.", "right": "They **can't** be poor.", "why": "The clue shows the opposite, so it's impossible: **can't**.", "why_id": "Buktinya (selalu hotel bintang lima) menunjukkan mereka tidak mungkin miskin, jadi pakai **can't**." }
  ],
  "vocab": [
    { "word": "evidence", "meaning": "bukti", "example": "The wet umbrella is evidence that it rained." },
    { "word": "certain", "meaning": "yakin, pasti", "example": "I'm certain she was here." },
    { "word": "impossible", "meaning": "tidak mungkin, mustahil", "example": "It's impossible to finish in one hour." },
    { "word": "explanation", "meaning": "penjelasan", "example": "There's only one explanation: he forgot." },
    { "word": "be joking", "meaning": "bercanda", "example": "You must be joking!" },
    { "word": "exhausted", "meaning": "sangat capek", "example": "After the hike we were exhausted." },
    { "word": "bill", "meaning": "tagihan", "example": "This bill can't be right. It's too high." },
    { "word": "drop", "meaning": "menjatuhkan", "example": "I must have dropped my ticket." },
    { "word": "work out", "meaning": "menyimpulkan, memecahkan", "example": "Can you work out who took it?" }
  ],
  "listening": [
    { "task": "type", "say": "You must be very tired." },
    { "task": "type", "say": "She can't have seen me." },
    { "task": "type", "say": "They must have gone home." },
    { "task": "mcq", "say": "He can't be at the office. His laptop is here.", "q": "What does the speaker think?", "options": ["He is probably at the office.", "It's impossible that he is at the office.", "He has to go to the office."], "answer": 1, "explain": "*can't be* = the speaker is sure it is not true." },
    { "task": "mcq", "say": "The road is wet. It must have rained last night.", "q": "What does the speaker mean?", "options": ["It is raining now.", "It needs to rain.", "I'm almost sure it rained last night."], "answer": 2, "explain": "*must have rained* = a conclusion about the past from a clue now." }
  ],
  "practice": [
    { "type": "mcq", "q": "Ana's been on her feet all day. She ___ tired.", "options": ["must be", "can't be", "must"], "answer": 0, "explain": "The clue (on her feet all day) → almost sure → **must be**.", "explain_id": "Seharian berdiri → pasti capek → must be." },
    { "type": "mcq", "q": "You've only been here ten minutes. You ___ bored already!", "options": ["must be", "can't be", "mustn't be"], "answer": 1, "explain": "Only ten minutes → it seems impossible → **can't be**.", "explain_id": "Baru sepuluh menit, tidak mungkin sudah bosan → can't be." },
    { "type": "mcq", "q": "That watch ___ cheap. It's a famous Swiss brand.", "options": ["must be", "can't be", "must have been"], "answer": 1, "explain": "Famous Swiss brand → impossible that it's cheap → **can't be**.", "explain_id": "Merek Swiss terkenal → tidak mungkin murah." },
    { "type": "gap", "q": "The restaurant is always full. The food ___ (must / be) very good.", "answer": ["must be", "The food must be"], "explain": "A conclusion about now: **must be**.", "explain_id": "Selalu penuh → pasti enak → must be." },
    { "type": "gap", "q": "Listen to the noise upstairs. The neighbours ___ (must / move) furniture.", "answer": ["must be moving", "The neighbours must be moving"], "explain": "Something in progress now → **must be + -ing**.", "explain_id": "Sedang berlangsung sekarang → must be + -ing." },
    { "type": "gap", "q": "I can't find my umbrella. I ___ (must / leave) it on the bus.", "answer": ["must have left", "must've left", "I must have left", "I must've left"], "explain": "Past event → **must have + left** (third form of leave).", "explain_id": "Kejadian tadi → must have + V3 (leave → left)." },
    { "type": "gap", "q": "Doni walked past me without a word. He ___ (can't / see) me.", "answer": ["can't have seen", "cannot have seen", "couldn't have seen", "He can't have seen", "He couldn't have seen"], "explain": "Impossible in the past → **can't have seen** (or couldn't have seen).", "explain_id": "Tidak mungkin dia sudah melihatku → can't have seen." },
    { "type": "order", "words": ["must", "have", "forgotten", "she", "our", "meeting"], "answer": ["She must have forgotten our meeting.", "Must she have forgotten our meeting?"], "explain": "must + have + past participle.", "explain_id": "Pola: must + have + V3." },
    { "type": "order", "words": ["be", "can't", "serious", "you"], "answer": ["You can't be serious.", "Can't you be serious?"], "explain": "can't + be + adjective.", "explain_id": "can't + be + kata sifat: kamu tidak mungkin serius." },
    { "type": "fix", "q": "He must to know the answer. He's a teacher.", "answer": ["He must know the answer. He's a teacher.", "He must know the answer."], "explain": "No **to** after must.", "explain_id": "Hapus *to* setelah must." },
    { "type": "fix", "q": "The window is broken. Somebody must break it.", "answer": ["The window is broken. Somebody must have broken it.", "Somebody must have broken it."], "explain": "The breaking was in the past → **must have broken**.", "explain_id": "Pecahnya sudah terjadi → must have broken." },
    { "type": "mcq", "q": "Which sentence is a **deduction** (I'm sure from the clues)?", "options": ["You must wear a seat belt.", "You must be Rina's brother. You look just like her.", "You must finish your homework."], "answer": 1, "explain": "*You look just like her* is a clue → **must be** = I'm sure. The others are rules.", "explain_id": "Ada petunjuk (mirip sekali) → artinya 'pasti'. Dua kalimat lain artinya 'harus'." }
  ],
  "test": [
    { "type": "mcq", "q": "The shop's lights are off and the door is locked. It ___ closed.", "options": ["must be", "can't be", "must have", "might to be"], "answer": 0, "explain": "Clues point to closed → **must be**." },
    { "type": "mcq", "q": "This bill ___ right. We only ordered two drinks.", "options": ["must be", "can't be", "must have been", "mustn't"], "answer": 1, "explain": "The clue shows it's impossible → **can't be**." },
    { "type": "mcq", "q": "Siti got 100% in the test. She ___ very hard.", "options": ["must study", "must have studied", "can't have studied", "must studied"], "answer": 1, "explain": "The studying was before the test → **must have studied**." },
    { "type": "gap", "q": "You haven't eaten all day. You ___ (must / be) hungry.", "answer": ["must be", "You must be"], "explain": "Conclusion about now → **must be**." },
    { "type": "gap", "q": "The car isn't in the garage. Dad ___ (must / take) it.", "answer": ["must have taken", "must've taken", "Dad must have taken", "Dad must've taken"], "explain": "Past event → **must have taken**." },
    { "type": "gap", "q": "She answered so fast. She ___ (can't / read) the whole letter.", "answer": ["can't have read", "cannot have read", "couldn't have read", "She can't have read", "She couldn't have read"], "explain": "Impossible in the past → **can't have read**." },
    { "type": "order", "words": ["must", "be", "they", "waiting", "outside"], "answer": ["They must be waiting outside.", "Must they be waiting outside?"], "explain": "must + be + -ing for an action in progress now." },
    { "type": "fix", "q": "He can't be hear us. The music is too loud.", "answer": ["He can't hear us. The music is too loud.", "He can't hear us."], "explain": "can't + **hear** (base verb). No *be* before a normal verb." },
    { "type": "listen", "task": "mcq", "say": "You must have dropped it on the way.", "q": "What do you hear?", "options": ["You must drop it on the way.", "You must have dropped it on the way.", "You might have dropped it on the way."], "answer": 1, "explain": "*must have dropped* = I'm sure you dropped it (past)." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["She mustn't be at home. The house is dark.", "She can't be at home. The house is dark.", "She can't to be at home.", "She must not to be at home."], "answer": 1, "explain": "For 'impossible' use **can't + be**." }
  ],
  "summary": {
    "en": [
      "**must** = I'm almost sure it's true, because of the clues (deduction).",
      "**can't** = I'm almost sure it's NOT true. The opposite of deduction *must* is *can't*, not *mustn't*.",
      "Now: must / can't + **be**, **be -ing** or a verb (must be tired, can't be working).",
      "Past: must / can't + **have + past participle** (must have left, can't have seen). *couldn't have* = *can't have*.",
      "In the middle (not sure): might / may / could (units 29–30)."
    ],
    "id": [
      "**must** = pasti (menyimpulkan dari bukti), bukan 'harus'.",
      "**can't** = tidak mungkin. Jangan pakai *mustn't* untuk arti ini.",
      "Sekarang: must/can't + **be** (+ kata sifat / -ing). Jangan lupa *be*: must **be** tired.",
      "Masa lalu: must/can't + **have + V3** (must have gone, can't have seen).",
      "Belum yakin? Pakai might/may (mungkin)."
    ]
  }
});
