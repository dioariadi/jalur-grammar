registerUnit({
  "id": "u049",
  "hook": "It is your first day at a new office. You want to know your new colleague: *Where **do** you live? How long **have** you worked here? Who **told** you about this job?* In English, a question has its own word order.",
  "hook_id": "Hari pertama di kantor baru. Kamu ingin kenal rekan kerjamu. Dalam bahasa Indonesia, kita bisa bertanya hanya dengan nada: *Kamu tinggal di mana?* Bahasa Inggris tidak bisa begitu. Pertanyaan punya **urutan kata sendiri**: *Where **do** you live?*",
  "explain": [
    {
      "heading": "The first verb goes before the subject",
      "en": "A sentence has a **subject** (the person or thing doing the action) and a verb. In a question, the **first verb** (the auxiliary: be, have, will, can…) moves to the front, **before** the subject.",
      "form": "(question word) + **auxiliary** + subject + main verb … ?",
      "visual": {
        "type": "table",
        "headers": ["Statement", "Question"],
        "rows": [
          ["Bayu **will** be here tomorrow.", "**Will** Bayu be here tomorrow?"],
          ["You **have** finished the report.", "**Have** you finished the report?"],
          ["The bridge **was** built in 1998.", "When **was** the bridge built?"],
          ["She **is** working today.", "**Is** she working today?"]
        ],
        "caption": "Only the first verb jumps over the subject. The rest stays in place."
      },
      "examples": [
        { "en": "Can your brother drive?", "note": "can + subject + drive" },
        { "en": "Where are you going?", "note": "question word + are + you + going" },
        { "en": "Has the bus left yet?" }
      ],
      "id": "Dalam pertanyaan, kata kerja **pertama** (kata kerja bantu: is, are, have, will, can…) pindah ke **depan subjek**. *She is working* → **Is she working?** Kita tidak bilang *Is working she?* — hanya kata kerja pertama yang pindah."
    },
    {
      "heading": "No auxiliary? Add do / does / did",
      "en": "The present simple and past simple have **no auxiliary**. So we add **do / does** (present) or **did** (past). After do/does/did, the main verb goes back to its **base form** (no -s, no -ed).",
      "form": "(question word) + **do / does / did** + subject + **base verb** … ?",
      "visual": {
        "type": "table",
        "headers": ["Statement", "Question"],
        "rows": [
          ["You **live** near here.", "**Do** you **live** near here?"],
          ["The class **starts** at eight.", "What time **does** the class **start**?"],
          ["Rina **sold** her motorbike.", "**Did** Rina **sell** her motorbike?"],
          ["The train **stopped**.", "Why **did** the train **stop**?"]
        ],
        "caption": "does/did carry the -s or the past. The main verb becomes plain."
      },
      "examples": [
        { "en": "Do you like durian?" },
        { "en": "Where does your sister work?", "note": "not *works*" },
        { "en": "What did you eat for breakfast?", "note": "not *ate*" }
      ],
      "id": "Kalau kalimatnya tidak punya kata kerja bantu (present simple dan past simple), kita **tambahkan do/does/did**. Setelah itu kata kerja utama kembali ke **bentuk dasar**: *Does she **work**?* (bukan *works*), *Did you **eat**?* (bukan *ate*). Tanda -s atau bentuk lampau sudah 'dibawa' oleh does/did."
    },
    {
      "heading": "Who / what as the subject: no do",
      "en": "Sometimes **who**, **what** or **which** is the subject: it is the person or thing that **does** the action. Then we do **not** use do/does/did. The word order stays like a normal sentence.",
      "visual": {
        "type": "compare",
        "left": { "title": "who = subject (no do)", "items": ["*Somebody* called Rina.", "→ **Who called** Rina?", "*Something* happened.", "→ **What happened**?"] },
        "right": { "title": "who = object (use do / did)", "items": ["Rina called *somebody*.", "→ **Who did** Rina **call**?", "You saw *something*.", "→ **What did** you **see**?"] },
        "caption": "Left: we want to know who did the action. Right: we want to know who received it."
      },
      "examples": [
        { "en": "Who wants more rice?", "note": "not *Who does want*" },
        { "en": "Which bus goes to Blok M?", "note": "not *Which bus does go*" },
        { "en": "How many people came to the meeting?", "note": "not *did come*" }
      ],
      "id": "Kalau **who/what/which** adalah **pelaku** (subjek), jangan pakai do/does/did. *Siapa yang menelepon Rina?* = **Who called Rina?** Tapi kalau kita bertanya tentang **orang yang dikenai** tindakan, pakai did: *Rina menelepon siapa?* = **Who did Rina call?** Perhatikan: dalam bahasa Indonesia, versi pelaku biasanya memakai kata *yang* (*siapa **yang** ...*)."
    },
    {
      "heading": "The preposition goes at the end",
      "en": "In questions with who, what, which or where, a **preposition** (from, for, with, to, about…) usually goes at the **end**. In very formal English you can put the preposition first and use **whom**.",
      "form": "Who are you waiting **for**?  |  Formal: **To whom** should I send this?",
      "examples": [
        { "en": "Where are you from?" },
        { "en": "Who did you go to the cinema with?" },
        { "en": "What are you talking about?" },
        { "en": "To whom should I address the complaint?", "note": "formal, for letters and official writing" }
      ],
      "id": "Dalam pertanyaan dengan who/what/which/where, kata depan (from, for, with, about) biasanya ditaruh di **akhir**: *Kamu dari mana?* = **Where are you from?** Bahasa Indonesia menaruh *dari* di depan, bahasa Inggris di belakang. Bentuk **To whom…?** ada, tapi sangat formal (surat resmi)."
    },
    {
      "heading": "Negative questions: isn't it? didn't you?",
      "en": "A **negative question** (auxiliary + n't) shows **surprise**, or shows that you **expect the listener to agree**. We also use *Why don't we…?* for suggestions. Careful with the answer: **Yes** means the positive idea, **No** means the negative idea.",
      "form": "**Isn't** / **Didn't** / **Haven't** + subject + … ?",
      "visual": {
        "type": "table",
        "headers": ["Question", "Answer", "Meaning"],
        "rows": [
          ["Don't you want to come?", "**Yes.**", "Yes, I **want** to come."],
          ["Don't you want to come?", "**No.**", "No, I **don't** want to come."]
        ],
        "caption": "In English, yes/no follows the fact, not the question."
      },
      "examples": [
        { "en": "Didn't you hear the alarm? It rang for five minutes!", "note": "surprise" },
        { "en": "Haven't we met before?", "note": "you expect *yes*" },
        { "en": "Why don't we take an ojek?", "note": "suggestion" },
        { "en": "Why wasn't Dani at the meeting?", "note": "not *Why Dani wasn't*" }
      ],
      "id": "Pertanyaan negatif (*Isn't…? Didn't…?*) dipakai untuk **kaget** atau saat kita **yakin** lawan bicara setuju. Hati-hati menjawab! Dalam bahasa Indonesia, *Kamu tidak mau ikut?* — *Iya* artinya 'iya, tidak mau'. Dalam bahasa Inggris kebalikannya: **Yes** = aku mau ikut, **No** = aku tidak mau ikut. Yes/no mengikuti **fakta**, bukan pertanyaannya."
    }
  ],
  "when": {
    "uses": [
      { "en": "You ask a **yes/no question** or a **wh- question** (where, when, why…). Put the auxiliary before the subject, or add do/does/did.", "example": "When does the shop open?", "id": "Untuk semua pertanyaan biasa: kata kerja bantu di depan subjek, atau tambahkan do/does/did." },
      { "en": "You want to know **who did** the action (who/what is the subject). No do/does/did.", "example": "Who ate my cake?", "id": "Kamu ingin tahu **siapa pelakunya**. Tanpa do/does/did." },
      { "en": "You want to know **who or what received** the action (who/what is the object). Use do/does/did.", "example": "Who did you invite?", "id": "Kamu ingin tahu **siapa/apa yang dikenai** tindakan. Pakai do/does/did." },
      { "en": "You are **surprised**, or you **expect** the answer yes.", "example": "Isn't this your bag?", "id": "Kamu **kaget**, atau kamu yakin jawabannya *ya*: pakai pertanyaan negatif." },
      { "en": "You **suggest** something.", "example": "Why don't we leave early?", "id": "Untuk **mengusulkan** sesuatu: *Why don't we…?* = Bagaimana kalau kita…?" }
    ],
    "signals": ["who", "what", "which", "where", "when", "why", "how", "how many", "how long", "Why don't we…?"],
    "pairs": [
      { "a": "Who called you?", "b": "Who did you call?", "diff": "Left: somebody called **you**; you ask who. Right: **you** called somebody; you ask who.", "diff_id": "Kiri: siapa yang meneleponmu? Kanan: kamu menelepon siapa?" },
      { "a": "What happened?", "b": "What did you do?", "diff": "Left: *what* is the subject → no did. Right: *you* is the subject → did.", "diff_id": "Kiri: *what* adalah pelaku, jadi tanpa did. Kanan: pelakunya *you*, jadi pakai did." },
      { "a": "Is it hot outside?", "b": "Isn't it hot outside?", "diff": "Left: a real question, you don't know. Right: you think it is hot and expect *yes*.", "diff_id": "Kiri: pertanyaan biasa, kamu tidak tahu. Kanan: kamu yakin panas dan mengharapkan jawaban *ya*." }
    ]
  },
  "sim": {
    "title": "Simulation: subject or object question?",
    "intro": "Story: *Rina called Bayu.* Pick what you want to know and the time. Watch the question change.",
    "controls": [
      { "name": "ask", "label": "What do you want to know?", "options": [ { "value": "subj", "label": "Who made the call?" }, { "value": "obj", "label": "Who got the call?" }, { "value": "yesno", "label": "Yes or no?" } ] },
      { "name": "time", "label": "When?", "options": [ { "value": "past", "label": "Yesterday" }, { "value": "habit", "label": "Every day" } ] }
    ],
    "results": {
      "subj|past": { "en": "**Who called** Bayu?", "note": "who = subject → no did. Answer: Rina.", "id": "Siapa yang menelepon Bayu? (Rina)" },
      "subj|habit": { "en": "**Who calls** Bayu every day?", "note": "who = subject → no does, verb keeps -s", "id": "Siapa yang menelepon Bayu setiap hari?" },
      "obj|past": { "en": "**Who did** Rina **call**?", "note": "who = object → did + base verb. Answer: Bayu.", "id": "Rina menelepon siapa? (Bayu)" },
      "obj|habit": { "en": "**Who does** Rina **call** every day?", "note": "who = object → does + base verb", "id": "Rina menelepon siapa setiap hari?" },
      "yesno|past": { "en": "**Did** Rina **call** Bayu?", "note": "No question word → did + subject + base verb", "id": "Apakah Rina menelepon Bayu?" },
      "yesno|habit": { "en": "**Does** Rina **call** Bayu every day?", "note": "Present simple → does + subject + base verb", "id": "Apakah Rina menelepon Bayu setiap hari?" }
    }
  },
  "mistakes": [
    { "wrong": "Who did break the glass?", "right": "Who **broke** the glass?", "why": "*Who* is the subject (the person who broke it), so no did.", "why_id": "*Who* di sini pelaku. Untuk pelaku, jangan pakai did." },
    { "wrong": "What did happen at the party?", "right": "What **happened** at the party?", "why": "*What* is the subject of *happen*. No did.", "why_id": "*What* adalah subjeknya, jadi langsung *happened*." },
    { "wrong": "You live where?", "right": "Where **do you live**?", "why": "English questions need question order: question word + do + subject + verb.", "why_id": "Bahasa Indonesia boleh *Kamu tinggal di mana?*, tapi bahasa Inggris wajib memakai urutan pertanyaan." },
    { "wrong": "Does she works here?", "right": "Does she **work** here?", "why": "After does/did, use the base verb. The -s is already in *does*.", "why_id": "Setelah does, kata kerja kembali ke bentuk dasar. Tanda -s sudah ada di *does*." },
    { "wrong": "'Didn't you go?' 'Yes.' (meaning: I didn't go)", "right": "'Didn't you go?' '**No**, I didn't.'", "why": "In English, *No* matches a negative fact.", "why_id": "Orang Indonesia sering menjawab *Yes* artinya 'iya, tidak pergi'. Dalam bahasa Inggris harus **No**." }
  ],
  "vocab": [
    { "word": "colleague", "meaning": "rekan kerja", "example": "Who is your new colleague?" },
    { "word": "belong to", "meaning": "milik (seseorang)", "example": "Who does this umbrella belong to?" },
    { "word": "invent", "meaning": "menciptakan (penemuan)", "example": "Who invented the telephone?" },
    { "word": "happen", "meaning": "terjadi", "example": "What happened to your phone?" },
    { "word": "apply for", "meaning": "melamar (pekerjaan)", "example": "Which job did you apply for?" },
    { "word": "wallet", "meaning": "dompet", "example": "Where did you find my wallet?" },
    { "word": "bill", "meaning": "tagihan", "example": "Who paid the electricity bill?" },
    { "word": "remind", "meaning": "mengingatkan", "example": "Who reminded you about the meeting?" }
  ],
  "listening": [
    { "task": "type", "say": "Where did you buy that jacket?" },
    { "task": "type", "say": "Who wants something to drink?" },
    { "task": "mcq", "say": "Who did Dani meet at the airport?", "q": "What does the speaker want to know?", "options": ["The person Dani met", "The person who met Dani", "Why Dani went to the airport"], "answer": 0, "explain": "*Who did Dani meet* → Dani met somebody. Who?" },
    { "task": "mcq", "say": "Didn't you get my message? I sent it this morning.", "q": "How does the speaker feel?", "options": ["Surprised", "Happy", "Bored"], "answer": 0, "explain": "A negative question often shows surprise." },
    { "task": "mcq", "say": "Why don't we eat at the warung tonight?", "q": "What is the speaker doing?", "options": ["Making a suggestion", "Asking why we can't eat", "Complaining about the warung"], "answer": 0, "explain": "*Why don't we…?* = a suggestion." }
  ],
  "practice": [
    { "type": "mcq", "q": "___ your brother live in Medan?", "options": ["Does", "Do", "Is"], "answer": 0, "explain": "Present simple, *your brother* = he → **Does**.", "explain_id": "Present simple dengan subjek *he* → Does." },
    { "type": "mcq", "q": "Where ___ you yesterday?", "options": ["did", "were", "was"], "answer": 1, "explain": "The verb is *be* (you were). *be* moves to the front: **Where were you?**", "explain_id": "Kata kerjanya *be*. Untuk *be*, tidak perlu did: Where were you?" },
    { "type": "gap", "q": "What time ___ the shop close on Sunday?", "answer": ["does"], "explain": "Present simple, *the shop* = it → **does** + close.", "explain_id": "Subjek *the shop* (it) → does." },
    { "type": "gap", "q": "How long ___ you lived in Surabaya?", "answer": ["have"], "explain": "Present perfect: **have** + you + lived.", "explain_id": "Present perfect: have + you + lived." },
    { "type": "mcq", "q": "Somebody took my pen. — ___ your pen?", "options": ["Who did take", "Who took", "Who did took"], "answer": 1, "explain": "*Who* is the subject (the taker) → **Who took**.", "explain_id": "Kita tanya pelakunya → tanpa did: Who took." },
    { "type": "mcq", "q": "Rina invited somebody. — Who ___?", "options": ["invited Rina", "did Rina invite", "Rina invited"], "answer": 1, "explain": "We ask about the person Rina invited (the object) → **did Rina invite**.", "explain_id": "Kita tanya orang yang diundang → pakai did." },
    { "type": "order", "words": ["did", "where", "go", "you", "last", "weekend"], "answer": ["Where did you go last weekend?"], "explain": "Question word + **did** + subject + base verb.", "explain_id": "Kata tanya + did + subjek + kata kerja dasar." },
    { "type": "order", "words": ["are", "who", "waiting", "you", "for"], "answer": ["Who are you waiting for?"], "explain": "The preposition *for* goes at the **end**.", "explain_id": "Kata depan *for* di akhir kalimat." },
    { "type": "gap", "q": "Something fell off the table. What ___ (fall)?", "answer": ["fell"], "explain": "*What* is the subject → no did: **What fell?**", "explain_id": "*What* adalah pelaku → langsung *fell*, tanpa did." },
    { "type": "fix", "q": "Why you didn't come to class?", "answer": ["Why didn't you come to class?", "Why did you not come to class?"], "explain": "Negative question: **Why didn't** + subject + verb.", "explain_id": "Urutannya: Why + didn't + you + come." },
    { "type": "fix", "q": "Where your parents are from?", "answer": ["Where are your parents from?", "Where do your parents come from?"], "explain": "*are* goes before the subject: **Where are your parents from?**", "explain_id": "*are* harus di depan subjek." },
    { "type": "mcq", "q": "'Don't you like coffee?' 'Yes.' What does the answer mean?", "options": ["I like coffee.", "I don't like coffee."], "answer": 0, "explain": "**Yes** = the positive fact: I like coffee.", "explain_id": "Dalam bahasa Inggris, *Yes* = aku suka kopi. Beda dengan kebiasaan bahasa Indonesia." }
  ],
  "test": [
    { "type": "mcq", "q": "___ Bayu working at the moment?", "options": ["Does", "Is", "Do", "Has"], "answer": 1, "explain": "Present continuous: **Is** + Bayu + working." },
    { "type": "mcq", "q": "Which train ___ to Yogyakarta?", "options": ["does go", "goes", "go", "is go"], "answer": 1, "explain": "*Which train* is the subject → no does: **goes**." },
    { "type": "gap", "q": "What ___ you say to him yesterday?", "answer": ["did"], "explain": "Past simple question → **did** + you + say." },
    { "type": "gap", "q": "Somebody broke the window. Who ___ (break) it?", "answer": ["broke"], "explain": "*Who* is the subject → **broke**, no did." },
    { "type": "gap", "q": "Who does this phone belong ___?", "answer": ["to"], "explain": "*belong to* → the preposition goes at the end." },
    { "type": "order", "words": ["does", "what", "mean", "word", "this"], "answer": ["What does this word mean?"], "explain": "Question word + **does** + subject + base verb." },
    { "type": "order", "words": ["many", "came", "people", "how", "to", "party", "the"], "answer": ["How many people came to the party?"], "explain": "*How many people* is the subject → **came**, no did." },
    { "type": "fix", "q": "What did happen to your car?", "answer": ["What happened to your car?"], "explain": "*What* is the subject → **What happened**." },
    { "type": "listen", "task": "mcq", "say": "Isn't that Dani over there?", "q": "What does the speaker think?", "options": ["It is probably Dani.", "It is not Dani.", "Dani is late."], "answer": 0, "explain": "A negative question here expects *yes*: the speaker thinks it is Dani." },
    { "type": "listen", "task": "type", "say": "What are you looking at?", "explain": "The preposition *at* goes at the end." }
  ],
  "summary": {
    "en": [
      "Question order: **auxiliary + subject + verb** (Is she working? Have you eaten?).",
      "No auxiliary? Add **do / does / did** + base verb (Does she work? Did you eat?).",
      "Who/what is the **subject** → no do: *Who called you? What happened?*",
      "Prepositions go at the **end**: *Where are you from? Who are you waiting for?*",
      "Negative questions show **surprise** or expect **yes**. *Yes* = the positive fact."
    ],
    "id": [
      "Urutan pertanyaan: **kata kerja bantu + subjek + kata kerja**.",
      "Tidak ada kata kerja bantu? Tambah **do/does/did** + kata kerja dasar.",
      "Tanya **pelaku** → tanpa do: *Who called you?* Tanya **yang dikenai** → pakai did: *Who did you call?*",
      "Kata depan di **akhir**: *Where are you from?*",
      "Jawaban untuk pertanyaan negatif: **Yes** = positif, **No** = negatif (beda dengan bahasa Indonesia)."
    ]
  }
});
