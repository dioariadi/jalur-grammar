registerUnit({
  "id": "u069",
  "hook": "At the market you can say *three eggs* or *five bananas*. But you cannot say *three rices* or *two waters*. Eggs and bananas are **countable**. Rice and water are **uncountable**: you say *some rice* or *a bag of rice*.",
  "hook_id": "Dalam bahasa Indonesia kita bilang *tiga telur* dan *tiga beras*? Tidak, kita bilang *tiga karung beras*. Bahasa Inggris juga begitu, tapi aturannya lebih ketat: kata benda dibagi dua, yang **bisa dihitung** (egg → eggs) dan yang **tidak bisa dihitung** (rice, tidak ada *rices*).",
  "explain": [
    {
      "heading": "Two kinds of noun: countable and uncountable",
      "en": "A **countable** noun is a thing you can count: one banana, two bananas. It has a singular form and a plural form. An **uncountable** noun is a thing you cannot count with numbers: rice, water, music, money. It has only one form. There is no plural.",
      "form": "Countable: **a banana / one banana / two bananas** · Uncountable: **rice** (no *a*, no *-s*, no number)",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "🍌", "en": "a banana → bananas (countable)", "id": "pisang: bisa dihitung" },
          { "emoji": "☂️", "en": "an umbrella → umbrellas (countable)", "id": "payung: bisa dihitung" },
          { "emoji": "🔋", "en": "a battery → batteries (countable)", "id": "baterai: bisa dihitung" },
          { "emoji": "🎵", "en": "a song → songs (countable)", "id": "lagu: bisa dihitung" },
          { "emoji": "🍚", "en": "rice (uncountable)", "id": "nasi / beras: tidak dihitung langsung" },
          { "emoji": "💧", "en": "water (uncountable)", "id": "air: tidak dihitung langsung" },
          { "emoji": "🎧", "en": "music (uncountable)", "id": "musik: tidak dihitung langsung" },
          { "emoji": "⚡", "en": "electricity (uncountable)", "id": "listrik: tidak dihitung langsung" }
        ],
        "caption": "A song is countable, but music is uncountable. The meaning is close, but the grammar is different."
      },
      "examples": [
        { "en": "I eat a banana every morning.", "note": "banana = countable" },
        { "en": "I eat rice every day.", "note": "rice = uncountable, no *a*, no *-s*" },
        { "en": "There's no electricity in the village tonight.", "note": "electricity = uncountable" },
        { "en": "It wasn't your fault. It was an accident.", "note": "accident = countable" }
      ],
      "id": "Kata benda bahasa Inggris dibagi dua. **Countable** (bisa dihitung): bisa pakai angka dan punya bentuk jamak, misalnya *one banana, two bananas*. **Uncountable** (tidak bisa dihitung): tidak pakai angka dan tidak punya bentuk jamak, misalnya *rice, water, music, money*. Hati-hati: artinya bisa mirip tapi tata bahasanya beda. *A song* (sebuah lagu) bisa dihitung, tapi *music* (musik) tidak."
    },
    {
      "heading": "a/an only with singular countable nouns",
      "en": "Use **a/an** only before a **singular countable** noun. Never use a/an with an uncountable noun: not *a rice*, not *a music*. Also, a singular countable noun **cannot stand alone**. It needs a word before it: *a*, *the*, *my*, *this*. But **plural** countable nouns and **uncountable** nouns can stand alone.",
      "visual": {
        "type": "table",
        "headers": ["Kind of noun", "Correct", "Can it stand alone?"],
        "rows": [
          ["singular countable", "a banana · the banana · my banana", "No ✗ (not *I want banana*)"],
          ["plural countable", "bananas · some bananas · the bananas", "Yes ✓ (*I like bananas.*)"],
          ["uncountable", "rice · some rice · the rice", "Yes ✓ (*I eat rice.*) but never *a rice* or *rices*"]
        ],
        "caption": "The only noun that always needs a word in front is the singular countable noun."
      },
      "examples": [
        { "en": "Do you want a banana?", "note": "not *Do you want banana?*" },
        { "en": "There's been an accident near the toll gate.", "note": "not *There's been accident*" },
        { "en": "Can you hear music?", "note": "uncountable alone: OK" },
        { "en": "Accidents can happen to anyone.", "note": "plural alone = accidents in general" }
      ],
      "id": "Bahasa Indonesia tidak punya *a/an*. Kita cukup bilang *Aku punya mobil*. Bahasa Inggris **tidak boleh**: kata benda tunggal yang bisa dihitung **wajib** punya kata di depannya (*a, the, my, this*). Jadi: *I have **a** car*, bukan *I have car*. Tapi kata benda jamak (*cars*) dan kata benda tak terhitung (*rice*) boleh berdiri sendiri. Dan ingat: *a/an* tidak pernah dipakai dengan uncountable: *a rice* salah."
    },
    {
      "heading": "Counting uncountable things: a bowl of, a bottle of",
      "en": "You cannot say *a rice* or *two waters* to mean an amount. Instead, count the **container** or the **piece**: a bowl of rice, a bottle of water, a grain of sand. The container word is countable, so it can be plural: two bowls of rice.",
      "form": "**a / two** + container + **of** + uncountable noun",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "🍚", "en": "a bowl of rice", "id": "semangkuk nasi" },
          { "emoji": "🥛", "en": "a glass of milk", "id": "segelas susu" },
          { "emoji": "🍶", "en": "two bottles of water", "id": "dua botol air" },
          { "emoji": "🍬", "en": "a packet of sugar", "id": "sebungkus gula" },
          { "emoji": "🏖️", "en": "a grain of sand", "id": "sebutir pasir" },
          { "emoji": "🍞", "en": "a loaf of bread", "id": "satu roti tawar utuh" }
        ],
        "caption": "This works like Indonesian *semangkuk, segelas, sebutir*."
      },
      "examples": [
        { "en": "Could I have a glass of water, please?" },
        { "en": "She bought two packets of rice at the minimarket." },
        { "en": "There's a grain of sand in my eye!" }
      ],
      "id": "Ini mirip sekali dengan bahasa Indonesia! Kita juga tidak bilang *dua air*, tapi *dua botol air*, *semangkuk nasi*, *sebutir pasir*. Dalam bahasa Inggris polanya: **a / two + wadah + of + kata benda**. Yang dihitung (dan bisa jamak) adalah wadahnya: *two bottle**s** of water*, bukan *two bottles of waters*."
    },
    {
      "heading": "some, any, many, much, few, little",
      "en": "**Some** and **any** work with both plural countable and uncountable nouns. But **many** and **few** go only with plural countable nouns. **Much** and **little** go only with uncountable nouns.",
      "visual": {
        "type": "table",
        "headers": ["Word", "plural countable (eggs)", "uncountable (rice)"],
        "rows": [
          ["some / any", "✓ some eggs · any eggs", "✓ some rice · any rice"],
          ["many / few", "✓ many eggs · a few eggs", "✗"],
          ["much / little", "✗", "✓ much rice · a little rice"]
        ],
        "caption": "Countable → many / few. Uncountable → much / little. Both → some / any."
      },
      "examples": [
        { "en": "We bought some mangoes and some juice.", "note": "some + both" },
        { "en": "Did you get any eggs? Did you get any milk?", "note": "any + both" },
        { "en": "There aren't many people here. There isn't much noise.", "note": "many + plural, much + uncountable" },
        { "en": "I have a few questions and a little time.", "note": "a few + plural, a little + uncountable" }
      ],
      "id": "**Some/any** aman untuk dua jenis. Tapi untuk *banyak* dan *sedikit* kamu harus memilih. Yang bisa dihitung: **many** (banyak) dan **few** (sedikit): *many friends, a few eggs*. Yang tidak bisa dihitung: **much** (banyak) dan **little** (sedikit): *much money, a little time*. Bahasa Indonesia cukup pakai *banyak* dan *sedikit* untuk semuanya, jadi ini sering terbalik. (Detailnya ada di unit 87.)"
    }
  ],
  "when": {
    "uses": [
      { "en": "Ask: can I put a **number** before it (one, two, three)? If yes, it is countable. Then it needs **a/an** (one thing) or **-s** (more than one).", "example": "I need a charger. I need two chargers.", "id": "Tanya dulu: bisa pakai angka? Kalau bisa, itu countable. Satu → pakai *a/an*. Lebih dari satu → tambah *-s*." },
      { "en": "If it is a **mass**, a liquid, a material or an idea (rice, water, sand, music, luck), it is usually uncountable. Use it **alone** or with **some**.", "example": "We need some water. I don't drink coffee.", "id": "Kalau bendanya berupa massa, cairan, bahan, atau hal abstrak (nasi, air, pasir, musik, keberuntungan), biasanya uncountable. Pakai sendiri atau dengan *some*." },
      { "en": "To give an **amount** of an uncountable thing, use a container or piece word + **of**.", "example": "Two cups of tea and a bowl of rice, please.", "id": "Untuk menyebut jumlah benda yang tak terhitung, pakai wadahnya: *a cup of, a bowl of*." },
      { "en": "To talk about things **in general**, use the **plural** (countable) or the noun **alone** (uncountable). No *a*, no *the*.", "example": "Cats are clean animals. Sugar is bad for your teeth.", "id": "Untuk membicarakan sesuatu secara umum: pakai bentuk jamak (countable) atau kata bendanya saja (uncountable)." }
    ],
    "signals": ["one / two / three → countable", "a / an → singular countable", "many / few → plural countable", "much / little → uncountable", "a glass of / a bowl of / a grain of → uncountable"],
    "pairs": [
      { "a": "I'd like a banana.", "b": "I like bananas.", "diff": "Left: **one** banana now. Right: bananas **in general**, so plural and no article.", "diff_id": "Kiri: minta satu pisang. Kanan: suka pisang secara umum, jadi pakai jamak." },
      { "a": "How many eggs do we have?", "b": "How much rice do we have?", "diff": "Eggs are countable → **many**. Rice is uncountable → **much**.", "diff_id": "Telur bisa dihitung → *many*. Nasi/beras tidak → *much*." },
      { "a": "Listen! I love this song.", "b": "I love music.", "diff": "*Song* is countable, so one song needs *this/a/the*. *Music* is uncountable and can stand alone.", "diff_id": "*Song* countable, jadi butuh *this/a*. *Music* uncountable, boleh berdiri sendiri." }
    ]
  },
  "sim": {
    "title": "Simulation: a, -s, or nothing?",
    "intro": "Pick a noun and a situation. See which form English needs.",
    "controls": [
      { "name": "noun", "label": "Which noun?", "options": [
        { "value": "banana", "label": "banana" },
        { "value": "umbrella", "label": "umbrella" },
        { "value": "rice", "label": "rice" },
        { "value": "music", "label": "music" }
      ] },
      { "name": "use", "label": "Situation?", "options": [
        { "value": "need", "label": "I need one / some" },
        { "value": "general", "label": "Talking in general" }
      ] }
    ],
    "results": {
      "banana|need": { "en": "I need **a banana** for my breakfast.", "note": "Singular countable → needs a/an.", "id": "Aku butuh sebuah pisang untuk sarapan." },
      "banana|general": { "en": "I like **bananas**.", "note": "Countable in general → plural, no article.", "id": "Aku suka pisang (secara umum)." },
      "umbrella|need": { "en": "It's raining. I need **an umbrella**.", "note": "Singular countable, vowel sound → an.", "id": "Hujan. Aku butuh payung." },
      "umbrella|general": { "en": "**Umbrellas** are cheap in the rainy season.", "note": "Countable in general → plural alone.", "id": "Payung murah di musim hujan (secara umum)." },
      "rice|need": { "en": "I need **some rice** for dinner.", "note": "Uncountable → some (or a bag of rice). Never *a rice*.", "id": "Aku butuh beras untuk makan malam." },
      "rice|general": { "en": "I eat **rice** every day.", "note": "Uncountable in general → the noun alone, no *-s*.", "id": "Aku makan nasi setiap hari." },
      "music|need": { "en": "I need **some music** to help me study.", "note": "Uncountable → some. Not *a music*.", "id": "Aku butuh musik supaya bisa belajar." },
      "music|general": { "en": "I love **music**.", "note": "Uncountable in general → alone. Not *musics*.", "id": "Aku suka musik." }
    }
  },
  "mistakes": [
    { "wrong": "He doesn't have car.", "right": "He doesn't have **a** car.", "why": "*Car* is singular and countable. It cannot stand alone. It needs *a*, *the*, *my*, etc.", "why_id": "Dalam bahasa Indonesia *Dia tidak punya mobil* sudah benar. Dalam bahasa Inggris, kata benda tunggal yang bisa dihitung wajib pakai *a/the/my*." },
    { "wrong": "I eat rices every day.", "right": "I eat **rice** every day.", "why": "*Rice* is uncountable. It has no plural.", "why_id": "*Rice* tidak bisa dihitung, jadi tidak ada bentuk jamak *rices*." },
    { "wrong": "Can I have a sugar in my tea?", "right": "Can I have **some** sugar in my tea?", "why": "*Sugar* is uncountable, so no *a*. Use *some*, or *a spoonful of sugar*.", "why_id": "*Sugar* uncountable, jadi tidak boleh pakai *a*. Pakai *some* atau *a spoonful of sugar* (sesendok gula)." },
    { "wrong": "How much friends do you have?", "right": "How **many** friends do you have?", "why": "*Friends* is plural countable → *many*.", "why_id": "*Friends* bisa dihitung → pakai *many*, bukan *much*." },
    { "wrong": "I want to buy two breads.", "right": "I want to buy two **loaves of** bread.", "why": "*Bread* is uncountable. Count the loaves.", "why_id": "*Bread* uncountable. Yang dihitung adalah *loaf* (satu roti utuh): *two loaves of bread*." }
  ],
  "vocab": [
    { "word": "accident", "meaning": "kecelakaan (countable)", "example": "There was an accident on the highway." },
    { "word": "luck", "meaning": "keberuntungan (uncountable)", "example": "Good luck with your exam!" },
    { "word": "electricity", "meaning": "listrik (uncountable)", "example": "The electricity went off at night." },
    { "word": "sand", "meaning": "pasir (uncountable)", "example": "There's sand in my shoes." },
    { "word": "battery", "meaning": "baterai (countable)", "example": "My phone needs a new battery." },
    { "word": "a grain of", "meaning": "sebutir", "example": "a grain of rice" },
    { "word": "a bowl of", "meaning": "semangkuk", "example": "a bowl of soup" },
    { "word": "a packet of", "meaning": "sebungkus", "example": "a packet of tea" },
    { "word": "queue", "meaning": "antrean (countable)", "example": "There was a long queue at the bank." }
  ],
  "listening": [
    { "task": "type", "say": "I need a bowl of rice." },
    { "task": "type", "say": "We don't have much money." },
    { "task": "mcq", "say": "There isn't any water in the bottle.", "q": "What is missing?", "options": ["water", "a bottle", "waters"], "answer": 0, "explain": "*There isn't any water*: the water is missing." },
    { "task": "mcq", "say": "She has a few friends in Bandung.", "q": "What do you hear?", "options": ["She has a few friends in Bandung.", "She has a friend in Bandung.", "She has few friend in Bandung."], "answer": 0 },
    { "task": "mcq", "say": "Two cups of coffee, please.", "q": "How many cups does the speaker want?", "options": ["one", "two", "three"], "answer": 1 }
  ],
  "practice": [
    { "type": "mcq", "q": "Which noun is **uncountable**?", "options": ["chair", "song", "water", "egg"], "answer": 2, "explain": "You cannot say *two waters* for an amount. **Water** is uncountable.", "explain_id": "*Water* tidak bisa dihitung langsung. Kita bilang *two bottles of water*." },
    { "type": "mcq", "q": "I'd like ___ apple, please.", "options": ["a", "an", "two"], "answer": 1, "explain": "*Apple* is singular countable and starts with a vowel sound → **an**.", "explain_id": "*Apple* tunggal dan dimulai bunyi vokal → *an*." },
    { "type": "mcq", "q": "Choose the correct sentence.", "options": ["I listen to a music every night.", "I listen to musics every night.", "I listen to music every night."], "answer": 2, "explain": "*Music* is uncountable: no *a*, no *-s*.", "explain_id": "*Music* uncountable: tanpa *a* dan tanpa *-s*." },
    { "type": "mcq", "q": "There aren't ___ people at the beach today.", "options": ["much", "many", "a little"], "answer": 1, "explain": "*People* is plural countable → **many**.", "explain_id": "*People* bisa dihitung (jamak) → *many*." },
    { "type": "gap", "q": "It's hot. Can I have a glass ___ water?", "answer": ["of"], "explain": "container + **of** + uncountable: a glass of water.", "explain_id": "Pola: wadah + *of* + kata benda: *a glass of water*." },
    { "type": "gap", "q": "Be careful. There's ___ water on the floor. (a / some)", "answer": ["some"], "explain": "*Water* is uncountable → **some**.", "explain_id": "*Water* uncountable → *some*." },
    { "type": "gap", "q": "We don't have ___ time. Hurry! (much / many)", "answer": ["much"], "explain": "*Time* is uncountable → **much**.", "explain_id": "*Time* (waktu) uncountable → *much*." },
    { "type": "gap", "q": "Do you have ___ umbrella? It's raining.", "answer": ["an"], "explain": "*Umbrella* is singular countable with a vowel sound → **an**.", "explain_id": "*Umbrella* tunggal, bunyi vokal → *an*." },
    { "type": "fix", "q": "My sister is looking for job.", "answer": ["My sister is looking for a job.", "My sister's looking for a job.", "My sister is looking for work.", "My sister's looking for work."], "explain": "*Job* is singular countable. It needs **a**.", "explain_id": "*Job* tunggal dan bisa dihitung, jadi wajib pakai *a*." },
    { "type": "fix", "q": "I bought three breads at the bakery.", "answer": ["I bought three loaves of bread at the bakery.", "I bought some bread at the bakery.", "I bought bread at the bakery.", "I bought three loaves at the bakery."], "explain": "*Bread* is uncountable. Say **three loaves of bread** or **some bread**.", "explain_id": "*Bread* uncountable. Hitung *loaf*-nya: *three loaves of bread*." },
    { "type": "order", "words": ["two", "of", "bottles", "bought", "I", "water"], "answer": ["I bought two bottles of water."], "explain": "Count the container: **two bottles of** water.", "explain_id": "Yang jamak adalah wadahnya: *two bottles of water*." },
    { "type": "order", "words": ["eat", "every", "rice", "we", "day"], "answer": ["We eat rice every day.", "Every day we eat rice."], "explain": "Uncountable noun alone, in general: **rice**.", "explain_id": "Kata benda uncountable secara umum: cukup *rice*." }
  ],
  "test": [
    { "type": "mcq", "q": "Which noun is **countable**?", "options": ["sand", "luck", "battery", "electricity"], "answer": 2, "explain": "*one battery, two batteries* → **battery** is countable." },
    { "type": "mcq", "q": "I need ___ new phone.", "options": ["a", "an", "some", "-"], "answer": 0, "explain": "Singular countable, consonant sound → **a** new phone." },
    { "type": "mcq", "q": "How ___ sugar do you want in your tea?", "options": ["many", "much", "few", "a few"], "answer": 1, "explain": "*Sugar* is uncountable → **much**." },
    { "type": "gap", "q": "There was ___ accident at the crossroads this morning.", "answer": ["an"], "explain": "*Accident* is singular countable, vowel sound → **an**." },
    { "type": "gap", "q": "I'd like a bowl ___ soup, please.", "answer": ["of"], "explain": "a bowl **of** soup." },
    { "type": "gap", "q": "I have a ___ things to do before I go. (few / little)", "answer": ["few"], "explain": "*Things* is plural countable → **a few**." },
    { "type": "fix", "q": "She gave me a good luck card and a money.", "answer": ["She gave me a good luck card and some money.", "She gave me a good luck card and money."], "explain": "*Money* is uncountable: no *a*. Use **some money**." },
    { "type": "order", "words": ["any", "milk", "is", "there", "left?"], "answer": ["Is there any milk left?"], "explain": "*any* + uncountable in a question." },
    { "type": "listen", "task": "type", "say": "Do you want a cup of tea?", "explain": "*a cup of tea*: count the cup, not the tea." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["Dogs are friendly animals.", "Dog is friendly animal.", "A dogs are friendly animals.", "The dog are friendly animals."], "answer": 0, "explain": "In general, use the **plural** alone: Dogs are friendly animals." }
  ],
  "summary": {
    "en": [
      "**Countable** nouns can take numbers: a banana, two bananas.",
      "**Uncountable** nouns have no plural and no *a/an*: rice, water, music, money.",
      "A singular countable noun **cannot stand alone**: *a car*, *my car*, never just *car*.",
      "Count uncountable things with a container: **a bowl of** rice, **a glass of** water.",
      "**many / few** + plural countable · **much / little** + uncountable · **some / any** + both."
    ],
    "id": [
      "Countable = bisa dihitung (*a banana, two bananas*).",
      "Uncountable = tidak bisa dihitung, tanpa *a/an* dan tanpa *-s* (*rice, water, money*).",
      "Kata benda tunggal yang bisa dihitung **wajib** pakai *a/the/my*. *I have car* salah.",
      "Untuk menghitung uncountable, pakai wadahnya: *a bowl of rice* (semangkuk nasi).",
      "*many/few* untuk yang bisa dihitung, *much/little* untuk yang tidak, *some/any* untuk keduanya."
    ]
  }
});
