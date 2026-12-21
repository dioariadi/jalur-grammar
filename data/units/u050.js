registerUnit({
  "id": "u050",
  "hook": "You are lost in a big mall. You ask a guard: *Excuse me, could you tell me where **the toilet is**?* Not *where is the toilet*. When a question sits inside a polite sentence, the word order goes back to normal.",
  "hook_id": "Kamu tersesat di mal. Kamu bertanya ke satpam dengan sopan: *Could you tell me where **the toilet is**?* Perhatikan: bukan *where is the toilet*. Kalau pertanyaan 'dimasukkan' ke dalam kalimat lain, urutan katanya kembali seperti **kalimat biasa**.",
  "explain": [
    {
      "heading": "A question inside a longer sentence",
      "en": "Sometimes a question is **part of a longer sentence**: *Do you know…? / Can you tell me…? / I don't know… / I wonder…*. Then the question part uses **statement order**: subject + verb. The verb does **not** jump in front of the subject.",
      "form": "Do you know / Can you tell me + question word + **subject + verb**",
      "visual": {
        "type": "table",
        "headers": ["Direct question", "Inside a longer sentence"],
        "rows": [
          ["Where **is** the station?", "Can you tell me where **the station is**?"],
          ["Who **are** those people?", "I don't know who **those people are**."],
          ["Where **has** Tono gone?", "Do you know where **Tono has** gone?"],
          ["How much **will** it cost?", "Do you have any idea how much **it will** cost?"]
        ],
        "caption": "Right column: subject first, then the verb, like a normal sentence."
      },
      "examples": [
        { "en": "Do you know what time it is?", "note": "not *what time is it*" },
        { "en": "Could you tell me where I can buy a SIM card?" },
        { "en": "I'm not sure who that man is." }
      ],
      "id": "Kalau pertanyaan menjadi **bagian dari kalimat lain** (*Do you know…? Can you tell me…? I don't know…*), bagian pertanyaannya memakai **urutan kalimat biasa**: subjek dulu, lalu kata kerja. *Where is the station?* → *Can you tell me where **the station is**?* Kabar baiknya: ini mirip bahasa Indonesia — *Kamu tahu stasiunnya di mana?*"
    },
    {
      "heading": "do / does / did disappear",
      "en": "If the direct question has **do / does / did**, it **disappears** in the longer sentence. The main verb takes back its normal form (-s, -ed, past form).",
      "visual": {
        "type": "table",
        "headers": ["Direct question", "Inside a longer sentence"],
        "rows": [
          ["What time **does** the film **start**?", "Do you know what time the film **starts**?"],
          ["What **do** you **mean**?", "Please explain what you **mean**."],
          ["Why **did** she **leave** early?", "I wonder why she **left** early."]
        ],
        "caption": "No does, no did. The -s and the past form come back to the main verb."
      },
      "examples": [
        { "en": "Do you know where Helen works?", "note": "not *where does Helen work*" },
        { "en": "I don't remember what he said.", "note": "not *what did he say*" },
        { "en": "Can you tell me how this machine works?" }
      ],
      "id": "do/does/did dari pertanyaan langsung **hilang**. Akibatnya, kata kerja utama kembali membawa -s atau bentuk lampau: *What time does the film start?* → *Do you know what time the film **starts**?* *Why did she leave?* → *I wonder why she **left**.*"
    },
    {
      "heading": "No question word? Use if or whether",
      "en": "A yes/no question has no question word. Inside a longer sentence, use **if** or **whether** (= apakah). Then statement order.",
      "form": "Do you know / I don't know + **if / whether** + subject + verb",
      "visual": {
        "type": "table",
        "headers": ["Direct question", "Inside a longer sentence"],
        "rows": [
          ["**Is** the shop open?", "Do you know **if** the shop is open?"],
          ["**Did** anybody see you?", "I don't know **whether** anybody saw me."],
          ["**Will** Rina come?", "I wonder **if** Rina will come."]
        ]
      },
      "examples": [
        { "en": "Can you check if the printer is working?" },
        { "en": "I'm not sure whether I locked the door." }
      ],
      "id": "Untuk pertanyaan ya/tidak, tidak ada kata tanya. Kita pakai **if** atau **whether** (artinya *apakah*). *Is the shop open?* → *Do you know **if** the shop is open?* (Kamu tahu **apakah** tokonya buka?)"
    },
    {
      "heading": "Reported questions: he asked me where…",
      "en": "When you **report** someone's question later (reported speech), the same thing happens: **statement order**, no do/does/did, **if/whether** for yes/no. The verb usually moves **one step into the past** (is → was, do → did, can → could, have done → had done).",
      "form": "He **asked** (me) / She **wanted to know** + question word / if + subject + verb (past)",
      "visual": {
        "type": "table",
        "headers": ["What she said", "What you report later"],
        "rows": [
          ["'Where **are** you going?'", "She asked me where I **was** going."],
          ["'What time **do** the shops **close**?'", "He wanted to know what time the shops **closed**."],
          ["'**Can** you drive?'", "She asked **if** I **could** drive."],
          ["'Why **did** you **apply** for this job?'", "She asked why I **had applied** for the job."]
        ],
        "caption": "Statement order + the verb one step back in time."
      },
      "examples": [
        { "en": "The guard asked us what we were carrying." },
        { "en": "My mum asked whether I had eaten." },
        { "en": "The interviewer wanted to know how long I had worked there." }
      ],
      "id": "Saat **melaporkan** pertanyaan orang lain (*Dia bertanya…*), aturannya sama: **urutan kalimat biasa**, tanpa do/does/did, pakai **if/whether** untuk pertanyaan ya/tidak. Biasanya kata kerjanya **mundur satu langkah ke masa lalu**: are → was, do → did, can → could. Lihat juga unit 47 tentang reported speech."
    }
  ],
  "when": {
    "uses": [
      { "en": "You ask a stranger for information **politely**: *Could you tell me… / Do you know…*", "example": "Excuse me, do you know where the bus stop is?", "id": "Bertanya dengan **sopan** ke orang asing, satpam, petugas: lebih halus daripada pertanyaan langsung." },
      { "en": "You say what you **don't know** or what you **wonder** about.", "example": "I wonder why the train is late.", "id": "Mengatakan hal yang **tidak kamu tahu** atau yang kamu **pikirkan**: *I don't know… / I wonder…*" },
      { "en": "You **report** a question someone asked you before.", "example": "The doctor asked if I smoked.", "id": "**Melaporkan** pertanyaan orang lain: *He asked… / She wanted to know…*" },
      { "en": "You ask a **direct question** to a friend: then use normal question order (unit 49).", "example": "Where's the bus stop?", "id": "Ke teman, pertanyaan langsung juga boleh, dengan urutan pertanyaan biasa (unit 49)." }
    ],
    "signals": ["Do you know…?", "Can you tell me…?", "Could you tell me…?", "Do you have any idea…?", "I don't know…", "I wonder…", "I'm not sure…", "He asked…", "She wanted to know…"],
    "pairs": [
      { "a": "Where is the bank?", "b": "Do you know where the bank is?", "diff": "Left: direct question → *is* before the subject. Right: inside *Do you know* → subject before *is*.", "diff_id": "Kiri: pertanyaan langsung. Kanan: pertanyaan di dalam kalimat lain, jadi urutannya seperti kalimat biasa." },
      { "a": "When does the bus leave?", "b": "Can you tell me when the bus leaves?", "diff": "Right: *does* disappears and *leave* gets **-s**.", "diff_id": "Kanan: *does* hilang, dan *leave* mendapat -s." },
      { "a": "'Are you hungry?' she asked.", "b": "She asked if I was hungry.", "diff": "Left: her exact words. Right: reported → **if** + statement order + past.", "diff_id": "Kiri: kata-katanya langsung. Kanan: dilaporkan, pakai if, urutan biasa, dan bentuk lampau." }
    ]
  },
  "sim": {
    "title": "Simulation: direct, polite or reported?",
    "intro": "Pick a question and a way to say it. Watch the word order change.",
    "controls": [
      { "name": "q", "label": "The question", "options": [ { "value": "where", "label": "Where is the station?" }, { "value": "time", "label": "What time does the film start?" }, { "value": "yesno", "label": "Did Bayu call?" } ] },
      { "name": "style", "label": "How do you say it?", "options": [ { "value": "direct", "label": "Direct (to a friend)" }, { "value": "polite", "label": "Polite (to a stranger)" }, { "value": "reported", "label": "Reported (later)" } ] }
    ],
    "results": {
      "where|direct": { "en": "Where **is the station**?", "note": "Direct → verb before subject", "id": "Stasiunnya di mana?" },
      "where|polite": { "en": "Could you tell me where **the station is**?", "note": "Inside a longer sentence → subject + verb", "id": "Bisa tolong beri tahu saya stasiunnya di mana?" },
      "where|reported": { "en": "She asked me where **the station was**.", "note": "Reported → subject + verb, is → was", "id": "Dia bertanya padaku stasiunnya di mana." },
      "time|direct": { "en": "What time **does the film start**?", "note": "Direct → does + subject + base verb", "id": "Filmnya mulai jam berapa?" },
      "time|polite": { "en": "Do you know what time **the film starts**?", "note": "does disappears → starts gets -s", "id": "Kamu tahu filmnya mulai jam berapa?" },
      "time|reported": { "en": "He wanted to know what time **the film started**.", "note": "does disappears, verb moves to the past", "id": "Dia ingin tahu filmnya mulai jam berapa." },
      "yesno|direct": { "en": "**Did Bayu call**?", "note": "Direct yes/no → did + subject + base verb", "id": "Apakah Bayu menelepon?" },
      "yesno|polite": { "en": "Do you know **if Bayu called**?", "note": "No question word → if/whether + statement order", "id": "Kamu tahu apakah Bayu menelepon?" },
      "yesno|reported": { "en": "Mum asked **whether Bayu had called**.", "note": "if/whether + past perfect (did call → had called)", "id": "Ibu bertanya apakah Bayu sudah menelepon." }
    }
  },
  "mistakes": [
    { "wrong": "Can you tell me where is the station?", "right": "Can you tell me where **the station is**?", "why": "Inside *Can you tell me…*, use statement order: subject + verb.", "why_id": "Di dalam *Can you tell me…*, subjek dulu baru kata kerja." },
    { "wrong": "Do you know where does Helen work?", "right": "Do you know where Helen **works**?", "why": "*does* disappears, and the main verb gets the -s.", "why_id": "*does* hilang, dan *work* mendapat -s." },
    { "wrong": "She asked me where did I live.", "right": "She asked me where **I lived**.", "why": "Reported questions have no *did* and use statement order.", "why_id": "Pertanyaan yang dilaporkan tidak memakai did dan urutannya seperti kalimat biasa." },
    { "wrong": "I don't know the shop is open.", "right": "I don't know **if** the shop is open.", "why": "A yes/no question needs **if** or **whether**.", "why_id": "Pertanyaan ya/tidak butuh **if/whether** (= apakah). Jangan dihilangkan." },
    { "wrong": "He asked me if I can swim.", "right": "He asked me if I **could** swim.", "why": "In reported questions, the verb usually moves back: can → could.", "why_id": "Dalam kalimat laporan, *can* biasanya mundur jadi *could*." }
  ],
  "vocab": [
    { "word": "wonder", "meaning": "bertanya-tanya", "example": "I wonder where my keys are." },
    { "word": "whether", "meaning": "apakah", "example": "I'm not sure whether she's coming." },
    { "word": "have any idea", "meaning": "tahu (sedikit pun)", "example": "Do you have any idea what time it is?" },
    { "word": "explain", "meaning": "menjelaskan", "example": "Can you explain what this word means?" },
    { "word": "cost", "meaning": "berharga, memakan biaya", "example": "Do you know how much the ticket costs?" },
    { "word": "afford", "meaning": "mampu membeli", "example": "I don't know if I can afford it." },
    { "word": "want to know", "meaning": "ingin tahu", "example": "She wanted to know where I lived." },
    { "word": "interviewer", "meaning": "pewawancara", "example": "The interviewer asked why I wanted the job." }
  ],
  "listening": [
    { "task": "type", "say": "Do you know where the post office is?" },
    { "task": "type", "say": "I wonder why she left early." },
    { "task": "mcq", "say": "Could you tell me what time the museum closes?", "q": "What does the speaker want to know?", "options": ["The closing time of the museum", "If the museum is open today", "Where the museum is"], "answer": 0 },
    { "task": "mcq", "say": "The officer asked us where we were going.", "q": "What did the officer say?", "options": ["Where are you going?", "Where were you?", "Are you going?"], "answer": 0, "explain": "Reported *where we were going* = direct *Where are you going?*" },
    { "task": "mcq", "say": "I'm not sure whether Dani got my message.", "q": "What does the speaker not know?", "options": ["If Dani received the message", "What the message said", "Where Dani is"], "answer": 0 }
  ],
  "practice": [
    { "type": "mcq", "q": "Do you know where ___?", "options": ["is the toilet", "the toilet is", "does the toilet"], "answer": 1, "explain": "Inside *Do you know*, subject + verb: **the toilet is**.", "explain_id": "Di dalam *Do you know*, subjek dulu: the toilet is." },
    { "type": "mcq", "q": "Can you tell me how much ___?", "options": ["this bag costs", "does this bag cost", "costs this bag"], "answer": 0, "explain": "*does* disappears and *cost* gets -s: **this bag costs**.", "explain_id": "does hilang, cost mendapat -s." },
    { "type": "mcq", "q": "I don't know ___ Rina is at home.", "options": ["if", "where", "that"], "answer": 0, "explain": "A yes/no question → **if** (or whether).", "explain_id": "Pertanyaan ya/tidak → if (apakah)." },
    { "type": "gap", "q": "'Where does Bayu live?' → Do you know where Bayu ___ (live)?", "answer": ["lives"], "explain": "No *does* → the verb gets **-s**: lives.", "explain_id": "Tanpa does, kata kerja mendapat -s." },
    { "type": "gap", "q": "'Why did the bus stop?' → I wonder why the bus ___ (stop).", "answer": ["stopped"], "explain": "No *did* → the verb is past: **stopped**.", "explain_id": "Tanpa did, kata kerja menjadi bentuk lampau." },
    { "type": "gap", "q": "'Is the café open?' → Do you know ___ the café is open?", "answer": ["if", "whether"], "explain": "Yes/no question → **if** or **whether**.", "explain_id": "if atau whether, dua-duanya benar." },
    { "type": "order", "words": ["you", "know", "do", "what", "time", "it", "is"], "answer": ["Do you know what time it is?"], "explain": "*Do you know* + what time + **it is**.", "explain_id": "Setelah *Do you know*, urutan biasa: it is." },
    { "type": "order", "words": ["tell", "me", "could", "you", "the", "where", "bank", "is"], "answer": ["Could you tell me where the bank is?"], "explain": "Polite question → **the bank is** at the end.", "explain_id": "Pertanyaan sopan → subjek + kata kerja di akhir." },
    { "type": "gap", "q": "'Where are you staying?' → Last week, a man at the airport asked me where I ___ staying.", "answer": ["was"], "explain": "Reported: **are → was**, statement order.", "explain_id": "Dilaporkan: are menjadi was." },
    { "type": "gap", "q": "'Can you cook?' → He asked ___ I could cook.", "answer": ["if", "whether"], "explain": "Reported yes/no question → **if / whether**.", "explain_id": "Pertanyaan ya/tidak yang dilaporkan → if / whether." },
    { "type": "fix", "q": "Do you know what does this word mean?", "answer": ["Do you know what this word means?"], "explain": "No *does*; *mean* gets -s: **what this word means**.", "explain_id": "Hapus does, tambahkan -s pada mean." },
    { "type": "fix", "q": "The teacher asked us why were we late.", "answer": ["The teacher asked us why we were late."], "explain": "Reported question → statement order: **why we were late**.", "explain_id": "Urutan biasa: why we were late." }
  ],
  "test": [
    { "type": "mcq", "q": "Excuse me, could you tell me where ___?", "options": ["is the lift", "the lift is", "does the lift", "the lift"], "answer": 1, "explain": "Statement order: **the lift is**." },
    { "type": "mcq", "q": "I wonder ___ yesterday.", "options": ["what did she buy", "what she bought", "what she buy", "what bought she"], "answer": 1, "explain": "*did* disappears → **what she bought**." },
    { "type": "mcq", "q": "'Have you finished?' → My boss asked ___.", "options": ["if I had finished", "had I finished", "if have I finished", "that I had finished"], "answer": 0, "explain": "Yes/no → **if** + statement order + past perfect." },
    { "type": "gap", "q": "'What time does the train arrive?' → Do you know what time the train ___ (arrive)?", "answer": ["arrives"], "explain": "No *does* → **arrives**." },
    { "type": "gap", "q": "'Who is that woman?' → I don't know who that woman ___.", "answer": ["is"], "explain": "Statement order: subject + **is**." },
    { "type": "gap", "q": "'Do you like spicy food?' → She wanted to know ___ I liked spicy food.", "answer": ["if", "whether"], "explain": "Reported yes/no → **if / whether**." },
    { "type": "order", "words": ["any", "idea", "do", "you", "have", "how", "it", "costs", "much"], "answer": ["Do you have any idea how much it costs?"], "explain": "*how much* + **it costs**." },
    { "type": "fix", "q": "He asked me where did I work.", "answer": ["He asked me where I worked."], "explain": "Reported → no did, statement order: **where I worked**." },
    { "type": "listen", "task": "type", "say": "Can you tell me how this machine works?", "explain": "*how this machine works*: subject + verb, with -s." },
    { "type": "listen", "task": "mcq", "say": "She asked if I could help her on Saturday.", "q": "What were her exact words?", "options": ["Can you help me on Saturday?", "Could I help you on Saturday?", "Did you help me on Saturday?"], "answer": 0, "explain": "Reported *if I could help her* = direct *Can you help me?*" }
  ],
  "summary": {
    "en": [
      "Question inside a longer sentence → **statement order**: *Do you know where **the station is**?*",
      "**do / does / did disappear**: *Do you know what time the film **starts**?*",
      "Yes/no question → **if / whether**: *I don't know **if** she's home.*",
      "Reported questions: same order + verb **one step back**: *She asked where I **was** going.*",
      "Polite phrases: Could you tell me…? Do you know…? Do you have any idea…?"
    ],
    "id": [
      "Pertanyaan di dalam kalimat lain → **urutan kalimat biasa** (subjek + kata kerja).",
      "do/does/did **hilang**; kata kerja kembali membawa -s atau bentuk lampau.",
      "Pertanyaan ya/tidak → pakai **if / whether** (= apakah).",
      "Melaporkan pertanyaan: urutan biasa + kata kerja **mundur ke masa lalu**.",
      "Cara sopan bertanya ke orang asing: *Could you tell me where… ?*"
    ]
  }
});
