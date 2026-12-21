registerUnit({
  "id": "u052",
  "hook": "In Indonesian you add *kan?* or *ya?* at the end: *Kamu orang Bandung, kan?* English does the same thing with a short question at the end: *You're from Bandung, **aren't you**?* This is a question tag.",
  "hook_id": "Dalam bahasa Indonesia kita menambahkan *kan?* atau *ya?* di akhir kalimat: *Kamu orang Bandung, kan?* Bahasa Inggris juga punya, namanya **question tag**. Bedanya, *kan* selalu sama, sedangkan tag bahasa Inggris **berubah** mengikuti kalimatnya: *aren't you? doesn't she? did they?*",
  "explain": [
    {
      "heading": "What a question tag is",
      "en": "A **question tag** is a mini-question at the **end** of a sentence. It uses the **auxiliary** of the sentence (be, have, will, can…) + a **pronoun** (I, you, he, she, it, we, they, there). For the present and past simple, use **do / does / did**.",
      "form": "sentence, + **auxiliary + pronoun**?",
      "visual": {
        "type": "table",
        "headers": ["Sentence", "Tag"],
        "rows": [
          ["Rina **is** a nurse,", "**isn't she**?"],
          ["You **have** met Bayu,", "**haven't you**?"],
          ["The bus **will** come soon,", "**won't it**?"],
          ["Your father **works** in a bank,", "**doesn't he**?"],
          ["They **lost** the match,", "**didn't they**?"],
          ["There **was** a lot of traffic,", "**wasn't there**?"]
        ],
        "caption": "Find the first verb. No auxiliary? Use do/does/did. Then a pronoun, not a name."
      },
      "examples": [
        { "en": "Sari plays the guitar, doesn't she?", "note": "plays → does" },
        { "en": "You can swim, can't you?" },
        { "en": "Dani should study more, shouldn't he?" }
      ],
      "id": "Question tag = *kan?* versi bahasa Inggris. Caranya: ambil **kata kerja bantu** dari kalimatnya (is, have, will, can…), lalu tambahkan **kata ganti** (he, she, it, they…). Tidak ada kata bantu? Pakai **do/does/did**. *Your father works…* → *doesn't **he**?* (pakai *he*, bukan *your father*)."
    },
    {
      "heading": "Positive sentence → negative tag, and back",
      "en": "Normally, a **positive** sentence gets a **negative** tag. A **negative** sentence gets a **positive** tag. Words like *never, nobody, nothing* make the sentence negative.",
      "visual": {
        "type": "compare",
        "left": { "title": "Positive + negative tag", "items": ["Kate will be here soon, **won't she**?", "It's hot today, **isn't it**?", "You locked the door, **didn't you**?"] },
        "right": { "title": "Negative + positive tag", "items": ["Kate won't be late, **will she**?", "They don't eat pork, **do they**?", "You've never been to Aceh, **have you**?"] },
        "caption": "One side positive, the other side negative."
      },
      "examples": [
        { "en": "'You're not going out tonight, are you?' 'Yes.'", "note": "Yes = I **am** going out" },
        { "en": "'You're not going out tonight, are you?' 'No.'", "note": "No = I'm **not** going out" }
      ],
      "id": "Kalimat **positif** → tag **negatif** (*It's hot, isn't it?*). Kalimat **negatif** → tag **positif** (*It isn't hot, is it?*). *never* dan *nobody* termasuk negatif. Ingat juga cara menjawab: *Yes* = faktanya positif, *No* = faktanya negatif — jangan ikut kebiasaan *iya* dalam bahasa Indonesia."
    },
    {
      "heading": "Voice down or voice up",
      "en": "The meaning depends on your **voice**. **Voice goes down** ↘: you are not really asking; you **expect agreement**. **Voice goes up** ↗: it is a **real question**; you don't know. A negative sentence + positive tag with the voice going up is a **polite way to ask** for something.",
      "visual": {
        "type": "table",
        "headers": ["Sentence", "Voice", "Meaning"],
        "rows": [
          ["It's a lovely day, isn't it?", "↘ down", "I'm sure. Please agree."],
          ["You haven't seen my keys, have you?", "↗ up", "Real question: have you seen them?"],
          ["You couldn't help me with this box, could you?", "↗ up", "Polite request"],
          ["You don't know where Pak Ahmad is, do you?", "↗ up", "Polite request for information"]
        ]
      },
      "examples": [
        { "en": "'The food here is great, isn't it?' ↘ 'Yes, delicious.'" },
        { "en": "'You couldn't lend me your charger, could you?' ↗ 'Sure, here.'" }
      ],
      "id": "**Nada turun** ↘ = kamu sudah yakin, hanya minta persetujuan (seperti *kan* yang diucapkan datar). **Nada naik** ↗ = pertanyaan sungguhan, kamu tidak tahu. Kalimat negatif + tag positif dengan nada naik dipakai untuk **meminta tolong dengan sopan**: *You couldn't help me, could you?* = Kamu bisa bantu aku nggak, ya?"
    },
    {
      "heading": "Special tags: Let's…, Don't…, I'm…",
      "en": "Three special cases. After **Let's…** the tag is **shall we?** After **Don't…** (an instruction) the tag is **will you?** After **I'm…** the negative tag is **aren't I?** (not *amn't I*).",
      "visual": {
        "type": "table",
        "headers": ["Sentence starts with", "Tag", "Example"],
        "rows": [
          ["Let's …", "**shall we?**", "Let's order martabak, shall we?"],
          ["Don't …", "**will you?**", "Don't forget the tickets, will you?"],
          ["I'm …", "**aren't I?**", "I'm on the list, aren't I?"]
        ]
      },
      "examples": [
        { "en": "Let's take a break, shall we?" },
        { "en": "Don't tell Mum, will you?" },
        { "en": "I'm next, aren't I?" }
      ],
      "id": "Tiga kasus khusus yang harus dihafal: **Let's… shall we?** (ajakan), **Don't… will you?** (larangan/pesan), **I'm… aren't I?** (bukan *amn't I*). Bentuk *am I not?* ada, tapi sangat formal dan jarang dipakai dalam percakapan."
    }
  ],
  "when": {
    "uses": [
      { "en": "You are **fairly sure** and want the listener to **agree** (voice down).", "example": "This film is really long, isn't it?", "id": "Kamu sudah **yakin** dan ingin lawan bicara **setuju**. Nada turun." },
      { "en": "You **think** something is true but want to **check** (voice up).", "example": "The meeting is at ten, isn't it?", "id": "Kamu **kira** benar, tapi ingin **memastikan**. Nada naik." },
      { "en": "You **ask for something politely** (negative + positive tag, voice up).", "example": "You couldn't give me a lift, could you?", "id": "**Meminta tolong** dengan sopan." },
      { "en": "You make a **suggestion** with *Let's* or give a friendly **instruction** with *Don't*.", "example": "Let's go home, shall we?", "id": "**Mengajak** (Let's… shall we?) atau **berpesan** (Don't… will you?)." }
    ],
    "signals": ["…, isn't it?", "…, don't you?", "…, didn't they?", "Let's …, shall we?", "Don't …, will you?", "I'm …, aren't I?"],
    "pairs": [
      { "a": "It's cold, isn't it?", "b": "It isn't cold, is it?", "diff": "Positive sentence → negative tag. Negative sentence → positive tag.", "diff_id": "Kalimat positif → tag negatif. Kalimat negatif → tag positif." },
      { "a": "You've seen Kate, haven't you? ↘", "b": "You haven't seen Kate, have you? ↗", "diff": "Left: I'm sure you have; please agree. Right: a real question; I don't know.", "diff_id": "Kiri: aku yakin kamu sudah lihat. Kanan: aku benar-benar bertanya." },
      { "a": "Isn't she a teacher?", "b": "She's a teacher, isn't she?", "diff": "Left: a full negative question (unit 49), shows surprise. Right: a statement + tag, checks or asks for agreement.", "diff_id": "Kiri: pertanyaan negatif lengkap, ada nada kaget. Kanan: pernyataan + tag, minta konfirmasi." }
    ]
  },
  "sim": {
    "title": "Simulation: build the tag",
    "intro": "Pick a sentence and how you say the tag. See the tag and what it means.",
    "controls": [
      { "name": "s", "label": "The sentence", "options": [ { "value": "be", "label": "Rina is from Medan" }, { "value": "neg", "label": "You don't eat pork" }, { "value": "past", "label": "Bayu fixed the fan" }, { "value": "lets", "label": "Let's eat" } ] },
      { "name": "voice", "label": "Your voice", "options": [ { "value": "down", "label": "↘ goes down" }, { "value": "up", "label": "↗ goes up" } ] }
    ],
    "results": {
      "be|down": { "en": "Rina is from Medan, **isn't she**? ↘", "note": "is → isn't she. Voice down: you're sure, you want agreement.", "id": "Rina dari Medan, kan? (yakin)" },
      "be|up": { "en": "Rina is from Medan, **isn't she**? ↗", "note": "Same tag. Voice up: you're checking, you're not sure.", "id": "Rina dari Medan, ya? (memastikan)" },
      "neg|down": { "en": "You don't eat pork, **do you**? ↘", "note": "Negative → positive tag. Voice down: you're sure.", "id": "Kamu tidak makan babi, kan? (yakin)" },
      "neg|up": { "en": "You don't eat pork, **do you**? ↗", "note": "Voice up: a real question.", "id": "Kamu tidak makan babi, ya? (bertanya sungguhan)" },
      "past|down": { "en": "Bayu fixed the fan, **didn't he**? ↘", "note": "Past simple → didn't + he. You expect yes.", "id": "Bayu sudah membetulkan kipasnya, kan?" },
      "past|up": { "en": "Bayu fixed the fan, **didn't he**? ↗", "note": "Voice up: you really want to know.", "id": "Bayu sudah membetulkan kipasnya, ya?" },
      "lets|down": { "en": "Let's eat, **shall we**? ↘", "note": "Let's → shall we. Down sounds like a firm plan.", "id": "Ayo makan, yuk." },
      "lets|up": { "en": "Let's eat, **shall we**? ↗", "note": "Let's → shall we. Up sounds like a friendly suggestion.", "id": "Kita makan yuk, mau?" }
    }
  },
  "mistakes": [
    { "wrong": "You're tired, isn't it?", "right": "You're tired, **aren't you**?", "why": "The tag must match the sentence: *you are* → **aren't you**. *isn't it* is not a general tag.", "why_id": "Banyak orang Indonesia memakai *isn't it?* untuk semua kalimat, seperti *kan?*. Itu salah: tag harus cocok. *You are* → **aren't you**." },
    { "wrong": "Your mother cooks well, isn't she?", "right": "Your mother cooks well, **doesn't she**?", "why": "*cooks* is present simple, so the tag uses **does**.", "why_id": "Kata kerjanya *cooks* (present simple), jadi tag-nya **doesn't she**." },
    { "wrong": "Let's go, will we?", "right": "Let's go, **shall we**?", "why": "After *Let's*, the tag is always **shall we**.", "why_id": "Setelah *Let's*, tag-nya selalu **shall we**." },
    { "wrong": "I'm right, amn't I?", "right": "I'm right, **aren't I**?", "why": "After *I'm*, the negative tag is **aren't I**.", "why_id": "Untuk *I'm*, tag negatifnya **aren't I**." },
    { "wrong": "Nobody called, didn't they?", "right": "Nobody called, **did they**?", "why": "*Nobody* makes the sentence negative → positive tag. Use **they** for nobody/somebody.", "why_id": "*Nobody* = kalimat negatif → tag positif. Kata gantinya **they**." }
  ],
  "vocab": [
    { "word": "question tag", "meaning": "pertanyaan penegas (seperti 'kan?')", "example": "*isn't it?* is a question tag." },
    { "word": "agree", "meaning": "setuju", "example": "I think you'll agree, won't you?" },
    { "word": "lend", "meaning": "meminjamkan", "example": "You couldn't lend me 50,000, could you?" },
    { "word": "give somebody a lift", "meaning": "memberi tumpangan", "example": "You couldn't give me a lift, could you?" },
    { "word": "lose your temper", "meaning": "marah, hilang kesabaran", "example": "You didn't lose your temper, did you?" },
    { "word": "impatient", "meaning": "tidak sabar", "example": "He's very impatient, isn't he?" },
    { "word": "sense of humour", "meaning": "selera humor", "example": "She has a great sense of humour, hasn't she?" },
    { "word": "lovely", "meaning": "indah, menyenangkan", "example": "It's a lovely day, isn't it?" }
  ],
  "listening": [
    { "task": "type", "say": "You haven't seen my glasses, have you?" },
    { "task": "type", "say": "Let's have lunch now, shall we?" },
    { "task": "mcq", "say": "Your brother works in Singapore, doesn't he?", "q": "Which tag do you hear?", "options": ["doesn't he?", "isn't he?", "didn't he?"], "answer": 0 },
    { "task": "mcq", "say": "You couldn't pass me the sambal, could you?", "q": "What is the speaker doing?", "options": ["Asking politely for something", "Saying you can't pass it", "Complaining about the sambal"], "answer": 0, "explain": "Negative + positive tag with the voice up = a polite request." },
    { "task": "mcq", "say": "The film was too long, wasn't it?", "q": "What does the speaker expect?", "options": ["That you agree", "That you don't know", "That you liked it"], "answer": 0 }
  ],
  "practice": [
    { "type": "mcq", "q": "It's very hot today, ___?", "options": ["isn't it", "is it", "doesn't it"], "answer": 0, "explain": "Positive *it's* → **isn't it**.", "explain_id": "Positif → tag negatif: isn't it." },
    { "type": "mcq", "q": "You aren't hungry, ___?", "options": ["aren't you", "are you", "do you"], "answer": 1, "explain": "Negative sentence → positive tag **are you**.", "explain_id": "Kalimat negatif → tag positif." },
    { "type": "gap", "q": "Rina speaks English well, ___ she?", "answer": ["doesn't", "does not"], "explain": "*speaks* = present simple → **doesn't she**.", "explain_id": "Present simple → doesn't she." },
    { "type": "gap", "q": "They went to Bali last year, ___ they?", "answer": ["didn't"], "explain": "Past simple → **didn't they**.", "explain_id": "Past simple → didn't they." },
    { "type": "gap", "q": "You've finished the report, ___ you?", "answer": ["haven't"], "explain": "*You've* = you have → **haven't you**.", "explain_id": "You've = you have → haven't you." },
    { "type": "gap", "q": "Bayu can't drive, ___ he?", "answer": ["can"], "explain": "Negative *can't* → positive **can he**.", "explain_id": "can't → can he." },
    { "type": "mcq", "q": "Let's watch a film tonight, ___?", "options": ["will we", "shall we", "don't we"], "answer": 1, "explain": "*Let's* → **shall we**.", "explain_id": "Let's → shall we." },
    { "type": "mcq", "q": "Don't be late, ___?", "options": ["will you", "do you", "are you"], "answer": 0, "explain": "*Don't…* → **will you**.", "explain_id": "Don't… → will you." },
    { "type": "gap", "q": "I'm in the team, ___ I?", "answer": ["aren't"], "explain": "*I'm* → **aren't I**.", "explain_id": "I'm → aren't I." },
    { "type": "gap", "q": "There's a pharmacy near here, ___ there?", "answer": ["isn't", "is not"], "explain": "*There's* → **isn't there**.", "explain_id": "There's → isn't there." },
    { "type": "fix", "q": "Your parents live in Solo, isn't it?", "answer": ["Your parents live in Solo, don't they?"], "explain": "*live* (present simple, they) → **don't they**.", "explain_id": "Bukan *isn't it*. Subjeknya *they*, present simple → don't they." },
    { "type": "fix", "q": "You never eat breakfast, don't you?", "answer": ["You never eat breakfast, do you?"], "explain": "*never* makes it negative → positive tag **do you**.", "explain_id": "*never* = negatif → tag positif: do you." }
  ],
  "test": [
    { "type": "mcq", "q": "Sari will call us later, ___?", "options": ["will she", "won't she", "doesn't she", "isn't she"], "answer": 1, "explain": "Positive *will* → **won't she**." },
    { "type": "mcq", "q": "The shops don't open on Sunday, ___?", "options": ["don't they", "do they", "are they", "doesn't it"], "answer": 1, "explain": "Negative → positive **do they**." },
    { "type": "mcq", "q": "Which is a polite request?", "options": ["You can help me, can't you?", "You couldn't help me, could you?", "Help me, don't you?", "You help me, isn't it?"], "answer": 1, "explain": "Negative + positive tag (voice up) = **polite request**." },
    { "type": "gap", "q": "Dani was at the meeting, ___ he?", "answer": ["wasn't", "was not"], "explain": "Positive *was* → **wasn't he**." },
    { "type": "gap", "q": "You didn't forget my birthday, ___ you?", "answer": ["did"], "explain": "Negative *didn't* → **did you**." },
    { "type": "gap", "q": "Let's ask the waiter, ___ we?", "answer": ["shall"], "explain": "*Let's* → **shall we**." },
    { "type": "gap", "q": "Your sister has two children, ___ she?", "answer": ["doesn't", "hasn't", "does not", "has not"], "explain": "*has* as a main verb → **doesn't she** (British English also says *hasn't she*)." },
    { "type": "fix", "q": "Don't touch that, do you?", "answer": ["Don't touch that, will you?", "Don't touch that, would you?", "Don't touch that, won't you?", "Don't touch that, can you?"], "explain": "*Don't…* → **will you**." },
    { "type": "listen", "task": "mcq", "say": "You aren't coming tomorrow, are you? Yes, I am.", "q": "Is the second person coming?", "options": ["Yes", "No", "Maybe"], "answer": 0, "explain": "*Yes, I am* = I am coming." },
    { "type": "listen", "task": "type", "say": "I'm a bit late, aren't I?", "explain": "*I'm* → **aren't I**." }
  ],
  "summary": {
    "en": [
      "Tag = **auxiliary + pronoun** at the end: *She's tired, **isn't she**?*",
      "Present / past simple → **do / does / did**: *He works here, **doesn't he**?*",
      "**Positive** sentence → **negative** tag; **negative** sentence → **positive** tag.",
      "Voice **down** = please agree; voice **up** = real question or polite request.",
      "Special: **Let's… shall we? / Don't… will you? / I'm… aren't I?**"
    ],
    "id": [
      "Tag = *kan?* versi Inggris: **kata bantu + kata ganti**.",
      "Tag harus **cocok** dengan kalimatnya. *isn't it?* tidak bisa dipakai untuk semua kalimat.",
      "Positif → tag negatif. Negatif → tag positif.",
      "Nada turun = minta setuju. Nada naik = bertanya sungguhan atau minta tolong.",
      "Hafalkan: **Let's… shall we? / Don't… will you? / I'm… aren't I?**"
    ]
  }
});
