registerUnit({
  "id": "u042",
  "hook": "You come back to your motorbike and the helmet is gone. You don't know who took it. You don't say *Somebody stole my helmet.* You say: *My helmet **was stolen**!* The helmet is the topic. The thief is unknown. That is the **passive**.",
  "hook_id": "Kamu kembali ke motor dan helmnya hilang. Kamu tidak tahu siapa pelakunya. Kamu bilang: *My helmet was stolen!* (helmku dicuri). Yang penting helmnya, bukan pencurinya. Inilah **passive**, mirip bentuk **di-** dalam bahasa Indonesia.",
  "explain": [
    {
      "heading": "Active vs passive: who does it, or what happens to it",
      "en": "In an **active** sentence, the subject **does** the action. In a **passive** sentence, the subject **receives** the action: we say what **happens to** it. The object of the active sentence becomes the subject of the passive.",
      "form": "Active: doer + verb + object · Passive: object + **be** + **past participle** (+ by + doer)",
      "visual": {
        "type": "table",
        "headers": ["", "Subject", "Verb", "Rest"],
        "rows": [
          ["Active", "My grandfather", "built", "this house in 1975."],
          ["Passive", "This house", "was built", "in 1975."]
        ],
        "caption": "*This house* moves to the front. The verb becomes *be + past participle*."
      },
      "examples": [
        { "en": "'How old is this mosque?' 'It was built in 1920.'", "note": "the mosque is the topic" },
        { "en": "The factory employs 500 people. → 500 people are employed by the factory." },
        { "en": "Somebody cleans the office every evening. → The office is cleaned every evening." }
      ],
      "id": "**Kalimat aktif**: subjek **melakukan** (*Kakekku membangun rumah ini*). **Kalimat pasif**: subjek **dikenai** tindakan (*Rumah ini dibangun tahun 1975*). Mirip **me-** vs **di-** dalam bahasa Indonesia. Bedanya, bahasa Inggris butuh **be** (is/was) + **V3**: *was built*, bukan hanya *built*."
    },
    {
      "heading": "Why use the passive? The doer is unknown or not important",
      "en": "Use the passive when we **don't know** who did it, or it is **not important**, or it's **obvious**. If you want to say who did it, add **by + doer**.",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "🕵️", "en": "Unknown: My phone was stolen on the bus.", "id": "Tidak tahu pelakunya: HP-ku dicuri di bus." },
          { "emoji": "🧹", "en": "Not important: Is this room cleaned every day?", "id": "Tidak penting siapa: Apakah ruangan ini dibersihkan tiap hari?" },
          { "emoji": "✍️", "en": "With by: This song was written by my uncle.", "id": "Pakai by: Lagu ini ditulis oleh pamanku." }
        ]
      },
      "examples": [
        { "en": "A lot of money was stolen from the bank.", "note": "we don't know who" },
        { "en": "Rice is grown in many parts of Java.", "note": "farmers, obviously; not important" },
        { "en": "The new bridge was opened by the governor.", "note": "by + doer: the governor is important here" }
      ],
      "id": "Kapan pasif? Kalau **pelakunya tidak diketahui**, **tidak penting**, atau **sudah jelas**. Kalau ingin menyebut pelaku, tambahkan **by** (= oleh): *was opened **by** the governor* = dibuka **oleh** gubernur."
    },
    {
      "heading": "Present simple and past simple passive",
      "en": "The passive is **be + past participle**. In the present simple, use **am / is / are + past participle**. In the past simple, use **was / were + past participle**. Many past participles end in *-ed* (cleaned, invited), but many common verbs are irregular (built, done, stolen, made, seen).",
      "visual": {
        "type": "table",
        "headers": ["Tense", "Active", "Passive"],
        "rows": [
          ["Present simple", "They make these bags in Bali.", "These bags **are made** in Bali."],
          ["Present simple", "Somebody checks the tickets.", "The tickets **are checked**."],
          ["Past simple", "Someone cleaned the room yesterday.", "The room **was cleaned** yesterday."],
          ["Past simple", "A loud noise woke us up.", "We **were woken** up by a loud noise."],
          ["Negative", "They didn't invite me.", "I **wasn't invited**."],
          ["Question", "How do you pronounce this word?", "How **is** this word **pronounced**?"]
        ]
      },
      "examples": [
        { "en": "I'm not often invited to parties.", "note": "am + not + invited" },
        { "en": "Many accidents are caused by people using their phones while driving." },
        { "en": "Were you told about the meeting?", "note": "question: was / were + subject + past participle" },
        { "en": "These photos were taken in Lombok.", "note": "take → taken (irregular)" }
      ],
      "id": "Rumusnya: **be + V3**. Present: **am/is/are + V3** (*are made* = dibuat). Past: **was/were + V3** (*was cleaned* = dibersihkan). Negatif: *wasn't invited* = tidak diundang. Pertanyaan: *Is this room cleaned?* Hati-hati dengan V3 tidak beraturan: build → **built**, take → **taken**, steal → **stolen**."
    }
  ],
  "when": {
    "uses": [
      { "en": "We **don't know** who did it.", "example": "My bike was stolen last night.", "id": "Pelakunya **tidak diketahui**." },
      { "en": "Who did it is **not important** or is **obvious**; the thing is the topic.", "example": "The rubbish is collected on Tuesdays.", "id": "Pelaku **tidak penting/jelas**; yang dibahas bendanya." },
      { "en": "Facts about products, places and history.", "example": "Batik is made in many cities in Java. The temple was built in the 9th century.", "id": "**Fakta** tentang produk, tempat, sejarah." },
      { "en": "You want to say **who** did it, but keep the thing as the topic: add **by**.", "example": "This film was directed by a young Indonesian woman.", "id": "Mau menyebut pelaku tapi fokus tetap pada bendanya: tambahkan **by**." }
    ],
    "signals": ["by …", "nobody knows who", "every day / every year", "in 1990", "made in …", "Somebody / They (unknown people)"],
    "pairs": [
      { "a": "Rina cleans the kitchen.", "b": "The kitchen is cleaned every day.", "diff": "Left: **active**, we talk about Rina. Right: **passive**, we talk about the kitchen; who cleans it doesn't matter.", "diff_id": "Kiri: aktif, fokus ke Rina. Kanan: pasif, fokus ke dapur." },
      { "a": "The house was built in 1990.", "b": "The house built in 1990.", "diff": "Left: **correct**. Right: **wrong**. A house can't build. You need *was*.", "diff_id": "Kiri benar. Kanan salah: rumah tidak membangun; butuh *was*." },
      { "a": "The window was broken.", "b": "The window was broken by the kids next door.", "diff": "Left: we don't say who. Right: **by** + doer, because it matters.", "diff_id": "Kiri: pelaku tidak disebut. Kanan: pelaku disebut dengan by." }
    ]
  },
  "sim": {
    "title": "Simulation: does it matter who did it?",
    "intro": "Pak Harun has a bakery in Solo. Choose how important the doer is, and the time.",
    "controls": [
      { "name": "doer", "label": "Who did it?", "options": [ { "value": "unknown", "label": "Unknown" }, { "value": "notimportant", "label": "Not important" }, { "value": "by", "label": "Important: say who" }, { "value": "active", "label": "The doer is the topic" } ] },
      { "name": "time", "label": "When?", "options": [ { "value": "present", "label": "Usually (present)" }, { "value": "past", "label": "Finished (past)" } ] }
    ],
    "results": {
      "unknown|present": { "en": "Rubbish **is left** outside the bakery every night.", "note": "Unknown doer, habit → is / are + V3", "id": "Sampah ditinggalkan di depan toko roti setiap malam (tidak tahu siapa)." },
      "unknown|past": { "en": "The bakery window **was broken** last night.", "note": "Unknown doer, past → was / were + V3", "id": "Jendela toko roti dipecahkan semalam (pelakunya tidak diketahui)." },
      "notimportant|present": { "en": "The bread **is baked** fresh every morning.", "note": "Doer doesn't matter → passive, no by", "id": "Rotinya dipanggang segar setiap pagi." },
      "notimportant|past": { "en": "The bakery **was opened** in 1998.", "note": "Focus on the bakery → was + V3", "id": "Toko roti itu dibuka tahun 1998." },
      "by|present": { "en": "The bread **is baked by** Pak Harun himself.", "note": "Doer matters → passive + by", "id": "Rotinya dipanggang oleh Pak Harun sendiri." },
      "by|past": { "en": "The bakery **was opened by** Pak Harun's grandfather.", "note": "by + doer when the doer is new or important", "id": "Toko roti itu dibuka oleh kakek Pak Harun." },
      "active|present": { "en": "Pak Harun **bakes** the bread every morning.", "note": "We talk about Pak Harun → active", "id": "Pak Harun memanggang roti setiap pagi." },
      "active|past": { "en": "Pak Harun's grandfather **opened** the bakery in 1998.", "note": "We talk about the grandfather → active", "id": "Kakek Pak Harun membuka toko roti itu tahun 1998." }
    }
  },
  "mistakes": [
    { "wrong": "The house built in 1990.", "right": "The house **was built** in 1990.", "why": "Passive needs **be** (was) + past participle.", "why_id": "Bahasa Indonesia cukup *dibangun*, tapi bahasa Inggris wajib pakai **be**: was built." },
    { "wrong": "The bridge was build last year.", "right": "The bridge was **built** last year.", "why": "Use the **past participle**, not the base verb.", "why_id": "Pakai **V3** (built), bukan bentuk dasar (build)." },
    { "wrong": "Is this room clean every day?", "right": "Is this room **cleaned** every day?", "why": "*clean* here is the verb, so you need the past participle **cleaned**.", "why_id": "Maksudnya *dibersihkan*, jadi pakai **cleaned** (V3)." },
    { "wrong": "My phone was stole on the train.", "right": "My phone was **stolen** on the train.", "why": "steal – stole – **stolen**. Passive needs the third form.", "why_id": "steal – stole – **stolen**. Pasif butuh V3." },
    { "wrong": "This book was written from a famous author.", "right": "This book was written **by** a famous author.", "why": "The doer comes after **by**.", "why_id": "'oleh' = **by**, bukan *from*." }
  ],
  "vocab": [
    { "word": "build (built)", "meaning": "membangun (dibangun)", "example": "The school was built in 2005." },
    { "word": "steal (stolen)", "meaning": "mencuri (dicuri)", "example": "My wallet was stolen." },
    { "word": "invent", "meaning": "menemukan (alat baru)", "example": "The phone was invented in 1876." },
    { "word": "discover", "meaning": "menemukan (yang sudah ada)", "example": "The island was discovered by sailors." },
    { "word": "damage", "meaning": "merusak", "example": "Many houses were damaged by the flood." },
    { "word": "injure", "meaning": "melukai", "example": "Two people were injured." },
    { "word": "employ", "meaning": "mempekerjakan", "example": "Thirty people are employed here." },
    { "word": "rescue", "meaning": "menyelamatkan", "example": "The cat was rescued from the tree." },
    { "word": "bring up", "meaning": "membesarkan (anak)", "example": "I was brought up by my aunt." }
  ],
  "listening": [
    { "task": "type", "say": "My bike was stolen last night." },
    { "task": "type", "say": "These shoes are made in Bandung." },
    { "task": "mcq", "say": "The museum was opened by the president.", "q": "Who opened the museum?", "options": ["Nobody knows.", "The president.", "The museum workers."], "answer": 1, "explain": "*by the president* tells us who did it." },
    { "task": "mcq", "say": "The rubbish is collected every Monday.", "q": "What does the speaker focus on?", "options": ["The people who collect it.", "The rubbish and when it is collected.", "Monday only."], "answer": 1, "explain": "Passive: the topic is the rubbish, not the workers." }
  ],
  "practice": [
    { "type": "mcq", "q": "This temple ___ in the 9th century.", "options": ["built", "was built", "is building"], "answer": 1, "explain": "The temple didn't build anything → passive past **was built**.", "explain_id": "Candi dibangun → was built." },
    { "type": "mcq", "q": "English ___ in many countries.", "options": ["speaks", "is spoken", "was speak"], "answer": 1, "explain": "A general fact, passive → **is spoken**.", "explain_id": "Fakta umum, pasif → is spoken." },
    { "type": "mcq", "q": "My uncle ___ this restaurant in 2010.", "options": ["opened", "was opened", "is opened"], "answer": 0, "explain": "My uncle did the action → **active**: opened.", "explain_id": "Pamanku melakukan → aktif: opened." },
    { "type": "gap", "q": "The windows ___ (clean) every Friday.", "answer": ["are cleaned", "The windows are cleaned"], "explain": "Present simple passive, plural → **are cleaned**.", "explain_id": "Present pasif, jamak → are cleaned." },
    { "type": "gap", "q": "Two people ___ (injure) in the accident yesterday.", "answer": ["were injured", "Two people were injured"], "explain": "Past passive, plural → **were injured**.", "explain_id": "Past pasif, jamak → were injured." },
    { "type": "gap", "q": "I ___ (not / invite) to the wedding last month.", "answer": ["wasn't invited", "was not invited", "I wasn't invited", "I was not invited"], "explain": "Past passive negative → **wasn't invited**.", "explain_id": "Past pasif negatif → wasn't invited." },
    { "type": "gap", "q": "How ___ (your name / spell)?", "answer": ["is your name spelled", "is your name spelt"], "explain": "Question: **is** + subject + **spelled / spelt**.", "explain_id": "Pertanyaan: is + subjek + V3." },
    { "type": "gap", "q": "This song ___ (write) by a 15-year-old girl.", "answer": ["was written", "This song was written"], "explain": "write → written: **was written**.", "explain_id": "write → written: was written." },
    { "type": "order", "words": ["was", "my", "stolen", "wallet", "yesterday"], "answer": ["My wallet was stolen yesterday.", "Yesterday my wallet was stolen.", "Was my wallet stolen yesterday?"], "explain": "subject + was + past participle.", "explain_id": "subjek + was + V3." },
    { "type": "order", "words": ["are", "these", "made", "where", "bags"], "answer": ["Where are these bags made?"], "explain": "Question: where + are + subject + past participle.", "explain_id": "Pertanyaan: where + are + subjek + V3." },
    { "type": "fix", "q": "The letter was send yesterday.", "answer": ["The letter was sent yesterday."], "explain": "send → **sent**.", "explain_id": "send → sent (V3)." },
    { "type": "fix", "q": "Somebody stole my helmet. → My helmet stolen.", "answer": ["My helmet was stolen."], "explain": "Passive needs **was**: My helmet **was** stolen.", "explain_id": "Butuh was: My helmet was stolen." }
  ],
  "test": [
    { "type": "mcq", "q": "Coffee ___ in Aceh and Toraja.", "options": ["grows", "is grown", "is grow", "grown"], "answer": 1, "explain": "Present passive → **is grown**." },
    { "type": "mcq", "q": "We ___ up by a loud noise at 3 am.", "options": ["woke", "were woken", "was woken", "are woke"], "answer": 1, "explain": "Past passive, *we* → **were woken**." },
    { "type": "mcq", "q": "'Did you go to the party?' 'No, I ___.'", "options": ["didn't invite", "wasn't invited", "not invited", "am not invite"], "answer": 1, "explain": "Somebody didn't invite me → **wasn't invited**." },
    { "type": "gap", "q": "The post ___ (deliver) at nine every morning.", "answer": ["is delivered", "The post is delivered"], "explain": "Present passive → **is delivered**." },
    { "type": "gap", "q": "Our house ___ (damage) by the storm last week.", "answer": ["was damaged", "Our house was damaged"], "explain": "Past passive → **was damaged**." },
    { "type": "gap", "q": "When ___ (the telephone / invent)?", "answer": ["was the telephone invented"], "explain": "Past passive question → **was** … **invented**." },
    { "type": "order", "words": ["employed", "people", "are", "here", "fifty"], "answer": ["Fifty people are employed here.", "Are fifty people employed here?"], "explain": "subject + are + past participle." },
    { "type": "fix", "q": "This photo was took in Raja Ampat.", "answer": ["This photo was taken in Raja Ampat."], "explain": "take → **taken**." },
    { "type": "listen", "task": "type", "say": "The meeting was cancelled this morning.", "answer": ["The meeting was cancelled this morning.", "The meeting was canceled this morning."], "answer": ["The meeting was cancelled this morning.", "The meeting was canceled this morning."], "explain": "*was cancelled* = past passive." },
    { "type": "mcq", "q": "Which sentence is passive?", "options": ["The children painted the wall.", "The wall was painted by the children.", "The children are painting.", "The wall looks nice."], "answer": 1, "explain": "**was painted** = be + past participle." }
  ],
  "summary": {
    "en": [
      "Passive = **be + past participle**. The subject **receives** the action.",
      "Present simple: **am / is / are + V3** (The room is cleaned every day).",
      "Past simple: **was / were + V3** (The house was built in 1975).",
      "Use it when the doer is **unknown, not important or obvious**. Add **by + doer** when it matters.",
      "Many participles are irregular: built, taken, stolen, written, made."
    ],
    "id": [
      "Pasif = **be + V3**, mirip bentuk **di-**.",
      "Present: **am/is/are + V3**. Past: **was/were + V3**.",
      "Jangan lupa **be**: *was built*, bukan *built* saja.",
      "Dipakai kalau pelaku tidak diketahui / tidak penting.",
      "'oleh' = **by** (bukan *from*)."
    ]
  }
});
