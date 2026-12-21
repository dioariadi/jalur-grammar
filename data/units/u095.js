registerUnit({
  "id": "u095",
  "hook": "Compare two messages. *My sister **who lives in Bali** is a nurse.* and *My sister**, who lives in Bali,** is a nurse.* The first one suggests you have more than one sister and you mean the one in Bali. The second one just adds extra information about your sister. The **commas** change the meaning.",
  "hook_id": "Koma bisa mengubah makna. *My sister who lives in Bali* = kakakku **yang** tinggal di Bali (berarti mungkin ada kakak lain). *My sister, who lives in Bali,* = kakakku, **yang kebetulan** tinggal di Bali (info tambahan saja). Bahasa Indonesia tidak membedakan ini sejelas bahasa Inggris.",
  "explain": [
    {
      "heading": "Two types: which one? or extra information?",
      "en": "**Type 1** clauses tell you **which** person or thing (or what kind). Without them, the sentence is not clear. **No commas.** **Type 2** clauses add **extra information** about someone or something we **already know** (a name, *my father*, *Jakarta*). We could remove them and still know who or what. **Use commas** around them.",
      "visual": {
        "type": "compare",
        "left": { "title": "Type 1: which one? (no commas)", "items": ["The woman **who lives next door** is a doctor. (which woman?)", "Bayu works for a company **that makes shoes**. (what kind?)", "We stayed at the hotel **(that) you recommended**. (which hotel?)"] },
        "right": { "title": "Type 2: extra info (commas)", "items": ["My father**, who is 60,** still plays football.", "Dani told me about his new job**, which he loves.**", "We stayed at the Mulia Hotel**, which a friend recommended.**"] },
        "caption": "Type 2: we already know who or what. The clause is just a bonus."
      },
      "examples": [
        { "en": "The students who passed got a certificate.", "note": "Type 1: only the ones who passed" },
        { "en": "The students, who passed, got a certificate.", "note": "Type 2: all of them passed" },
        { "en": "Bandung, which is three hours from Jakarta, is cooler.", "note": "Type 2: we know Bandung" }
      ],
      "id": "**Tipe 1** menjelaskan **yang mana** (tanpa koma). Kalau dibuang, kalimatnya tidak jelas. **Tipe 2** menambah **info tambahan** tentang sesuatu yang **sudah jelas** (nama orang, *my father*, *Bandung*). Pakai **koma**. Perhatikan: *The students who passed* = hanya yang lulus; *The students, who passed,* = semua siswa, dan mereka lulus."
    },
    {
      "heading": "Type 2: who and which only, never that, and never dropped",
      "en": "In both types we use **who** for people and **which** for things. But in **Type 1** you can also use **that**, and you can drop the word when it is the object. In **Type 2** you **cannot use that**, and you **cannot drop** who / which. *whom* is possible in Type 2 for the object, but it is formal.",
      "visual": {
        "type": "table",
        "headers": ["", "Type 1 (no commas)", "Type 2 (commas)"],
        "rows": [
          ["people", "who / that", "**who** (not that)"],
          ["things", "which / that", "**which** (not that)"],
          ["object: drop it?", "yes: the film (that) we saw", "**no**: Avengers, which we saw, …"],
          ["whom", "rare", "possible (formal): Mr Lim, whom I met…"]
        ]
      },
      "examples": [
        { "en": "Do you know anyone who / that speaks Thai?", "note": "Type 1: that is OK" },
        { "en": "Pak Yusuf, who speaks Thai, works as a tour guide.", "note": "Type 2: not *that speaks Thai*" },
        { "en": "This morning I met Rina, who I hadn't seen for years.", "note": "Type 2: you can't drop *who*" },
        { "en": "This morning I met Rina, whom I hadn't seen for years.", "note": "formal" }
      ],
      "id": "Di kedua tipe: **who** untuk orang, **which** untuk benda. Bedanya: di **Tipe 1** boleh pakai *that* dan boleh membuang kata itu kalau objek. Di **Tipe 2** (dengan koma) **tidak boleh** *that* dan **tidak boleh dibuang**. *whom* boleh di Tipe 2 untuk objek, tapi formal."
    },
    {
      "heading": "whose and where in both types",
      "en": "**whose** and **where** work in both types. In Type 2, put commas around the clause.",
      "form": "Name**, whose** + noun …, · Place**, where** …",
      "visual": {
        "type": "compare",
        "left": { "title": "Type 1", "items": ["We helped a man **whose** motorbike had a flat tyre.", "What's the name of the place **where** you stayed?"] },
        "right": { "title": "Type 2", "items": ["Sari**, whose** phone was stolen, was very upset.", "We went to Toraja**, where** my uncle lives."] }
      },
      "examples": [
        { "en": "Dani, whose car is in the garage, came by bus.", "note": "Type 2 with whose" },
        { "en": "My parents have just been to Lombok, where my brother works.", "note": "Type 2 with where" },
        { "en": "I want to stay in a hotel where you can see the sea.", "note": "Type 1: which kind of hotel" }
      ],
      "id": "**whose** dan **where** bisa dipakai di kedua tipe. Di Tipe 2 tetap pakai koma: *Sari, whose phone was stolen, was very upset* (Sari, yang ponselnya dicuri, sangat kesal)."
    }
  ],
  "when": {
    "uses": [
      { "en": "You need the clause to say **which** person or thing → Type 1, **no commas**, *that* is OK.", "example": "The doctor who saw me was very kind.", "id": "Perlu menjelaskan **yang mana** → Tipe 1, tanpa koma." },
      { "en": "The noun is **already clear** (a name, *my mother*, a city) and you add **extra information** → Type 2, **commas**.", "example": "My mother, who is a teacher, loves gardening.", "id": "Kata bendanya **sudah jelas**, kamu menambah **info tambahan** → Tipe 2, pakai koma." },
      { "en": "In Type 2, use **who / which** (never *that*) and never drop it.", "example": "We ate at Warung Bu Sri, which my friend recommended.", "id": "Tipe 2: pakai *who / which*, jangan *that*, jangan dibuang." },
      { "en": "Add facts about a place or a person's thing → **where / whose** in either type.", "example": "We flew to Ternate, where my grandmother was born.", "id": "Info tentang tempat atau milik seseorang → *where / whose*." }
    ],
    "signals": ["names (Rina, Bandung)", "my father / my mother (only one)", "commas", "which / who after a comma", "that = Type 1 only"],
    "pairs": [
      { "a": "My brother who lives in Surabaya is a dentist.", "b": "My brother, who lives in Surabaya, is a dentist.", "diff": "Left: I have **more than one** brother; I mean this one. Right: I have **one** brother; the clause is extra.", "diff_id": "Kiri: punya lebih dari satu saudara laki-laki. Kanan: hanya satu, dan ini info tambahan." },
      { "a": "I bought a phone that has two cameras.", "b": "I bought the new Samsung, which has two cameras.", "diff": "Left: **what kind** of phone (Type 1, *that* OK). Right: we know the phone; extra info → **which** + comma.", "diff_id": "Kiri: ponsel seperti apa (Tipe 1). Kanan: ponselnya sudah jelas → koma + *which*." },
      { "a": "Jakarta, which is very crowded, is the capital.", "b": "Jakarta, that is very crowded, is the capital.", "diff": "Right is **wrong**. No *that* after a comma.", "diff_id": "Kanan salah. Tidak ada *that* setelah koma." },
      { "a": "The film we watched was long.", "b": "Dune, we watched, was long.", "diff": "Right is **wrong**. In Type 2 you can't drop the word: **Dune, which we watched, was long.**", "diff_id": "Kanan salah. Di Tipe 2 *which* tidak boleh dibuang." }
    ]
  },
  "sim": {
    "title": "Simulation: commas or no commas?",
    "intro": "Pick whether the listener already knows which one, and what you describe.",
    "controls": [
      { "name": "known", "label": "Does the listener know which one?", "options": [
        { "value": "no", "label": "No: the clause tells them" },
        { "value": "yes", "label": "Yes: the clause is extra" }
      ] },
      { "name": "noun", "label": "You describe…", "options": [
        { "value": "person", "label": "a person" },
        { "value": "thing", "label": "a thing" },
        { "value": "place", "label": "a place" },
        { "value": "poss", "label": "a person's thing" }
      ] }
    ],
    "results": {
      "no|person": { "en": "The man **who / that** fixed our roof was cheap.", "note": "Type 1: no commas; who or that", "id": "Tukang yang memperbaiki atap kami murah (yang itu)." },
      "no|thing": { "en": "I need a bag **(that)** I can take on the plane.", "note": "Type 1: that / which, can drop when object", "id": "Aku butuh tas yang bisa dibawa ke pesawat." },
      "no|place": { "en": "I want to find a beach **where** there are no crowds.", "note": "Type 1: where, no commas", "id": "Aku ingin mencari pantai yang tidak ramai." },
      "no|poss": { "en": "We met a girl **whose** dad owns a coffee farm.", "note": "Type 1: whose, no commas", "id": "Kami bertemu gadis yang ayahnya punya kebun kopi." },
      "yes|person": { "en": "Pak Budi**, who** fixed our roof**,** is my neighbour.", "note": "Type 2: commas + who (not that)", "id": "Pak Budi, yang memperbaiki atap kami, adalah tetanggaku." },
      "yes|thing": { "en": "I'm taking my blue backpack**, which** I bought in Bangkok.", "note": "Type 2: comma + which; can't drop it", "id": "Aku membawa ransel biruku, yang kubeli di Bangkok." },
      "yes|place": { "en": "We went to Labuan Bajo**, where** you can see Komodo dragons.", "note": "Type 2: comma + where", "id": "Kami pergi ke Labuan Bajo, tempat kamu bisa melihat komodo." },
      "yes|poss": { "en": "Rina**, whose** dad owns a coffee farm**,** gave us a bag of beans.", "note": "Type 2: commas + whose", "id": "Rina, yang ayahnya punya kebun kopi, memberi kami sekantong biji kopi." }
    }
  },
  "mistakes": [
    { "wrong": "My father that is a driver works at night.", "right": "My father**, who** is a driver**,** works at night.", "why": "We know who *my father* is, so this is extra information: commas + **who** (not that).", "why_id": "*My father* sudah jelas → info tambahan → koma + *who*, bukan *that*." },
    { "wrong": "We visited Yogyakarta, that is famous for batik.", "right": "We visited Yogyakarta**, which** is famous for batik.", "why": "After a comma, use **which**, never *that*.", "why_id": "Setelah koma pakai *which*, jangan *that*." },
    { "wrong": "I met Bayu, I hadn't seen for months.", "right": "I met Bayu**, who** I hadn't seen for months.", "why": "In Type 2 you can't leave out who / which.", "why_id": "Di Tipe 2, *who/which* tidak boleh dibuang." },
    { "wrong": "Bali which is an island is very popular.", "right": "Bali**, which** is an island**,** is very popular.", "why": "*Bali* is already clear, so the clause is extra → **commas**.", "why_id": "*Bali* sudah jelas → info tambahan → pakai koma." },
    { "wrong": "The people, who live here, are friendly. (you mean: only the people here)", "right": "The people **who live here** are friendly.", "why": "If the clause tells you **which** people, don't use commas.", "why_id": "Kalau anak kalimat menjelaskan *yang mana*, jangan pakai koma." }
  ],
  "vocab": [
    { "word": "extra information", "meaning": "informasi tambahan", "example": "The part between the commas is extra information." },
    { "word": "comma", "meaning": "koma (,)", "example": "Put a comma before *which*." },
    { "word": "recommend", "meaning": "merekomendasikan", "example": "The hotel my friend recommended was great." },
    { "word": "tour guide", "meaning": "pemandu wisata", "example": "Our tour guide, who speaks French, was very funny." },
    { "word": "factory", "meaning": "pabrik", "example": "The factory, which opened in 1990, closed last year." },
    { "word": "strike", "meaning": "mogok kerja", "example": "The workers, who were angry, went on strike." },
    { "word": "stadium", "meaning": "stadion", "example": "Gelora Bung Karno, which is in Jakarta, is a huge stadium." },
    { "word": "qualifications", "meaning": "kualifikasi, ijazah", "example": "Rina, who has good qualifications, got the job." }
  ],
  "listening": [
    { "task": "type", "say": "My mother, who is a nurse, works at night." },
    { "task": "type", "say": "We went to Bali, where my uncle lives." },
    { "task": "mcq", "say": "My cousin, who lives in Medan, is getting married.", "q": "What does the part 'who lives in Medan' do?", "options": ["It tells us which cousin", "It adds extra information", "It asks a question"], "answer": 1, "explain": "Commas (pauses) → extra information." },
    { "task": "mcq", "say": "The shop that sells cheap phones has closed.", "q": "Why is there no comma?", "options": ["It tells us which shop", "It is extra information", "It is about a person"], "answer": 0, "explain": "*that sells cheap phones* tells us which shop → Type 1." },
    { "task": "mcq", "say": "We ate at Warung Pak Kumis, which my friend recommended.", "q": "What do you hear after the comma?", "options": ["that", "which", "who"], "answer": 1, "explain": "After a comma → **which** (never that)." }
  ],
  "practice": [
    { "type": "mcq", "q": "My grandfather, ___ is 85, still drives.", "options": ["that", "who", "which"], "answer": 1, "explain": "Type 2, person → **who** (not that).", "explain_id": "Tipe 2, orang → *who*." },
    { "type": "mcq", "q": "Surabaya, ___ is in East Java, is a big port.", "options": ["that", "which", "where"], "answer": 1, "explain": "Type 2, thing/city as subject → **which**.", "explain_id": "Tipe 2, kota sebagai subjek → *which*." },
    { "type": "mcq", "q": "Which sentence needs commas?", "options": ["The girl who sang was amazing.", "Dewi who sang at the wedding was amazing.", "A person who sings well is lucky."], "answer": 1, "explain": "*Dewi* is a name, already clear → **Dewi, who sang at the wedding, was amazing.**", "explain_id": "Nama sudah jelas → pakai koma." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["I bought a new laptop, that is very light.", "I bought a new laptop, which is very light.", "I bought a new laptop, is very light."], "answer": 1, "explain": "After a comma → **which**.", "explain_id": "Setelah koma → *which*." },
    { "type": "gap", "q": "We flew to Makassar, ___ my aunt has a restaurant.", "answer": ["where"], "explain": "Place → **where**.", "explain_id": "Tempat → *where*." },
    { "type": "gap", "q": "Mr Tan, ___ son is in my class, is a dentist.", "answer": ["whose"], "explain": "*his son* → **whose**.", "explain_id": "Anaknya → *whose*." },
    { "type": "gap", "q": "Dani showed me his new motorbike, ___ he bought last week.", "answer": ["which"], "explain": "Type 2, can't drop it → **which**.", "explain_id": "Tipe 2 → *which*, tidak boleh dibuang." },
    { "type": "gap", "q": "Do you know anybody ___ can teach me guitar?", "answer": ["who", "that"], "explain": "Type 1 (what kind of person?) → **who / that**.", "explain_id": "Tipe 1 → *who / that*." },
    { "type": "order", "words": ["Rina,", "who", "speaks", "Korean,", "works", "at", "the", "embassy"], "answer": ["Rina, who speaks Korean, works at the embassy."], "explain": "Name + commas + **who**.", "explain_id": "Nama + koma + *who*." },
    { "type": "order", "words": ["visited", "we", "Bromo,", "Mount", "which", "is", "volcano", "an", "active"], "answer": ["We visited Mount Bromo, which is an active volcano."], "explain": "Comma + **which** for extra information.", "explain_id": "Koma + *which* untuk info tambahan." },
    { "type": "fix", "q": "My sister that lives in Perth is coming home. (I have only one sister.)", "answer": ["My sister, who lives in Perth, is coming home."], "explain": "Only one sister → extra info → commas + **who**.", "explain_id": "Hanya satu kakak → info tambahan → koma + *who*." },
    { "type": "fix", "q": "Lake Toba, that is in North Sumatra, is huge.", "answer": ["Lake Toba, which is in North Sumatra, is huge."], "explain": "After a comma → **which**.", "explain_id": "Setelah koma → *which*." },
    { "type": "fix", "q": "I called Sari, I hadn't spoken to for weeks.", "answer": ["I called Sari, who I hadn't spoken to for weeks.", "I called Sari, whom I hadn't spoken to for weeks.", "I called Sari, to whom I hadn't spoken for weeks."], "explain": "Type 2 → you can't drop **who**.", "explain_id": "Tipe 2 → *who* tidak boleh dibuang." }
  ],
  "test": [
    { "type": "mcq", "q": "Our teacher, ___ comes from Ambon, is very funny.", "options": ["that", "which", "who", "whose"], "answer": 2, "explain": "Type 2, person → **who**." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["Medan, that is in Sumatra, is famous for durian.", "Medan, which is in Sumatra, is famous for durian.", "Medan which is in Sumatra is famous for durian.", "Medan, is in Sumatra, is famous for durian."], "answer": 1, "explain": "Name → commas + **which**." },
    { "type": "mcq", "q": "\"The workers who were tired went home.\" What does this mean?", "options": ["All the workers were tired and went home.", "Only the tired workers went home.", "Nobody went home."], "answer": 1, "explain": "No commas → it tells us **which** workers." },
    { "type": "mcq", "q": "Where can you use **that**?", "options": ["My mother, that is a cook, …", "The cake that you made …", "Bali, that is an island, …", "Pak Hadi, that teaches maths, …"], "answer": 1, "explain": "Only Type 1 (no commas) can use **that**." },
    { "type": "gap", "q": "My brother, ___ wife is from Japan, lives in Osaka.", "answer": ["whose"], "explain": "*his wife* → **whose**." },
    { "type": "gap", "q": "We stayed in Ubud, ___ there are lots of art galleries.", "answer": ["where"], "explain": "Place → **where**." },
    { "type": "gap", "q": "The new mall, ___ opened last month, is always crowded.", "answer": ["which"], "explain": "Type 2, thing → **which**." },
    { "type": "order", "words": ["my", "phone,", "which", "is", "old,", "still", "works"], "answer": ["My phone, which is old, still works."], "explain": "Extra info → commas + **which**." },
    { "type": "fix", "q": "Pak Joko that owns the shop gave us a discount.", "answer": ["Pak Joko, who owns the shop, gave us a discount."], "explain": "Name → commas + **who**." },
    { "type": "listen", "task": "mcq", "say": "My friend Ayu, whose brother is a chef, cooked dinner for us.", "q": "Who is a chef?", "options": ["Ayu", "Ayu's brother", "The speaker"], "answer": 1, "explain": "*whose brother* = Ayu's brother." }
  ],
  "summary": {
    "en": [
      "**Type 1** (no commas) tells you **which** one: *The woman who lives next door is a doctor.*",
      "**Type 2** (commas) adds **extra information** about someone we already know: *My father, who is 60, still plays football.*",
      "Type 1: who / which / **that**; you can drop it when it's the object.",
      "Type 2: **who / which only**, never *that*, and never dropped. *whom* is possible (formal).",
      "**whose** and **where** work in both types: *Sari, whose phone was stolen, …* / *Lombok, where my brother works*."
    ],
    "id": [
      "**Tipe 1** (tanpa koma) = menjelaskan *yang mana*.",
      "**Tipe 2** (dengan koma) = info tambahan tentang sesuatu yang sudah jelas (nama, *my father*).",
      "Tipe 1 boleh *that* dan boleh dibuang kalau objek.",
      "Tipe 2 hanya *who / which*: tidak boleh *that*, tidak boleh dibuang.",
      "*whose* dan *where* bisa di kedua tipe."
    ]
  }
});
