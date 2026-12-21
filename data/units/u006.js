registerUnit({
  "id": "u006",
  "hook": "The police ask: *What were you doing at nine o'clock last night?* You answer: *I **was watching** a football match.* At nine o'clock the match had started, but it had not finished. You were in the middle of it.",
  "hook_id": "Polisi bertanya: *Kamu sedang apa jam sembilan tadi malam?* Kamu jawab *I was watching a football match*. Jam sembilan pertandingannya sudah mulai tapi belum selesai. Kamu sedang di tengah-tengahnya.",
  "explain": [
    {
      "heading": "Meaning: in the middle of something in the past",
      "en": "Use the **past continuous** for an action that was **in progress** at a time in the past. It started before that time and it had **not finished** at that time. It is like the present continuous, but in the past.",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "span", "from": -2.6, "to": -1.2, "label": "watching the match (8:30–10:00)" },
          { "kind": "point", "at": -1.9, "label": "9 o'clock" }
        ],
        "caption": "At nine o'clock you were in the middle of the match.",
        "caption_id": "Jam sembilan kamu sedang di tengah-tengah menonton pertandingan."
      },
      "examples": [
        { "en": "At seven this morning I was having breakfast." },
        { "en": "This time last year we were living in Semarang." },
        { "en": "It was raining when I woke up." }
      ],
      "id": "Past continuous = **sedang** melakukan sesuatu pada suatu waktu di **masa lalu**. Kegiatannya sudah mulai, tapi pada saat itu belum selesai. Seperti *sedang* + masa lalu: *Jam tujuh tadi pagi aku sedang sarapan* = **I was having breakfast at seven**."
    },
    {
      "heading": "The form: was / were + -ing",
      "en": "Use **was** with I, he, she, it and **were** with we, you, they. Then add the verb + **-ing**. Negatives: wasn't, weren't. Questions: put was/were before the subject.",
      "form": "I / he / she / it **was** + -ing · we / you / they **were** + -ing",
      "visual": {
        "type": "table",
        "headers": ["", "positive", "negative", "question"],
        "rows": [
          ["I / he / she / it", "she was sleeping", "she wasn't sleeping", "Was she sleeping?"],
          ["we / you / they", "they were working", "they weren't working", "Were they working?"],
          ["wh- question", "", "", "What were you doing?"]
        ]
      },
      "examples": [
        { "en": "We were waiting for the bus.", "note": "we → were" },
        { "en": "Bayu wasn't listening to the teacher." },
        { "en": "What were you looking at?" }
      ],
      "id": "Polanya **was/were + kata kerja-ing**. *was* untuk I, he, she, it. *were* untuk we, you, they. Kesalahan umum: *We was waiting*. Yang benar **We were waiting**."
    },
    {
      "heading": "was doing (in progress) or did (complete)?",
      "en": "The **past continuous** shows an action **in the middle**: not finished. The **past simple** shows a **complete** action: started and finished. Compare: *I was reading a book* (I was in the middle of it) and *I read a book* (I finished it).",
      "visual": {
        "type": "compare",
        "left": { "title": "past continuous: in progress", "items": ["I was writing an email at ten.", "She was cooking when I arrived. (She started before I came.)"] },
        "right": { "title": "past simple: complete", "items": ["I wrote three emails this morning.", "She cooked when I arrived. (I arrived first, then she cooked.)"] }
      },
      "examples": [
        { "en": "When we got home, Mum was making dinner.", "note": "she started before we arrived" },
        { "en": "When we got home, Mum made dinner.", "note": "we arrived first, then she started" },
        { "en": "Rina was walking home when it started to rain." }
      ],
      "id": "*was doing* = **sedang** (belum selesai). *did* = sudah selesai, atau terjadi setelah sesuatu. Perhatikan: *When I arrived, she **was cooking*** = waktu aku datang, dia **sudah sedang** masak. *When I arrived, she **cooked*** = aku datang **dulu**, lalu dia mulai masak."
    },
    {
      "heading": "A long action and a short action: when / while",
      "en": "We often use both forms together. The **long** action (the background) is past continuous. The **short** action that happens in the middle of it is past simple. Use **when** before the short action, and **while** before the long one.",
      "form": "**while** + was/were -ing, past simple · past simple + **when** … · was/were -ing **when** + past simple",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "span", "from": -2.6, "to": -0.8, "label": "I was cycling home (long)" },
          { "kind": "point", "at": -1.6, "label": "my phone rang (short)" }
        ],
        "caption": "The short action happened in the middle of the long one.",
        "caption_id": "Kejadian singkat terjadi di tengah kegiatan yang panjang."
      },
      "examples": [
        { "en": "I was cycling home when my phone rang." },
        { "en": "While I was cycling home, my phone rang." },
        { "en": "Dani dropped his glasses while he was getting off the bus." }
      ],
      "id": "Kegiatan **panjang** (latar) → was/were + -ing. Kejadian **singkat** yang memotongnya → past simple. *while* = **sementara/selagi** (sebelum kegiatan panjang). *when* = **ketika** (sering sebelum kejadian singkat)."
    },
    {
      "heading": "State verbs: no -ing in the past either",
      "en": "Verbs like **know, want, like, need, believe, understand, belong** are state verbs (unit 4). They are not normally used in the continuous in the past either. Use the past simple.",
      "examples": [
        { "en": "I knew the answer, but I didn't say it.", "note": "not: I was knowing" },
        { "en": "We wanted to stay longer.", "note": "not: We were wanting" },
        { "en": "Did you understand the instructions?" }
      ],
      "id": "Kata kerja keadaan (*know, want, like, need, understand*) juga tidak pakai -ing di masa lalu. *Waktu itu aku tahu jawabannya* = **I knew the answer**, bukan *I was knowing*."
    }
  ],
  "when": {
    "uses": [
      { "en": "An action **in progress** at a time in the past.", "example": "At midnight I was still studying.", "id": "Sedang berlangsung pada waktu tertentu di masa lalu." },
      { "en": "The **background** of a story: what was going on.", "example": "The sun was shining and people were swimming.", "id": "Latar cerita: apa yang sedang terjadi." },
      { "en": "A **long** action **interrupted** by a short one (past simple).", "example": "We were having dinner when the lights went out.", "id": "Kegiatan panjang dipotong kejadian singkat." },
      { "en": "Two long actions at the same time (often with **while**).", "example": "While I was cooking, my husband was cleaning.", "id": "Dua kegiatan berlangsung bersamaan." }
    ],
    "signals": ["at 9 o'clock last night", "at that time", "this time yesterday", "while", "when", "all morning (in progress)"],
    "pairs": [
      { "a": "I was reading a novel last night.", "b": "I read a novel last night.", "diff": "Left: **in progress**, maybe not finished. Right: **complete**, I finished it.", "diff_id": "Kiri: sedang membaca (mungkin belum selesai). Kanan: sudah selesai membaca." },
      { "a": "When the guests arrived, we were cooking.", "b": "When the guests arrived, we cooked.", "diff": "Left: cooking **started before** they arrived. Right: they arrived **first**, then we cooked.", "diff_id": "Kiri: sudah sedang masak waktu tamu datang. Kanan: tamu datang dulu, baru kami masak." },
      { "a": "I was living in Bali in 2020.", "b": "I am living in Bali now.", "diff": "Same structure, different time: **was** + -ing = past, **am** + -ing = now (unit 1).", "diff_id": "Struktur sama, waktunya beda: was = dulu, am = sekarang." }
    ]
  },
  "sim": {
    "title": "Simulation: in progress or complete?",
    "intro": "Pick who and what you want to say about yesterday evening.",
    "controls": [
      { "name": "who", "label": "Who?", "options": [ { "value": "i", "label": "I" }, { "value": "they", "label": "My neighbours" } ] },
      { "name": "view", "label": "What do you describe?", "options": [ { "value": "moment", "label": "In progress at 8 pm" }, { "value": "done", "label": "The whole, finished action" }, { "value": "interrupt", "label": "Long action + interruption" }, { "value": "after", "label": "One thing after another" } ] }
    ],
    "results": {
      "i|moment": { "en": "At 8 pm I **was painting** my room.", "note": "in progress at that time → was + -ing", "id": "Jam 8 malam aku sedang mengecat kamar." },
      "i|done": { "en": "I **painted** my room yesterday evening.", "note": "complete → past simple", "id": "Kemarin sore aku mengecat kamar (sudah selesai)." },
      "i|interrupt": { "en": "I **was painting** my room when the doorbell **rang**.", "note": "long → was -ing; short → past simple", "id": "Aku sedang mengecat kamar ketika bel pintu berbunyi." },
      "i|after": { "en": "When the doorbell **rang**, I **stopped** painting and **opened** the door.", "note": "one after another → past simple", "id": "Ketika bel berbunyi, aku berhenti mengecat lalu membuka pintu." },
      "they|moment": { "en": "At 8 pm my neighbours **were having** a party.", "note": "in progress → were + -ing", "id": "Jam 8 malam tetanggaku sedang berpesta." },
      "they|done": { "en": "My neighbours **had** a party yesterday evening.", "note": "complete → past simple", "id": "Kemarin sore tetanggaku mengadakan pesta." },
      "they|interrupt": { "en": "My neighbours **were singing** when the police **arrived**.", "note": "long → were -ing; short → past simple", "id": "Tetanggaku sedang bernyanyi ketika polisi datang." },
      "they|after": { "en": "When the police **arrived**, my neighbours **turned** the music down.", "note": "one after another → past simple", "id": "Ketika polisi datang, tetanggaku mengecilkan musik." }
    }
  },
  "mistakes": [
    { "wrong": "We was waiting for you.", "right": "We **were** waiting for you.", "why": "*we* → **were**.", "why_id": "Subjek *we* pakai were." },
    { "wrong": "It was rain all day.", "right": "It was **raining** all day.", "why": "After was/were you need **-ing**.", "why_id": "Setelah was, kata kerja harus -ing." },
    { "wrong": "I was knowing the answer.", "right": "I **knew** the answer.", "why": "*know* is a state verb → past simple.", "why_id": "*know* = keadaan, pakai past simple." },
    { "wrong": "When I arrived, she cooked dinner. (She started before I arrived.)", "right": "When I arrived, she **was cooking** dinner.", "why": "She was in the middle of cooking → past continuous.", "why_id": "Dia sudah sedang masak sebelum aku datang → was cooking." },
    { "wrong": "While I walked home, I was seeing an accident.", "right": "While I **was walking** home, I **saw** an accident.", "why": "Long action → **was walking**; short action → **saw**.", "why_id": "Kegiatan panjang → was -ing. Kejadian singkat → past simple." }
  ],
  "vocab": [
    { "word": "while", "meaning": "selagi, sementara", "example": "While I was sleeping, it rained." },
    { "word": "at that time", "meaning": "pada saat itu", "example": "At that time I was living with my parents." },
    { "word": "in the middle of", "meaning": "di tengah-tengah", "example": "I was in the middle of a meeting." },
    { "word": "drop", "meaning": "menjatuhkan", "example": "She dropped her phone." },
    { "word": "cycle", "meaning": "bersepeda", "example": "He was cycling to work." },
    { "word": "go out (lights)", "meaning": "padam (listrik)", "example": "The lights went out during dinner." },
    { "word": "ring", "meaning": "berbunyi (telepon, bel)", "example": "The phone rang at midnight." },
    { "word": "step out", "meaning": "keluar sebentar", "example": "He was stepping out of the car when he saw me." }
  ],
  "listening": [
    { "task": "type", "say": "What were you doing at ten?" },
    { "task": "type", "say": "It was snowing in the mountains." },
    { "task": "mcq", "say": "I was taking a shower when you called.", "q": "Why didn't the speaker answer the phone?", "options": ["She was in the shower.", "She didn't hear the phone.", "She was asleep."], "answer": 0, "explain": "*was taking a shower* = in the middle of a shower." },
    { "task": "mcq", "say": "When the teacher came in, the students stopped talking.", "q": "What happened first?", "options": ["The students stopped talking.", "The teacher came in.", "Both at the same time."], "answer": 1, "explain": "Two past simple verbs: one after another. The teacher came in first." }
  ],
  "practice": [
    { "type": "mcq", "q": "At 6 am yesterday I ___.", "options": ["slept", "was sleeping", "were sleeping"], "answer": 1, "explain": "In progress at that time; I → **was sleeping**.", "explain_id": "Sedang tidur pada jam itu." },
    { "type": "mcq", "q": "They ___ football when it started to rain.", "options": ["were playing", "was playing", "played"], "answer": 0, "explain": "Long action interrupted; they → **were playing**.", "explain_id": "Kegiatan panjang dipotong hujan." },
    { "type": "gap", "q": "The sun ___ (shine) when we left the hotel.", "answer": ["was shining", "The sun was shining", "It was shining"], "explain": "Background → **was shining**.", "explain_id": "Latar cerita → was -ing." },
    { "type": "gap", "q": "I ___ (not / listen), so I missed the instructions.", "answer": ["wasn't listening", "was not listening", "I wasn't listening", "I was not listening"], "explain": "Negative: **wasn't** + -ing.", "explain_id": "Negatif: wasn't + -ing." },
    { "type": "gap", "q": "What ___ (you / do) at this time yesterday?", "answer": ["were you doing"], "explain": "Question: **were** + you + -ing.", "explain_id": "Tanya: were you + -ing." },
    { "type": "gap", "q": "Dani ___ (cut) his finger while he was chopping onions.", "answer": ["cut", "Dani cut", "He cut"], "explain": "Short action → past simple **cut** (cut → cut).", "explain_id": "Kejadian singkat → past simple." },
    { "type": "gap", "q": "While Sari ___ (wait) for the bus, she met an old friend.", "answer": ["was waiting", "Sari was waiting", "she was waiting"], "explain": "*While* + long action → **was waiting**.", "explain_id": "*While* + kegiatan panjang." },
    { "type": "order", "words": ["was", "I", "when", "you", "cooking", "called"], "answer": ["I was cooking when you called.", "When you called I was cooking.", "When you called, I was cooking."], "explain": "Long (was cooking) + **when** + short (called).", "explain_id": "Panjang + when + singkat." },
    { "type": "order", "words": ["were", "why", "laughing", "you"], "answer": ["Why were you laughing?"], "explain": "Why + **were** + you + -ing.", "explain_id": "Why + were + subjek + -ing." },
    { "type": "fix", "q": "My parents was watching TV.", "answer": ["My parents were watching TV."], "explain": "*my parents* = they → **were**.", "explain_id": "my parents = they → were." },
    { "type": "fix", "q": "I was wanting to say sorry.", "answer": ["I wanted to say sorry."], "explain": "*want* is a state verb → **wanted**.", "explain_id": "*want* = keadaan." },
    { "type": "mcq", "q": "*When I got to the office, the meeting started.* What does this mean?", "options": ["The meeting started before I arrived.", "I arrived, and then the meeting started.", "I missed the meeting."], "answer": 1, "explain": "Two past simple verbs → one after the other.", "explain_id": "Dua past simple = berurutan: aku datang dulu, lalu rapat mulai." }
  ],
  "test": [
    { "type": "mcq", "q": "This time last week we ___ on a beach in Lombok.", "options": ["lay", "were lying", "was lying", "are lying"], "answer": 1, "explain": "In progress at a past time; we → **were lying**." },
    { "type": "mcq", "q": "She ___ her keys while she was running for the train.", "options": ["was losing", "lost", "loses", "were losing"], "answer": 1, "explain": "Short action in the middle of a long one → **lost**." },
    { "type": "mcq", "q": "I ___ you were in Jakarta. Why didn't you call me?", "options": ["wasn't knowing", "didn't know", "not knew", "weren't knowing"], "answer": 1, "explain": "*know* is a state verb → **didn't know**." },
    { "type": "gap", "q": "The children ___ (play) in the garden when the storm began.", "answer": ["were playing", "The children were playing", "They were playing"], "explain": "Long action → **were playing**." },
    { "type": "gap", "q": "___ (it / rain) when you left work?", "answer": ["Was it raining"], "explain": "Question: **Was** it **raining**?" },
    { "type": "gap", "q": "When the phone rang, I ___ (answer) it immediately.", "answer": ["answered", "I answered"], "explain": "One action after another → **answered**." },
    { "type": "order", "words": ["while", "was", "he", "driving", "fell", "asleep", "he"], "answer": ["He fell asleep while he was driving.", "While he was driving he fell asleep.", "While he was driving, he fell asleep."], "explain": "short (fell asleep) + **while** + long (was driving)." },
    { "type": "fix", "q": "While we were walk in the park, we saw a snake.", "answer": ["While we were walking in the park, we saw a snake."], "explain": "were + **-ing**: walking." },
    { "type": "listen", "task": "mcq", "say": "When I arrived at the party, everyone was dancing.", "q": "When did the dancing start?", "options": ["Before the speaker arrived", "After the speaker arrived", "It didn't start"], "answer": 0, "explain": "*was dancing* = already in progress when the speaker arrived." },
    { "type": "listen", "task": "type", "say": "We weren't sleeping when you knocked.", "explain": "**weren't** + -ing." }
  ],
  "summary": {
    "en": [
      "Form: **was / were + -ing** (I was working, they weren't working, were you working?).",
      "Use it for an action **in progress** at a past time: started, not finished.",
      "**Long** action (was -ing) + **short** action (past simple): *I was cycling when it rained.*",
      "*while* + long action; *when* + short action. Two past simple verbs = one after another.",
      "State verbs (know, want) → past simple, not -ing."
    ],
    "id": [
      "Pola: **was/were + -ing** = sedang … (di masa lalu).",
      "Kegiatan panjang → was -ing. Kejadian singkat → past simple.",
      "*When I arrived, she was cooking* = dia sudah sedang masak. *she cooked* = masak setelah aku datang.",
      "*while* = selagi; *when* = ketika.",
      "*I knew*, bukan *I was knowing*."
    ]
  }
});
