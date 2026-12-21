registerUnit({
  "id": "u009",
  "hook": "You meet Dani after his futsal game. His face is red and his shirt is wet. You say: *You look hot! Have you **been playing** futsal?* You see the result now, so you ask about the activity that just happened.",
  "hook_id": "Kamu ketemu Dani setelah dia main futsal. Mukanya merah, bajunya basah. Kamu bilang: *Have you been playing futsal?* (Kamu habis main futsal ya?). Kamu melihat hasilnya sekarang, jadi kamu bertanya tentang kegiatan yang baru saja terjadi.",
  "explain": [
    {
      "heading": "The form: have / has been + -ing",
      "en": "Use **have** or **has**, then **been**, then a verb with **-ing**. This is the present perfect continuous. In speaking we shorten it: I've been, she's been.",
      "form": "I / we / you / they **have been** + verb-**ing** · he / she / it **has been** + verb-**ing**",
      "visual": {
        "type": "table",
        "headers": ["", "Positive", "Negative", "Question"],
        "rows": [
          ["I / we / you / they", "I've been working", "I haven't been working", "Have you been working?"],
          ["he / she / it", "she's been working", "she hasn't been working", "Has she been working?"]
        ]
      },
      "examples": [
        { "en": "I've been cooking all morning.", "note": "I've = I have" },
        { "en": "It's been raining.", "note": "It's = It has (not It is)" },
        { "en": "Has Bayu been working late again?" }
      ],
      "id": "Polanya: **have/has + been + kata kerja-ing**. Tiga bagian ini wajib semua. Hati-hati: *It's been raining* artinya *It **has** been raining*, bukan *It is*."
    },
    {
      "heading": "An activity that just stopped, with a result now",
      "en": "Use it for an activity that went on for some time and **has just stopped** (or recently stopped). We can often **see the result now**: wet streets, tired eyes, dirty hands.",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "span", "from": -1.8, "to": -0.2, "label": "raining" },
          { "kind": "point", "at": 0, "label": "the road is wet" }
        ],
        "caption": "*It's been raining.* The rain has stopped, but the road is still wet now.",
        "caption_id": "*It's been raining* = tadi hujan. Hujannya sudah berhenti, tapi jalannya masih basah sekarang."
      },
      "examples": [
        { "en": "Why are your hands so dirty? — I've been fixing my motorbike.", "note": "result now: dirty hands" },
        { "en": "The kitchen smells great. Have you been baking?" },
        { "en": "Rina's eyes are red. She's been crying.", "note": "she isn't crying now, but we see the result" }
      ],
      "id": "Bahasa Indonesia sering memakai kata **habis** atau **tadi**: *Aku habis benerin motor*, *Tadi hujan*. Kalau kegiatannya berlangsung cukup lama, baru saja berhenti, dan **hasilnya masih terlihat sekarang**, pakai **have/has been + -ing**."
    },
    {
      "heading": "How long? Still happening now",
      "en": "Use it with **how long**, **for** and **since** for an activity that started in the past and is **still going on** now. It also works for **repeated** actions over a period up to now.",
      "form": "**How long** have you been + -ing? · have been + -ing **for** two hours / **since** 8 o'clock",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "span", "from": -2, "to": 0, "open": true, "label": "waiting for the bus" },
          { "kind": "point", "at": -2, "label": "8:00" }
        ],
        "caption": "*I've been waiting since 8:00.* It started in the past and I'm still waiting now.",
        "caption_id": "*I've been waiting since 8:00* = aku sudah menunggu dari jam 8 dan sampai sekarang masih menunggu."
      },
      "examples": [
        { "en": "How long have you been learning English?" },
        { "en": "I've been waiting for the bus for forty minutes!", "note": "still waiting now" },
        { "en": "Bayu has been playing badminton every Sunday since 2021.", "note": "repeated action up to now" }
      ],
      "id": "*Aku sudah menunggu 40 menit* (dan masih menunggu) = **I've been waiting for forty minutes**. Jangan pakai *I'm waiting for forty minutes*. Kalau ada lamanya waktu (for, since, how long) dan kegiatannya masih berjalan, pakai **have been + -ing**. Untuk kebiasaan yang diulang sampai sekarang juga bisa: *every Sunday since 2021*."
    },
    {
      "heading": "I am doing or I have been doing?",
      "en": "**am / is / are + -ing** (present continuous) is about **now**, without a time length. **have been + -ing** looks at the **period** from the start until now. When you say *how long*, *for* or *since*, use **have been + -ing**.",
      "visual": {
        "type": "compare",
        "left": { "title": "I'm studying.", "items": ["happening now", "no length of time", "Shh, I'm studying."] },
        "right": { "title": "I've been studying.", "items": ["a period up to now", "for / since / how long / all day", "I've been studying for three hours."] },
        "caption": "Now vs a period that reaches now."
      },
      "examples": [
        { "en": "Don't call Rina now. She's driving.", "note": "now" },
        { "en": "She's been driving since six o'clock. She must be tired.", "note": "a period up to now" },
        { "en": "It's raining. It's been raining all day." }
      ],
      "id": "Bandingkan: *Dia sedang menyetir* = **She's driving** (sekarang). *Dia sudah menyetir sejak jam 6* = **She's been driving since six** (periode dari jam 6 sampai sekarang). Begitu ada **for / since / how long / all day**, ganti ke **have been + -ing**."
    }
  ],
  "when": {
    "uses": [
      { "en": "An activity **just stopped**, and you can see or feel the **result now**.", "example": "I'm out of breath. I've been running.", "id": "Kegiatan **baru saja berhenti**, dan hasilnya masih terasa sekarang (capek, basah, kotor)." },
      { "en": "An activity started in the past and is **still going on**, with **how long / for / since**.", "example": "We've been living in Bekasi for three years.", "id": "Kegiatan mulai di masa lalu dan **masih berlangsung**, dengan *how long / for / since*." },
      { "en": "A **repeated** action over a period up to now.", "example": "She's been going to the gym every morning since January.", "id": "Kegiatan yang **diulang-ulang** dari dulu sampai sekarang." },
      { "en": "Asking why something looks or smells a certain way.", "example": "Why is the floor wet? Have you been washing it?", "id": "Bertanya kenapa sesuatu terlihat atau tercium seperti itu (kamu habis ngapain?)." }
    ],
    "signals": ["how long", "for", "since", "all day", "all morning", "recently", "lately", "these days", "out of breath", "tired", "wet"],
    "pairs": [
      { "a": "I'm waiting for Rina.", "b": "I've been waiting for Rina for an hour.", "diff": "Left: **now**, no length. Right: a **period** up to now (for an hour).", "diff_id": "Kiri: sedang menunggu sekarang. Kanan: sudah menunggu selama satu jam sampai sekarang." },
      { "a": "It's raining.", "b": "It's been raining.", "diff": "Left: the rain is **falling now**. Right: the rain has **probably stopped**, but the ground is wet.", "diff_id": "Kiri: sekarang sedang hujan. Kanan: tadi hujan, sekarang mungkin sudah berhenti, tapi tanahnya basah." },
      { "a": "How long have you been learning English?", "b": "How long do you learn English every day?", "diff": "Left: from the **start until now**. Right: a **daily habit** (e.g. one hour a day).", "diff_id": "Kiri: sudah berapa lama (sejak mulai sampai sekarang). Kanan: setiap hari berapa lama (kebiasaan)." }
    ]
  },
  "sim": {
    "title": "Simulation: now, a period, or a result?",
    "intro": "Pick a person and a situation. See how the verb changes.",
    "controls": [
      { "name": "who", "label": "Who?", "options": [
        { "value": "rina", "label": "Rina (study)" },
        { "value": "i", "label": "I (wait for the bus)" },
        { "value": "kids", "label": "The kids (play outside)" }
      ] },
      { "name": "sit", "label": "Situation", "options": [
        { "value": "now", "label": "In progress now" },
        { "value": "long", "label": "Still going, started 2 hours ago" },
        { "value": "result", "label": "Just stopped, result visible" }
      ] }
    ],
    "results": {
      "rina|now": { "en": "Rina **is studying** in her room.", "note": "Now, no length of time → present continuous", "id": "Rina sedang belajar di kamarnya." },
      "rina|long": { "en": "Rina **has been studying** for two hours.", "note": "for + still going → has been + -ing", "id": "Rina sudah belajar selama dua jam (dan masih belajar)." },
      "rina|result": { "en": "Rina looks tired. She**'s been studying**.", "note": "Just stopped, result now → has been + -ing", "id": "Rina kelihatan capek. Dia habis belajar." },
      "i|now": { "en": "I**'m waiting** for the bus.", "note": "Now → am + -ing", "id": "Aku sedang menunggu bus." },
      "i|long": { "en": "I**'ve been waiting** for the bus for two hours!", "note": "for + still waiting → have been + -ing", "id": "Aku sudah menunggu bus selama dua jam!" },
      "i|result": { "en": "My legs hurt. I**'ve been waiting** at the bus stop.", "note": "Just stopped, result now → have been + -ing", "id": "Kakiku pegal. Aku habis menunggu di halte." },
      "kids|now": { "en": "The kids **are playing** outside.", "note": "Now → are + -ing", "id": "Anak-anak sedang bermain di luar." },
      "kids|long": { "en": "The kids **have been playing** outside since lunch.", "note": "since + still playing → have been + -ing", "id": "Anak-anak sudah main di luar sejak makan siang." },
      "kids|result": { "en": "The kids are muddy. They**'ve been playing** outside.", "note": "Just stopped, result now → have been + -ing", "id": "Anak-anak penuh lumpur. Mereka habis main di luar." }
    }
  },
  "mistakes": [
    { "wrong": "I'm waiting here for an hour.", "right": "I**'ve been waiting** here for an hour.", "why": "With **for** + a period up to now, use **have been + -ing**.", "why_id": "Ada *for an hour* (sudah satu jam sampai sekarang), jadi pakai have been + -ing, bukan am + -ing." },
    { "wrong": "How long do you learn English?", "right": "How long **have you been learning** English?", "why": "*How long* from the start until now → present perfect continuous.", "why_id": "*Sudah berapa lama kamu belajar bahasa Inggris?* → How long have you been learning …?" },
    { "wrong": "I've been knowing Bayu for years.", "right": "I**'ve known** Bayu for years.", "why": "*know* is a state verb. State verbs do not use -ing → **have known**.", "why_id": "*know* adalah kata kerja keadaan (state verb), tidak dipakai dengan -ing. Pakai **have known**." },
    { "wrong": "The street is wet. It rains.", "right": "The street is wet. It**'s been raining**.", "why": "The rain just stopped and we see the result → **has been raining**.", "why_id": "Hujan baru berhenti dan hasilnya terlihat → *It's been raining* (tadi hujan)." },
    { "wrong": "She has been work all day.", "right": "She has been work**ing** all day.", "why": "After **been**, the verb needs **-ing**.", "why_id": "Setelah *been*, kata kerjanya wajib pakai **-ing**." }
  ],
  "vocab": [
    { "word": "how long", "meaning": "berapa lama", "example": "How long have you been waiting?" },
    { "word": "all day", "meaning": "seharian", "example": "It's been raining all day." },
    { "word": "all morning", "meaning": "sepanjang pagi", "example": "I've been cleaning all morning." },
    { "word": "out of breath", "meaning": "terengah-engah", "example": "He's out of breath. He's been running." },
    { "word": "lately", "meaning": "akhir-akhir ini", "example": "Have you been sleeping well lately?" },
    { "word": "muddy", "meaning": "penuh lumpur", "example": "Your shoes are muddy." },
    { "word": "smell", "meaning": "tercium (bau)", "example": "The room smells of paint." },
    { "word": "result", "meaning": "hasil, akibat", "example": "Wet hair is the result of swimming." }
  ],
  "listening": [
    { "task": "type", "say": "I've been waiting for twenty minutes." },
    { "task": "type", "say": "Have you been working all day?" },
    { "task": "mcq", "say": "It's been raining all night.", "q": "What do you hear?", "options": ["It's raining all night.", "It's been raining all night.", "It rained all night."], "answer": 1 },
    { "task": "mcq", "say": "Sorry I'm so hot. I've been cycling.", "q": "Why is the speaker hot?", "options": ["She is cycling now.", "She cycled and just stopped.", "She cycles every week."], "answer": 1, "explain": "*I've been cycling* = the activity just stopped, and the result (feeling hot) is now." },
    { "task": "mcq", "say": "We've been living in Surabaya since 2019.", "q": "Where do they live now?", "options": ["In Surabaya", "Not in Surabaya any more", "We don't know"], "answer": 0, "explain": "*since 2019* + have been living = it started in 2019 and is still true now." }
  ],
  "practice": [
    { "type": "mcq", "q": "Your hair is wet. ___ swimming?", "options": ["Are you", "Have you been", "Do you", "Have you"], "answer": 1, "explain": "Result now (wet hair) from an activity that just stopped → **Have you been** swimming?", "explain_id": "Rambut basah = hasil kegiatan yang baru selesai → Have you been + -ing." },
    { "type": "mcq", "q": "Please be quiet. The baby ___ right now.", "options": ["is sleeping", "has been sleeping", "sleeps", "has slept"], "answer": 0, "explain": "Happening now, no length of time → **is sleeping**.", "explain_id": "Sedang terjadi sekarang, tanpa lama waktu → is + -ing." },
    { "type": "mcq", "q": "The baby ___ for three hours. He's still asleep.", "options": ["is sleeping", "has been sleeping", "sleeps", "was sleep"], "answer": 1, "explain": "*for three hours* + still now → **has been sleeping**.", "explain_id": "Ada *for three hours* dan masih tidur → has been + -ing." },
    { "type": "gap", "q": "I'm tired. I ___ (work) since six o'clock.", "answer": ["'ve been working", "have been working", "I've been working", "I have been working", "'ve worked", "have worked", "I've worked", "I have worked"], "explain": "*since six* up to now → **have been working** (have worked is also possible; the continuous is more natural for an activity).", "explain_id": "Sejak jam 6 sampai sekarang → have been + -ing." },
    { "type": "gap", "q": "Dani ___ (play) games all afternoon.", "answer": ["has been playing", "'s been playing", "Dani has been playing", "Dani's been playing", "has played", "'s played", "Dani has played"], "explain": "*all afternoon* up to now → **has been playing** (has played is possible, but the continuous is more natural).", "explain_id": "*all afternoon* = sepanjang sore sampai sekarang." },
    { "type": "gap", "q": "How long ___ (you / learn) to drive?", "answer": ["have you been learning"], "explain": "How long + **have** + you + **been learning**.", "explain_id": "Pola tanya: How long have you been + -ing?" },
    { "type": "gap", "q": "Why are you out of breath? — I ___ (run).", "answer": ["'ve been running", "have been running", "I've been running", "I have been running"], "explain": "Just stopped, result now → **have been running**.", "explain_id": "Baru berhenti lari, masih terengah-engah → have been running." },
    { "type": "order", "words": ["has", "been", "it", "snowing", "all", "day"], "answer": ["It has been snowing all day.", "Has it been snowing all day?"], "explain": "Subject + **has been** + -ing + all day.", "explain_id": "Subjek + has been + -ing." },
    { "type": "order", "words": ["long", "have", "how", "been", "you", "waiting"], "answer": ["How long have you been waiting?"], "explain": "**How long** + have + subject + **been** + -ing?", "explain_id": "How long + have + subjek + been + -ing?" },
    { "type": "fix", "q": "We are living here since 2018.", "answer": ["We have been living here since 2018.", "We've been living here since 2018.", "We have lived here since 2018.", "We've lived here since 2018."], "explain": "*since 2018* up to now → **have been living** (or have lived).", "explain_id": "*since 2018* → present perfect, bukan *are living*." },
    { "type": "fix", "q": "She has been study for the exam.", "answer": ["She has been studying for the exam.", "She's been studying for the exam.", "She has studied for the exam.", "She's studied for the exam."], "explain": "After **been** → **studying**.", "explain_id": "Setelah *been* pakai -ing." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["I'm knowing her since school.", "I've been knowing her since school.", "I've known her since school.", "I know her since school."], "answer": 2, "explain": "*know* is a state verb → **have known**, not the continuous.", "explain_id": "*know* tidak dipakai dengan -ing → have known." }
  ],
  "test": [
    { "type": "mcq", "q": "Look at your shoes! ___ in the garden?", "options": ["Have you been working", "Are you working", "Do you work", "Did you working"], "answer": 0, "explain": "Dirty shoes now = result of a recent activity → **Have you been working**." },
    { "type": "mcq", "q": "Rina ___ to the same hairdresser for ten years.", "options": ["goes", "is going", "has been going", "go"], "answer": 2, "explain": "Repeated action over a period up to now → **has been going**." },
    { "type": "mcq", "q": "Turn the music down! I ___ to sleep right now.", "options": ["have been trying", "am trying", "try", "tried"], "answer": 1, "explain": "Now, no length of time → **am trying**." },
    { "type": "gap", "q": "My eyes hurt. I ___ (look) at my screen all day.", "answer": ["'ve been looking", "have been looking", "I've been looking", "I have been looking", "'ve looked", "have looked", "I've looked"], "explain": "*all day* + result now → **have been looking** (more natural than have looked)." },
    { "type": "gap", "q": "It ___ (not / rain) for long. The ground is still dry.", "answer": ["hasn't been raining", "has not been raining", "It hasn't been raining", "It has not been raining", "hasn't rained", "has not rained", "It hasn't rained", "It has not rained"], "explain": "Negative: **hasn't been raining**." },
    { "type": "gap", "q": "The kids ___ (watch) cartoons since breakfast.", "answer": ["have been watching", "'ve been watching", "The kids have been watching", "have watched", "'ve watched", "The kids have watched"], "explain": "*since breakfast* up to now → **have been watching** (more natural than have watched)." },
    { "type": "order", "words": ["been", "what", "you", "have", "doing"], "answer": ["What have you been doing?"], "explain": "Question word + **have** + you + **been doing**." },
    { "type": "fix", "q": "How long are you working here?", "answer": ["How long have you been working here?", "How long have you worked here?"], "explain": "*How long* up to now → **have you been working**." },
    { "type": "listen", "task": "mcq", "say": "He's been fixing cars since he was eighteen.", "q": "What does he do now?", "options": ["He still fixes cars.", "He stopped fixing cars at eighteen.", "He wants to fix cars."], "answer": 0, "explain": "*since he was eighteen* + has been fixing = still true now." },
    { "type": "listen", "task": "type", "say": "She's been crying, hasn't she?", "explain": "*She's been crying* = she has been crying." }
  ],
  "summary": {
    "en": [
      "Form: **have / has been + verb-ing** (I've been working, she hasn't been working).",
      "An activity that **just stopped**, with a **result now**: *It's been raining. The road is wet.*",
      "An activity still going on, with **how long / for / since**: *I've been waiting for an hour.*",
      "**Repeated** actions up to now: *She's been going to the gym since May.*",
      "Now only → **am/is/are + -ing**. Period up to now → **have been + -ing**. State verbs (know, like) → **have known**."
    ],
    "id": [
      "Pola: **have/has + been + kata kerja-ing**.",
      "*Habis / tadi* + hasilnya masih terlihat: *It's been raining* (tadi hujan, jalannya basah).",
      "*Sudah … selama / sejak* dan masih berlangsung: *I've been waiting for an hour*.",
      "Ada **for / since / how long** → jangan pakai *I'm waiting*, pakai *I've been waiting*.",
      "*know, like, have* (punya) tidak pakai -ing: *I've known her*."
    ]
  }
});
