registerUnit({
  "id": "u012",
  "hook": "You are waiting for an ojek. It's 8:40 now and you started waiting at 8:00. You can say it two ways: *I've been waiting **for** forty minutes* or *I've been waiting **since** eight o'clock*. Indonesian uses one word, *sejak* or *selama*, often loosely. English is strict: **for** + a length, **since** + a starting point.",
  "hook_id": "Kamu menunggu ojek. Sekarang jam 8:40, kamu mulai menunggu jam 8:00. Ada dua cara: *I've been waiting **for** forty minutes* (selama 40 menit) atau *I've been waiting **since** eight o'clock* (sejak jam 8). Bahasa Inggris tegas: **for** + lamanya waktu, **since** + titik mulainya.",
  "explain": [
    {
      "heading": "for + a length, since + a starting point",
      "en": "**for** + a **period of time**: how long it lasts (two hours, three days, ages). **since** + the **start** of the period: when it began (8 o'clock, Monday, 2019).",
      "form": "**for** + two hours / six months / a long time · **since** + 8 o'clock / Monday / May / 2019",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": -2, "label": "since 8:00" },
          { "kind": "span", "from": -2, "to": 0, "open": true, "label": "for 40 minutes" }
        ],
        "caption": "**since** points at the start. **for** measures the whole length up to now.",
        "caption_id": "**since** menunjuk titik awal (sejak). **for** mengukur panjangnya waktu (selama)."
      },
      "examples": [
        { "en": "Rina has worked at the bank for six months.", "note": "a length → for" },
        { "en": "Rina has worked at the bank since April.", "note": "a start → since" },
        { "en": "I haven't seen Bayu for three weeks." },
        { "en": "I haven't seen Bayu since his birthday." }
      ],
      "id": "Ingat: **for = selama** (berapa lama), **since = sejak** (mulai kapan). Orang Indonesia sering bilang *since two hours* karena *sejak dua jam*. Itu salah. *Dua jam* adalah lamanya waktu, jadi pakai **for two hours**."
    },
    {
      "heading": "What can come after since?",
      "en": "After **since** you can put a clock time, a day, a month, a year, a holiday, or a **past event** with its own verb (since I got up, since we moved). That verb is in the past simple.",
      "visual": {
        "type": "table",
        "headers": ["for (a length)", "since (a starting point)"],
        "rows": [
          ["for ten minutes", "since 9:30"],
          ["for three days", "since Friday"],
          ["for two years", "since 2023"],
          ["for a long time / for ages", "since Lebaran"],
          ["for a week", "since we moved here / since I got up"]
        ],
        "caption": "We often leave out **for** in positive sentences (*They've been married ten years*), but not usually in negatives. Never use **for** before **all**: *all day*, *all my life*."
      },
      "examples": [
        { "en": "I've felt sick since I got up.", "note": "since + past simple" },
        { "en": "It has rained every day since we arrived in Bogor." },
        { "en": "She's lived here all her life.", "note": "not: for all her life" }
      ],
      "id": "Setelah **since** bisa jam, hari, bulan, tahun, hari raya, atau kejadian di masa lalu: *since I got up* (sejak aku bangun), *since we moved* (sejak kami pindah). Kata kerja setelah *since* memakai past simple. Untuk *seharian, seumur hidup* pakai **all day / all my life** tanpa *for*."
    },
    {
      "heading": "When …? or How long …?",
      "en": "**When** asks about a **point** in the past → past simple. The answer is a time or *… ago*. **How long** asks about the **length** up to now → present perfect. The answer uses **for** or **since**.",
      "visual": {
        "type": "compare",
        "left": { "title": "When …? → past simple", "items": ["When did you start learning Korean?", "In 2022. / Three years ago."] },
        "right": { "title": "How long …? → present perfect", "items": ["How long have you been learning Korean?", "Since 2022. / For three years."] },
        "caption": "ago goes with past simple. for / since go with present perfect."
      },
      "examples": [
        { "en": "When did Dani arrive? — An hour ago.", "note": "a point → past simple + ago" },
        { "en": "How long has Dani been here? — For an hour.", "note": "a length → present perfect + for" },
        { "en": "When did they get married? — In 2015. How long have they been married? — Since 2015." }
      ],
      "id": "**When** (kapan) → past simple, jawabannya titik waktu atau *… ago* (… yang lalu). **How long** (sudah berapa lama) → present perfect, jawabannya *for* atau *since*. Jangan campur: *When have you started?* salah, yang benar *When did you start?*"
    },
    {
      "heading": "It's (been) … since …",
      "en": "Use **It's** or **It's been** + a length + **since** + past simple to talk about a long gap since something last happened.",
      "form": "It's / It's been + **a length** + since + **past simple**",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": -2.5, "label": "last beach trip" },
          { "kind": "span", "from": -2.5, "to": 0, "label": "two years" }
        ],
        "caption": "*It's been two years since we went to the beach.*",
        "caption_id": "*It's been two years since we went to the beach* = sudah dua tahun sejak terakhir kami ke pantai."
      },
      "examples": [
        { "en": "It's been ages since I had a holiday." },
        { "en": "It's three months since Bayu started his new job." },
        { "en": "How long is it since you last saw a dentist?", "note": "question form" }
      ],
      "id": "*Sudah dua tahun sejak kami terakhir ke pantai* = **It's been two years since we went to the beach**. Polanya: *It's (been) + lamanya + since + kalimat past simple*. Untuk bertanya: *How long is it since …?*"
    }
  ],
  "when": {
    "uses": [
      { "en": "Use **for** with a length of time: minutes, days, years, ages.", "example": "We've lived in this flat for five years.", "id": "**for** + lamanya waktu (selama)." },
      { "en": "Use **since** with the moment the period started: a time, a date, or an event.", "example": "We've lived in this flat since 2020.", "id": "**since** + titik mulai (sejak)." },
      { "en": "Ask **When …?** for a point in the past → past simple (+ ago / in / at).", "example": "When did you buy it? — Two weeks ago.", "id": "**When** → past simple, jawab dengan *ago / in / at*." },
      { "en": "Ask **How long …?** for the length up to now → present perfect (+ for / since).", "example": "How long have you had it? — For two weeks.", "id": "**How long** → present perfect, jawab dengan *for / since*." },
      { "en": "Talk about a long gap: **It's (been) … since …**", "example": "It's been a year since I saw my cousins.", "id": "Jeda waktu yang lama: *It's (been) … since …*" }
    ],
    "signals": ["for", "since", "how long", "when", "ago", "all day", "all my life", "It's been … since"],
    "pairs": [
      { "a": "I've been here for two hours.", "b": "I've been here since two o'clock.", "diff": "Left: **length** (two hours). Right: **starting point** (two o'clock).", "diff_id": "Kiri: selama dua jam. Kanan: sejak jam dua." },
      { "a": "When did you move here?", "b": "How long have you lived here?", "diff": "Left: a **point** → past simple. Right: a **length** up to now → present perfect.", "diff_id": "Kiri: kapan (titik) → past simple. Kanan: sudah berapa lama → present perfect." },
      { "a": "I moved here three years ago.", "b": "I've lived here for three years.", "diff": "**ago** + past simple. **for** + present perfect.", "diff_id": "**ago** (yang lalu) + past simple. **for** (selama) + present perfect." }
    ]
  },
  "sim": {
    "title": "Simulation: Rina's job at the café",
    "intro": "Rina works at a café. Pick the time information and the question. Watch for, since, ago and in.",
    "controls": [
      { "name": "info", "label": "Time information", "options": [
        { "value": "months", "label": "6 months" },
        { "value": "april", "label": "April" },
        { "value": "years", "label": "3 years" },
        { "value": "y2022", "label": "2022" },
        { "value": "school", "label": "she left school" }
      ] },
      { "name": "q", "label": "Which question?", "options": [
        { "value": "long", "label": "How long has she worked there?" },
        { "value": "when", "label": "When did she start?" }
      ] }
    ],
    "results": {
      "months|long": { "en": "She's worked there **for six months**.", "note": "A length → for + present perfect", "id": "Dia sudah bekerja di sana selama enam bulan." },
      "months|when": { "en": "She started **six months ago**.", "note": "When → past simple + ago", "id": "Dia mulai enam bulan yang lalu." },
      "april|long": { "en": "She's worked there **since April**.", "note": "A start → since + present perfect", "id": "Dia sudah bekerja di sana sejak April." },
      "april|when": { "en": "She started **in April**.", "note": "When → past simple + in", "id": "Dia mulai bulan April." },
      "years|long": { "en": "She's worked there **for three years**.", "note": "A length → for", "id": "Dia sudah bekerja di sana selama tiga tahun." },
      "years|when": { "en": "She started **three years ago**.", "note": "When → ago", "id": "Dia mulai tiga tahun yang lalu." },
      "y2022|long": { "en": "She's worked there **since 2022**.", "note": "A start → since", "id": "Dia sudah bekerja di sana sejak 2022." },
      "y2022|when": { "en": "She started **in 2022**.", "note": "When → in + year", "id": "Dia mulai tahun 2022." },
      "school|long": { "en": "She's worked there **since she left school**.", "note": "since + a past event (past simple)", "id": "Dia sudah bekerja di sana sejak lulus sekolah." },
      "school|when": { "en": "She started **when she left school**.", "note": "When → past simple", "id": "Dia mulai bekerja waktu lulus sekolah." }
    }
  },
  "mistakes": [
    { "wrong": "I've been waiting since two hours.", "right": "I've been waiting **for** two hours.", "why": "*two hours* is a length → **for**.", "why_id": "*Dua jam* = lamanya waktu → **for**, bukan since. Kata *sejak* dalam bahasa Indonesia sering menipu." },
    { "wrong": "I haven't seen him since a week.", "right": "I haven't seen him **for** a week.", "why": "*a week* is a length → **for**. (Or: since last Monday.)", "why_id": "*Seminggu* = lamanya → for. Kalau mau pakai since, sebut titiknya: *since last Monday*." },
    { "wrong": "When have you started this job?", "right": "When **did** you **start** this job?", "why": "*When* asks for a point in the past → past simple.", "why_id": "*When* (kapan) → past simple." },
    { "wrong": "She has lived here for all her life.", "right": "She has lived here **all her life**.", "why": "No **for** before **all**.", "why_id": "Sebelum **all** (all day, all my life) tidak pakai *for*." },
    { "wrong": "I moved here since three years.", "right": "I moved here **three years ago**. / I**'ve lived** here **for** three years.", "why": "Past simple + **ago**. Present perfect + **for**.", "why_id": "Past simple pakai **ago**. Present perfect pakai **for / since**." }
  ],
  "vocab": [
    { "word": "for", "meaning": "selama (lamanya waktu)", "example": "for ten minutes" },
    { "word": "since", "meaning": "sejak (titik mulai)", "example": "since Monday" },
    { "word": "ago", "meaning": "… yang lalu", "example": "I arrived two hours ago." },
    { "word": "ages", "meaning": "lama sekali", "example": "I haven't seen you for ages." },
    { "word": "lunchtime", "meaning": "waktu makan siang", "example": "I've been here since lunchtime." },
    { "word": "since then", "meaning": "sejak saat itu", "example": "We met in 2019 and have been friends since then." },
    { "word": "a few weeks", "meaning": "beberapa minggu", "example": "He's been away for a few weeks." },
    { "word": "move (house)", "meaning": "pindah rumah", "example": "It's been a year since we moved." }
  ],
  "listening": [
    { "task": "type", "say": "We've been here since nine o'clock." },
    { "task": "type", "say": "It's been ages since we met." },
    { "task": "mcq", "say": "I haven't eaten for six hours.", "q": "What do you hear?", "options": ["I haven't eaten since six hours.", "I haven't eaten for six hours.", "I didn't eat for six hours."], "answer": 1 },
    { "task": "mcq", "say": "When did you arrive? — Twenty minutes ago.", "q": "What did the person ask?", "options": ["How long they have been here", "The time they arrived", "When they will leave"], "answer": 1, "explain": "*When did …?* asks for a point in the past." },
    { "task": "mcq", "say": "They've been friends since primary school.", "q": "Are they friends now?", "options": ["Yes", "No, not any more", "We can't tell"], "answer": 0, "explain": "*since* + present perfect = from then until now." }
  ],
  "practice": [
    { "type": "mcq", "q": "I've lived in Depok ___ 2018.", "options": ["for", "since", "ago", "from"], "answer": 1, "explain": "2018 is a starting point → **since**.", "explain_id": "2018 = titik mulai → since." },
    { "type": "mcq", "q": "She's been on the phone ___ forty minutes.", "options": ["since", "for", "ago", "during"], "answer": 1, "explain": "forty minutes is a length → **for**.", "explain_id": "40 menit = lamanya → for." },
    { "type": "mcq", "q": "___ did you buy your car? — Last year.", "options": ["How long", "When", "Since when have", "How long ago have"], "answer": 1, "explain": "*Last year* is a point → **When** did you …?", "explain_id": "Jawabannya titik waktu → When." },
    { "type": "gap", "q": "We've known each other ___ we were children.", "answer": ["since"], "explain": "A past event (we were children) → **since**.", "explain_id": "Kejadian di masa lalu → since." },
    { "type": "gap", "q": "Bayu hasn't phoned me ___ ages.", "answer": ["for"], "explain": "*ages* is a length → **for**.", "explain_id": "*ages* = lamanya → for." },
    { "type": "gap", "q": "It's been raining ___ lunchtime.", "answer": ["since"], "explain": "*lunchtime* is a starting point → **since**.", "explain_id": "*lunchtime* = titik mulai → since." },
    { "type": "gap", "q": "Lina started her course two months ___.", "answer": ["ago"], "explain": "Past simple + **ago**.", "explain_id": "Past simple + ago (yang lalu)." },
    { "type": "gap", "q": "How long ___ (you / have) your cat? — Since March.", "answer": ["have you had"], "explain": "How long + have = own → **have you had**.", "explain_id": "How long → have you had." },
    { "type": "order", "words": ["it's", "been", "a", "year", "since", "I", "saw", "her"], "answer": ["It's been a year since I saw her."], "explain": "It's been + length + since + past simple.", "explain_id": "It's been + lamanya + since + past simple." },
    { "type": "order", "words": ["when", "did", "you", "start", "learning", "English"], "answer": ["When did you start learning English?"], "explain": "When + **did** + subject + verb.", "explain_id": "When + did + subjek + kata kerja." },
    { "type": "fix", "q": "My parents have been married since thirty years.", "answer": ["My parents have been married for thirty years.", "My parents have been married thirty years."], "explain": "*thirty years* is a length → **for**.", "explain_id": "30 tahun = lamanya → for." },
    { "type": "fix", "q": "I've been studying for all day.", "answer": ["I've been studying all day.", "I have been studying all day."], "explain": "No **for** before **all day**.", "explain_id": "Sebelum *all day* tidak pakai for." },
    { "type": "mcq", "q": "*How long is it since you last went to the cinema?* Choose the best answer.", "options": ["Since three months.", "About three months.", "Three months ago I have been.", "For last month."], "answer": 1, "explain": "The question asks for a length → *about three months* (or *it's three months*).", "explain_id": "Ditanya lamanya → jawab *about three months*." }
  ],
  "test": [
    { "type": "mcq", "q": "Dani has been in the gym ___ six o'clock.", "options": ["for", "since", "ago", "at"], "answer": 1, "explain": "six o'clock is a start → **since**." },
    { "type": "mcq", "q": "I haven't had a day off ___ three weeks.", "options": ["since", "for", "ago", "before"], "answer": 1, "explain": "three weeks is a length → **for**." },
    { "type": "mcq", "q": "___ have you been a teacher? — For ten years.", "options": ["When", "How long", "What time", "How often"], "answer": 1, "explain": "The answer is a length → **How long**." },
    { "type": "gap", "q": "Rina has felt much better ___ she started yoga.", "answer": ["since"], "explain": "since + a past event." },
    { "type": "gap", "q": "When ___ (they / move) to Bandung?", "answer": ["did they move"], "explain": "When → past simple: **did they move**." },
    { "type": "gap", "q": "It's five years ___ my grandfather died.", "answer": ["since"], "explain": "It's + length + **since** + past simple." },
    { "type": "order", "words": ["haven't", "we", "spoken", "since", "the", "party"], "answer": ["We haven't spoken since the party.", "Since the party we haven't spoken.", "Haven't we spoken since the party?"], "explain": "haven't + past participle + since + a starting point." },
    { "type": "fix", "q": "The shop has opened two years ago.", "answer": ["The shop opened two years ago."], "explain": "**ago** → past simple: **opened**." },
    { "type": "listen", "task": "mcq", "say": "I've been learning the piano for four years.", "q": "When did the speaker start?", "options": ["Four years ago", "In four years", "Last week"], "answer": 0, "explain": "*for four years* up to now = started four years ago." },
    { "type": "listen", "task": "type", "say": "How long have you lived here?", "explain": "How long → present perfect." }
  ],
  "summary": {
    "en": [
      "**for** + a length: for two hours, for ages. **since** + a start: since 8:00, since Monday, since I got up.",
      "No **for** before **all**: all day, all my life.",
      "**When …?** → past simple (+ ago / in / at). **How long …?** → present perfect (+ for / since).",
      "**ago** goes with the past simple: *I arrived an hour ago.*",
      "Long gap: **It's (been) + length + since + past simple**. *It's been a year since I saw her.*"
    ],
    "id": [
      "**for = selama** (lamanya). **since = sejak** (titik mulai).",
      "*Since two hours* salah → **for two hours**.",
      "**When** (kapan) → past simple. **How long** (sudah berapa lama) → present perfect.",
      "**ago** (yang lalu) → past simple: *two days ago*.",
      "*Sudah setahun sejak …* = **It's been a year since + past simple**."
    ]
  }
});
