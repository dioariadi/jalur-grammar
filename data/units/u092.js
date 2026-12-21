registerUnit({
  "id": "u092",
  "hook": "In Indonesian you say *orang **yang** tinggal di sebelah* and *motor **yang** rusak*. One word, **yang**, for people and things. English has to choose: *the man **who** lives next door*, but *the motorbike **that** broke down*.",
  "hook_id": "Bahasa Indonesia cukup memakai **yang** untuk orang maupun benda. Bahasa Inggris harus memilih: **who** untuk orang, **which/that** untuk benda. Bagian kalimat setelah *who/which/that* disebut **relative clause** (anak kalimat penjelas).",
  "explain": [
    {
      "heading": "who (or that) for people",
      "en": "A **clause** is part of a sentence with its own verb. A **relative clause** comes after a noun and tells us **which** person or thing we mean, or **what kind**. For **people**, use **who**. You can also use **that**. Never use *which* for people.",
      "form": "person + **who / that** + verb …",
      "visual": {
        "type": "table",
        "headers": ["Noun", "Relative clause", "It tells us…"],
        "rows": [
          ["the woman", "**who** runs the warung", "which woman"],
          ["people", "**who** talk during films", "what kind of people"],
          ["a doctor", "**who** speaks Japanese", "what kind of doctor"],
          ["anyone", "**who** wants a free ticket", "what kind of person"]
        ]
      },
      "examples": [
        { "en": "The woman who runs the warung is my aunt.", "note": "who … tells us which woman" },
        { "en": "I don't like people who talk during films." },
        { "en": "A pilot is someone who flies planes." },
        { "en": "The boy that won the race is only ten.", "note": "that is also fine for people (not *which*)" }
      ],
      "id": "**Relative clause** adalah bagian kalimat yang menjelaskan kata benda di depannya: orang **yang mana** atau orang **seperti apa**. Untuk **orang**, pakai **who** (atau **that**). Jangan pakai *which* untuk orang: *the woman which…* salah."
    },
    {
      "heading": "that or which for things",
      "en": "For **things** (and animals), use **that** or **which**, never *who*. In everyday English, **that** is more usual.",
      "form": "thing + **that / which** + verb …",
      "visual": {
        "type": "compare",
        "left": { "title": "people → who / that", "items": ["the man **who** fixed my bike", "a friend **that** lives in Bali", "students **who** study hard"] },
        "right": { "title": "things → that / which", "items": ["the motorbike **that** broke down", "a shop **which** sells batik", "films **that** have sad endings"] },
        "caption": "Indonesian: *yang* for both. English: choose by person or thing."
      },
      "examples": [
        { "en": "The motorbike that broke down is working again." },
        { "en": "Bayu works for a company which makes furniture.", "note": "or *a company that makes…*" },
        { "en": "I don't like films that have sad endings." }
      ],
      "id": "Untuk **benda** (dan hewan), pakai **that** atau **which**, bukan *who*. Dalam percakapan, **that** lebih sering dipakai. Ingat: *yang* dalam bahasa Indonesia bisa jadi *who*, *which*, atau *that*, tergantung kata bendanya."
    },
    {
      "heading": "Don't add he / she / it / they",
      "en": "In the relative clause, **who / that / which** already stands for the noun. So don't add *he, she, it* or *they*. Two sentences become one.",
      "form": "the keys **that were** on the table (not *the keys they were*)",
      "visual": {
        "type": "table",
        "headers": ["Two sentences", "One sentence"],
        "rows": [
          ["I met a woman. **She** is a chef.", "I met a woman **who** is a chef."],
          ["Where are the keys? **They** were on the table.", "Where are the keys **that** were on the table?"],
          ["I bought a fan. **It** has a remote.", "I bought a fan **that** has a remote."]
        ],
        "caption": "who / that / which replaces she / they / it."
      },
      "examples": [
        { "en": "I met a woman who is a chef.", "note": "not *who she is a chef*" },
        { "en": "Where are the keys that were on the table?", "note": "not *the keys they were*" },
        { "en": "The bus that goes to Kota is full." }
      ],
      "id": "*who/that/which* sudah menggantikan kata bendanya, jadi **jangan tambah** *he, she, it, they*. *I met a woman who **she** is a chef* salah. Cukup *I met a woman who is a chef*."
    },
    {
      "heading": "what = the thing(s) that",
      "en": "**what** means *the thing that* or *the things that*. It has **no noun before it**. If there is a noun or a word like *everything* before it, use **that**, not *what*.",
      "form": "**What** happened … (= the thing that happened) · Everything **that** happened … (not *everything what*)",
      "visual": {
        "type": "compare",
        "left": { "title": "no noun before → what", "items": ["**What** he said was true.", "**What** I need is a holiday."] },
        "right": { "title": "noun / everything before → that", "items": ["Everything **that** he said was true.", "The phone **that** broke was new. (not *the phone what*)"] }
      },
      "examples": [
        { "en": "What happened was an accident.", "note": "= the thing that happened" },
        { "en": "Everything that happened was an accident.", "note": "not *everything what*" },
        { "en": "The machine that broke down is new.", "note": "not *the machine what*" }
      ],
      "id": "**what** = *hal yang / apa yang*. Dipakai kalau **tidak ada kata benda di depannya**: *What I need is a holiday* (yang kubutuhkan adalah liburan). Kalau ada kata benda atau *everything* di depannya, pakai **that**: *Everything that he said…*, bukan *everything what*."
    }
  ],
  "when": {
    "uses": [
      { "en": "You want to say **which person** you mean → who / that.", "example": "The girl who sits next to me is from Ambon.", "id": "Menjelaskan orang **yang mana** → *who / that*." },
      { "en": "You want to say **what kind of person** → who / that.", "example": "We need someone who can drive.", "id": "Menjelaskan orang **seperti apa** → *who / that*." },
      { "en": "You want to say **which thing** or **what kind of thing** → that / which.", "example": "I want a phone that takes good photos.", "id": "Menjelaskan **benda** yang mana / seperti apa → *that / which*." },
      { "en": "You mean **the thing(s) that**, with no noun before → what.", "example": "What you said made me happy.", "id": "Maksudnya **hal yang**, tanpa kata benda di depannya → *what*." }
    ],
    "signals": ["the person / someone / anyone + who", "the thing / something + that", "everything / all + that", "no noun → what"],
    "pairs": [
      { "a": "the man who repairs phones", "b": "the shop that repairs phones", "diff": "Person → **who**. Thing (a shop) → **that / which**.", "diff_id": "Orang → *who*. Benda → *that / which*." },
      { "a": "I met a man who works at the airport.", "b": "I met a man who he works at the airport.", "diff": "Right is **wrong**. *who* already means *he*.", "diff_id": "Kanan salah. *who* sudah menggantikan *he*." },
      { "a": "What she cooked was delicious.", "b": "Everything that she cooked was delicious.", "diff": "No noun before → **what**. After *everything* → **that**.", "diff_id": "Tanpa kata benda → *what*. Setelah *everything* → *that*." }
    ]
  },
  "sim": {
    "title": "Simulation: who, which, that or what?",
    "intro": "Pick what you are describing and a word. See if it works.",
    "controls": [
      { "name": "noun", "label": "Before the clause there is…", "options": [
        { "value": "person", "label": "a person (the woman)" },
        { "value": "thing", "label": "a thing (the phone)" },
        { "value": "none", "label": "no noun (the thing that…)" }
      ] },
      { "name": "word", "label": "Word", "options": [
        { "value": "who", "label": "who" },
        { "value": "which", "label": "which" },
        { "value": "that", "label": "that" },
        { "value": "what", "label": "what" }
      ] }
    ],
    "results": {
      "person|who": { "en": "✔ The woman **who** sells jamu comes every morning.", "note": "person → who (best choice)", "id": "Perempuan yang menjual jamu datang setiap pagi." },
      "person|which": { "en": "✘ *The woman which sells jamu…* → use **who**.", "note": "which is only for things", "id": "*which* hanya untuk benda." },
      "person|that": { "en": "✔ The woman **that** sells jamu comes every morning.", "note": "that is also fine for people", "id": "*that* juga boleh untuk orang." },
      "person|what": { "en": "✘ *The woman what sells jamu…* → use **who**.", "note": "what never comes after a noun", "id": "*what* tidak dipakai setelah kata benda." },
      "thing|who": { "en": "✘ *The phone who fell…* → use **that** or **which**.", "note": "who is only for people", "id": "*who* hanya untuk orang." },
      "thing|which": { "en": "✔ The phone **which** fell in the pool still works.", "note": "thing → which", "id": "Ponsel yang jatuh ke kolam masih bisa dipakai." },
      "thing|that": { "en": "✔ The phone **that** fell in the pool still works.", "note": "thing → that (most usual)", "id": "Ponsel yang jatuh ke kolam masih bisa dipakai." },
      "thing|what": { "en": "✘ *The phone what fell…* → use **that** or **which**.", "note": "what never comes after a noun", "id": "*what* tidak dipakai setelah kata benda." },
      "none|who": { "en": "✘ *Who happened was strange.* → **What** happened was strange.", "note": "no noun, a thing → what", "id": "Tanpa kata benda → *What happened…*" },
      "none|which": { "en": "✘ *Which happened was strange.* → **What** happened was strange.", "note": "no noun → what", "id": "Tanpa kata benda → *what*." },
      "none|that": { "en": "✘ *That happened was strange.* → **What** happened… or **Everything that** happened…", "note": "that needs a noun or everything before it", "id": "*that* butuh kata benda atau *everything* di depannya." },
      "none|what": { "en": "✔ **What** happened was strange.", "note": "what = the thing that", "id": "Yang terjadi itu aneh." }
    }
  },
  "mistakes": [
    { "wrong": "The man which lives next door is a doctor.", "right": "The man **who** lives next door is a doctor.", "why": "For people, use **who** (or that), not *which*.", "why_id": "Untuk orang pakai *who*, bukan *which*. *yang* tidak selalu = *which*." },
    { "wrong": "I read a book who has 900 pages.", "right": "I read a book **that** has 900 pages.", "why": "For things, use **that / which**, never *who*.", "why_id": "Untuk benda pakai *that / which*, jangan *who*." },
    { "wrong": "I know a girl who she speaks four languages.", "right": "I know a girl **who speaks** four languages.", "why": "Don't add *she*. *who* already stands for the girl.", "why_id": "Jangan tambah *she*. *who* sudah menggantikan *a girl*." },
    { "wrong": "Everything what he told me was a lie.", "right": "Everything **that** he told me was a lie.", "why": "After *everything*, use **that**, not *what*.", "why_id": "Setelah *everything*, pakai *that*." },
    { "wrong": "The laptop what I bought is very fast.", "right": "The laptop **that** I bought is very fast.", "why": "*what* never comes after a noun.", "why_id": "*what* tidak pernah dipakai setelah kata benda." }
  ],
  "vocab": [
    { "word": "relative clause", "meaning": "anak kalimat penjelas (dengan who/which/that)", "example": "*who lives here* is a relative clause." },
    { "word": "architect", "meaning": "arsitek", "example": "An architect is someone who designs buildings." },
    { "word": "customer", "meaning": "pelanggan", "example": "Customers who pay in cash get a discount." },
    { "word": "burglar", "meaning": "pencuri (yang masuk rumah)", "example": "A burglar is someone who breaks into houses." },
    { "word": "liar", "meaning": "pembohong", "example": "A liar is a person who doesn't tell the truth." },
    { "word": "tenant", "meaning": "penyewa", "example": "The tenant who lives upstairs is very quiet." },
    { "word": "complain", "meaning": "mengeluh", "example": "I don't like people who complain all the time." },
    { "word": "break down", "meaning": "mogok, rusak (mesin)", "example": "The car that broke down is in the garage." }
  ],
  "listening": [
    { "task": "type", "say": "The man who called you is here." },
    { "task": "type", "say": "I want a bag that has pockets." },
    { "task": "mcq", "say": "A dentist is someone who looks after your teeth.", "q": "Which word joins the two parts?", "options": ["which", "who", "what"], "answer": 1, "explain": "*someone* is a person → **who**." },
    { "task": "mcq", "say": "What I need now is a cold drink.", "q": "What does 'What I need' mean?", "options": ["The thing that I need", "Which drink do I need?", "Why I need it"], "answer": 0, "explain": "*what* = the thing that." },
    { "task": "mcq", "say": "The bus that goes to the airport leaves at nine.", "q": "Which bus leaves at nine?", "options": ["Every bus", "The airport bus", "The bus from the airport"], "answer": 1, "explain": "*that goes to the airport* tells us which bus." }
  ],
  "practice": [
    { "type": "mcq", "q": "A teacher is a person ___ helps students learn.", "options": ["which", "who", "what"], "answer": 1, "explain": "Person → **who**.", "explain_id": "Orang → *who*." },
    { "type": "mcq", "q": "I bought a fan ___ is very quiet.", "options": ["who", "that", "what"], "answer": 1, "explain": "Thing → **that** (or which).", "explain_id": "Benda → *that / which*." },
    { "type": "mcq", "q": "___ you told me is a secret.", "options": ["That", "What", "Which"], "answer": 1, "explain": "No noun before → **What** (= the thing that).", "explain_id": "Tanpa kata benda → *What*." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["The keys they were on the table are gone.", "The keys that were on the table are gone.", "The keys what were on the table are gone."], "answer": 1, "explain": "**that were** (no *they*, no *what*).", "explain_id": "*that were*, tanpa *they*." },
    { "type": "gap", "q": "A chef is someone ___ cooks in a restaurant.", "answer": ["who", "that"], "explain": "Person → **who / that**.", "explain_id": "Orang → *who / that*." },
    { "type": "gap", "q": "I don't eat food ___ is too sweet.", "answer": ["that", "which"], "explain": "Thing → **that / which**.", "explain_id": "Benda → *that / which*." },
    { "type": "gap", "q": "Everything ___ she cooked was delicious.", "answer": ["that"], "explain": "After *everything* → **that**.", "explain_id": "Setelah *everything* → *that*." },
    { "type": "gap", "q": "The girl ___ won the singing contest is from Manado.", "answer": ["who", "that"], "explain": "Person → **who / that**.", "explain_id": "Orang → *who / that*." },
    { "type": "order", "words": ["someone", "who", "designs", "is", "buildings", "an", "architect"], "answer": ["An architect is someone who designs buildings."], "explain": "someone **who** + verb.", "explain_id": "*someone who* + kata kerja." },
    { "type": "order", "words": ["that", "the", "broke", "machine", "down", "works", "now"], "answer": ["The machine that broke down works now."], "explain": "thing + **that** + verb.", "explain_id": "benda + *that* + kata kerja." },
    { "type": "fix", "q": "I have a friend which lives in Japan.", "answer": ["I have a friend who lives in Japan.", "I have a friend that lives in Japan."], "explain": "Person → **who / that**.", "explain_id": "Orang → *who / that*." },
    { "type": "fix", "q": "The shop who sells cheap phones is closed.", "answer": ["The shop that sells cheap phones is closed.", "The shop which sells cheap phones is closed."], "explain": "Thing → **that / which**.", "explain_id": "Benda → *that / which*." },
    { "type": "fix", "q": "I met a man who he plays in a band.", "answer": ["I met a man who plays in a band.", "I met a man that plays in a band."], "explain": "Remove *he*.", "explain_id": "Hapus *he*." }
  ],
  "test": [
    { "type": "mcq", "q": "A nurse is someone ___ looks after sick people.", "options": ["which", "who", "what", "whose"], "answer": 1, "explain": "Person → **who**." },
    { "type": "mcq", "q": "This is the road ___ goes to the beach.", "options": ["who", "what", "that", "it"], "answer": 2, "explain": "Thing → **that**." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["What he said was funny.", "That he said was funny.", "Which he said was funny.", "Who he said was funny."], "answer": 0, "explain": "No noun before → **What**." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["Everything what you need is in the box.", "Everything that you need is in the box.", "Everything who you need is in the box.", "Everything it you need is in the box."], "answer": 1, "explain": "After *everything* → **that**." },
    { "type": "gap", "q": "I need a charger ___ works with this phone.", "answer": ["that", "which"], "explain": "Thing → **that / which**." },
    { "type": "gap", "q": "Do you know anyone ___ can fix a laptop?", "answer": ["who", "that"], "explain": "Person → **who / that**." },
    { "type": "order", "words": ["people", "who", "I", "like", "smile", "a", "lot"], "answer": ["I like people who smile a lot."], "explain": "people **who** + verb." },
    { "type": "fix", "q": "I found the wallet it was under the sofa.", "answer": ["I found the wallet that was under the sofa.", "I found the wallet which was under the sofa."], "explain": "Use **that / which**, not *it*." },
    { "type": "fix", "q": "The woman which called you is my boss.", "answer": ["The woman who called you is my boss.", "The woman that called you is my boss."], "explain": "Person → **who / that**." },
    { "type": "listen", "task": "type", "say": "What you need is some sleep.", "explain": "*What* = the thing that." }
  ],
  "summary": {
    "en": [
      "A **relative clause** tells us which person or thing (or what kind).",
      "People → **who** (or that). Never *which* for people.",
      "Things → **that** or **which** (that is more usual). Never *who* for things.",
      "Don't add he / she / it / they: *the keys **that were** there*, not *the keys they were*.",
      "**what** = the thing(s) that, with no noun before. After a noun or *everything* → **that**."
    ],
    "id": [
      "*yang* dalam bahasa Indonesia → *who* (orang) atau *that / which* (benda).",
      "Orang → *who / that*. Jangan *which*.",
      "Benda → *that / which*. Jangan *who*.",
      "Jangan tambah *he/she/it/they* setelah *who/that/which*.",
      "*what* = hal yang (tanpa kata benda di depannya). *everything what* salah → *everything that*."
    ]
  }
});
