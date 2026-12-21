registerUnit({
  "id": "u059",
  "hook": "Your friend asks: *Shall we take the bus or walk to the mall?* You say: *I**'d rather walk**. It's only ten minutes.* And when she offers to pay, you say: *I**'d rather you didn't**. Let me pay this time.* English has special patterns for preferences.",
  "hook_id": "Temanmu tanya: *Naik bus atau jalan kaki ke mal?* Kamu bilang: *I'd rather walk* (aku lebih suka jalan kaki). Waktu dia mau bayar, kamu bilang: *I'd rather you didn't* (jangan deh, biar aku yang bayar). Bahasa Indonesia cukup pakai *lebih suka* atau *mending*, tapi bahasa Inggris punya beberapa pola dengan aturan sendiri.",
  "explain": [
    {
      "heading": "prefer (in general): prefer X to Y",
      "en": "For **general** preferences, use **prefer + -ing** or **prefer + to + verb**. To compare two things, use **to** (not *than*) after prefer + noun or -ing. With *prefer to do*, use **rather than**.",
      "visual": {
        "type": "table",
        "headers": ["Pattern", "Example"],
        "rows": [
          ["prefer + noun + **to** + noun", "I **prefer** tea **to** coffee."],
          ["prefer + -ing + **to** + -ing", "I **prefer** walking **to** driving."],
          ["prefer + -ing + **rather than** + -ing", "I **prefer** walking **rather than** driving."],
          ["prefer **to** + verb + **rather than** + verb", "I **prefer to** walk **rather than** drive."]
        ],
        "caption": "Not *prefer … than*. Use **to** or **rather than**."
      },
      "examples": [
        { "en": "Rina prefers living in a small town.", "note": "or *prefers to live*" },
        { "en": "I prefer nasi uduk to roti.", "note": "noun to noun" },
        { "en": "My dad prefers to cook at home rather than eat out." }
      ],
      "id": "Untuk kesukaan **secara umum**: **prefer + -ing** atau **prefer + to + kata kerja**. Kalau membandingkan dua hal, pakai **to** (bukan *than*): *I prefer tea to coffee* (aku lebih suka teh daripada kopi). Dengan *prefer to do*, pakai **rather than**: *I prefer to walk rather than drive*. Orang Indonesia sering bilang *prefer … than* karena *daripada* = *than*, padahal salah."
    },
    {
      "heading": "would prefer (this time): I'd prefer to …",
      "en": "Use **would prefer** for what you want in a **specific situation**, now or soon, not in general. Use **would prefer + to + verb**, or + a noun.",
      "form": "I**'d prefer to** + verb  |  Would you **prefer** X or Y?",
      "examples": [
        { "en": "Would you prefer rice or noodles? — Noodles, please." },
        { "en": "Shall we eat here? — I'd prefer to sit outside.", "note": "this time" },
        { "en": "I'd prefer to stay in tonight rather than go to the party." }
      ],
      "id": "**would prefer** = lebih ingin, untuk **situasi tertentu** (sekarang atau sebentar lagi), bukan kebiasaan. *I'd prefer to sit outside* = aku lebih mau duduk di luar (kali ini). Polanya **would prefer + to + kata kerja**."
    },
    {
      "heading": "would rather: I'd rather + verb (no to)",
      "en": "**I'd rather do** = I'd prefer to do. Use the **base verb without to**. The negative is **I'd rather not**. To compare, use **than**: *I'd rather do X than do Y*.",
      "visual": {
        "type": "compare",
        "left": { "title": "would prefer + to", "items": ["I**'d prefer to** walk.", "I**'d prefer not to** go out.", "Which **would you prefer to** do?"] },
        "right": { "title": "would rather + verb (no to)", "items": ["I**'d rather** walk.", "I**'d rather not** go out.", "Which **would you rather** do?"] },
        "caption": "Same meaning. Only *prefer* takes to."
      },
      "examples": [
        { "en": "I'd rather stay at home than go to the cinema.", "note": "rather … than" },
        { "en": "Do you want to come? — I'd rather not. I'm tired.", "note": "negative: rather not" },
        { "en": "Would you rather take the KRL or a taxi?" }
      ],
      "id": "**I'd rather + kata kerja dasar** (tanpa to) = aku lebih memilih/mending. *I'd rather walk* = mending jalan kaki. Negatif: **I'd rather not** (*mending tidak*). Untuk membandingkan: **rather … than**: *I'd rather stay home than go out*. Ingat: *would prefer* pakai **to**, *would rather* **tanpa to**."
    },
    {
      "heading": "I'd rather you did …: about another person",
      "en": "When you prefer **someone else** to do something, use **I'd rather + person + past simple**. The verb looks past, but the meaning is **present or future**. Negative: **I'd rather you didn't**.",
      "form": "I'd rather **you drove**. (not *you drive*)  |  I'd rather **you didn't** tell anyone.",
      "visual": {
        "type": "table",
        "headers": ["About me", "About another person (past form, present meaning)"],
        "rows": [
          ["I'd rather **cook** tonight.", "I'd rather **you cooked** tonight."],
          ["I'd rather **not go**.", "I'd rather **you didn't go**."],
          ["I'd rather **tell** her myself.", "Would you rather **I told** her?"]
        ]
      },
      "examples": [
        { "en": "Who's going to drive? — I'd rather you drove. I'm sleepy.", "note": "drove = now, not past" },
        { "en": "Shall I tell Mum? — I'd rather you didn't." },
        { "en": "I'd rather he called me tomorrow, not today." }
      ],
      "id": "Kalau kamu ingin **orang lain** melakukan sesuatu: **I'd rather + orang + past simple**. Bentuknya lampau, tapi artinya **sekarang atau nanti**. *I'd rather you drove* = mending kamu yang nyetir. *I'd rather you didn't* = mending jangan (aku lebih suka kamu tidak melakukannya). Jangan bilang *I'd rather you drive*."
    }
  ],
  "when": {
    "uses": [
      { "en": "You talk about what you like more **in general** → **prefer** (X to Y).", "example": "I prefer mountains to beaches.", "id": "Kesukaan **secara umum** → *prefer X to Y*." },
      { "en": "You choose in a **specific situation** → **I'd prefer to** / **I'd rather**.", "example": "I'd rather have the chicken, please.", "id": "Memilih dalam **situasi tertentu** → *I'd prefer to / I'd rather*." },
      { "en": "You **politely refuse** an idea → **I'd rather not**.", "example": "Shall we go clubbing? — I'd rather not.", "id": "**Menolak dengan halus** → *I'd rather not*." },
      { "en": "You want **another person** to do (or not do) something → **I'd rather you + past**.", "example": "I'd rather you didn't smoke in the car.", "id": "Ingin **orang lain** melakukan atau tidak melakukan sesuatu → *I'd rather you + past*." }
    ],
    "signals": ["prefer … to …", "rather than", "Would you prefer …?", "I'd prefer to …", "I'd rather … than …", "I'd rather not", "I'd rather you …"],
    "pairs": [
      { "a": "I prefer cycling to running.", "b": "I'd rather cycle today.", "diff": "Left: **general** preference (prefer + -ing + to). Right: **this time** (would rather + verb).", "diff_id": "Kiri: kesukaan umum. Kanan: pilihan untuk hari ini." },
      { "a": "I'd prefer to wait.", "b": "I'd rather wait.", "diff": "Same meaning. **prefer** takes **to**; **rather** does not.", "diff_id": "Artinya sama. *prefer* pakai to, *rather* tanpa to." },
      { "a": "I'd rather go home.", "b": "I'd rather you went home.", "diff": "Left: **I** go. Right: **you** go → past form (*went*), present meaning.", "diff_id": "Kiri: aku yang pulang. Kanan: kamu yang pulang → bentuk lampau, arti sekarang." }
    ]
  },
  "sim": {
    "title": "Simulation: prefer or would rather?",
    "intro": "Pick the kind of preference and positive or negative. See the right pattern.",
    "controls": [
      { "name": "kind", "label": "What kind of preference?", "options": [ { "value": "general", "label": "In general (always)" }, { "value": "me", "label": "This time, for me" }, { "value": "other", "label": "This time, for another person" } ] },
      { "name": "pol", "label": "Positive or negative?", "options": [ { "value": "pos", "label": "Do it" }, { "value": "neg", "label": "Don't do it" } ] }
    ],
    "results": {
      "general|pos": { "en": "I **prefer walking to** driving. / I **prefer to walk rather than** drive.", "note": "General → prefer + -ing + to, or prefer to + rather than", "id": "Aku lebih suka jalan kaki daripada menyetir." },
      "general|neg": { "en": "I **prefer not to drive** at night.", "note": "General negative → prefer not to", "id": "Aku lebih suka tidak menyetir di malam hari." },
      "me|pos": { "en": "I**'d rather walk**. / I**'d prefer to walk**.", "note": "This time → would rather + verb (no to) = would prefer + to", "id": "Kali ini aku mending jalan kaki." },
      "me|neg": { "en": "I**'d rather not drive** tonight. / I**'d prefer not to drive** tonight.", "note": "rather not + verb; prefer not to + verb", "id": "Malam ini aku mending tidak menyetir." },
      "other|pos": { "en": "I**'d rather you drove** tonight.", "note": "Another person → past simple, present meaning", "id": "Malam ini mending kamu yang menyetir." },
      "other|neg": { "en": "I**'d rather you didn't drive** tonight.", "note": "Another person, negative → didn't + verb", "id": "Malam ini mending kamu jangan menyetir." }
    }
  },
  "mistakes": [
    { "wrong": "I'd rather to walk.", "right": "I'd rather **walk**.", "why": "**would rather + base verb**, no to.", "why_id": "Setelah **would rather**, kata kerja tanpa *to*." },
    { "wrong": "I prefer driving than taking the bus.", "right": "I prefer driving **to** taking the bus. / … **rather than** taking the bus.", "why": "After **prefer**, compare with **to** or **rather than**, not *than*.", "why_id": "*daripada* setelah *prefer* = **to** atau **rather than**, bukan *than*." },
    { "wrong": "I'd rather you come tomorrow.", "right": "I'd rather you **came** tomorrow.", "why": "**I'd rather + person + past simple** (present/future meaning).", "why_id": "**I'd rather + orang + bentuk lampau**: *came*, walaupun artinya besok." },
    { "wrong": "I'd rather not to go out.", "right": "I'd rather **not go** out.", "why": "Negative: **rather not + base verb**.", "why_id": "Negatif: **rather not + kata kerja dasar**." },
    { "wrong": "I'd prefer staying at home tonight.", "right": "I'd prefer **to stay** at home tonight.", "why": "For a specific situation, **would prefer + to**.", "why_id": "Untuk situasi tertentu, **would prefer + to**." }
  ],
  "vocab": [
    { "word": "prefer", "meaning": "lebih suka", "example": "I prefer summer to winter." },
    { "word": "would rather", "meaning": "lebih memilih, mending", "example": "I'd rather stay here." },
    { "word": "rather than", "meaning": "daripada", "example": "Let's walk rather than wait." },
    { "word": "outdoors", "meaning": "di luar ruangan", "example": "I prefer eating outdoors." },
    { "word": "private", "meaning": "pribadi, rahasia", "example": "I'd rather keep it private." },
    { "word": "interrupt", "meaning": "menyela, memotong pembicaraan", "example": "I'd rather you didn't interrupt." },
    { "word": "suggestion", "meaning": "saran", "example": "Thanks for the suggestion, but I'd rather not." },
    { "word": "window seat", "meaning": "kursi dekat jendela", "example": "I'd prefer a window seat, please." }
  ],
  "listening": [
    { "task": "type", "say": "I'd rather stay at home tonight." },
    { "task": "type", "say": "I prefer tea to coffee." },
    { "task": "mcq", "say": "I'd rather you didn't tell anyone.", "q": "What does the speaker want?", "options": ["You told someone.", "You don't tell anyone.", "You tell everyone."], "answer": 1, "explain": "*I'd rather you didn't* = please don't (present meaning)." },
    { "task": "mcq", "say": "Shall we go out tonight? — I'd rather not.", "q": "What is the answer?", "options": ["Yes, let's go.", "No, I prefer not to.", "Maybe later."], "answer": 1, "explain": "*I'd rather not* = a polite no." },
    { "task": "mcq", "say": "I'd rather you drove.", "q": "Who will drive, if the speaker gets their wish?", "options": ["The speaker.", "The listener.", "Nobody."], "answer": 1, "explain": "*I'd rather you drove* = I want **you** to drive (now)." }
  ],
  "practice": [
    { "type": "mcq", "q": "I'm tired. I'd rather ___ at home.", "options": ["to stay", "stay", "staying", "stayed"], "answer": 1, "explain": "**would rather + base verb**.", "explain_id": "**would rather + kata kerja dasar**." },
    { "type": "mcq", "q": "I prefer reading ___ watching TV.", "options": ["than", "to", "from", "that"], "answer": 1, "explain": "prefer X **to** Y.", "explain_id": "prefer X **to** Y." },
    { "type": "gap", "q": "Shall we take a taxi? — I'd prefer ___ (walk). It's a nice day.", "answer": ["to walk"], "explain": "**would prefer + to**.", "explain_id": "**would prefer + to**." },
    { "type": "gap", "q": "I'd rather ___ (not / eat) anything spicy today.", "answer": ["not eat"], "explain": "**rather not + verb**.", "explain_id": "**rather not eat**." },
    { "type": "gap", "q": "I don't want to cook. I'd rather you ___ (cook) tonight.", "answer": ["cooked"], "explain": "Another person → **past simple**.", "explain_id": "Orang lain → bentuk lampau: **cooked**." },
    { "type": "gap", "q": "Shall I tell your boss? — I'd rather you ___ (not).", "answer": ["didn't", "did not"], "explain": "**I'd rather you didn't**.", "explain_id": "**I'd rather you didn't** = mending jangan." },
    { "type": "gap", "q": "I'd rather stay here ___ go out in the rain.", "answer": ["than"], "explain": "**would rather … than …**.", "explain_id": "**rather … than**." },
    { "type": "order", "words": ["prefer", "I", "to", "rather", "than", "walk", "drive"], "answer": ["I prefer to walk rather than drive.", "I prefer to drive rather than walk."], "explain": "prefer to + verb + **rather than** + verb.", "explain_id": "prefer to + kata kerja + rather than + kata kerja." },
    { "type": "order", "words": ["rather", "I'd", "you", "came", "early"], "answer": ["I'd rather you came early."], "explain": "I'd rather + person + past.", "explain_id": "I'd rather + orang + lampau." },
    { "type": "fix", "q": "I prefer coffee than tea.", "answer": ["I prefer coffee to tea."], "explain": "prefer X **to** Y.", "explain_id": "prefer X **to** Y." },
    { "type": "fix", "q": "I'd rather you don't call me after ten.", "answer": ["I'd rather you didn't call me after ten.", "I would rather you didn't call me after ten."], "explain": "Another person → **didn't**.", "explain_id": "Orang lain → **didn't**." },
    { "type": "mcq", "q": "Which sentence is about a **general** preference?", "options": ["I'd rather have fish tonight.", "I prefer fish to meat.", "I'd prefer to have fish, please.", "I'd rather you had fish."], "answer": 1, "explain": "**prefer** (no would) = in general.", "explain_id": "**prefer** tanpa *would* = secara umum." },
    { "type": "fix", "q": "I'd prefer to stay home than go out.", "answer": ["I'd prefer to stay home rather than go out.", "I'd rather stay home than go out."], "explain": "With **prefer to**, use **rather than**; or use **would rather … than**.", "explain_id": "Dengan *prefer to*, pakai **rather than**; atau *I'd rather … than*." }
  ],
  "test": [
    { "type": "mcq", "q": "Would you rather ___ the bus or the train?", "options": ["to take", "take", "taking", "took"], "answer": 1, "explain": "**would rather + base verb**." },
    { "type": "mcq", "q": "I'd rather you ___ my diary.", "options": ["don't read", "didn't read", "not read", "not to read"], "answer": 1, "explain": "Another person, negative → **didn't read**." },
    { "type": "gap", "q": "I prefer swimming ___ running.", "answer": ["to", "rather than"], "explain": "prefer X **to** Y (or **rather than**)." },
    { "type": "gap", "q": "Would you like to come? — I'd rather ___ (not). I have work.", "answer": ["not"], "explain": "**I'd rather not**." },
    { "type": "gap", "q": "Are you going to drive, or would you rather I ___ (drive)?", "answer": ["drove"], "explain": "Another person → **past simple**: drove." },
    { "type": "gap", "q": "It's cold outside. I'd prefer ___ (stay) inside.", "answer": ["to stay"], "explain": "**would prefer + to**." },
    { "type": "order", "words": ["rather", "I'd", "walk", "than", "wait"], "answer": ["I'd rather walk than wait.", "I'd rather wait than walk."], "explain": "would rather + verb + **than** + verb." },
    { "type": "fix", "q": "I'd rather to have the vegetable soup.", "answer": ["I'd rather have the vegetable soup.", "I'd prefer to have the vegetable soup."], "explain": "**would rather + base verb** (no to)." },
    { "type": "fix", "q": "I prefer living in Bandung than in Jakarta.", "answer": ["I prefer living in Bandung to living in Jakarta.", "I prefer living in Bandung rather than in Jakarta.", "I prefer living in Bandung to Jakarta.", "I prefer living in Bandung rather than Jakarta."], "explain": "After prefer, use **to** or **rather than**, not *than*." },
    { "type": "listen", "task": "type", "say": "I'd rather you didn't smoke here.", "explain": "*I'd rather you didn't* = please don't." }
  ],
  "summary": {
    "en": [
      "General: **prefer** X **to** Y; prefer **-ing to -ing**; prefer **to do rather than** do.",
      "This time: **I'd prefer to** + verb.",
      "**I'd rather** + verb (no to); **I'd rather not**; **rather … than …**.",
      "Another person: **I'd rather you did** (past form, present meaning); **I'd rather you didn't**.",
      "Never *prefer … than*, *rather to*, or *I'd rather you do*."
    ],
    "id": [
      "Umum: **prefer X to Y** (bukan *than*).",
      "Situasi tertentu: **I'd prefer to** + kata kerja.",
      "**I'd rather** + kata kerja tanpa to; **I'd rather not** = mending tidak.",
      "Untuk orang lain: **I'd rather you + bentuk lampau** (*I'd rather you drove*).",
      "*I'd rather you didn't* = mending jangan."
    ]
  }
});
