registerUnit({
  "id": "u093",
  "hook": "Your friend shows you a photo: *This is the jacket I bought in Bandung.* No *that*, no *which*. But you can't say *This is the shop sells jackets.* Why can English drop the word in one sentence but not the other? It depends on whether it is the **subject** or the **object**.",
  "hook_id": "Dalam bahasa Indonesia, *yang* hampir selalu ada: *jaket **yang** aku beli*. Dalam bahasa Inggris, kadang *who/that/which* boleh **dibuang**: *the jacket I bought*. Kuncinya: apakah kata itu **subjek** atau **objek** dalam anak kalimat.",
  "explain": [
    {
      "heading": "Subject: you must keep who / that / which",
      "en": "The **subject** is the person or thing that **does** the verb. When who / that / which is the subject of the relative clause, you **must keep it**. Test: after the word comes a **verb**.",
      "form": "noun + **who / that / which** (subject) + **verb** → keep it",
      "visual": {
        "type": "table",
        "headers": ["Sentence", "Inside the clause", "Drop it?"],
        "rows": [
          ["the woman **who lives** next door", "the woman lives next door → *who* = subject", "No"],
          ["the shop **that sells** jackets", "the shop sells jackets → *that* = subject", "No"],
          ["the bus **which goes** to Bogor", "the bus goes to Bogor → *which* = subject", "No"]
        ],
        "caption": "A verb comes straight after who / that / which → it is the subject. Keep it."
      },
      "examples": [
        { "en": "The woman who lives next door is a nurse.", "note": "not *The woman lives next door is…*" },
        { "en": "Is there a shop that sells phone cases near here?" },
        { "en": "The man who called you left a message." }
      ],
      "id": "**Subjek** = pelaku kata kerja. Kalau *who/that/which* adalah subjek dalam anak kalimat, kata itu **wajib ada**. Cara cek: langsung setelahnya ada **kata kerja** (*who lives, that sells*). *The woman lives next door is a nurse* salah."
    },
    {
      "heading": "Object: you can leave it out",
      "en": "The **object** is the person or thing that **receives** the verb. When who / that / which is the object, there is **another subject** after it (I, you, Lisa…). Then you **can leave it out**. This is very common in speaking. Don't add *it* or *them* at the end.",
      "form": "noun + (**who / that / which**) + **subject** + verb → you can drop it",
      "visual": {
        "type": "table",
        "headers": ["Full", "Short (more common)", "Inside the clause"],
        "rows": [
          ["the jacket **that I bought**", "the jacket **I bought**", "I bought the jacket → *that* = object"],
          ["the man **who Rina married**", "the man **Rina married**", "Rina married the man → *who* = object"],
          ["the keys **which you lost**", "the keys **you lost**", "you lost the keys → *which* = object"]
        ],
        "caption": "A new subject (I, Rina, you) comes after the word → it is the object. You can drop it."
      },
      "examples": [
        { "en": "The film we watched last night was boring.", "note": "= the film (that) we watched" },
        { "en": "Did you find the keys you lost?", "note": "not *the keys you lost them*" },
        { "en": "Is there anything I can do?", "note": "= anything (that) I can do" }
      ],
      "id": "**Objek** = yang dikenai kata kerja. Kalau setelah *who/that/which* ada **subjek lain** (I, you, Rina), kata itu adalah objek dan **boleh dibuang**: *the jacket (that) I bought*. Jangan tambah *it/them* di akhir: *the keys you lost them* salah. Dalam bahasa Indonesia, *yang* tetap ada, jadi bentuk pendek ini sering terasa aneh, tapi sangat umum dalam bahasa Inggris."
    },
    {
      "heading": "Prepositions go at the end",
      "en": "When the verb in the clause has a **preposition** (to, in, for, with, on…), the preposition usually goes at the **end** of the clause. Often we drop who / that / which too. Don't add *her, it, him* after the preposition.",
      "form": "the woman (who) Tom is talking **to** · the bed (that) I slept **in**",
      "visual": {
        "type": "table",
        "headers": ["Two sentences", "One sentence"],
        "rows": [
          ["Bayu is talking **to** a woman. Do you know her?", "Do you know the woman Bayu is talking **to**?"],
          ["I stayed **at** a hotel. It was cheap.", "The hotel I stayed **at** was cheap."],
          ["You were looking **for** these books.", "Are these the books you were looking **for**?"]
        ]
      },
      "examples": [
        { "en": "The hotel we stayed at was near the beach.", "note": "not *the hotel we stayed at it*" },
        { "en": "That's the friend I went to school with." },
        { "en": "Is this the phone you were looking for?" }
      ],
      "id": "Kalau kata kerjanya punya **preposisi** (*to, at, for, with*), preposisi itu biasanya diletakkan di **akhir** anak kalimat: *the hotel we stayed **at***. *who/that/which* juga sering dibuang. Jangan tambah *it/her* setelah preposisi."
    },
    {
      "heading": "everything (that), all (that), and what",
      "en": "After **everything, anything, something, all** etc. use **that** (or leave it out when it is the object). Never *everything what*. **what** = *the thing(s) that*, with no noun before it.",
      "form": "everything (**that**) they said · all the money (**that**) I had · **What** they said …",
      "examples": [
        { "en": "Everything (that) she said was true.", "note": "not *everything what*" },
        { "en": "I spent all the money (that) I had.", "note": "not *all the money what I had*" },
        { "en": "What she said was true.", "note": "= the things that she said" }
      ],
      "id": "Setelah **everything, anything, all** pakai **that** (boleh dibuang kalau objek): *everything (that) she said*. Jangan *everything what*. **what** dipakai tanpa kata benda di depannya: *What she said was true* (apa yang dia katakan benar)."
    }
  ],
  "when": {
    "uses": [
      { "en": "A **verb** comes right after the relative word (it is the subject) → **keep** who / that / which.", "example": "The girl who won the prize is my cousin.", "id": "Langsung diikuti **kata kerja** (subjek) → **wajib** ada." },
      { "en": "A **new subject** (I, you, she, Dani…) comes after it (it is the object) → you **can drop** it.", "example": "The girl I met at the party is my cousin.", "id": "Diikuti **subjek baru** (objek) → **boleh dibuang**." },
      { "en": "The verb has a **preposition** → put it at the **end**.", "example": "The street I live on is very quiet.", "id": "Ada **preposisi** → letakkan di **akhir**." },
      { "en": "After **everything / all / anything** → that (or nothing), never *what*.", "example": "Take anything you want.", "id": "Setelah *everything / all / anything* → *that* atau dibuang, jangan *what*." }
    ],
    "signals": ["who / that + verb = subject", "who / that + I / you / she = object", "to / at / for / with at the end", "everything / all / anything"],
    "pairs": [
      { "a": "The man who helped me was kind.", "b": "The man I helped was kind.", "diff": "Left: *who* = subject (the man helped) → **keep** it. Right: object (I helped the man) → **can drop** it.", "diff_id": "Kiri: subjek → wajib. Kanan: objek → boleh dibuang." },
      { "a": "the photo I took", "b": "the photo I took it", "diff": "Right is **wrong**. Don't repeat the object with *it*.", "diff_id": "Kanan salah. Jangan ulangi objek dengan *it*." },
      { "a": "the café we met at", "b": "the café we met", "diff": "Keep the preposition: you **meet at** a café.", "diff_id": "Preposisi jangan hilang: *meet at a café*." },
      { "a": "Everything I bought was cheap.", "b": "What I bought was cheap.", "diff": "Both correct. After *everything* → (that). No noun → **what**.", "diff_id": "Dua-duanya benar. Setelah *everything* → (that); tanpa kata benda → *what*." }
    ]
  },
  "sim": {
    "title": "Simulation: can you drop it?",
    "intro": "Pick the job of the relative word and the noun. See the full and short forms.",
    "controls": [
      { "name": "role", "label": "In the clause, the word is…", "options": [
        { "value": "subject", "label": "the subject (a verb follows)" },
        { "value": "object", "label": "the object (a new subject follows)" },
        { "value": "prep", "label": "the object of a preposition" }
      ] },
      { "name": "noun", "label": "The noun is…", "options": [
        { "value": "person", "label": "a person" },
        { "value": "thing", "label": "a thing" }
      ] }
    ],
    "results": {
      "subject|person": { "en": "The man **who** fixed my motorbike was very fast.", "note": "Subject → keep *who*. *The man fixed my motorbike was…* ✘", "id": "Pria yang memperbaiki motorku sangat cepat." },
      "subject|thing": { "en": "The app **that** tells you the weather is free.", "note": "Subject → keep *that*.", "id": "Aplikasi yang memberi tahu cuaca itu gratis." },
      "object|person": { "en": "The man (**who**) I met in Bali is a surfer. → The man I met in Bali is a surfer.", "note": "Object (I met the man) → you can drop *who*.", "id": "Pria yang kutemui di Bali adalah peselancar." },
      "object|thing": { "en": "The app (**that**) I use for maps is free. → The app I use for maps is free.", "note": "Object (I use the app) → you can drop *that*.", "id": "Aplikasi yang kupakai untuk peta itu gratis." },
      "prep|person": { "en": "The woman (**who**) Bayu is talking **to** is my teacher.", "note": "Preposition at the end; *who* can go. Not *talking to her*.", "id": "Perempuan yang sedang diajak bicara Bayu adalah guruku." },
      "prep|thing": { "en": "The room (**that**) we slept **in** was tiny.", "note": "Preposition at the end; *that* can go. Not *slept in it*.", "id": "Kamar tempat kami tidur sangat kecil." }
    }
  },
  "mistakes": [
    { "wrong": "The woman lives next door is a teacher.", "right": "The woman **who** lives next door is a teacher.", "why": "*who* is the subject here (a verb follows), so you can't drop it.", "why_id": "*who* di sini subjek (diikuti kata kerja), jadi tidak boleh dibuang." },
    { "wrong": "This is the phone I bought it yesterday.", "right": "This is the phone I bought yesterday.", "why": "Don't repeat the object with *it*.", "why_id": "Jangan ulangi objek dengan *it*." },
    { "wrong": "The hotel we stayed was very nice.", "right": "The hotel we stayed **at** was very nice.", "why": "You *stay at* a hotel. Keep the preposition at the end.", "why_id": "*stay at* a hotel. Preposisinya harus tetap ada di akhir." },
    { "wrong": "I gave her all the money what I had.", "right": "I gave her all the money **(that)** I had.", "why": "After *all / everything*, use **that** or nothing, not *what*.", "why_id": "Setelah *all / everything* pakai *that* atau dibuang." },
    { "wrong": "Is this the book you were looking for it?", "right": "Is this the book you were looking **for**?", "why": "Don't add *it* after the preposition.", "why_id": "Jangan tambah *it* setelah preposisi." }
  ],
  "vocab": [
    { "word": "subject", "meaning": "subjek (pelaku)", "example": "In *Dani cooks*, *Dani* is the subject." },
    { "word": "object", "meaning": "objek (yang dikenai)", "example": "In *Dani cooks rice*, *rice* is the object." },
    { "word": "preposition", "meaning": "kata depan (to, at, for…)", "example": "*with* is a preposition." },
    { "word": "look for", "meaning": "mencari", "example": "This is the key I was looking for." },
    { "word": "talk to", "meaning": "berbicara dengan", "example": "Who's the man you were talking to?" },
    { "word": "stay at", "meaning": "menginap di", "example": "The hotel we stayed at had a pool." },
    { "word": "go to school with", "meaning": "satu sekolah dengan", "example": "She's a friend I went to school with." },
    { "word": "upset", "meaning": "kesal, sedih", "example": "Something he said made me upset." }
  ],
  "listening": [
    { "task": "type", "say": "The film we watched was boring." },
    { "task": "type", "say": "Is this the bag you were looking for?" },
    { "task": "mcq", "say": "The woman I spoke to was very helpful.", "q": "What do you hear?", "options": ["The woman I spoke was very helpful.", "The woman I spoke to was very helpful.", "The woman I spoke to her was very helpful."], "answer": 1 },
    { "task": "mcq", "say": "The man who sold me this phone was very friendly.", "q": "Can you drop 'who' in this sentence?", "options": ["Yes, it is the object.", "No, it is the subject.", "Yes, always."], "answer": 1, "explain": "*who sold* → a verb follows, so *who* is the subject. Keep it." },
    { "task": "mcq", "say": "Everything we ate was delicious.", "q": "Which word is left out?", "options": ["what", "that", "who"], "answer": 1, "explain": "= Everything **that** we ate (object, so it can go)." }
  ],
  "practice": [
    { "type": "mcq", "q": "In which sentence can you leave out *that*?", "options": ["The bus that goes to Depok is late.", "The bus that I take is late.", "The bus that stops here is late."], "answer": 1, "explain": "*that I take* → a new subject (I) follows → object → can drop.", "explain_id": "Setelah *that* ada subjek *I* → objek → boleh dibuang." },
    { "type": "mcq", "q": "In which sentence must you keep *who*?", "options": ["The girl who I like is in my class.", "The girl who sits next to me is funny.", "The girl who you saw is my sister."], "answer": 1, "explain": "*who sits* → a verb follows → subject → must keep.", "explain_id": "*who sits* → subjek → wajib ada." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["The hotel we stayed at was cheap.", "The hotel we stayed was cheap.", "The hotel we stayed at it was cheap."], "answer": 0, "explain": "Preposition at the end, no *it*.", "explain_id": "Preposisi di akhir, tanpa *it*." },
    { "type": "mcq", "q": "I gave him everything ___ I had.", "options": ["what", "that", "who"], "answer": 1, "explain": "After *everything* → **that** (or nothing).", "explain_id": "Setelah *everything* → *that*." },
    { "type": "gap", "q": "Who's the man you were talking ___?", "answer": ["to", "with"], "explain": "*talk to / talk with* → preposition at the end.", "explain_id": "*talk to* → preposisi di akhir." },
    { "type": "gap", "q": "Is this the charger you were looking ___?", "answer": ["for"], "explain": "*look for* → **for** at the end.", "explain_id": "*look for* → *for* di akhir." },
    { "type": "gap", "q": "The people ___ live upstairs are very noisy.", "answer": ["who", "that"], "explain": "A verb follows (*live*) → subject → you need **who / that**.", "explain_id": "Diikuti kata kerja → subjek → wajib *who / that*." },
    { "type": "gap", "q": "The music we listened ___ at the party was too loud.", "answer": ["to"], "explain": "*listen to* music → **to** stays in the clause.", "explain_id": "*listen to* → *to* tetap ada." },
    { "type": "order", "words": ["the", "Rina", "is", "cake", "made", "this"], "answer": ["This is the cake Rina made.", "Is this the cake Rina made?"], "explain": "Object (*Rina made the cake*) → no *that* needed.", "explain_id": "Objek → *that* boleh dibuang." },
    { "type": "order", "words": ["the", "street", "live", "I", "on", "is", "quiet"], "answer": ["The street I live on is quiet.", "Is the street I live on quiet?"], "explain": "Preposition **on** at the end.", "explain_id": "Preposisi *on* di akhir." },
    { "type": "fix", "q": "The man repaired my laptop was very kind.", "answer": ["The man who repaired my laptop was very kind.", "The man that repaired my laptop was very kind."], "explain": "Subject → you must add **who / that**.", "explain_id": "Subjek → harus ada *who / that*." },
    { "type": "fix", "q": "The shoes I bought them are too small.", "answer": ["The shoes I bought are too small.", "The shoes that I bought are too small.", "The shoes which I bought are too small."], "explain": "Remove *them*.", "explain_id": "Hapus *them*." },
    { "type": "fix", "q": "Everything what you said is true.", "answer": ["Everything that you said is true.", "Everything you said is true.", "What you said is true."], "explain": "**Everything (that)** or **What**.", "explain_id": "*Everything (that)* atau *What*." }
  ],
  "test": [
    { "type": "mcq", "q": "In which sentence can you leave out the relative word?", "options": ["The dog that bit me was huge.", "The dog that I saw was huge.", "The dog that lives here is huge.", "The dog which barks all night is huge."], "answer": 1, "explain": "*that I saw* → object → can drop." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["The teacher I wanted to see was away.", "The teacher I wanted to see her was away.", "The teacher wanted to see was away.", "The teacher what I wanted to see was away."], "answer": 0, "explain": "Object → drop *who*, no *her*." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["Is there a shop sells SIM cards?", "Is there a shop that sells SIM cards?", "Is there a shop what sells SIM cards?", "Is there a shop it sells SIM cards?"], "answer": 1, "explain": "Subject → keep **that**." },
    { "type": "gap", "q": "The chair you're sitting ___ is broken.", "answer": ["on", "in"], "explain": "*sit on* a chair → **on** at the end." },
    { "type": "gap", "q": "Do you know anyone ___ speaks Korean?", "answer": ["who", "that"], "explain": "Subject → **who / that** is needed." },
    { "type": "gap", "q": "That's the friend I went to the concert ___.", "answer": ["with"], "explain": "*go with* a friend → **with** at the end." },
    { "type": "order", "words": ["the", "money", "I", "all", "spent", "had", "I"], "answer": ["I spent all the money I had."], "explain": "all the money (that) I had." },
    { "type": "fix", "q": "The photos I took them in Toraja are amazing.", "answer": ["The photos I took in Toraja are amazing.", "The photos that I took in Toraja are amazing.", "The photos which I took in Toraja are amazing."], "explain": "Remove *them*." },
    { "type": "fix", "q": "The woman owns this café is from Medan.", "answer": ["The woman who owns this café is from Medan.", "The woman that owns this café is from Medan.", "The woman who owns this cafe is from Medan."], "explain": "Subject → add **who / that**." },
    { "type": "listen", "task": "type", "say": "The hotel we stayed at was lovely.", "explain": "Preposition *at* at the end." }
  ],
  "summary": {
    "en": [
      "**Subject** (a verb follows): keep who / that / which → *the woman **who lives** here*.",
      "**Object** (a new subject follows): you can drop it → *the jacket (that) **I bought***.",
      "Don't add it / them / her: *the keys you lost*, not *the keys you lost them*.",
      "Prepositions go at the **end**: *the hotel we stayed **at***, *the friend I talk **to***.",
      "*everything (that)*, *all the money (that)* · never *everything what*. **what** = the thing that."
    ],
    "id": [
      "**Subjek** (diikuti kata kerja) → *who/that/which* wajib ada.",
      "**Objek** (diikuti subjek baru) → boleh dibuang: *the jacket I bought*.",
      "Jangan tambah *it/them/her* di akhir.",
      "Preposisi diletakkan di **akhir**: *the hotel we stayed at*.",
      "*everything (that)*, bukan *everything what*."
    ]
  }
});
