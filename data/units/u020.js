registerUnit({
  "id": "u020",
  "hook": "It's New Year's Eve. Your friend asks about your plans for next year. You say: *I**'m going to** learn English every day, and I**'m going to** save money for a trip to Japan.* You decided these things already. *Going to* shows a decision that is in your head before you speak.",
  "hook_id": "Malam tahun baru, temanmu bertanya resolusimu. Kamu jawab: *I'm going to learn English every day.* Kamu sudah memutuskannya sebelumnya. *Going to* = niat yang sudah ada di kepala sebelum bicara.",
  "explain": [
    {
      "heading": "Intentions: I've already decided",
      "en": "Use **am / is / are going to + base verb** for something you have **already decided** to do. The decision was made **before** the moment of speaking. You don't need to have arranged it with anyone.",
      "form": "subject + **am / is / are going to** + base verb",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": -1.5, "label": "decision: paint my room" },
          { "kind": "point", "at": 0, "label": "I say: I'm going to paint it" },
          { "kind": "point", "at": 1.8, "label": "I paint it" }
        ],
        "caption": "The decision is in the past. The action is in the future.",
        "caption_id": "Keputusannya sudah dibuat sebelumnya. Kegiatannya nanti."
      },
      "examples": [
        { "en": "I'm going to paint my room blue." },
        { "en": "Dani is going to sell his old motorbike." },
        { "en": "Are you going to watch the final tonight?" },
        { "en": "We're not going to eat out this week. We're saving money." }
      ],
      "id": "*going to* = **akan** (sudah berniat / sudah memutuskan). Mirip *mau* atau *rencananya* dalam bahasa Indonesia: *Aku mau cat kamarku warna biru* = **I'm going to paint my room blue**. Jangan lupa *am/is/are* di depan *going to*."
    },
    {
      "heading": "going to (decided) or -ing (arranged)?",
      "en": "**going to** = I've decided, it is my **intention**. The **present continuous** (unit 19) = it's **arranged**: I've booked it or agreed it with other people. Often both are possible.",
      "visual": {
        "type": "compare",
        "left": { "title": "going to: my decision", "items": ["I'm going to tidy my room this weekend.", "I'm going to call Sari later."] },
        "right": { "title": "-ing: arranged / booked", "items": ["I'm flying to Bali on Friday. (ticket booked)", "I'm meeting Sari at five. (we agreed)"] }
      },
      "examples": [
        { "en": "I'm going to visit Lina on Sunday. / I'm visiting Lina on Sunday.", "note": "both fine if it's arranged" },
        { "en": "I'm going to clean the fridge tomorrow.", "note": "a private intention, nothing to arrange" }
      ],
      "id": "*going to* = niat/keputusan pribadi. Present continuous = sudah **diatur** (sudah pesan tiket, sudah janjian). Sering keduanya boleh. Kalau tidak ada orang lain atau tiket yang terlibat (bersih-bersih kulkas), pakai *going to*."
    },
    {
      "heading": "Predictions from what you can see now",
      "en": "Use **going to** to predict something when you can **see** (or feel) **now** that it will happen. There is evidence in the present situation.",
      "form": "It**'s going to** rain · You**'re going to** fall!",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "🌧️", "en": "Look at those black clouds. It's going to rain.", "id": "Lihat awan hitam itu. Sebentar lagi hujan." },
          { "emoji": "🥴", "en": "I feel sick. I think I'm going to throw up.", "id": "Aku mual. Kayaknya mau muntah." },
          { "emoji": "⛽", "en": "The tank is almost empty. We're going to run out of petrol.", "id": "Tangkinya hampir kosong. Bensin kita akan habis." },
          { "emoji": "🚲", "en": "Slow down! You're going to crash!", "id": "Pelan-pelan! Nanti kamu nabrak!" }
        ],
        "caption": "The evidence is here now, so the future seems clear."
      },
      "examples": [
        { "en": "The traffic is terrible. We're going to be late." },
        { "en": "That boat has a hole in it. It's going to sink." }
      ],
      "id": "*going to* juga untuk **prediksi berdasarkan bukti** yang terlihat sekarang: awan hitam → *It's going to rain*. Mirip *sebentar lagi* atau *bakal* dalam bahasa Indonesia."
    },
    {
      "heading": "was / were going to: a plan that didn't happen",
      "en": "Use **was / were going to** for something you **intended** to do in the past, but you **didn't** do it, or you changed your plan.",
      "form": "subject + **was / were going to** + base verb (…but)",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": -2.5, "label": "plan: take the train" },
          { "kind": "point", "at": -1, "label": "we went by car" }
        ],
        "caption": "The plan was in the past, and it changed.",
        "caption_id": "Rencananya ada di masa lalu, lalu berubah."
      },
      "examples": [
        { "en": "We were going to take the train, but we went by car in the end." },
        { "en": "I was going to call you, but I forgot. Sorry!" },
        { "en": "Rina was going to buy that dress, but it was too expensive." }
      ],
      "id": "*was/were going to* = **tadinya mau** …, tapi tidak jadi. *Tadinya aku mau meneleponmu, tapi lupa* = **I was going to call you, but I forgot**."
    }
  ],
  "when": {
    "uses": [
      { "en": "An **intention**: you decided before you speak.", "example": "I'm going to start a diet on Monday.", "id": "Niat yang sudah diputuskan sebelumnya." },
      { "en": "A **prediction** from **evidence** you can see now.", "example": "Look at the sky. It's going to be a hot day.", "id": "Prediksi berdasarkan bukti sekarang." },
      { "en": "A past plan that **didn't happen**: was/were going to.", "example": "I was going to go jogging, but it rained.", "id": "Rencana dulu yang tidak jadi." }
    ],
    "signals": ["I've decided…", "my plan is…", "Look! (evidence)", "be careful", "but… (changed plan)", "this weekend / next year"],
    "pairs": [
      { "a": "I'm going to buy a new laptop.", "b": "OK, I'll buy this one.", "diff": "Left: decided **before** (I've been thinking about it). Right: decided **now**, in the shop (unit 21).", "diff_id": "Kiri: sudah diputuskan sebelumnya. Kanan: diputuskan saat itu juga." },
      { "a": "Look at those clouds. It's going to rain.", "b": "I think it will rain tomorrow.", "diff": "Left: **evidence now**. Right: an opinion, no clear evidence (unit 22–23).", "diff_id": "Kiri: ada bukti (awan). Kanan: hanya pendapat." },
      { "a": "I'm going to call her.", "b": "I was going to call her.", "diff": "Left: I **will** call (future intention). Right: I **intended** to, but I didn't.", "diff_id": "Kiri: akan menelepon. Kanan: tadinya mau, tapi tidak jadi." }
    ]
  },
  "sim": {
    "title": "Simulation: what does going to show?",
    "intro": "Pick a person and a situation. See the sentence.",
    "controls": [
      { "name": "who", "label": "Who?", "options": [ { "value": "i", "label": "I" }, { "value": "ayu", "label": "Ayu" } ] },
      { "name": "kind", "label": "Situation", "options": [ { "value": "intend", "label": "Already decided" }, { "value": "arr", "label": "Arranged / booked" }, { "value": "evidence", "label": "I can see it coming" }, { "value": "changed", "label": "Past plan, didn't happen" } ] }
    ],
    "results": {
      "i|intend": { "en": "I**'m going to learn** to swim this year.", "note": "intention → am going to", "id": "Tahun ini aku mau belajar berenang." },
      "i|arr": { "en": "I**'m starting** swimming lessons on Monday. (I've paid.)", "note": "arranged → present continuous (going to is also fine)", "id": "Aku mulai les renang hari Senin (sudah bayar)." },
      "i|evidence": { "en": "Oh no, I forgot my towel. I**'m going to be** cold!", "note": "evidence now → going to", "id": "Aduh, handukku ketinggalan. Aku bakal kedinginan!" },
      "i|changed": { "en": "I **was going to swim** today, but the pool was closed.", "note": "plan changed → was going to", "id": "Tadinya aku mau berenang hari ini, tapi kolamnya tutup." },
      "ayu|intend": { "en": "Ayu **is going to apply** for a new job.", "note": "intention → is going to", "id": "Ayu mau melamar pekerjaan baru." },
      "ayu|arr": { "en": "Ayu **is having** an interview on Thursday.", "note": "arranged → present continuous", "id": "Ayu ada wawancara hari Kamis." },
      "ayu|evidence": { "en": "Ayu is driving too fast. She**'s going to get** a ticket.", "note": "evidence now → going to", "id": "Ayu ngebut. Dia bakal kena tilang." },
      "ayu|changed": { "en": "Ayu **was going to take** the bus, but she got a lift.", "note": "plan changed → was going to", "id": "Tadinya Ayu mau naik bus, tapi dia dapat tumpangan." }
    }
  },
  "mistakes": [
    { "wrong": "I going to visit my uncle.", "right": "I**'m** going to visit my uncle.", "why": "You need **am/is/are** before *going to*.", "why_id": "Jangan lupa am/is/are sebelum *going to*." },
    { "wrong": "She's going to visits Bali.", "right": "She's going to **visit** Bali.", "why": "After *going to*, use the **base verb**.", "why_id": "Setelah *going to*, kata kerja bentuk dasar." },
    { "wrong": "Look at those clouds! It will rain.", "right": "Look at those clouds! It**'s going to** rain.", "why": "Evidence you can see now → **going to**.", "why_id": "Ada bukti yang terlihat → going to." },
    { "wrong": "We were going to travel by train, and then we travel by car.", "right": "We were going to travel by train, **but we went** by car.", "why": "The plan changed: *but* + past simple.", "why_id": "Rencana berubah: *but* + past simple." },
    { "wrong": "What do you do next summer?", "right": "What **are you going to do** next summer?", "why": "Asking about intentions → going to.", "why_id": "Menanyakan rencana/niat → going to." }
  ],
  "vocab": [
    { "word": "intend", "meaning": "berniat", "example": "I intend to finish this today." },
    { "word": "decide", "meaning": "memutuskan", "example": "She decided to stay." },
    { "word": "a prediction", "meaning": "prediksi, ramalan", "example": "His prediction was correct." },
    { "word": "run out of", "meaning": "kehabisan", "example": "We're going to run out of time." },
    { "word": "sink", "meaning": "tenggelam", "example": "The old boat is going to sink." },
    { "word": "throw up", "meaning": "muntah", "example": "I think I'm going to throw up." },
    { "word": "a lift", "meaning": "tumpangan", "example": "Can you give me a lift?" },
    { "word": "in the end", "meaning": "akhirnya", "example": "In the end we stayed home." }
  ],
  "listening": [
    { "task": "type", "say": "We're going to miss the train." },
    { "task": "type", "say": "I was going to tell you." },
    { "task": "mcq", "say": "I was going to buy a cake, but the shop was closed.", "q": "Did the speaker buy a cake?", "options": ["Yes", "No", "We don't know"], "answer": 1, "explain": "*was going to* + *but* = the plan didn't happen." },
    { "task": "mcq", "say": "Careful! That glass is going to fall.", "q": "Why does the speaker say this?", "options": ["The glass fell yesterday.", "She can see the glass is about to fall.", "She wants to drop the glass."], "answer": 1, "explain": "Evidence now → *going to*." }
  ],
  "practice": [
    { "type": "mcq", "q": "I ___ going to study medicine.", "options": ["am", "is", "will"], "answer": 0, "explain": "I → **am** going to.", "explain_id": "I → am." },
    { "type": "mcq", "q": "The sky is very dark. It ___ storm.", "options": ["will", "is going to", "going to"], "answer": 1, "explain": "Evidence now → **is going to**.", "explain_id": "Ada bukti → is going to." },
    { "type": "gap", "q": "My parents ___ (buy) a new house next year. They've saved for years.", "answer": ["are going to buy", "'re going to buy", "My parents are going to buy", "They are going to buy", "They're going to buy"], "explain": "A decided intention → **are going to buy**.", "explain_id": "Niat yang sudah diputuskan." },
    { "type": "gap", "q": "I ___ (not / eat) any more sweets this month. I've decided.", "answer": ["'m not going to eat", "am not going to eat", "I'm not going to eat", "I am not going to eat"], "explain": "Negative intention → **am not going to eat**.", "explain_id": "Niat negatif → am not going to." },
    { "type": "gap", "q": "What ___ (you / wear) to the wedding?", "answer": ["are you going to wear", "are you wearing"], "explain": "Question → **are you going to** wear.", "explain_id": "Pertanyaan → are you going to." },
    { "type": "gap", "q": "Hurry up! The film ___ (start) in a minute and we're still outside.", "answer": ["is going to start", "'s going to start", "The film is going to start", "It is going to start", "It's going to start", "starts"], "explain": "We can see it's about to start → **is going to start** (or timetable *starts*).", "explain_id": "Sebentar lagi mulai → is going to start." },
    { "type": "gap", "q": "We ___ (go) to the beach, but it rained, so we stayed home.", "answer": ["were going to go", "We were going to go"], "explain": "A past plan that didn't happen → **were going to go**.", "explain_id": "Tadinya mau, tapi tidak jadi." },
    { "type": "order", "words": ["going", "is", "she", "to", "a", "car", "buy"], "answer": ["She is going to buy a car.", "Is she going to buy a car?"], "explain": "subject + **is going to** + base verb.", "explain_id": "subjek + is going to + kata dasar." },
    { "type": "order", "words": ["was", "I", "to", "going", "call", "you"], "answer": ["I was going to call you.", "Was I going to call you?"], "explain": "**was going to** = intended (but didn't).", "explain_id": "Tadinya mau menelepon." },
    { "type": "fix", "q": "He going to fix the roof.", "answer": ["He is going to fix the roof.", "He's going to fix the roof."], "explain": "Add **is** before *going to*.", "explain_id": "Tambahkan is." },
    { "type": "fix", "q": "Watch out! You will hit that tree!", "answer": ["Watch out! You're going to hit that tree!", "Watch out! You are going to hit that tree!", "You're going to hit that tree!"], "explain": "Evidence now → **going to**.", "explain_id": "Bukti terlihat sekarang → going to." },
    { "type": "mcq", "q": "*I was going to phone Andi.* What happened?", "options": ["I phoned him.", "I didn't phone him.", "I'm phoning him now."], "answer": 1, "explain": "*was going to* = the plan didn't happen.", "explain_id": "Tidak jadi menelepon." }
  ],
  "test": [
    { "type": "mcq", "q": "I've decided. I ___ for that job in Bandung.", "options": ["apply", "'m going to apply", "applied", "going to apply"], "answer": 1, "explain": "Already decided → **'m going to apply**." },
    { "type": "mcq", "q": "He's climbing too high on that ladder. He ___.", "options": ["falls", "is going to fall", "will falling", "fell"], "answer": 1, "explain": "Evidence now → **is going to fall**." },
    { "type": "mcq", "q": "We ___ going to stay for a week, but we came home after three days.", "options": ["are", "was", "were", "will"], "answer": 2, "explain": "Past plan that changed; we → **were** going to." },
    { "type": "gap", "q": "Sari ___ (learn) to drive this summer.", "answer": ["is going to learn", "'s going to learn", "Sari is going to learn", "Sari's going to learn", "She is going to learn", "She's going to learn", "is learning", "'s learning", "Sari is learning", "Sari's learning", "She is learning", "She's learning"], "explain": "Intention → **is going to learn**." },
    { "type": "gap", "q": "___ (you / take) the exam in May?", "answer": ["Are you going to take", "Are you taking"], "explain": "Question about an intention → **Are you going to take**." },
    { "type": "gap", "q": "I ___ (not / tell) anyone your secret. Don't worry.", "answer": ["'m not going to tell", "am not going to tell", "I'm not going to tell", "I am not going to tell", "won't tell", "will not tell", "I won't tell", "I will not tell"], "explain": "A decided intention → **'m not going to tell** (or a promise: *won't tell*, unit 21)." },
    { "type": "order", "words": ["going", "it's", "be", "to", "hot", "a", "day"], "answer": ["It's going to be a hot day."], "explain": "Prediction from evidence → **It's going to be**." },
    { "type": "fix", "q": "I was going to bought a ticket, but they were sold out.", "answer": ["I was going to buy a ticket, but they were sold out."], "explain": "After *going to* → base verb **buy**." },
    { "type": "listen", "task": "mcq", "say": "We're going to paint the kitchen yellow this weekend.", "q": "What is the speaker talking about?", "options": ["A past plan", "An intention for this weekend", "A habit every weekend"], "answer": 1, "explain": "*We're going to paint* = intention." },
    { "type": "listen", "task": "type", "say": "Are you going to cook tonight?", "explain": "**Are** you **going to** + base verb." }
  ],
  "summary": {
    "en": [
      "**am / is / are going to + base verb** = an **intention**, decided before now.",
      "-ing (unit 19) = arranged/booked. *going to* = decided. Often both are fine.",
      "**Evidence now** → *going to*: *Look at the clouds. It's going to rain.*",
      "**was / were going to** = a past plan that **didn't happen**."
    ],
    "id": [
      "*going to* = sudah berniat / sudah memutuskan.",
      "Jangan lupa am/is/are: *I'm going to*, bukan *I going to*.",
      "Ada bukti sekarang → *It's going to rain*.",
      "*was going to* = tadinya mau, tapi tidak jadi."
    ]
  }
});
