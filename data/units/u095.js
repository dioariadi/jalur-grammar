registerUnit({
  "id": "u095",
  "hook": "You read two messages from two friends. *My sister **who lives in Bali** is a nurse.* and *My sister**, who lives in Bali,** is a nurse.* The first friend has more than one sister and means the one in Bali. The second friend only adds extra information about their sister. The commas change the meaning.",
  "hook_id": "Kamu membaca dua pesan dari dua teman. Yang pertama: *My sister who lives in Bali is a nurse* (kakakku yang tinggal di Bali itu perawat). Berarti dia punya kakak lain, dan yang dimaksud yang di Bali. Yang kedua pakai koma: *My sister, who lives in Bali, is a nurse* (kakakku, yang memang tinggal di Bali, itu perawat). Di sini Bali cuma info tambahan. Bahasa Indonesia tidak membedakan dua makna ini sejelas bahasa Inggris, dan di bahasa Inggris **koma** yang menentukan.",
  "explain": [
    {
      "heading": "Two types: which one, or extra information?",
      "en": "A **Type 1** clause tells you which person or thing you mean, or what kind. Without it, the sentence is not clear. It has no commas. A **Type 2** clause adds extra information about someone or something we already know (a name, *my father*, *Jakarta*). You can remove it and still know who or what. Put commas around it.",
      "visual": {
        "type": "compare",
        "left": {
          "title": "Type 1: which one? (no commas)",
          "items": [
            "The woman **who lives next door** is a doctor. (which woman?)",
            "Bayu works for a company **that makes shoes**. (what kind?)",
            "We stayed at the hotel **(that) you recommended**. (which hotel?)"
          ]
        },
        "right": {
          "title": "Type 2: extra info (commas)",
          "items": [
            "My father**, who is 60,** still plays football.",
            "Dani told me about his new job**, which he loves.**",
            "We stayed at the Mulia Hotel**, which a friend recommended.**"
          ]
        },
        "caption": "In Type 2, we already know who or what, so the clause is extra."
      },
      "examples": [
        {
          "en": "The students who passed got a certificate.",
          "note": "Type 1: only the ones who passed"
        },
        {
          "en": "The students, who passed, got a certificate.",
          "note": "Type 2: all of them passed"
        },
        {
          "en": "Bandung, which is three hours from Jakarta, is cooler.",
          "note": "Type 2: we know Bandung"
        }
      ],
      "id": "**Tipe 1** menjelaskan yang mana, dan tidak pakai koma. Kalau dibuang, kalimatnya jadi tidak jelas. **Tipe 2** menambah info tentang sesuatu yang sudah jelas, misalnya nama orang, *my father* atau *Bandung*. Tipe ini pakai koma. Coba bandingkan. *The students who passed* artinya hanya siswa yang lulus. *The students, who passed,* artinya semua siswa, dan mereka semua lulus."
    },
    {
      "heading": "Type 2: only who and which, never that, never dropped",
      "en": "In both types, use **who** for people and **which** for things. In Type 1, you can also use *that*. You can also drop the word if it is the object. In Type 2, you cannot use *that*, and you cannot drop who / which. You can use *whom* for the object in Type 2, but it is formal.",
      "visual": {
        "type": "table",
        "headers": [
          "",
          "Type 1 (no commas)",
          "Type 2 (commas)"
        ],
        "rows": [
          [
            "people",
            "who / that",
            "**who** (not that)"
          ],
          [
            "things",
            "which / that",
            "**which** (not that)"
          ],
          [
            "object: drop it?",
            "yes: the film (that) we saw",
            "**no**: Avengers, which we saw, …"
          ],
          [
            "whom",
            "rare",
            "possible (formal): Mr Lim, whom I met…"
          ]
        ]
      },
      "examples": [
        {
          "en": "Do you know anyone who / that speaks Thai?",
          "note": "Type 1: *that* is OK"
        },
        {
          "en": "Pak Yusuf, who speaks Thai, works as a tour guide.",
          "note": "Type 2: not *that speaks Thai*"
        },
        {
          "en": "This morning I met Rina, who I hadn't seen for years.",
          "note": "Type 2: you cannot drop *who*"
        },
        {
          "en": "This morning I met Rina, whom I hadn't seen for years.",
          "note": "Formal"
        }
      ],
      "id": "Di kedua tipe, **who** untuk orang dan **which** untuk benda. Bedanya begini. Di Tipe 1, kamu boleh pakai *that*, dan kata itu boleh dibuang kalau dia objek. Di Tipe 2 yang pakai koma, kamu tidak boleh pakai *that* dan tidak boleh membuang kata itu. *whom* boleh dipakai di Tipe 2 untuk objek, tapi gayanya formal."
    },
    {
      "heading": "whose and where in both types",
      "en": "You can use **whose** and **where** in both types. In Type 2, put commas around the clause.",
      "form": "Name**, whose** + noun …, · Place**, where** …",
      "visual": {
        "type": "compare",
        "left": {
          "title": "Type 1",
          "items": [
            "We helped a man **whose** motorbike had a flat tyre.",
            "What's the name of the place **where** you stayed?"
          ]
        },
        "right": {
          "title": "Type 2",
          "items": [
            "Sari**, whose** phone was stolen, was very upset.",
            "We went to Toraja**, where** my uncle lives."
          ]
        }
      },
      "examples": [
        {
          "en": "Dani, whose car is in the garage, came by bus.",
          "note": "Type 2 with *whose*"
        },
        {
          "en": "My parents have just been to Lombok, where my brother works.",
          "note": "Type 2 with *where*"
        },
        {
          "en": "I want to stay in a hotel where you can see the sea.",
          "note": "Type 1: which kind of hotel"
        }
      ],
      "id": "**whose** dan **where** bisa dipakai di dua tipe ini. Di Tipe 2, komanya tetap ada: *Sari, whose phone was stolen, was very upset* (Sari, yang ponselnya dicuri, kesal sekali)."
    }
  ],
  "when": {
    "uses": [
      {
        "en": "When you need the clause to say which person or thing, use Type 1 with **no commas**. *that* is OK.",
        "example": "The doctor who saw me was very kind.",
        "id": "Kalau kamu perlu menjelaskan yang mana, pakai Tipe 1 **tanpa koma**."
      },
      {
        "en": "When the noun is already clear (a name, *my mother*, a city), the clause is extra. Use Type 2 with **commas**.",
        "example": "My mother, who is a teacher, loves gardening.",
        "id": "Kalau kata bendanya sudah jelas dan kamu cuma menambah info, pakai Tipe 2 **dengan koma**."
      },
      {
        "en": "When you write Type 2, use **who / which**, never *that*, and never drop it.",
        "example": "We ate at Warung Bu Sri, which my friend recommended.",
        "id": "Kalau menulis Tipe 2, pakai *who / which*. Jangan pakai *that*, dan jangan dibuang."
      },
      {
        "en": "When you add facts about a place or about something a person has, use **where / whose** in either type.",
        "example": "We flew to Ternate, where my grandmother was born.",
        "id": "Kalau menambah info soal tempat atau milik seseorang, pakai *where / whose* di tipe mana pun."
      }
    ],
    "signals": [
      "names (Rina, Bandung)",
      "my father / my mother (only one)",
      "commas",
      "which / who after a comma",
      "that = Type 1 only"
    ],
    "pairs": [
      {
        "a": "My brother who lives in Surabaya is a dentist.",
        "b": "My brother, who lives in Surabaya, is a dentist.",
        "diff": "The first sentence means I have more than one brother, and I mean this one. The second means I have one brother, and the clause is extra.",
        "diff_id": "Kalimat pertama berarti aku punya lebih dari satu saudara laki-laki. Kalimat kedua berarti aku cuma punya satu, dan anak kalimatnya info tambahan."
      },
      {
        "a": "I bought a phone that has two cameras.",
        "b": "I bought the new Samsung, which has two cameras.",
        "diff": "The first sentence says what kind of phone (Type 1, *that* is OK). In the second, we know the phone, so the extra information takes a comma + *which*.",
        "diff_id": "Kalimat pertama menjelaskan ponsel seperti apa (Tipe 1). Di kalimat kedua ponselnya sudah jelas, jadi pakai koma + *which*."
      },
      {
        "a": "Jakarta, which is very crowded, is the capital.",
        "b": "Jakarta, that is very crowded, is the capital.",
        "diff": "The second sentence is wrong. Do not use *that* after a comma.",
        "diff_id": "Kalimat kedua salah. Sesudah koma tidak boleh ada *that*.",
        "wrong": "b"
      },
      {
        "a": "The film we watched was long.",
        "b": "Dune, we watched, was long.",
        "diff": "The second sentence is wrong. In Type 2, you cannot drop the word: **Dune, which we watched, was long.**",
        "diff_id": "Kalimat kedua salah. Di Tipe 2, *which* tidak boleh dibuang.",
        "wrong": "b"
      }
    ]
  },
  "sim": {
    "title": "Simulation: commas or no commas?",
    "intro": "Choose whether the listener already knows which one. Then choose what you describe.",
    "controls": [
      {
        "name": "known",
        "label": "Does the listener know which one?",
        "options": [
          {
            "value": "no",
            "label": "No: the clause tells them"
          },
          {
            "value": "yes",
            "label": "Yes: the clause is extra"
          }
        ]
      },
      {
        "name": "noun",
        "label": "You describe…",
        "options": [
          {
            "value": "person",
            "label": "a person"
          },
          {
            "value": "thing",
            "label": "a thing"
          },
          {
            "value": "place",
            "label": "a place"
          },
          {
            "value": "poss",
            "label": "a person's thing"
          }
        ]
      }
    ],
    "results": {
      "no|person": {
        "en": "The man **who / that** fixed our roof was cheap.",
        "note": "This is Type 1, so use no commas. Use *who* or *that*.",
        "id": "Tukang yang memperbaiki atap kami itu murah (tukang yang itu)."
      },
      "no|thing": {
        "en": "I need a bag **(that)** I can take on the plane.",
        "note": "This is Type 1, so use *that* or *which*. You can drop it if it is the object.",
        "id": "Aku butuh tas yang bisa dibawa ke pesawat."
      },
      "no|place": {
        "en": "I want to find a beach **where** there are no crowds.",
        "note": "This is Type 1, so use *where* with no commas.",
        "id": "Aku ingin mencari pantai yang tidak ramai."
      },
      "no|poss": {
        "en": "We met a girl **whose** dad owns a coffee farm.",
        "note": "This is Type 1, so use *whose* with no commas.",
        "id": "Kami bertemu gadis yang ayahnya punya kebun kopi."
      },
      "yes|person": {
        "en": "Pak Budi**, who** fixed our roof**,** is my neighbour.",
        "note": "This is Type 2, so use commas + *who*, not *that*.",
        "id": "Pak Budi, yang memperbaiki atap kami, itu tetanggaku."
      },
      "yes|thing": {
        "en": "I'm taking my blue backpack**, which** I bought in Bangkok.",
        "note": "This is Type 2, so use a comma + *which*. You cannot drop it.",
        "id": "Aku membawa ransel biruku, yang kubeli di Bangkok."
      },
      "yes|place": {
        "en": "We went to Labuan Bajo**, where** you can see Komodo dragons.",
        "note": "This is Type 2, so use a comma + *where*.",
        "id": "Kami pergi ke Labuan Bajo, tempat kamu bisa melihat komodo."
      },
      "yes|poss": {
        "en": "Rina**, whose** dad owns a coffee farm**,** gave us a bag of beans.",
        "note": "This is Type 2, so use commas + *whose*.",
        "id": "Rina, yang ayahnya punya kebun kopi, memberi kami sekantong biji kopi."
      }
    }
  },
  "mistakes": [
    {
      "wrong": "My father that is a driver works at night.",
      "right": "My father**, who** is a driver**,** works at night.",
      "why": "We know who *my father* is, so the clause is extra information. Use commas + **who**, not *that*.",
      "why_id": "*My father* sudah jelas orangnya, jadi anak kalimatnya cuma info tambahan. Pakai koma + *who*, bukan *that*."
    },
    {
      "wrong": "We visited Yogyakarta, that is famous for batik.",
      "right": "We visited Yogyakarta**, which** is famous for batik.",
      "why": "After a comma, the clause is Type 2. Use **which**, never *that*.",
      "why_id": "Sesudah koma, anak kalimatnya Tipe 2. Jadi pakai *which*, jangan *that*."
    },
    {
      "wrong": "I met Bayu, I hadn't seen for months.",
      "right": "I met Bayu**, who** I hadn't seen for months.",
      "why": "In Type 2, the clause needs its relative word. You cannot leave out who / which.",
      "why_id": "Anak kalimat Tipe 2 butuh kata penghubungnya, jadi *who/which* tidak boleh dibuang."
    },
    {
      "wrong": "Bali which is an island is very popular.",
      "right": "Bali**, which** is an island**,** is very popular.",
      "why": "*Bali* is already clear, so the clause is extra information. It needs **commas**.",
      "why_id": "*Bali* sudah jelas, jadi anak kalimatnya info tambahan dan perlu koma."
    },
    {
      "wrong": "The people, who live here, are friendly. (you mean: only the people here)",
      "right": "The people **who live here** are friendly.",
      "why": "This clause tells you which people. Without it, the meaning changes, so do not use commas.",
      "why_id": "Anak kalimat ini menjelaskan orang yang mana. Tanpa itu maknanya berubah, jadi jangan pakai koma."
    }
  ],
  "vocab": [
    {
      "word": "extra information",
      "meaning": "informasi tambahan",
      "example": "The part between the commas is extra information."
    },
    {
      "word": "comma",
      "meaning": "koma (,)",
      "example": "Put a comma before *which*."
    },
    {
      "word": "recommend",
      "meaning": "merekomendasikan",
      "example": "The hotel my friend recommended was great."
    },
    {
      "word": "tour guide",
      "meaning": "pemandu wisata",
      "example": "Our tour guide, who speaks French, was very funny."
    },
    {
      "word": "factory",
      "meaning": "pabrik",
      "example": "The factory, which opened in 1990, closed last year."
    },
    {
      "word": "strike",
      "meaning": "mogok kerja",
      "example": "The workers, who were angry, went on strike."
    },
    {
      "word": "stadium",
      "meaning": "stadion",
      "example": "Gelora Bung Karno, which is in Jakarta, is a huge stadium."
    },
    {
      "word": "qualifications",
      "meaning": "kualifikasi, ijazah",
      "example": "Rina, who has good qualifications, got the job."
    }
  ],
  "listening": [
    {
      "task": "type",
      "say": "My mother, who is a nurse, works at night.",
      "explain_id": "Artinya: ibuku, yang seorang perawat, kerja malam. Dengar jeda pendek sebelum *who* dan sesudah *nurse*. Di tulisan, jeda itu jadi koma."
    },
    {
      "task": "type",
      "say": "We went to Bali, where my uncle lives.",
      "explain_id": "Artinya: kami pergi ke Bali, tempat pamanku tinggal. Ada jeda pendek sesudah *Bali*, dan akhiran -s di *lives* gampang terlewat."
    },
    {
      "task": "mcq",
      "say": "My cousin, who lives in Medan, is getting married.",
      "q": "What does the part 'who lives in Medan' do?",
      "options": [
        "It tells us which cousin",
        "It adds extra information",
        "It asks a question"
      ],
      "answer": 1,
      "explain": "The speaker pauses where the commas are, so the clause is extra information.",
      "explain_id": "Pembicara berhenti sebentar sebelum dan sesudah *who lives in Medan*. Jeda itu tandanya info tambahan. Kalau dibuang, inti kalimatnya tetap sama."
    },
    {
      "task": "mcq",
      "say": "The shop that sells cheap phones has closed.",
      "q": "Why is there no comma?",
      "options": [
        "It tells us which shop",
        "It is extra information",
        "It is about a person"
      ],
      "answer": 0,
      "explain": "*that sells cheap phones* tells us which shop, so it is Type 1.",
      "explain_id": "*That sells cheap phones* menjelaskan toko yang mana. Kalau bagian itu dibuang, kita tidak tahu toko apa. Makanya tidak ada koma."
    },
    {
      "task": "mcq",
      "say": "We ate at Warung Pak Kumis, which my friend recommended.",
      "q": "What do you hear after the comma?",
      "options": [
        "that",
        "which",
        "who"
      ],
      "answer": 1,
      "explain": "It comes after a comma, so use **which**, never *that*.",
      "explain_id": "Yang kamu dengar *which my friend recommended*, artinya yang direkomendasikan temanku. Sesudah koma, *that* tidak bisa dipakai."
    }
  ],
  "practice": [
    {
      "type": "mcq",
      "q": "My grandfather, ___ is 85, still drives.",
      "options": [
        "that",
        "who",
        "which"
      ],
      "answer": 1,
      "explain": "It is Type 2 and about a person, so use **who**, not *that*.",
      "explain_id": "Ini Tipe 2 tentang orang, jadi pakai *who*."
    },
    {
      "type": "mcq",
      "q": "Surabaya, ___ is in East Java, is a big port.",
      "options": [
        "that",
        "which",
        "where"
      ],
      "answer": 1,
      "explain": "It is Type 2, and the city is the subject, so use **which**.",
      "explain_id": "Ini Tipe 2 dan kotanya jadi subjek, jadi pakai *which*."
    },
    {
      "type": "mcq",
      "q": "Which sentence needs commas?",
      "options": [
        "The girl who sang was amazing.",
        "Dewi who sang at the wedding was amazing.",
        "A person who sings well is lucky."
      ],
      "answer": 1,
      "explain": "*Dewi* is a name, so we already know her: **Dewi, who sang at the wedding, was amazing.**",
      "explain_id": "*Dewi* itu nama, jadi orangnya sudah jelas. Pakai koma."
    },
    {
      "type": "mcq",
      "q": "Which sentence is correct?",
      "options": [
        "I bought a new laptop, that is very light.",
        "I bought a new laptop, which is very light.",
        "I bought a new laptop, is very light."
      ],
      "answer": 1,
      "explain": "It comes after a comma, so use **which**.",
      "explain_id": "Letaknya sesudah koma, jadi pakai *which*."
    },
    {
      "type": "gap",
      "q": "We flew to Makassar, ___ my aunt has a restaurant.",
      "answer": [
        "where"
      ],
      "explain": "It is a place, so use **where**.",
      "explain_id": "Ini tempat, jadi pakai *where*."
    },
    {
      "type": "gap",
      "q": "Mr Tan, ___ son is in my class, is a dentist.",
      "answer": [
        "whose"
      ],
      "explain": "The meaning is his son, so use **whose**.",
      "explain_id": "Artinya anaknya, jadi pakai *whose*."
    },
    {
      "type": "gap",
      "q": "Dani showed me his new motorbike, ___ he bought last week.",
      "answer": [
        "which"
      ],
      "explain": "It is Type 2, so you cannot drop **which**.",
      "explain_id": "Ini Tipe 2, jadi *which* tidak boleh dibuang."
    },
    {
      "type": "gap",
      "q": "Do you know anybody ___ can teach me guitar?",
      "answer": [
        "who",
        "that"
      ],
      "explain": "It says what kind of person, so it is Type 1. Use **who / that**.",
      "explain_id": "Ini menjelaskan orang seperti apa, jadi Tipe 1. Pakai *who / that*."
    },
    {
      "type": "order",
      "words": [
        "Rina,",
        "who",
        "speaks",
        "Korean,",
        "works",
        "at",
        "the",
        "embassy"
      ],
      "answer": [
        "Rina, who speaks Korean, works at the embassy."
      ],
      "explain": "After a name, use commas + **who**.",
      "explain_id": "Sesudah nama, pakai koma + *who*."
    },
    {
      "type": "order",
      "words": [
        "visited",
        "we",
        "Bromo,",
        "Mount",
        "which",
        "is",
        "volcano",
        "an",
        "active"
      ],
      "answer": [
        "We visited Mount Bromo, which is an active volcano."
      ],
      "explain": "It is extra information, so use a comma + **which**.",
      "explain_id": "Ini info tambahan, jadi pakai koma + *which*."
    },
    {
      "type": "fix",
      "q": "My sister that lives in Perth is coming home. (I have only one sister.)",
      "answer": [
        "My sister, who lives in Perth, is coming home."
      ],
      "explain": "There is only one sister, so the clause is extra. Use commas + **who**.",
      "explain_id": "Kakaknya cuma satu, jadi ini info tambahan. Pakai koma + *who*."
    },
    {
      "type": "fix",
      "q": "Lake Toba, that is in North Sumatra, is huge.",
      "answer": [
        "Lake Toba, which is in North Sumatra, is huge."
      ],
      "explain": "It comes after a comma, so use **which**.",
      "explain_id": "Letaknya sesudah koma, jadi pakai *which*."
    },
    {
      "type": "fix",
      "q": "I called Sari, I hadn't spoken to for weeks.",
      "answer": [
        "I called Sari, who I hadn't spoken to for weeks.",
        "I called Sari, whom I hadn't spoken to for weeks.",
        "I called Sari, to whom I hadn't spoken for weeks."
      ],
      "explain": "It is Type 2, so you cannot drop **who**.",
      "explain_id": "Ini Tipe 2, jadi *who* tidak boleh dibuang."
    }
  ],
  "test": [
    {
      "type": "mcq",
      "q": "Our teacher, ___ comes from Ambon, is very funny.",
      "options": [
        "that",
        "which",
        "who",
        "whose"
      ],
      "answer": 2,
      "explain": "It is Type 2 and about a person, so use **who**.",
      "explain_id": "*Our teacher* sudah jelas orangnya, dan ada koma. Jadi ini info tambahan tentang orang: pakai **who**. *That* tidak bisa dipakai sesudah koma."
    },
    {
      "type": "mcq",
      "q": "Which sentence is correct?",
      "options": [
        "Medan, that is in Sumatra, is famous for durian.",
        "Medan, which is in Sumatra, is famous for durian.",
        "Medan which is in Sumatra is famous for durian.",
        "Medan, is in Sumatra, is famous for durian."
      ],
      "answer": 1,
      "explain": "It comes after a name, so use commas + **which**.",
      "explain_id": "Dari nama *Medan* saja kotanya sudah jelas. Letaknya cuma info tambahan, jadi pakai **which** dan dua koma. *That* tidak bisa dipakai sesudah koma."
    },
    {
      "type": "mcq",
      "q": "\"The workers who were tired went home.\" What does this mean?",
      "options": [
        "All the workers were tired and went home.",
        "Only the tired workers went home.",
        "Nobody went home."
      ],
      "answer": 1,
      "explain": "There are no commas, so it tells us which workers.",
      "explain_id": "Tidak ada koma, jadi *who were tired* menjelaskan pekerja yang mana: hanya yang capek. Kalau pakai koma, artinya semua pekerja capek dan pulang."
    },
    {
      "type": "mcq",
      "q": "Where can you use **that**?",
      "options": [
        "My mother, that is a cook, …",
        "The cake that you made …",
        "Bali, that is an island, …",
        "Pak Hadi, that teaches maths, …"
      ],
      "answer": 1,
      "explain": "Only Type 1 (no commas) can use **that**.",
      "explain_id": "*That you made* menjelaskan kue yang mana dan tidak pakai koma, jadi **that** boleh. Contoh lainnya pakai koma, jadi harus *who* atau *which*."
    },
    {
      "type": "gap",
      "q": "My brother, ___ wife is from Japan, lives in Osaka.",
      "answer": [
        "whose"
      ],
      "explain": "The meaning is his wife, so use **whose**.",
      "explain_id": "Yang dari Jepang itu istrinya. Akhiran \"-nya\" tanda kepemilikan, jadi sebelum *wife* pakai **whose**."
    },
    {
      "type": "gap",
      "q": "We stayed in Ubud, ___ there are lots of art galleries.",
      "answer": [
        "where"
      ],
      "explain": "It is a place, so use **where**.",
      "explain_id": "*There are lots of art galleries* sudah kalimat lengkap, dan semua galeri itu ada di Ubud. Untuk menyambung ke nama tempat, pakai **where**."
    },
    {
      "type": "gap",
      "q": "The new mall, ___ opened last month, is always crowded.",
      "answer": [
        "which"
      ],
      "explain": "It is Type 2 and about a thing, so use **which**.",
      "explain_id": "Mal itu benda, dan ada koma karena ini info tambahan. Jadi pakai **which**. *That* cuma boleh kalau tidak ada koma."
    },
    {
      "type": "order",
      "words": [
        "my",
        "phone,",
        "which",
        "is",
        "old,",
        "still",
        "works"
      ],
      "answer": [
        "My phone, which is old, still works."
      ],
      "explain": "It is extra information, so use commas + **which**.",
      "explain_id": "Artinya: HP-ku, yang sudah tua, masih berfungsi. Info tambahan *which is old* diapit dua koma, tepat sesudah *my phone*."
    },
    {
      "type": "fix",
      "q": "Pak Joko that owns the shop gave us a discount.",
      "answer": [
        "Pak Joko, who owns the shop, gave us a discount."
      ],
      "explain": "It comes after a name, so use commas + **who**.",
      "explain_id": "*Pak Joko* itu nama, jadi orangnya sudah jelas. Info sesudahnya cuma tambahan. Ganti *that* dengan **who**, lalu apit dengan dua koma."
    },
    {
      "type": "listen",
      "task": "mcq",
      "say": "My friend Ayu, whose brother is a chef, cooked dinner for us.",
      "q": "Who is a chef?",
      "options": [
        "Ayu",
        "Ayu's brother",
        "The speaker"
      ],
      "answer": 1,
      "explain": "*whose brother* means Ayu's brother.",
      "explain_id": "*Ayu, whose brother is a chef* artinya Ayu, yang saudara laki-lakinya koki. Ayu memang memasak, tapi yang koki itu saudaranya."
    }
  ],
  "summary": {
    "en": [
      "**Type 1** has no commas and tells you which one: *The woman who lives next door is a doctor.*",
      "**Type 2** has commas and adds extra information: *My father, who is 60, still plays football.*",
      "In Type 1, use who / which / that. You can drop it if it is the object.",
      "In Type 2, use only who / which, or formal *whom*. Never use *that*, and never drop it.",
      "You can use *whose* and *where* in both types: *Lombok, where my brother works*."
    ],
    "id": [
      "**Tipe 1** tanpa koma dan menjelaskan yang mana.",
      "**Tipe 2** pakai koma dan menambah info tentang sesuatu yang sudah jelas.",
      "Tipe 1 boleh pakai *that*, dan kata itu boleh dibuang kalau objek.",
      "Tipe 2 hanya *who / which*, tanpa *that*, dan tidak boleh dibuang.",
      "*whose* dan *where* bisa dipakai di kedua tipe."
    ]
  }
});
