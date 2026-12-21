registerUnit({
  "id": "u142",
  "hook": "Your neighbour's music is too loud. You knock and ask: *Could you **turn it down**, please?* He says: *Sure. Sorry!* *up* and *down* often show a direction, but here *down* means **less**.",
  "hook_id": "Musik tetanggamu terlalu keras. Kamu mengetuk pintu: *Could you turn it down, please?* (bisa dikecilkan?). *up* dan *down* sering menunjukkan arah naik/turun, tapi di sini *down* berarti **lebih sedikit/lebih kecil**.",
  "explain": [
    {
      "heading": "up and down for physical actions",
      "en": "Compare these pairs. **up** = higher, **down** = lower.",
      "visual": {
        "type": "table",
        "headers": ["up ⬆️", "down ⬇️", "Indonesian"],
        "rows": [
          ["put something **up** (on a wall)", "take something **down** (from a wall)", "memasang / menurunkan (poster, foto)"],
          ["pick something **up**", "put something **down**", "mengambil, memungut / meletakkan"],
          ["stand **up**", "sit **down** / bend **down** / lie **down**", "berdiri / duduk, membungkuk, berbaring"],
          ["turn something **up** 🔊", "turn something **down** 🔉", "membesarkan / mengecilkan (volume, panas)"]
        ]
      },
      "examples": [
        { "en": "I put a poster up in my room. Later I took it down.", "note": "put up / take down" },
        { "en": "There's a 1,000 note on the floor. Pick it up!", "note": "pronoun in the middle" },
        { "en": "The oven is too hot. Turn it down a bit.", "note": "turn down = less heat" },
        { "en": "I bent down to tie my shoelaces." }
      ],
      "id": "Pasangan **up / down**: *put up* (memasang di dinding) ↔ *take down* (menurunkan). *pick up* (memungut) ↔ *put down* (meletakkan). *stand up* ↔ *sit down*. **turn up** = membesarkan volume/panas, **turn down** = mengecilkan. Jangan *turn up* kalau maksudnya mengecilkan!"
    },
    {
      "heading": "down = to the ground: knock down, cut down, burn down",
      "en": "**knock down** a building = destroy it. **cut down** a tree. **blow down** = wind makes it fall. **be knocked down** by a car = be hit and fall. **burn down** = be destroyed by fire.",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "🏚️🚜", "en": "They knocked down the old cinema.", "id": "Mereka merobohkan bioskop tua itu." },
          { "emoji": "🌳🪓", "en": "Why did you cut down that tree?", "id": "Kenapa kamu menebang pohon itu?" },
          { "emoji": "🌪️🏠", "en": "The storm blew down several houses.", "id": "Badai merobohkan beberapa rumah." },
          { "emoji": "🔥🏠", "en": "The warehouse burnt down last night.", "id": "Gudang itu habis terbakar tadi malam." }
        ]
      },
      "examples": [
        { "en": "A woman was knocked down by a motorbike and taken to hospital.", "note": "passive" },
        { "en": "The firefighters arrived before the house burnt down.", "note": "no object" },
        { "en": "Many old buildings are being knocked down to make space for malls." }
      ],
      "id": "**down** = jatuh ke tanah, roboh. **knock down** = merobohkan bangunan. **cut down** = menebang. **blow down** = roboh karena angin. **be knocked down** = ditabrak sampai jatuh. **burn down** = habis terbakar."
    },
    {
      "heading": "down = getting less: slow down, calm down, cut down on",
      "en": "**down** can mean *less*: less speed, less anger, less of a habit. **slow down** = go more slowly. **calm (somebody) down** = become calmer, or make somebody calmer. **cut down (on something)** = eat, drink or do something less often.",
      "form": "slow **down** · calm (somebody) **down** · cut **down on** + noun",
      "examples": [
        { "en": "You're driving too fast. Slow down! 🚗💨", "note": "less speed" },
        { "en": "Calm down. Getting angry won't help.", "note": "less anger" },
        { "en": "I'm trying to cut down on sugar. I eat too much of it.", "note": "less of a habit" }
      ],
      "id": "**down** = **berkurang**. **slow down** = memperlambat. **calm down** = tenang / menenangkan. **cut down on** = mengurangi (gula, kopi, rokok). Perhatikan *cut down on* + kata benda: *cut down on coffee*."
    },
    {
      "heading": "Other verbs + down",
      "en": "These phrasal verbs with **down** have special meanings.",
      "visual": {
        "type": "table",
        "headers": ["phrasal verb", "meaning", "Indonesian", "example"],
        "rows": [
          ["break down", "stop working (car, machine, a relationship)", "mogok, rusak; gagal (hubungan)", "The lift broke down again."],
          ["close down / shut down", "stop doing business", "tutup (usaha)", "The bookshop closed down last year."],
          ["let somebody down", "disappoint them", "mengecewakan", "I trusted you. Don't let me down."],
          ["turn somebody / something down", "refuse an offer, a request", "menolak", "She turned down the job offer."],
          ["write something down ✍️", "write it on paper to keep it", "mencatat", "Write down my number."]
        ]
      },
      "examples": [
        { "en": "Their marriage broke down after two years.", "note": "relationships too" },
        { "en": "I applied for the scholarship but I was turned down.", "note": "passive: was refused" },
        { "en": "I don't want to forget your address. Let me write it down." }
      ],
      "id": "**break down** = mogok/rusak (mesin) atau gagal (pernikahan). **close / shut down** = usaha tutup permanen. **let somebody down** = mengecewakan. **turn down** = menolak (tawaran, lamaran). **write down** = mencatat di kertas."
    }
  ],
  "when": {
    "uses": [
      { "en": "Use **up / down** for physical direction: pick up, put down, stand up, sit down.", "example": "Please sit down.", "id": "Untuk arah naik/turun secara fisik." },
      { "en": "Use **turn up / turn down** for volume and heat.", "example": "Turn up the TV. I can't hear.", "id": "Untuk volume dan suhu." },
      { "en": "Use **down** for *less*: slow down, calm down, cut down on.", "example": "Cut down on fried food.", "id": "down = berkurang." },
      { "en": "Use **turn down** for refusing and **let down** for disappointing.", "example": "He turned down my invitation.", "id": "turn down = menolak, let down = mengecewakan." }
    ],
    "pairs": [
      { "a": "Turn the music up.", "b": "Turn the music down.", "diff": "**up** = louder. **down** = quieter.", "diff_id": "up = lebih keras. down = lebih pelan." },
      { "a": "I turned down the radio.", "b": "I turned down the job.", "diff": "Same phrasal verb, two meanings: make quieter / refuse.", "diff_id": "Kiri: mengecilkan suara. Kanan: menolak pekerjaan." },
      { "a": "The car broke down.", "b": "The shop closed down.", "diff": "**break down** = stop working. **close down** = stop doing business.", "diff_id": "break down = mogok. close down = tutup usaha." }
    ]
  },
  "sim": {
    "title": "Simulation: up or down?",
    "intro": "Choose a thing and a direction.",
    "controls": [
      { "name": "thing", "label": "Thing", "options": [
        { "value": "tv", "label": "the TV volume 🔊" },
        { "value": "poster", "label": "a poster 🖼️" },
        { "value": "bag", "label": "a heavy bag 🎒" },
        { "value": "you", "label": "yourself 🧍" }
      ] },
      { "name": "dir", "label": "Direction", "options": [
        { "value": "up", "label": "up ⬆️" },
        { "value": "down", "label": "down ⬇️" }
      ] }
    ],
    "results": {
      "tv|up": { "en": "Can you **turn** the TV **up**? I can't hear it.", "note": "turn up = louder", "id": "Bisa besarkan suara TV-nya? Aku nggak dengar." },
      "tv|down": { "en": "Please **turn** it **down**. The baby is sleeping.", "note": "turn down = quieter", "id": "Tolong kecilkan. Bayinya tidur." },
      "poster|up": { "en": "I **put** a poster **up** on the wall.", "note": "put up = fix on a wall", "id": "Aku memasang poster di dinding." },
      "poster|down": { "en": "I didn't like it, so I **took** it **down**.", "note": "take down = remove from a wall", "id": "Aku tidak suka, jadi aku menurunkannya." },
      "bag|up": { "en": "Can you **pick up** that bag? It's heavy.", "note": "pick up = lift", "id": "Bisa angkat tas itu? Berat." },
      "bag|down": { "en": "**Put** the bag **down** here.", "note": "put down = place it", "id": "Taruh tasnya di sini." },
      "you|up": { "en": "Everyone **stood up** when the teacher came in.", "note": "stand up", "id": "Semua berdiri saat guru masuk." },
      "you|down": { "en": "Please **sit down** and wait.", "note": "sit down", "id": "Silakan duduk dan tunggu." }
    }
  },
  "mistakes": [
    { "wrong": "The music is too loud. Turn it up.", "right": "The music is too loud. Turn it **down**.", "why": "Quieter → **turn down**. *turn up* = louder.", "why_id": "Mengecilkan → **turn down**. *turn up* = membesarkan." },
    { "wrong": "I can't remember his number, so I wrote it up.", "right": "I can't remember his number, so I wrote it **down**.", "why": "Write on paper to keep the information → **write down**.", "why_id": "Mencatat → **write down**." },
    { "wrong": "She turned down it.", "right": "She turned **it down**.", "why": "Pronoun in the middle.", "why_id": "*it* di tengah." },
    { "wrong": "I'm trying to cut down coffee.", "right": "I'm trying to cut down **on** coffee.", "why": "**cut down on** + noun.", "why_id": "Mengurangi → **cut down on** + kata benda." },
    { "wrong": "The bus broke on the way to Bogor.", "right": "The bus broke **down** on the way to Bogor.", "why": "A vehicle stops working → **break down**.", "why_id": "Mogok → **break down**." }
  ],
  "vocab": [
    { "word": "put up / take down", "meaning": "memasang / menurunkan", "example": "We put up the decorations." },
    { "word": "pick up", "meaning": "memungut, mengangkat", "example": "Pick up your toys." },
    { "word": "turn up / turn down", "meaning": "membesarkan / mengecilkan (volume, panas)", "example": "Turn down the AC." },
    { "word": "knock down", "meaning": "merobohkan; menabrak", "example": "They knocked down the old wall." },
    { "word": "burn down", "meaning": "habis terbakar", "example": "The market burnt down." },
    { "word": "slow down", "meaning": "memperlambat", "example": "Slow down near the school." },
    { "word": "calm down", "meaning": "tenang, menenangkan", "example": "Calm down and breathe." },
    { "word": "cut down on", "meaning": "mengurangi", "example": "Cut down on salt." },
    { "word": "break down", "meaning": "mogok, rusak", "example": "My car broke down." },
    { "word": "let somebody down", "meaning": "mengecewakan", "example": "Don't let your team down." }
  ],
  "listening": [
    { "task": "type", "say": "Could you turn the music down?" },
    { "task": "type", "say": "Please write down your name." },
    { "task": "mcq", "say": "I was offered the job, but I turned it down.", "q": "What did the speaker do?", "options": ["Accepted the job", "Refused the job", "Lost the job"], "answer": 1, "explain": "*turn down* an offer = refuse it." },
    { "task": "mcq", "say": "The little shop on our street closed down.", "q": "What happened to the shop?", "options": ["It closed for the night.", "It stopped doing business.", "It moved upstairs."], "answer": 1, "explain": "*close down* = stop doing business." },
    { "task": "mcq", "say": "I'm trying to cut down on sweet drinks.", "q": "What is the speaker doing?", "options": ["Drinking fewer sweet drinks", "Buying sweet drinks", "Stopping all drinks"], "answer": 0, "explain": "*cut down on* = have less." }
  ],
  "practice": [
    { "type": "mcq", "q": "I can't hear the radio. Can you turn it ___?", "options": ["up", "down", "off"], "answer": 0, "explain": "Louder → **turn up**.", "explain_id": "Lebih keras → **turn up**." },
    { "type": "mcq", "q": "You can always count on Pak Joko. He never ___.", "options": ["lets you down", "lets you up", "lets down you"], "answer": 0, "explain": "Disappoint → **let somebody down**; pronoun in the middle.", "explain_id": "Mengecewakan → **let you down**." },
    { "type": "mcq", "q": "The old school was ___ to build a car park.", "options": ["knocked down", "broken down", "let down"], "answer": 0, "explain": "Destroy a building → **knock down**.", "explain_id": "Merobohkan bangunan → **knock down**." },
    { "type": "gap", "q": "There's a wallet on the floor. Can you pick it ___?", "answer": ["up"], "explain": "**pick up** = lift from the floor.", "explain_id": "Memungut → **pick up**." },
    { "type": "gap", "q": "He stopped writing and put ___ his pen.", "answer": ["down"], "explain": "**put down** = place it.", "explain_id": "Meletakkan → **put down**." },
    { "type": "gap", "q": "You're speaking too fast. Please slow ___.", "answer": ["down"], "explain": "Go more slowly → **slow down**.", "explain_id": "Memperlambat → **slow down**." },
    { "type": "gap", "q": "The doctor told me to cut down ___ salt.", "answer": ["on"], "explain": "**cut down on** + noun.", "explain_id": "**cut down on** + kata benda." },
    { "type": "gap", "q": "Their washing machine has broken ___ three times this year.", "answer": ["down"], "explain": "Stop working → **break down**.", "explain_id": "Rusak → **break down**." },
    { "type": "gap", "q": "Hang on, let me write ___ the address before I forget.", "answer": ["down"], "explain": "**write down** = write on paper.", "explain_id": "Mencatat → **write down**." },
    { "type": "order", "words": ["down", "the", "they", "offer", "turned"], "answer": ["They turned down the offer.", "They turned the offer down."], "explain": "Refuse → **turn down**.", "explain_id": "Menolak → **turn down**." },
    { "type": "order", "words": ["took", "the", "I", "down", "pictures"], "answer": ["I took the pictures down.", "I took down the pictures."], "explain": "Remove from the wall → **take down**.", "explain_id": "Menurunkan dari dinding → **take down**." },
    { "type": "fix", "q": "Please calm. There's no problem.", "answer": ["Please calm down. There's no problem."], "explain": "Become calmer → **calm down**.", "explain_id": "Tenang → **calm down**." },
    { "type": "fix", "q": "The wind was so strong that it blew the tree.", "answer": ["The wind was so strong that it blew the tree down.", "The wind was so strong that it blew down the tree."], "explain": "Make it fall → **blow down**.", "explain_id": "Merobohkan karena angin → **blow down**." }
  ],
  "test": [
    { "type": "mcq", "q": "\"Is that the café where we met?\" \"Yes, but it ___ last year.\"", "options": ["closed down", "broke down", "let down", "turned down"], "answer": 0, "explain": "Stopped doing business → **closed down**." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["The heater is too hot. Turn down it.", "The heater is too hot. Turn it down.", "The heater is too hot. Turn it up.", "The heater is too hot. Down turn it."], "answer": 1, "explain": "Less heat, pronoun in the middle → **turn it down**." },
    { "type": "mcq", "q": "A cyclist was ___ by a bus near the station. He's in hospital.", "options": ["knocked down", "cut down", "slowed down", "put down"], "answer": 0, "explain": "Hit and fall → **be knocked down**." },
    { "type": "gap", "q": "The house burnt ___ before the firefighters arrived.", "answer": ["down"], "explain": "Destroyed by fire → **burn down**." },
    { "type": "gap", "q": "I applied to three universities, but I was turned ___ by all of them.", "answer": ["down"], "explain": "Refused → **turned down**." },
    { "type": "gap", "q": "When the president came in, everyone stood ___.", "answer": ["up"], "explain": "**stand up**." },
    { "type": "gap", "q": "Your sister is very upset. Try to calm her ___.", "answer": ["down"], "explain": "Make somebody calmer → **calm somebody down**." },
    { "type": "order", "words": ["let", "I", "want", "don't", "down", "you", "to"], "answer": ["I don't want to let you down."], "explain": "**let somebody down**: pronoun in the middle." },
    { "type": "fix", "q": "We need a ladder to put up it.", "answer": ["We need a ladder to put it up."], "explain": "Pronoun in the middle: **put it up**." },
    { "type": "listen", "task": "type", "say": "Our car broke down on the toll road.", "explain": "**break down** = stop working." }
  ],
  "summary": {
    "en": [
      "Physical pairs: **put up / take down**, **pick up / put down**, **stand up / sit down**, **turn up / turn down**.",
      "To the ground: **knock down**, **cut down**, **blow down**, **burn down**, *be knocked down* by a car.",
      "down = less: **slow down**, **calm down**, **cut down on** + noun.",
      "**break down**, **close / shut down**, **let somebody down**, **turn down** (refuse), **write down**.",
      "Pronoun in the middle: *turn it down, write it down, let me down*."
    ],
    "id": [
      "Pasangan up/down: memasang/menurunkan, memungut/meletakkan, berdiri/duduk, besarkan/kecilkan.",
      "knock down = merobohkan, cut down = menebang, burn down = habis terbakar.",
      "down = berkurang: slow down, calm down, cut down on.",
      "break down = mogok, close down = tutup usaha, let down = mengecewakan, turn down = menolak, write down = mencatat.",
      "Kata ganti di tengah: turn **it** down."
    ]
  }
});
