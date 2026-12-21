registerUnit({
  "id": "u108",
  "hook": "You eat at five warungs in one week. At the last one you say: *This is **the best** nasi goreng I**'ve ever** eaten!* You are not comparing two things now. You are saying it is number one in the whole group.",
  "hook_id": "Kamu mencoba nasi goreng di lima warung. Di warung terakhir kamu bilang: *This is the best nasi goreng I've ever eaten!* (Ini nasi goreng paling enak yang pernah aku makan!). Bahasa Indonesia pakai **paling** atau **ter-** (terbaik, termahal); bahasa Inggris pakai **the -est** atau **the most**.",
  "explain": [
    {
      "heading": "The form: the -est / the most",
      "en": "A **superlative** says something is **number one** in a group (more than two things). Short words take **-est**. Long words take **most**. The rules are the same as for comparatives (unit 105).",
      "form": "**the** + adjective-**est** · **the most** + long adjective",
      "visual": {
        "type": "table",
        "headers": ["word", "comparative", "superlative", "rule"],
        "rows": [
          ["cheap, long", "cheaper, longer", "the cheapest, the longest", "1 syllable → -est"],
          ["large, nice", "larger, nicer", "the largest, the nicest", "ends in -e → -st"],
          ["hot, big", "hotter, bigger", "the hottest, the biggest", "double the consonant"],
          ["easy, busy", "easier, busier", "the easiest, the busiest", "-y → -iest"],
          ["famous, boring", "more famous, more boring", "the most famous, the most boring", "long → most"],
          ["good, bad, far", "better, worse, further", "the best, the worst, the furthest / farthest", "irregular"]
        ]
      },
      "examples": [
        { "en": "The Kapuas is the longest river in Indonesia." },
        { "en": "What's the most boring film you know?" },
        { "en": "That was the worst traffic jam of my life." }
      ],
      "id": "**Superlative** = bentuk **paling / ter-**. Kata pendek → **the … -est** (*the cheapest* = termurah). Kata panjang → **the most …** (*the most famous* = paling terkenal). Tidak beraturan: **the best** (terbaik), **the worst** (terburuk), **the furthest** (terjauh)."
    },
    {
      "heading": "the / my + superlative · one of the …",
      "en": "Use **the** (or **my, your, his**, etc.) before a superlative. **one of the + superlative + plural noun** = in the top group. Compare: a superlative looks at the **whole group**; a comparative looks at **two**.",
      "form": "**the / my** + superlative · **one of the** + superlative + **plural noun**",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "🏨", "en": "Hotel A: 300,000", "id": "Hotel A: 300.000" },
          { "emoji": "🏨", "en": "Hotel B: 450,000", "id": "Hotel B: 450.000" },
          { "emoji": "🏨", "en": "Hotel C: 900,000 → the most expensive hotel in town", "id": "Hotel C: hotel termahal di kota" },
          { "emoji": "💡", "en": "Hotel A is the cheapest. It's cheaper than all the others.", "id": "Hotel A paling murah. Lebih murah daripada yang lain." }
        ],
        "caption": "superlative = the whole group · comparative = two things"
      },
      "examples": [
        { "en": "Jakarta is one of the biggest cities in Asia.", "note": "one of the + plural" },
        { "en": "My youngest daughter starts school next year." },
        { "en": "She's one of the kindest people I know." }
      ],
      "id": "Superlative biasanya pakai **the** (atau *my, your*, dll.): *the cheapest*, *my youngest son*. **one of the + superlative + kata benda jamak** = salah satu yang paling…: *one of the biggest cities* (salah satu kota terbesar). Jangan lupa **-s** pada kata bendanya."
    },
    {
      "heading": "oldest or eldest?",
      "en": "The superlative of *old* is **oldest**. Use **eldest** only for people in a **family**. You can use *oldest* for family too.",
      "visual": {
        "type": "compare",
        "left": { "title": "oldest ✓ everything", "items": ["the oldest building in the city", "the oldest tree in the park", "the oldest child (also OK)"] },
        "right": { "title": "eldest ✓ family only", "items": ["their eldest son", "Are you the eldest in your family?", "✗ the eldest building"] }
      },
      "examples": [
        { "en": "This mosque is the oldest building in the town.", "note": "not the eldest" },
        { "en": "My eldest brother lives in Makassar. (or My oldest brother)" },
        { "en": "Who's the eldest in your family?" }
      ],
      "id": "**oldest** = paling tua, untuk semua (orang dan benda). **eldest** hanya untuk **anggota keluarga**: *my eldest sister* (kakak perempuanku yang paling tua). Bangunan, pohon, kota → *oldest*."
    },
    {
      "heading": "in or of after a superlative?",
      "en": "After a superlative, use **in** with **places** and **groups** (a class, a team, a company). Use **of** with a **period of time** (day, year, life).",
      "visual": {
        "type": "table",
        "headers": ["in + place / group", "of + time period"],
        "rows": [
          ["the highest mountain in Indonesia", "the hottest day of the year"],
          ["the best room in the hotel", "the happiest day of my life"],
          ["the youngest player in the team", "the busiest month of the year"],
          ["the tallest student in the class", "the best moment of the trip"]
        ],
        "caption": "Not 'of the world', not 'of the class'."
      },
      "examples": [
        { "en": "Puncak Jaya is the highest mountain in Indonesia." },
        { "en": "Who's the fastest runner in your class?", "note": "not of your class" },
        { "en": "December is the wettest month of the year here." }
      ],
      "id": "Setelah superlative: **in** untuk **tempat** dan **kelompok** (*in the world, in the class, in the company*). **of** untuk **periode waktu** (*of the year, of my life*). Orang Indonesia kadang menulis *of the world* karena terpengaruh 'dari seluruh dunia'. Yang benar: **in the world**."
    },
    {
      "heading": "the best … I've ever …",
      "en": "We often use the **present perfect** after a superlative to talk about all our experience **until now**.",
      "form": "the + superlative + noun + (that) + I**'ve ever** + past participle",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "span", "from": -3, "to": 0, "label": "all my life until now" },
          { "kind": "point", "at": 0, "label": "the best sate I've ever had" }
        ],
        "caption": "From your whole life up to now, this is number one.",
        "caption_id": "Dari seluruh pengalamanmu sampai sekarang, ini yang nomor satu."
      },
      "examples": [
        { "en": "It's the most beautiful beach I've ever seen." },
        { "en": "What's the hardest decision you've ever made?" },
        { "en": "That was the worst flight I've had for years." }
      ],
      "id": "Setelah superlative sering dipakai **present perfect**: *the best … I've ever …* = … paling … yang pernah aku …. *The most beautiful beach I've ever seen* = pantai terindah yang pernah aku lihat."
    }
  ],
  "when": {
    "uses": [
      { "en": "Something is **number one** (or last) in a group of **three or more**.", "example": "Rudi is the fastest player in the team.", "id": "**Paling** dalam kelompok tiga atau lebih." },
      { "en": "Something is in the **top group**.", "example": "Bali is one of the most popular islands in the world.", "id": "**Salah satu yang paling…** → one of the + superlative + jamak." },
      { "en": "Something is number one in a **time period**.", "example": "Today was the longest day of the week.", "id": "Paling … dalam **periode waktu** → of." },
      { "en": "Something is number one in your **experience until now**.", "example": "This is the strangest thing I've ever heard.", "id": "Paling … dalam **pengalaman sampai sekarang** → I've ever…" }
    ],
    "signals": ["the …-est", "the most", "one of the …", "in the world / in the class", "of the year / of my life", "I've ever"],
    "pairs": [
      { "a": "This bag is cheaper than that one.", "b": "This bag is the cheapest in the shop.", "diff": "Left: **two** things (comparative). Right: the **whole group** (superlative).", "diff_id": "Kiri: membandingkan dua. Kanan: paling murah dari semuanya." },
      { "a": "the tallest building in the city", "b": "the hottest day of the year", "diff": "**in** + a place. **of** + a time period.", "diff_id": "*in* untuk tempat, *of* untuk periode waktu." },
      { "a": "the oldest temple", "b": "my eldest sister", "diff": "**oldest** for anything. **eldest** only for family.", "diff_id": "*oldest* untuk semua; *eldest* hanya untuk keluarga." }
    ]
  },
  "sim": {
    "title": "Simulation: number one",
    "intro": "Pick a word and what comes after the superlative.",
    "controls": [
      { "name": "word", "label": "Word", "options": [ { "value": "cheap", "label": "cheap" }, { "value": "hot", "label": "hot" }, { "value": "delicious", "label": "delicious" }, { "value": "good", "label": "good" } ] },
      { "name": "after", "label": "Group", "options": [ { "value": "place", "label": "a place or group" }, { "value": "time", "label": "a time period" }, { "value": "ever", "label": "my experience" } ] }
    ],
    "results": {
      "cheap|place": { "en": "This is **the cheapest** hostel **in** Yogya.", "note": "1 syllable → -est; place → in", "id": "Ini hostel termurah di Yogya." },
      "cheap|time": { "en": "Tuesday is **the cheapest** day **of** the week to fly.", "note": "time period → of", "id": "Selasa adalah hari termurah dalam seminggu untuk terbang." },
      "cheap|ever": { "en": "That's **the cheapest** flight I**'ve ever** found!", "note": "superlative + present perfect", "id": "Itu tiket pesawat termurah yang pernah aku temukan!" },
      "hot|place": { "en": "Which is **the hottest** city **in** Indonesia?", "note": "double the t: hottest; place → in", "id": "Kota mana yang paling panas di Indonesia?" },
      "hot|time": { "en": "Yesterday was **the hottest** day **of** the year.", "note": "time period → of", "id": "Kemarin hari terpanas tahun ini." },
      "hot|ever": { "en": "This is **the hottest** sambal I**'ve ever** tried.", "note": "superlative + I've ever + past participle", "id": "Ini sambal terpedas yang pernah aku coba." },
      "delicious|place": { "en": "They sell **the most delicious** martabak **in** town.", "note": "long word → the most; place → in", "id": "Mereka menjual martabak paling enak di kota ini." },
      "delicious|time": { "en": "That was **the most delicious** meal **of** the whole trip.", "note": "time period → of", "id": "Itu makanan paling enak selama perjalanan." },
      "delicious|ever": { "en": "It's **the most delicious** cake I**'ve ever** eaten.", "note": "the most + long adjective + I've ever", "id": "Ini kue paling enak yang pernah aku makan." },
      "good|place": { "en": "Sari is **the best** student **in** our class.", "note": "irregular: good → best; group → in", "id": "Sari murid terbaik di kelas kami." },
      "good|time": { "en": "It was **the best** day **of** my life.", "note": "good → best; time → of", "id": "Itu hari terbaik dalam hidupku." },
      "good|ever": { "en": "This is **the best** book I**'ve ever** read.", "note": "the best … I've ever …", "id": "Ini buku terbaik yang pernah aku baca." }
    }
  },
  "mistakes": [
    { "wrong": "It's the most cheapest hotel.", "right": "It's **the cheapest** hotel.", "why": "Use **-est** or **most**, never both.", "why_id": "Pakai **-est** atau **most**, jangan dua-duanya." },
    { "wrong": "Everest is the highest mountain of the world.", "right": "Everest is the highest mountain **in** the world.", "why": "Places → **in**.", "why_id": "Untuk tempat pakai **in**: *in the world*." },
    { "wrong": "Borobudur is one of the most famous temple in the world.", "right": "Borobudur is one of the most famous **temples** in the world.", "why": "**one of the** + superlative + **plural** noun.", "why_id": "Setelah *one of the* kata bendanya **jamak**: temples." },
    { "wrong": "This is the eldest house in our street.", "right": "This is the **oldest** house in our street.", "why": "**eldest** is only for family. For things → **oldest**.", "why_id": "*eldest* hanya untuk keluarga. Untuk benda → **oldest**." },
    { "wrong": "She is most beautiful girl in the school.", "right": "She is **the** most beautiful girl in the school.", "why": "A superlative normally needs **the** (or my / your…).", "why_id": "Superlative biasanya butuh **the**." }
  ],
  "vocab": [
    { "word": "the best", "meaning": "yang terbaik", "example": "You're the best!" },
    { "word": "the worst", "meaning": "yang terburuk", "example": "It was the worst day of the week." },
    { "word": "famous", "meaning": "terkenal", "example": "It's the most famous street in Bandung." },
    { "word": "popular", "meaning": "populer, digemari", "example": "Football is the most popular sport here." },
    { "word": "valuable", "meaning": "berharga", "example": "This is the most valuable painting in the museum." },
    { "word": "honest", "meaning": "jujur", "example": "He's the most honest person I know." },
    { "word": "eldest", "meaning": "tertua (dalam keluarga)", "example": "Their eldest daughter is a doctor." },
    { "word": "ever", "meaning": "pernah (sepanjang waktu)", "example": "It's the best film I've ever seen." },
    { "word": "decision", "meaning": "keputusan", "example": "It was the hardest decision of my life." }
  ],
  "listening": [
    { "task": "type", "say": "It's the best film I've ever seen." },
    { "task": "type", "say": "Who is the oldest person in your family?" },
    { "task": "mcq", "say": "Dian is the youngest player in the team.", "q": "What do we know about Dian?", "options": ["Nobody in the team is younger.", "She is older than the others.", "She is the best player."], "answer": 0, "explain": "*the youngest* = number one for age, from the bottom." },
    { "task": "mcq", "say": "It was one of the hottest days of the year.", "q": "What does the speaker mean?", "options": ["It was the only hot day.", "It was among the hottest days.", "It was a cold day."], "answer": 1, "explain": "*one of the hottest* = in the top group." }
  ],
  "practice": [
    { "type": "gap", "q": "The cheetah is ___ (fast) animal on land.", "answer": ["the fastest"], "explain": "**the fastest**.", "explain_id": "the + -est." },
    { "type": "gap", "q": "This is ___ (expensive) restaurant in the city.", "answer": ["the most expensive"], "explain": "Long word → **the most expensive**.", "explain_id": "Kata panjang → the most." },
    { "type": "gap", "q": "Yesterday was ___ (hot) day of the month.", "answer": ["the hottest"], "explain": "Double the t → **the hottest**.", "explain_id": "t digandakan: hottest." },
    { "type": "gap", "q": "It's ___ (good) coffee in Bandung.", "answer": ["the best"], "explain": "good → **the best**.", "explain_id": "good → the best." },
    { "type": "gap", "q": "That was ___ (bad) exam of the year.", "answer": ["the worst"], "explain": "bad → **the worst**.", "explain_id": "bad → the worst." },
    { "type": "mcq", "q": "Who is the tallest student ___ your class?", "options": ["in", "of", "from"], "answer": 0, "explain": "Group → **in**.", "explain_id": "Kelompok → in." },
    { "type": "mcq", "q": "It was the happiest day ___ my life.", "options": ["to", "of", "at"], "answer": 1, "explain": "Time period → **of**.", "explain_id": "Periode waktu → of." },
    { "type": "mcq", "q": "Bali is one of the most popular ___ in Asia.", "options": ["island", "islands", "the islands"], "answer": 1, "explain": "**one of the** + plural noun.", "explain_id": "one of the + jamak." },
    { "type": "mcq", "q": "That church is the ___ building in the town.", "options": ["eldest", "oldest", "most old"], "answer": 1, "explain": "Building → **oldest** (eldest is only for family).", "explain_id": "Bangunan → oldest." },
    { "type": "order", "words": ["the", "it's", "beach", "I've", "most", "seen", "beautiful", "ever"], "answer": ["It's the most beautiful beach I've ever seen."], "explain": "the most + adjective + noun + **I've ever** + past participle.", "explain_id": "the most … I've ever …" },
    { "type": "order", "words": ["the", "is", "Jakarta", "city", "biggest", "Indonesia", "in"], "answer": ["Jakarta is the biggest city in Indonesia.", "Is Jakarta the biggest city in Indonesia?"], "explain": "superlative + **in** + place.", "explain_id": "superlative + in + tempat." },
    { "type": "fix", "q": "He is the most rich man in the village.", "answer": ["He is the richest man in the village."], "explain": "Short word → **the richest**.", "explain_id": "Kata pendek → the richest." },
    { "type": "fix", "q": "It's the longest bridge of the country.", "answer": ["It's the longest bridge in the country.", "It is the longest bridge in the country."], "explain": "Place → **in** the country.", "explain_id": "Tempat → in." }
  ],
  "test": [
    { "type": "mcq", "q": "Which is the ___ month in Jakarta?", "options": ["wettest", "most wet", "wetest", "more wet"], "answer": 0, "explain": "Double the t → **wettest**." },
    { "type": "mcq", "q": "That's the funniest joke I ___.", "options": ["has ever heard", "'ve ever heard", "'ve ever hear", "ever hearing"], "answer": 1, "explain": "superlative + **I've ever** + past participle." },
    { "type": "mcq", "q": "Who is the ___ child in your family?", "options": ["eldest", "elder", "most old", "elderest"], "answer": 0, "explain": "Family + superlative → **eldest** (or oldest)." },
    { "type": "gap", "q": "Monday is ___ (busy) day of the week at my office.", "answer": ["the busiest"], "explain": "-y → **the busiest**." },
    { "type": "gap", "q": "It's one of ___ (interesting) museums in Jakarta.", "answer": ["the most interesting"], "explain": "**one of the most interesting** + plural." },
    { "type": "gap", "q": "Rudi is the best player ___ the team. (in / of)", "answer": ["in"], "explain": "Group → **in**." },
    { "type": "order", "words": ["the", "what's", "you've", "worst", "ever", "had", "job"], "answer": ["What's the worst job you've ever had?"], "explain": "the worst + noun + **you've ever** + past participle." },
    { "type": "fix", "q": "Toba is one of the most beautiful lake in Indonesia.", "answer": ["Toba is one of the most beautiful lakes in Indonesia."], "explain": "**one of the** + plural: lakes." },
    { "type": "listen", "task": "type", "say": "It was the coldest night of the year.", "explain": "Time period → *of the year*." },
    { "type": "listen", "task": "mcq", "say": "This hotel is the cheapest in town, but it isn't the nicest.", "q": "What is true?", "options": ["It costs less than all the others.", "It's the best hotel.", "It's more expensive than the others."], "answer": 0, "explain": "*the cheapest in town* = costs the least." }
  ],
  "summary": {
    "en": [
      "Superlative = number one in a group: **the -est** (short) / **the most** (long).",
      "Irregular: **the best, the worst, the furthest**.",
      "**one of the** + superlative + **plural noun**.",
      "**in** + place / group (in the world); **of** + time (of the year).",
      "**oldest** for anything; **eldest** only for family. **the best … I've ever …**"
    ],
    "id": [
      "Superlative = **paling / ter-**: *the cheapest*, *the most famous*.",
      "Tidak beraturan: the best, the worst, the furthest.",
      "*one of the … + jamak*: salah satu yang paling…",
      "**in** untuk tempat/kelompok, **of** untuk waktu.",
      "*the best … I've ever …* = … terbaik yang pernah aku …"
    ]
  }
});
