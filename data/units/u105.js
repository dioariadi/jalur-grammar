registerUnit({
  "id": "u105",
  "hook": "You want to go from Jakarta to Bandung. The train costs 150,000. A travel bus costs 100,000. Your friend says: *Take the bus. It's **cheaper**.* You answer: *But the train is **more comfortable** and **faster** than the bus.* You are comparing two things.",
  "hook_id": "Kamu mau ke Bandung. Kereta 150.000, bus travel 100.000. Temanmu bilang: *The bus is cheaper* (busnya lebih murah). Kamu jawab: *The train is more comfortable* (keretanya lebih nyaman). Bahasa Indonesia cukup pakai **lebih**, tapi bahasa Inggris punya dua cara: **-er** untuk kata pendek dan **more** untuk kata panjang.",
  "explain": [
    {
      "heading": "Comparing two things: -er / more … than",
      "en": "A **comparative** (bentuk 'lebih') compares **two** things. Short words take **-er** (cheaper). Long words take **more** (more comfortable). After a comparative, use **than** + the other thing.",
      "form": "A is **cheaper than** B · A is **more comfortable than** B",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "🚆", "en": "The train: 150,000 · 2.5 hours · big seats", "id": "Kereta: 150.000 · 2,5 jam · kursi lebar" },
          { "emoji": "🚌", "en": "The bus: 100,000 · 3.5 hours · small seats", "id": "Bus: 100.000 · 3,5 jam · kursi sempit" },
          { "emoji": "💰", "en": "The bus is cheaper than the train.", "id": "Bus lebih murah daripada kereta." },
          { "emoji": "⚡", "en": "The train is faster and more comfortable than the bus.", "id": "Kereta lebih cepat dan lebih nyaman daripada bus." }
        ],
        "caption": "-er for short words, more for long words, then than."
      },
      "examples": [
        { "en": "It's cheaper to cook at home than to eat out." },
        { "en": "Going by plane is more expensive than going by train." },
        { "en": "My new phone is lighter than my old one." }
      ],
      "id": "**Comparative** = bentuk 'lebih'. Untuk kata pendek tambahkan **-er** (*cheap → cheaper* = lebih murah). Untuk kata panjang pakai **more** (*more comfortable* = lebih nyaman). Lalu **than** = daripada."
    },
    {
      "heading": "Short or long? -er or more?",
      "en": "Use **-er** for **one-syllable** words, and for **two-syllable** words that end in **-y** (easy → easier). Use **more** for other words of two or more syllables, and for **adverbs ending in -ly** (more slowly). A few two-syllable adjectives can take either: **clever, narrow, quiet, shallow, simple**.",
      "visual": {
        "type": "table",
        "headers": ["word type", "rule", "examples"],
        "rows": [
          ["1 syllable", "+ -er", "cheap → cheaper · fast → faster · old → older"],
          ["2 syllables ending in -y", "-y → -ier", "easy → easier · early → earlier · lucky → luckier · pretty → prettier"],
          ["2+ syllables (other)", "more + word", "more modern · more careful · more expensive · more comfortable"],
          ["adverbs in -ly", "more + adverb", "more slowly · more seriously · more quietly"],
          ["either way", "-er or more", "quieter / more quiet · simpler / more simple · cleverer / more clever"]
        ],
        "caption": "Never both: not more cheaper."
      },
      "examples": [
        { "en": "The exam was easier than I expected." },
        { "en": "Can you speak more slowly, please?", "note": "adverb -ly → more" },
        { "en": "It's noisy here. Let's go somewhere quieter. (or more quiet)" },
        { "en": "I'd like a more reliable car." }
      ],
      "id": "Kata **satu suku kata** → **-er**. Kata dua suku kata yang berakhiran **-y** → **-ier** (easy → easier). Kata panjang lainnya → **more**. Adverb berakhiran **-ly** → **more** (*more slowly*). Beberapa kata (quiet, simple, clever, narrow, shallow) boleh dua-duanya. Jangan pakai keduanya sekaligus: *more cheaper* salah."
    },
    {
      "heading": "Spelling rules for -er",
      "en": "When you add **-er**, the spelling can change.",
      "visual": {
        "type": "table",
        "headers": ["the word ends in…", "do this", "examples"],
        "rows": [
          ["-e", "add only -r", "large → larger · nice → nicer · late → later"],
          ["one vowel + one consonant", "double the consonant", "big → bigger · hot → hotter · thin → thinner · wet → wetter"],
          ["consonant + -y", "-y → -ier", "busy → busier · heavy → heavier · dry → drier"],
          ["two vowels + consonant, or two consonants", "just add -er", "cheap → cheaper · cool → cooler · warm → warmer"]
        ]
      },
      "examples": [
        { "en": "Jakarta is hotter than Bandung." },
        { "en": "This box is bigger, but that one is heavier." },
        { "en": "Let's meet a bit later." }
      ],
      "id": "Aturan ejaan: berakhiran **-e** cukup tambah **-r** (*large → larger*). Satu vokal + satu konsonan → konsonannya **digandakan** (*big → bigger, hot → hotter*). Konsonan + **-y** → **-ier** (*busy → busier*)."
    },
    {
      "heading": "Irregular: better, worse, further",
      "en": "A few words have their own comparative form. **good / well → better**. **bad / badly → worse**. **far → further** (or farther). **further** can also mean **more / extra**.",
      "visual": {
        "type": "table",
        "headers": ["word", "comparative", "example"],
        "rows": [
          ["good / well", "better", "This phone is better than my old one. / I feel better today."],
          ["bad / badly", "worse", "The traffic is worse than yesterday."],
          ["far", "further / farther", "The station is further than I thought."],
          ["further = more", "further", "Call us if you need further information."]
        ],
        "caption": "Not gooder, not more good, not badder."
      },
      "examples": [
        { "en": "'How's your cold?' 'Worse, I'm afraid.'" },
        { "en": "You did better in the test than last time." },
        { "en": "We walked further than we planned." }
      ],
      "id": "Bentuk tidak beraturan: **good/well → better** (lebih baik), **bad/badly → worse** (lebih buruk), **far → further / farther** (lebih jauh). **further** juga berarti **tambahan**: *further information* = informasi tambahan."
    }
  ],
  "when": {
    "uses": [
      { "en": "You compare **two** things, people, places or ways of doing something.", "example": "Surabaya is bigger than Malang.", "id": "Membandingkan **dua** hal." },
      { "en": "You **choose** between two options and give a reason.", "example": "Let's take a Grab. It's faster.", "id": "**Memilih** satu dari dua dan memberi alasan." },
      { "en": "You compare **now** with **before**, or with what you expected.", "example": "The test was harder than I expected.", "id": "Membandingkan **sekarang** dengan sebelumnya atau dengan dugaan." },
      { "en": "You ask someone to change **how** they do something.", "example": "Could you talk more quietly?", "id": "Meminta orang melakukan sesuatu dengan cara yang 'lebih…'." }
    ],
    "signals": ["than", "a bit", "than I expected", "than usual", "than before", "which is …er?"],
    "pairs": [
      { "a": "This hotel is cheaper.", "b": "This hotel is more expensive.", "diff": "**cheap** is short → -er. **expensive** is long → more.", "diff_id": "*cheap* pendek → -er. *expensive* panjang → more." },
      { "a": "It's easier.", "b": "It's more difficult.", "diff": "**easy** ends in -y → easier. **difficult** is long → more.", "diff_id": "*easy* berakhiran -y → easier. *difficult* panjang → more." },
      { "a": "She's a better cook than me.", "b": "She cooks better than me.", "diff": "**good** (adjective) and **well** (adverb) both become **better**.", "diff_id": "good dan well sama-sama menjadi better." }
    ]
  },
  "sim": {
    "title": "Simulation: make the comparative",
    "intro": "Pick a word and choose whether you add a second thing with than.",
    "controls": [
      { "name": "word", "label": "Word", "options": [ { "value": "cheap", "label": "cheap" }, { "value": "big", "label": "big" }, { "value": "easy", "label": "easy" }, { "value": "expensive", "label": "expensive" }, { "value": "slowly", "label": "slowly" }, { "value": "bad", "label": "bad" } ] },
      { "name": "than", "label": "Add than?", "options": [ { "value": "alone", "label": "No" }, { "value": "than", "label": "Yes, + than" } ] }
    ],
    "results": {
      "cheap|alone": { "en": "Let's eat at the warung. It's **cheaper**.", "note": "1 syllable → + -er", "id": "Makan di warung saja. Lebih murah." },
      "cheap|than": { "en": "The warung is **cheaper than** the mall food court.", "note": "comparative + than", "id": "Warung lebih murah daripada food court di mal." },
      "big|alone": { "en": "I need a **bigger** bag.", "note": "one vowel + one consonant → double: bigger", "id": "Aku butuh tas yang lebih besar." },
      "big|than": { "en": "Your room is **bigger than** mine.", "note": "bigger + than", "id": "Kamarmu lebih besar daripada kamarku." },
      "easy|alone": { "en": "Try this exercise. It's **easier**.", "note": "-y → -ier", "id": "Coba latihan ini. Lebih mudah." },
      "easy|than": { "en": "The second test was **easier than** the first one.", "note": "easier + than", "id": "Ujian kedua lebih mudah daripada yang pertama." },
      "expensive|alone": { "en": "The blue shirt is nice, but it's **more expensive**.", "note": "Long word → more + word", "id": "Kemeja birunya bagus, tapi lebih mahal." },
      "expensive|than": { "en": "Flying is **more expensive than** taking the ferry.", "note": "more expensive + than", "id": "Naik pesawat lebih mahal daripada naik kapal feri." },
      "slowly|alone": { "en": "Please drive **more slowly**.", "note": "Adverb in -ly → more + adverb", "id": "Tolong menyetir lebih pelan." },
      "slowly|than": { "en": "The old ferry moves **more slowly than** the new one.", "note": "more slowly + than", "id": "Kapal feri lama bergerak lebih lambat daripada yang baru." },
      "bad|alone": { "en": "The traffic is **worse** today.", "note": "Irregular: bad → worse", "id": "Lalu lintas hari ini lebih parah." },
      "bad|than": { "en": "My cough is **worse than** yesterday.", "note": "worse + than (not badder)", "id": "Batukku lebih parah daripada kemarin." }
    }
  },
  "mistakes": [
    { "wrong": "My car is more faster than yours.", "right": "My car is **faster** than yours.", "why": "Use **-er** or **more**, never both.", "why_id": "Pakai **-er** atau **more**, jangan dua-duanya." },
    { "wrong": "This shop is more cheap.", "right": "This shop is **cheaper**.", "why": "*cheap* has one syllable → **cheaper**.", "why_id": "*cheap* satu suku kata → **cheaper**." },
    { "wrong": "Bali is more hot than Bandung.", "right": "Bali is **hotter** than Bandung.", "why": "Short word → -er, and double the t: **hotter**.", "why_id": "Kata pendek → -er, dan t digandakan: **hotter**." },
    { "wrong": "Your idea is gooder than mine.", "right": "Your idea is **better** than mine.", "why": "**good → better** (irregular).", "why_id": "good → **better** (tidak beraturan)." },
    { "wrong": "Rina is taller from me.", "right": "Rina is taller **than** me.", "why": "After a comparative, use **than**, not from. (In Indonesian: *daripada* → **than**.)", "why_id": "Setelah bentuk 'lebih' pakai **than** (= daripada), bukan *from*." }
  ],
  "vocab": [
    { "word": "cheap", "meaning": "murah", "example": "Street food is cheaper than restaurant food." },
    { "word": "expensive", "meaning": "mahal", "example": "Taxis are more expensive than buses." },
    { "word": "comfortable", "meaning": "nyaman", "example": "This chair is more comfortable." },
    { "word": "crowded", "meaning": "ramai, penuh sesak", "example": "The mall is more crowded on Sundays." },
    { "word": "lucky", "meaning": "beruntung", "example": "You were luckier than me." },
    { "word": "early", "meaning": "awal, pagi-pagi", "example": "Let's leave earlier tomorrow." },
    { "word": "reliable", "meaning": "dapat diandalkan", "example": "I need a more reliable laptop." },
    { "word": "further", "meaning": "lebih jauh; tambahan", "example": "Do you have any further questions?" },
    { "word": "worse", "meaning": "lebih buruk", "example": "The weather is getting worse." }
  ],
  "listening": [
    { "task": "type", "say": "The bus is cheaper than the train." },
    { "task": "type", "say": "Could you speak more slowly?" },
    { "task": "mcq", "say": "My new apartment is bigger, but it's further from the office.", "q": "What is true about the new apartment?", "options": ["It's smaller and closer.", "It's bigger and further away.", "It's cheaper."], "answer": 1, "explain": "*bigger* = larger in size; *further* = a longer distance away." },
    { "task": "mcq", "say": "The second film was worse than the first one.", "q": "Which film was better?", "options": ["The first one", "The second one", "They were the same"], "answer": 0, "explain": "The second was *worse*, so the first was better." }
  ],
  "practice": [
    { "type": "gap", "q": "An elephant is ___ (big) than a horse.", "answer": ["bigger"], "explain": "Double the g: **bigger**.", "explain_id": "g digandakan: bigger." },
    { "type": "gap", "q": "This exercise is ___ (easy) than the last one.", "answer": ["easier"], "explain": "-y → **-ier**.", "explain_id": "-y menjadi -ier." },
    { "type": "gap", "q": "A laptop is ___ (expensive) than a tablet.", "answer": ["more expensive"], "explain": "Long word → **more expensive**.", "explain_id": "Kata panjang → more expensive." },
    { "type": "gap", "q": "Today is ___ (hot) than yesterday.", "answer": ["hotter"], "explain": "Double the t: **hotter**.", "explain_id": "t digandakan: hotter." },
    { "type": "mcq", "q": "Can you walk ___? I can't keep up.", "options": ["more slowly", "slowlier", "more slower"], "answer": 0, "explain": "Adverb in -ly → **more slowly**.", "explain_id": "Adverb -ly → more slowly." },
    { "type": "mcq", "q": "I feel much ___ today. My headache has gone.", "options": ["gooder", "better", "more good"], "answer": 1, "explain": "good / well → **better**.", "explain_id": "good/well → better." },
    { "type": "mcq", "q": "Which is correct?", "options": ["more large", "larger", "largeer"], "answer": 1, "explain": "Ends in -e → add only **-r**: larger.", "explain_id": "Berakhiran -e → cukup tambah -r." },
    { "type": "gap", "q": "The traffic in Jakarta is ___ (bad) than in Yogya.", "answer": ["worse"], "explain": "bad → **worse**.", "explain_id": "bad → worse." },
    { "type": "order", "words": ["is", "Medan", "than", "Bandung", "hotter"], "answer": ["Medan is hotter than Bandung.", "Is Medan hotter than Bandung?"], "explain": "A + is + comparative + **than** + B.", "explain_id": "A + is + bentuk lebih + than + B." },
    { "type": "order", "words": ["more", "is", "the", "comfortable", "train"], "answer": ["The train is more comfortable.", "Is the train more comfortable?"], "explain": "**more** + long adjective.", "explain_id": "more + kata sifat panjang." },
    { "type": "fix", "q": "My sister is more young than me.", "answer": ["My sister is younger than me.", "My sister is younger than I am."], "explain": "Short word → **younger**.", "explain_id": "Kata pendek → younger." },
    { "type": "fix", "q": "This book is more interesting from that one.", "answer": ["This book is more interesting than that one."], "explain": "Use **than**, not from.", "explain_id": "Pakai than, bukan from." },
    { "type": "gap", "q": "It's a long walk. The beach is ___ (far) than you think.", "answer": ["further", "farther"], "explain": "far → **further / farther**.", "explain_id": "far → further/farther." }
  ],
  "test": [
    { "type": "mcq", "q": "My phone is ___ than yours.", "options": ["more new", "newer", "more newer", "newest"], "answer": 1, "explain": "Short word → **newer**." },
    { "type": "mcq", "q": "Mangoes are ___ in the dry season.", "options": ["cheaper", "more cheap", "cheapier", "more cheaper"], "answer": 0, "explain": "**cheap → cheaper**." },
    { "type": "mcq", "q": "This road is narrow. Is there a ___ road?", "options": ["wider", "more wide", "widder", "more wider"], "answer": 0, "explain": "Ends in -e → add -r: **wider**." },
    { "type": "gap", "q": "Bayu got up ___ (early) than his brother.", "answer": ["earlier"], "explain": "-y → **earlier**." },
    { "type": "gap", "q": "Learning Japanese is ___ (difficult) than learning Malay.", "answer": ["more difficult"], "explain": "Long word → **more difficult**." },
    { "type": "gap", "q": "Your English is getting ___ (good). Well done!", "answer": ["better"], "explain": "good → **better**." },
    { "type": "order", "words": ["than", "drives", "she", "more", "carefully", "me"], "answer": ["She drives more carefully than me."], "explain": "Adverb in -ly → **more carefully** + than." },
    { "type": "fix", "q": "Bandung is more cool than Jakarta.", "answer": ["Bandung is cooler than Jakarta."], "explain": "Short word → **cooler**." },
    { "type": "listen", "task": "type", "say": "The weather is worse than yesterday.", "explain": "bad → *worse*." },
    { "type": "listen", "task": "mcq", "say": "Let's go to the other café. It's quieter.", "q": "Why do they want to go to the other café?", "options": ["It has less noise.", "It's cheaper.", "It's bigger."], "answer": 0, "explain": "*quieter* = less noisy." }
  ],
  "summary": {
    "en": [
      "Comparative + **than** compares two things: cheaper than, more expensive than.",
      "Short words (1 syllable) → **-er**. Two syllables ending in -y → **-ier**.",
      "Longer words and -ly adverbs → **more**: more modern, more slowly.",
      "Spelling: large → larger, big → bigger, busy → busier.",
      "Irregular: **good/well → better, bad/badly → worse, far → further**. Never *more + -er*."
    ],
    "id": [
      "Bentuk 'lebih' + **than** (daripada).",
      "Kata pendek → **-er**; berakhiran -y → **-ier**.",
      "Kata panjang dan adverb -ly → **more**.",
      "Ejaan: big → bigger, hot → hotter, large → larger.",
      "Tidak beraturan: better, worse, further. Jangan *more cheaper*."
    ]
  }
});
