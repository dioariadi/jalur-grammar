registerUnit({
  "id": "u003",
  "hook": "Your friend Bayu is a chef. Today is Sunday and he is at home. Is he cooking? No, he **is sleeping**. But he still **cooks** for a living. One sentence is about now. The other is about his life in general.",
  "hook_id": "Bayu seorang koki. Hari ini Minggu, dia di rumah dan **sedang tidur** (*he is sleeping*). Tapi pekerjaannya tetap memasak (*he cooks*). Satu kalimat tentang sekarang, satu lagi tentang hidupnya secara umum.",
  "explain": [
    {
      "heading": "Now (I am doing) or in general (I do)?",
      "en": "Use the **present continuous** (am/is/are + -ing) for something happening **now** or around now. It started and it is not finished. Use the **present simple** for things **in general**: facts and things that happen again and again.",
      "visual": {
        "type": "compare",
        "left": { "title": "Present continuous: now", "items": ["The kettle is boiling.", "She's talking on the phone.", "Look! It's raining.", "I'm reading a good book this week."] },
        "right": { "title": "Present simple: in general", "items": ["Water boils at 100 degrees.", "She talks on the phone a lot.", "It rains a lot in January.", "I read every night before bed."] },
        "caption": "Same verbs, different time. Ask: now, or in general?"
      },
      "examples": [
        { "en": "Rina is a teacher, but now she's having lunch.", "note": "job in general / action now" },
        { "en": "What are you doing? I'm writing a message.", "note": "about this moment" },
        { "en": "What do you do? I'm a nurse.", "note": "about your job" }
      ],
      "id": "Pertanyaan kuncinya: **sekarang** atau **secara umum**? Sekarang / sedang berlangsung → **am/is/are + -ing**. Secara umum / berulang / fakta → **present simple**. Dalam bahasa Indonesia kata kerjanya sama saja (*masak*), dan kita tambah *sedang* kalau perlu. Dalam bahasa Inggris bentuknya harus berbeda."
    },
    {
      "heading": "Temporary or permanent?",
      "en": "Use the continuous for a **temporary** situation: it is true for a short time only. Use the simple for a **permanent** situation: it is true for a long time, or it is your normal life.",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "span", "from": -3, "to": 3, "label": "I live in Medan (permanent)" },
          { "kind": "span", "from": -0.8, "to": 0.8, "label": "I'm staying in Jakarta this week (temporary)" }
        ],
        "caption": "The long line is your normal life. The short line is a temporary situation inside it.",
        "caption_id": "Garis panjang = keadaan tetap. Garis pendek = keadaan sementara di dalamnya."
      },
      "examples": [
        { "en": "I'm living with my aunt until I find a flat.", "note": "temporary" },
        { "en": "My parents live in Malang.", "note": "permanent" },
        { "en": "My car is broken, so I'm taking the bus this week.", "note": "temporary" },
        { "en": "I usually drive to work.", "note": "normal habit" }
      ],
      "id": "Keadaan **sementara** → present continuous. Keadaan **tetap** atau kebiasaan normal → present simple. Contoh: *I live in Medan* (rumahku di Medan) tapi *I'm staying in Jakarta this week* (minggu ini saja aku di Jakarta)."
    },
    {
      "heading": "always: every time, or too often?",
      "en": "**always + present simple** means *every time*. It is a neutral fact. **always + present continuous** means *too often*, more than is normal. We use it when something annoys us.",
      "form": "I **always take** the bus (every time) · He**'s always losing** his keys! (too often, annoying)",
      "visual": {
        "type": "compare",
        "left": { "title": "always + simple = every time", "items": ["She always calls her mum on Sundays.", "I always eat breakfast at home."] },
        "right": { "title": "always + -ing = too often (complaint)", "items": ["She's always calling me at midnight!", "You're always eating my snacks!"] },
        "caption": "The continuous version shows you are not happy about it."
      },
      "examples": [
        { "en": "My brother always helps me with my homework.", "note": "neutral, every time" },
        { "en": "My brother is always borrowing my charger without asking!", "note": "annoyed" },
        { "en": "Our neighbour is always playing loud music.", "note": "complaint" }
      ],
      "id": "*always* + present simple = **selalu** (netral, setiap kali). *always* + -ing = **terlalu sering**, biasanya karena kesal. Mirip *Dia tuh **selalu aja** pinjam chargerku!* dalam bahasa Indonesia."
    },
    {
      "heading": "Questions: What are you doing? / How often do you…?",
      "en": "The question also changes. Ask about **now** with **am/is/are + -ing**. Ask about **habits** and **how often** with **do/does**.",
      "visual": {
        "type": "table",
        "headers": ["about now", "about habits / in general"],
        "rows": [
          ["What are you doing?", "What do you do?"],
          ["Is it raining?", "Does it rain a lot here?"],
          ["Why is she laughing?", "How often does she laugh?"]
        ]
      },
      "examples": [
        { "en": "How often do you go to the cinema?", "note": "not: How often are you going" },
        { "en": "Where are you going? To the shop." },
        { "en": "Do you usually work on Saturdays?" }
      ],
      "id": "Pertanyaan tentang **sekarang** → *are you + -ing*. Pertanyaan tentang **kebiasaan** atau *how often* → *do/does*. *How often* hampir selalu memakai present simple."
    }
  ],
  "when": {
    "uses": [
      { "en": "Present continuous: something is happening **now** or around now.", "example": "Shh! I'm watching the news.", "id": "Sedang terjadi sekarang atau di periode sekarang." },
      { "en": "Present simple: **facts**, **habits** and things that happen again and again.", "example": "I watch the news every evening.", "id": "Fakta, kebiasaan, hal yang berulang." },
      { "en": "Present continuous: a **temporary** situation.", "example": "She's working at the Bali office this month.", "id": "Keadaan sementara." },
      { "en": "Present simple: a **permanent** situation.", "example": "She works at the Jakarta office.", "id": "Keadaan tetap." },
      { "en": "always + -ing: something happens **too often** and it annoys you.", "example": "You're always interrupting me!", "id": "Mengeluh karena sesuatu terlalu sering terjadi." }
    ],
    "signals": ["now / at the moment / Look! / Listen! → continuous", "this week / these days / until → continuous (temporary)", "every day / usually / often / never / how often → simple", "always → both (see block 3)"],
    "pairs": [
      { "a": "The river is flowing very fast today.", "b": "This river flows into the Java Sea.", "diff": "Left: **today**, after the rain (now). Right: a **fact** about the river.", "diff_id": "Kiri: hari ini saja, sedang deras. Kanan: fakta umum tentang sungai itu." },
      { "a": "I'm living in Bandung.", "b": "I live in Bandung.", "diff": "Left: **for now**, temporary. Right: it is my **home**, permanent.", "diff_id": "Kiri: untuk sementara tinggal di Bandung. Kanan: Bandung memang tempat tinggalku." },
      { "a": "He always forgets my birthday.", "b": "He's always forgetting my birthday!", "diff": "Left: a neutral **fact** (every year). Right: a **complaint**: it happens too often and I'm annoyed.", "diff_id": "Kiri: menyatakan fakta. Kanan: mengeluh, kesal." }
    ]
  },
  "sim": {
    "title": "Simulation: now, habit, temporary or complaint?",
    "intro": "Pick a person and a situation. See which form fits.",
    "controls": [
      { "name": "who", "label": "Who?", "options": [ { "value": "lina", "label": "Lina" }, { "value": "kids", "label": "The kids" } ] },
      { "name": "time", "label": "Situation", "options": [ { "value": "now", "label": "Right now" }, { "value": "habit", "label": "Every day" }, { "value": "temp", "label": "This month only" }, { "value": "complain", "label": "Too often (annoying!)" } ] }
    ],
    "results": {
      "lina|now": { "en": "Lina **is playing** games on her phone.", "note": "Now → is + -ing", "id": "Lina sedang main game di HP-nya." },
      "lina|habit": { "en": "Lina **plays** games on her phone every evening.", "note": "Habit → present simple (-s)", "id": "Lina main game di HP setiap sore." },
      "lina|temp": { "en": "Lina **is walking** to work this month. Her motorbike is broken.", "note": "Temporary → is + -ing", "id": "Bulan ini Lina jalan kaki ke kantor karena motornya rusak." },
      "lina|complain": { "en": "Lina **is always playing** games on her phone!", "note": "always + -ing → complaint", "id": "Lina tuh selalu aja main game di HP!" },
      "kids|now": { "en": "The kids **are playing** in the garden.", "note": "Now → are + -ing", "id": "Anak-anak sedang bermain di taman." },
      "kids|habit": { "en": "The kids **play** in the garden after school.", "note": "Habit → present simple", "id": "Anak-anak bermain di taman sepulang sekolah." },
      "kids|temp": { "en": "The kids **are staying** with their grandma this month.", "note": "Temporary → are + -ing", "id": "Bulan ini anak-anak menginap di rumah nenek." },
      "kids|complain": { "en": "The kids **are always making** a mess!", "note": "always + -ing → complaint", "id": "Anak-anak selalu aja bikin berantakan!" }
    }
  },
  "mistakes": [
    { "wrong": "Water is boiling at 100 degrees.", "right": "Water **boils** at 100 degrees.", "why": "This is a scientific **fact**, so use the present simple.", "why_id": "Ini fakta umum, bukan kejadian sekarang. Pakai present simple." },
    { "wrong": "How often are you going to the gym?", "right": "How often **do you go** to the gym?", "why": "*How often* asks about a habit → present simple.", "why_id": "*How often* menanyakan kebiasaan, jadi pakai do/does." },
    { "wrong": "I'm living in Surabaya all my life.", "right": "I **live** in Surabaya. (I've lived here all my life.)", "why": "Your permanent home → present simple, not continuous.", "why_id": "Tempat tinggal tetap → present simple." },
    { "wrong": "Look! The bus comes.", "right": "Look! The bus **is coming**.", "why": "*Look!* = happening now → continuous.", "why_id": "*Look!* = sedang terjadi sekarang." },
    { "wrong": "I'm always going to work by car.", "right": "I always **go** to work by car.", "why": "A neutral habit → *always* + present simple. The continuous would sound like a complaint.", "why_id": "Kebiasaan biasa → always + present simple. Kalau pakai -ing, kedengarannya seperti mengeluh." }
  ],
  "vocab": [
    { "word": "temporary", "meaning": "sementara", "example": "This is a temporary job." },
    { "word": "permanent", "meaning": "tetap, permanen", "example": "She has a permanent job now." },
    { "word": "these days", "meaning": "akhir-akhir ini", "example": "I'm drinking less coffee these days." },
    { "word": "flow", "meaning": "mengalir", "example": "The river flows to the sea." },
    { "word": "boil", "meaning": "mendidih", "example": "The water is boiling." },
    { "word": "improve", "meaning": "membaik, meningkat", "example": "Your writing is improving." },
    { "word": "pronounce", "meaning": "mengucapkan", "example": "How do you pronounce this word?" },
    { "word": "interrupt", "meaning": "menyela", "example": "Please don't interrupt me." }
  ],
  "listening": [
    { "task": "type", "say": "I'm staying with my cousin this week." },
    { "task": "type", "say": "She usually walks to school." },
    { "task": "mcq", "say": "What do you do?", "q": "What does the speaker want to know?", "options": ["Your job", "What you are doing now", "Your plans for tonight"], "answer": 0, "explain": "*What do you do?* = what is your job?" },
    { "task": "mcq", "say": "He's always leaving his dirty plates on the table!", "q": "How does the speaker feel?", "options": ["Happy", "Annoyed", "Surprised"], "answer": 1, "explain": "*always + -ing* shows a complaint." }
  ],
  "practice": [
    { "type": "mcq", "q": "Be quiet! The baby ___.", "options": ["sleeps", "is sleeping", "sleep"], "answer": 1, "explain": "Happening now → **is sleeping**.", "explain_id": "Sedang terjadi sekarang." },
    { "type": "mcq", "q": "Babies ___ a lot.", "options": ["sleep", "are sleeping", "sleeps"], "answer": 0, "explain": "A general fact about all babies → **sleep**.", "explain_id": "Fakta umum tentang bayi." },
    { "type": "mcq", "q": "I ___ my car to work every day.", "options": ["am driving", "drive", "drives"], "answer": 1, "explain": "*every day* = habit → **drive**.", "explain_id": "*every day* = kebiasaan." },
    { "type": "gap", "q": "My computer is broken, so I ___ (use) my brother's laptop this week.", "answer": ["'m using", "am using", "I'm using", "I am using"], "explain": "Temporary (*this week*) → **am using**.", "explain_id": "Sementara, minggu ini saja." },
    { "type": "gap", "q": "Tari ___ (speak) four languages.", "answer": ["speaks", "Tari speaks", "She speaks"], "explain": "A general fact about Tari → **speaks**.", "explain_id": "Fakta tentang kemampuan Tari." },
    { "type": "gap", "q": "Can you call back later? We ___ (have) dinner.", "answer": ["'re having", "are having", "We're having", "We are having"], "explain": "Happening now → **are having**.", "explain_id": "Sedang makan sekarang." },
    { "type": "gap", "q": "How often ___ (you / check) your email?", "answer": ["do you check"], "explain": "*How often* → **do** you **check**.", "explain_id": "*How often* memakai do + kata kerja dasar." },
    { "type": "order", "words": ["always", "you're", "my", "losing", "pens"], "answer": ["You're always losing my pens!"], "explain": "always + -ing = a complaint.", "explain_id": "always + -ing = mengeluh." },
    { "type": "order", "words": ["is", "what", "doing", "Bayu", "now"], "answer": ["What is Bayu doing now?"], "explain": "A question about now → **is** + subject + -ing.", "explain_id": "Pertanyaan tentang sekarang." },
    { "type": "fix", "q": "The sun is rising in the east.", "answer": ["The sun rises in the east."], "explain": "A fact → present simple **rises**.", "explain_id": "Fakta umum → present simple." },
    { "type": "fix", "q": "Listen! Somebody sings in the bathroom.", "answer": ["Listen! Somebody is singing in the bathroom.", "Listen! Somebody's singing in the bathroom.", "Somebody is singing in the bathroom."], "explain": "*Listen!* → happening now: **is singing**.", "explain_id": "*Listen!* = sedang terjadi." },
    { "type": "mcq", "q": "Which sentence is a **complaint**?", "options": ["Rudi always brings snacks to the office.", "Rudi is always eating other people's snacks!", "Rudi eats snacks in the afternoon."], "answer": 1, "explain": "*is always + -ing* shows annoyance.", "explain_id": "always + -ing = kesal." }
  ],
  "test": [
    { "type": "mcq", "q": "Hurry up! Everybody ___ for you.", "options": ["waits", "is waiting", "wait", "are wait"], "answer": 1, "explain": "Happening now; *everybody* is singular → **is waiting**." },
    { "type": "mcq", "q": "Most rivers ___ into the sea.", "options": ["are flowing", "flows", "flow", "flowing"], "answer": 2, "explain": "A general fact; *rivers* is plural → **flow**." },
    { "type": "mcq", "q": "Mira usually lives in Jakarta, but this month she ___ in Bali.", "options": ["works", "is working", "work", "working"], "answer": 1, "explain": "Temporary (*this month*) → **is working**." },
    { "type": "gap", "q": "Your English ___ (get) better every week. Well done!", "answer": ["is getting", "'s getting", "Your English is getting"], "explain": "A change in progress → **is getting**." },
    { "type": "gap", "q": "I ___ (not / understand). Can you say it again?", "answer": ["don't understand", "do not understand", "I don't understand", "I do not understand"], "explain": "*understand* is a state verb (unit 4) → present simple: **don't understand**." },
    { "type": "gap", "q": "My grandfather ___ (go) for a walk every morning.", "answer": ["goes", "My grandfather goes", "He goes"], "explain": "Habit → **goes**." },
    { "type": "order", "words": ["do", "how", "you", "often", "cook"], "answer": ["How often do you cook?"], "explain": "*How often* + **do** + you + base verb." },
    { "type": "fix", "q": "My sister always is complaining about her boss!", "answer": ["My sister is always complaining about her boss!", "My sister's always complaining about her boss!"], "explain": "Word order: **is always** + -ing." },
    { "type": "listen", "task": "mcq", "say": "I normally work in Bandung, but I'm working from Bali this week.", "q": "Where does the speaker normally work?", "options": ["In Bali", "In Bandung", "At home"], "answer": 1, "explain": "*I normally work in Bandung* = permanent; *I'm working from Bali this week* = temporary." },
    { "type": "listen", "task": "type", "say": "Why are you laughing?", "explain": "A question about now: **are** you + -ing." }
  ],
  "summary": {
    "en": [
      "**Now / around now** → am/is/are + -ing. **In general / again and again** → present simple.",
      "**Temporary** → continuous (I'm staying). **Permanent** → simple (I live).",
      "**always + simple** = every time. **always + -ing** = too often, a complaint.",
      "*What are you doing?* = now. *What do you do?* = your job. *How often* → do/does."
    ],
    "id": [
      "Tanya dulu: **sekarang** atau **secara umum**?",
      "Sementara → -ing. Tetap → present simple.",
      "*always* + present simple = selalu (netral). *always* + -ing = selalu aja (kesal).",
      "*How often do you…?* (bukan *are you going*)."
    ]
  }
});
