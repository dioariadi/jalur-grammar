registerUnit({
  "id": "s03",
  "hook": "At the market you say: *I want **an** apple and two **bananas**.* Indonesian says *apel satu* and *dua pisang*, with no change to the word. English adds **a / an** before one thing and **-s** for more than one.",
  "hook_id": "Di pasar kamu bilang: *I want an apple and two bananas.* Bahasa Indonesia cukup *satu apel* dan *dua pisang*, katanya tidak berubah. Bahasa Inggris wajib pakai **a/an** untuk satu benda, dan **-s** untuk lebih dari satu.",
  "explain": [
    {
      "heading": "a or an? Listen to the first sound",
      "en": "Use **a** or **an** before **one** thing or person. Use **an** before a vowel **sound** (a, e, i, o, u sounds). Use **a** before other sounds. The sound matters, not the letter.",
      "form": "**a** + consonant sound (a book, a car) / **an** + vowel sound (an egg, an orange)",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "🍎", "en": "an apple", "id": "sebuah apel" },
          { "emoji": "🥚", "en": "an egg", "id": "sebutir telur" },
          { "emoji": "☂️", "en": "an umbrella", "id": "sebuah payung" },
          { "emoji": "🍌", "en": "a banana", "id": "sebuah pisang" },
          { "emoji": "🐱", "en": "a cat", "id": "seekor kucing" },
          { "emoji": "⏰", "en": "an hour", "id": "satu jam (h tidak dibaca)" },
          { "emoji": "🎓", "en": "a university", "id": "sebuah universitas (bunyi 'yu')" }
        ],
        "caption": "hour starts with an 'a' sound → an. university starts with a 'y' sound → a."
      },
      "examples": [
        { "en": "I have a brother and a sister." },
        { "en": "She's an engineer.", "note": "jobs need a / an" },
        { "en": "It's an old house.", "note": "old starts with a vowel sound → an" },
        { "en": "Wait an hour.", "note": "the h in hour is silent → an" }
      ],
      "id": "**a / an** artinya *satu* atau *sebuah / seekor / seorang*. Pakai **an** kalau kata berikutnya diawali **bunyi** vokal (a, i, u, e, o). Yang dilihat **bunyinya**, bukan hurufnya. *hour* dibaca 'awer' → **an** hour. *university* dibaca 'yuniversiti' → **a** university. Bahasa Inggris juga wajib pakai a/an untuk pekerjaan: *Saya guru* = **I'm a teacher**."
    },
    {
      "heading": "Plurals: add -s",
      "en": "**Plural** means more than one. For most nouns, add **-s**. Don't use a / an with plurals.",
      "form": "one book → two book**s** / one car → many car**s**",
      "examples": [
        { "en": "one cat → three cats" },
        { "en": "a student → twenty students" },
        { "en": "My shoes are dirty.", "note": "not: a shoes" }
      ],
      "id": "**Plural** = jamak, lebih dari satu. Bahasa Indonesia bisa mengulang kata (*buku-buku*) atau tidak sama sekali (*dua buku*). Bahasa Inggris **wajib** menambah **-s** kalau lebih dari satu: *two book* salah, yang benar **two books**. Dan jangan pakai a/an untuk jamak: *a books* salah."
    },
    {
      "heading": "Spelling: -s, -es, -ies, -ves",
      "en": "Some words change their spelling. After **s, sh, ch, x**, add **-es**. After a consonant + **y**, change y to **-ies**. Many words ending in **-f / -fe** change to **-ves**.",
      "visual": {
        "type": "table",
        "headers": ["Word ends in…", "Rule", "Examples"],
        "rows": [
          ["most letters", "+ s", "book → books, bag → bags"],
          ["-s, -sh, -ch, -x", "+ es", "bus → buses, dish → dishes, watch → watches, box → boxes"],
          ["consonant + y", "y → ies", "city → cities, baby → babies, party → parties"],
          ["vowel + y", "+ s", "day → days, key → keys, toy → toys"],
          ["-f / -fe", "→ ves", "knife → knives, leaf → leaves, wife → wives"],
          ["-o (some words)", "+ es", "tomato → tomatoes, potato → potatoes"]
        ],
        "caption": "photo → photos, radio → radios: many -o words just add s."
      },
      "examples": [
        { "en": "two buses, three boxes", "note": "-es after s / x" },
        { "en": "big cities", "note": "y → ies" },
        { "en": "seven days", "note": "vowel + y → just s" },
        { "en": "Put the knives on the table.", "note": "f → ves" }
      ],
      "id": "Aturan ejaan jamak: setelah **s, sh, ch, x** tambah **-es** (bisa dibaca dengan mudah: 'bus-iz'). Konsonan + **y** jadi **-ies** (*city → cities*). Tapi vokal + y cukup tambah s (*day → days*). Beberapa kata berakhiran **f/fe** jadi **-ves** (*knife → knives*)."
    },
    {
      "heading": "Irregular plurals",
      "en": "Some common nouns don't add -s. They change completely. Learn these by heart.",
      "visual": {
        "type": "table",
        "headers": ["One", "More than one"],
        "rows": [
          ["man", "men"],
          ["woman", "women"],
          ["child", "children"],
          ["person", "people"],
          ["foot", "feet"],
          ["tooth", "teeth"],
          ["mouse", "mice"],
          ["fish", "fish"],
          ["sheep", "sheep"]
        ]
      },
      "examples": [
        { "en": "There are three children in the room.", "note": "not: childs" },
        { "en": "Many people live in Jakarta.", "note": "not: peoples" },
        { "en": "I brush my teeth twice a day." }
      ],
      "id": "Beberapa kata jamaknya **tidak beraturan**. Harus dihafal. Yang paling sering: *man → men*, *woman → women*, *child → children*, *person → people*. *People* sudah jamak, jadi jangan tambah s: *many people*, bukan *many peoples*. *fish* dan *sheep* sama saja bentuknya."
    }
  ],
  "when": {
    "uses": [
      { "en": "**One** thing or person, mentioned for the first time → **a / an**.", "example": "I have a car.", "id": "Satu benda atau orang → **a / an**." },
      { "en": "Say someone's **job** → a / an + job.", "example": "My mother is a doctor.", "id": "Pekerjaan → wajib a/an: *She's a doctor*." },
      { "en": "**More than one** → noun + -s (or the irregular form). No a / an.", "example": "I have two cars.", "id": "Lebih dari satu → tambah -s, tanpa a/an." },
      { "en": "After numbers bigger than one, and after *many*, *some*, *a lot of*, use the **plural**.", "example": "There are many students here.", "id": "Setelah angka, *many*, *some* → jamak. *Many student* salah." }
    ],
    "signals": ["one / a / an", "two, three, ten…", "many", "some", "a lot of", "these / those"],
    "pairs": [
      { "a": "a uniform", "b": "an umbrella", "diff": "Both start with **u**, but *uniform* starts with a 'y' sound → a. *Umbrella* starts with a vowel sound → an.", "diff_id": "Sama-sama huruf **u**, tapi bunyinya beda: *uniform* dibaca 'yu' → a, *umbrella* dibaca 'a' → an." },
      { "a": "a house", "b": "an hour", "diff": "In *house* we say the h → a. In *hour* the h is silent → an.", "diff_id": "*house*: h dibaca → a. *hour*: h tidak dibaca → an." },
      { "a": "one child", "b": "two children", "diff": "Irregular: **child → children**, not childs.", "diff_id": "Jamak tidak beraturan: child → children." }
    ]
  },
  "sim": {
    "title": "Simulation: a, an or plural?",
    "intro": "Pick a word and how many. Watch the a / an and the ending change.",
    "controls": [
      { "name": "word", "label": "Word", "options": [ { "value": "apple", "label": "🍎 apple" }, { "value": "box", "label": "📦 box" }, { "value": "city", "label": "🏙️ city" }, { "value": "hour", "label": "⏰ hour" }, { "value": "child", "label": "🧒 child" }, { "value": "uni", "label": "🎓 university" } ] },
      { "name": "count", "label": "How many?", "options": [ { "value": "one", "label": "One" }, { "value": "three", "label": "Three" } ] }
    ],
    "results": {
      "apple|one": { "en": "I want **an** apple.", "note": "Vowel sound 'a' → an", "id": "Aku mau sebuah apel." },
      "apple|three": { "en": "I want three apple**s**.", "note": "Plural → + s, no an", "id": "Aku mau tiga apel." },
      "box|one": { "en": "I need **a** box.", "note": "Consonant sound 'b' → a", "id": "Aku butuh sebuah kotak." },
      "box|three": { "en": "I need three box**es**.", "note": "Ends in x → + es", "id": "Aku butuh tiga kotak." },
      "city|one": { "en": "Bandung is **a** big city.", "note": "Consonant sound 's' → a", "id": "Bandung adalah kota besar." },
      "city|three": { "en": "I know three big cit**ies**.", "note": "Consonant + y → ies", "id": "Aku tahu tiga kota besar." },
      "hour|one": { "en": "Wait **an** hour.", "note": "Silent h → vowel sound → an", "id": "Tunggu satu jam." },
      "hour|three": { "en": "Wait three hour**s**.", "note": "Plural → + s", "id": "Tunggu tiga jam." },
      "child|one": { "en": "She has **a** child.", "note": "Consonant sound → a", "id": "Dia punya satu anak." },
      "child|three": { "en": "She has three **children**.", "note": "Irregular plural: child → children", "id": "Dia punya tiga anak." },
      "uni|one": { "en": "It's **a** university.", "note": "Starts with a 'y' sound (yu-) → a", "id": "Itu sebuah universitas." },
      "uni|three": { "en": "There are three universit**ies** here.", "note": "Consonant + y → ies", "id": "Ada tiga universitas di sini." }
    }
  },
  "mistakes": [
    { "wrong": "My father is teacher.", "right": "My father is **a** teacher.", "why": "Jobs need **a / an** in English.", "why_id": "*Ayahku guru*: bahasa Indonesia tidak perlu kata *seorang*, tapi bahasa Inggris **wajib** pakai a." },
    { "wrong": "I have two cat.", "right": "I have two cat**s**.", "why": "More than one → add **-s**.", "why_id": "Setelah angka lebih dari satu, kata benda wajib jamak." },
    { "wrong": "a apple", "right": "**an** apple", "why": "Before a vowel sound, use **an**.", "why_id": "Kata yang diawali bunyi vokal pakai **an**." },
    { "wrong": "many peoples / three childs", "right": "many **people** / three **children**", "why": "*people* and *children* are already plural.", "why_id": "*people* dan *children* sudah bentuk jamak. Jangan tambah -s lagi." },
    { "wrong": "a books", "right": "a book / books", "why": "Don't use **a / an** with plural nouns.", "why_id": "a/an hanya untuk satu. Jamak tidak pakai a/an." }
  ],
  "vocab": [
    { "word": "apple", "meaning": "apel", "example": "I eat an apple every day." },
    { "word": "egg", "meaning": "telur", "example": "Two eggs, please." },
    { "word": "umbrella", "meaning": "payung", "example": "Take an umbrella. It's raining." },
    { "word": "box", "meaning": "kotak, kardus", "example": "Put the books in the boxes." },
    { "word": "child / children", "meaning": "anak / anak-anak", "example": "They have two children." },
    { "word": "person / people", "meaning": "orang / orang-orang", "example": "Five people are waiting." },
    { "word": "knife / knives", "meaning": "pisau", "example": "The knives are in the kitchen." },
    { "word": "engineer", "meaning": "insinyur", "example": "She's an engineer." }
  ],
  "listening": [
    { "task": "type", "say": "I have an umbrella." },
    { "task": "type", "say": "There are three buses." },
    { "task": "mcq", "say": "She's an artist.", "q": "What do you hear?", "options": ["She's a artist.", "She's an artist.", "She's artists."], "answer": 1 },
    { "task": "mcq", "say": "We have two children and a dog.", "q": "How many children do they have?", "options": ["one", "two", "three"], "answer": 1, "explain": "*two children* = dua anak." },
    { "task": "mcq", "say": "I need four boxes.", "q": "What does the speaker need?", "options": ["one box", "four boxes", "a fox"], "answer": 1 }
  ],
  "practice": [
    { "type": "mcq", "q": "I'm eating ___ orange.", "options": ["a", "an", "—"], "answer": 1, "explain": "*orange* starts with a vowel sound → **an**.", "explain_id": "*orange* diawali bunyi vokal → **an**." },
    { "type": "mcq", "q": "Bayu is ___ pilot.", "options": ["a", "an", "—"], "answer": 0, "explain": "*pilot* starts with a 'p' sound → **a**. Jobs need a / an.", "explain_id": "Pekerjaan wajib a/an. *pilot* → **a**." },
    { "type": "mcq", "q": "We waited ___ hour.", "options": ["a", "an", "—"], "answer": 1, "explain": "The h in *hour* is silent → **an**.", "explain_id": "Huruf h di *hour* tidak dibaca → **an**." },
    { "type": "mcq", "q": "UGM is ___ university in Yogyakarta.", "options": ["a", "an", "—"], "answer": 0, "explain": "*university* starts with a 'y' sound → **a**.", "explain_id": "*university* dibaca 'yu' → **a**." },
    { "type": "gap", "q": "two ___ (bus)", "answer": ["buses"], "explain": "Ends in s → **-es**.", "explain_id": "Berakhiran s → tambah **-es**." },
    { "type": "gap", "q": "five ___ (baby)", "answer": ["babies"], "explain": "Consonant + y → **-ies**.", "explain_id": "Konsonan + y → **-ies**." },
    { "type": "gap", "q": "seven ___ (day)", "answer": ["days"], "explain": "Vowel + y → just **-s**.", "explain_id": "Vokal + y → cukup tambah **s**." },
    { "type": "gap", "q": "three ___ (woman)", "answer": ["women"], "explain": "Irregular: **woman → women**.", "explain_id": "Tidak beraturan: woman → women." },
    { "type": "gap", "q": "Wash all the ___ (dish), please.", "answer": ["dishes"], "explain": "Ends in sh → **-es**.", "explain_id": "Berakhiran sh → **-es**." },
    { "type": "order", "words": ["an", "is", "she", "engineer"], "answer": ["She is an engineer.", "Is she an engineer?"], "explain": "Job → **an** engineer.", "explain_id": "Pekerjaan → an engineer." },
    { "type": "fix", "q": "My sister is doctor.", "answer": ["My sister is a doctor.", "My sister's a doctor."], "explain": "Jobs need **a**.", "explain_id": "Pekerjaan wajib pakai **a**." },
    { "type": "fix", "q": "There are many childs in the park.", "answer": ["There are many children in the park."], "explain": "Irregular plural: **children**.", "explain_id": "Jamak dari child adalah **children**." },
    { "type": "fix", "q": "I need a new shoes.", "answer": ["I need new shoes.", "I need some new shoes.", "I need a new pair of shoes."], "explain": "No **a** with a plural noun.", "explain_id": "Jamak tidak pakai a." }
  ],
  "test": [
    { "type": "mcq", "q": "I have ___ idea!", "options": ["a", "an", "—", "two"], "answer": 1, "explain": "*idea* starts with a vowel sound → **an**." },
    { "type": "mcq", "q": "Which is correct?", "options": ["three knifes", "three knives", "three knive", "three knifs"], "answer": 1, "explain": "f / fe → **ves**: knives." },
    { "type": "mcq", "q": "Which is correct?", "options": ["a uniform", "an uniform", "a uniforms", "an uniforms"], "answer": 0, "explain": "*uniform* starts with a 'y' sound → **a**, and one thing → no -s." },
    { "type": "gap", "q": "Many ___ (person) use the MRT every day.", "answer": ["people"], "explain": "Irregular: **person → people**." },
    { "type": "gap", "q": "I need two ___ (watch) for my kids.", "answer": ["watches"], "explain": "Ends in ch → **-es**." },
    { "type": "gap", "q": "Surabaya and Medan are big ___ (city).", "answer": ["cities"], "explain": "Consonant + y → **-ies**." },
    { "type": "order", "words": ["an", "egg", "and", "eat", "I", "a", "banana"], "answer": ["I eat an egg and a banana.", "I eat a banana and an egg."], "explain": "**an** egg (vowel sound), **a** banana." },
    { "type": "fix", "q": "He is a honest man.", "answer": ["He is an honest man.", "He's an honest man."], "explain": "The h in *honest* is silent → **an**." },
    { "type": "fix", "q": "I brush my tooths every night.", "answer": ["I brush my teeth every night."], "explain": "Irregular: **tooth → teeth**." },
    { "type": "listen", "task": "type", "say": "She has a cat and two fish.", "explain": "*fish* has the same form for one and many." }
  ],
  "summary": {
    "en": [
      "**a / an** = one. **an** before a vowel **sound**: an apple, an hour. **a** before other sounds: a car, a university.",
      "Jobs need a / an: She's **a** nurse.",
      "Plural = more than one: add **-s** (books). No a / an with plurals.",
      "Spelling: **-es** after s, sh, ch, x; consonant + y → **-ies**; f / fe → **-ves**.",
      "Irregular: men, women, children, people, feet, teeth."
    ],
    "id": [
      "a/an = *sebuah / seekor / seorang*. **an** untuk bunyi vokal (apel, hour).",
      "Pekerjaan wajib a/an: *I'm a student*, bukan *I'm student*.",
      "Lebih dari satu wajib **-s**: *two books*, bukan *two book*.",
      "Ejaan: bus → buses, city → cities, day → days, knife → knives.",
      "Hafalkan: man → men, child → children, person → people."
    ]
  }
});
