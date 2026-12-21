registerUnit({
  "id": "u004",
  "hook": "A waiter asks what you would like. You say: *I **want** a glass of iced tea.* Not *I'm wanting*. Wanting is not an action you do. It is a feeling inside you. English treats these 'state' verbs differently.",
  "hook_id": "Pelayan bertanya kamu mau apa. Kamu jawab *I want a glass of iced tea*, bukan *I'm wanting*. 'Mau' bukan kegiatan, tapi keadaan atau perasaan. Bahasa Inggris memperlakukan kata kerja 'keadaan' ini secara khusus.",
  "explain": [
    {
      "heading": "State verbs: not normally -ing",
      "en": "Most verbs are **actions**: eat, run, write. Some verbs are **states**: they describe what you think, feel, want or have, or what something is. State verbs are normally **not** used in the continuous (-ing), even when we mean *now*.",
      "visual": {
        "type": "table",
        "headers": ["group", "state verbs"],
        "rows": [
          ["feelings", "like, love, hate, prefer, want, need"],
          ["thinking", "know, understand, believe, remember, forget, realise, mean, suppose"],
          ["having / being", "belong, own, contain, consist, include, seem, fit, depend"]
        ],
        "caption": "These describe a situation, not something you are doing."
      },
      "examples": [
        { "en": "I know the answer.", "note": "not: I'm knowing" },
        { "en": "Do you understand me now?", "note": "not: Are you understanding" },
        { "en": "This bag belongs to Sari.", "note": "not: is belonging" },
        { "en": "The soup contains peanuts.", "note": "not: is containing" }
      ],
      "id": "Ada kata kerja yang menyatakan **keadaan**, bukan kegiatan: suka, tahu, paham, butuh, punya, berisi. Kata kerja ini **biasanya tidak** pakai -ing, walaupun maksudnya 'sekarang'. Jadi *Aku sekarang paham* = **I understand now**, bukan *I'm understanding*."
    },
    {
      "heading": "think: opinion or considering?",
      "en": "**think** can be a state or an action. *I think* (simple) = I believe, it is my **opinion**. *I'm thinking* (continuous) = my mind is **working on it**, I am considering something.",
      "form": "I **think** (that) … = opinion · I**'m thinking** about / of … = considering",
      "visual": {
        "type": "compare",
        "left": { "title": "I think = opinion", "items": ["I think this film is boring.", "What do you think of my new hair?"] },
        "right": { "title": "I'm thinking = considering", "items": ["I'm thinking about my exam.", "We're thinking of moving to Bali."] }
      },
      "examples": [
        { "en": "I think Dani is right.", "note": "opinion" },
        { "en": "Be quiet, I'm thinking!", "note": "my mind is working" },
        { "en": "Rina is thinking of buying a new phone.", "note": "considering" }
      ],
      "id": "*I think* = **menurutku** (pendapat). *I'm thinking about…* = **sedang memikirkan / mempertimbangkan**. Jadi *Menurutku dia baik* = *I think she's kind*, bukan *I'm thinking she's kind*."
    },
    {
      "heading": "Senses: see, hear, smell, taste, look, feel",
      "en": "**see, hear, smell, taste** are normally in the simple form. We often use **can** with them: *I can see*, *I can hear*. But **look** and **feel** (how someone seems or feels now) can be simple or continuous with almost the same meaning.",
      "visual": {
        "type": "compare",
        "left": { "title": "normally simple (often with can)", "items": ["I can hear music.", "Do you see that bird?", "This coffee tastes great.", "Something smells good!"] },
        "right": { "title": "simple or -ing, same meaning", "items": ["You look tired. = You're looking tired.", "How do you feel? = How are you feeling?"] }
      },
      "examples": [
        { "en": "Can you see the mountain from your window?", "note": "not: Are you seeing" },
        { "en": "I feel much better today. / I'm feeling much better today.", "note": "both fine" },
        { "en": "Mira looks happy. / Mira is looking happy.", "note": "both fine" }
      ],
      "id": "Untuk indra (*see, hear, smell, taste*) biasanya pakai bentuk simple, sering dengan **can**: *I can hear music* (aku dengar musik). Tapi untuk *look* (kelihatan) dan *feel* (merasa) keduanya boleh: *You look tired* = *You're looking tired*."
    },
    {
      "heading": "is being: how someone is behaving now",
      "en": "**He's rude** = rude is his **character**, he is always like this. **He's being rude** = he is **behaving** rudely **now**. It is not normal for him. Use *am/is/are being* only for behaviour a person can control, not for things like *tall* or *tired*.",
      "form": "am / is / are **being** + adjective (behaviour now)",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "span", "from": -3, "to": 3, "label": "He is kind (character)" },
          { "kind": "span", "from": -0.4, "to": 0, "open": true, "label": "He is being rude (now)" }
        ],
        "caption": "His normal character is the long line. The rude behaviour is just now.",
        "caption_id": "Sifat aslinya = garis panjang. Bersikap kasar = cuma sekarang."
      },
      "examples": [
        { "en": "You're being very quiet tonight. Is something wrong?", "note": "behaviour now" },
        { "en": "My little brother is being silly.", "note": "acting silly at the moment" },
        { "en": "She is tall.", "note": "not: She's being tall (not behaviour)" }
      ],
      "id": "*He is rude* = dia memang orangnya kasar (**sifat**). *He is being rude* = dia **sedang bersikap** kasar sekarang, biasanya tidak begitu. Hanya untuk perilaku yang bisa dikontrol. *She's being tall* salah, karena tinggi bukan perilaku."
    }
  ],
  "when": {
    "uses": [
      { "en": "Use the **simple** form for state verbs (know, want, like, need, belong), even about now.", "example": "I need a charger right now.", "id": "Kata kerja keadaan → bentuk simple, walaupun tentang sekarang." },
      { "en": "*I think* for an **opinion**; *I'm thinking* when you are **considering** something.", "example": "I think it's a good idea. I'm thinking about it.", "id": "I think = menurutku. I'm thinking = sedang mempertimbangkan." },
      { "en": "*can see / can hear* for what your senses notice now.", "example": "I can smell smoke!", "id": "Untuk indra, pakai can + see/hear/smell." },
      { "en": "*is being + adjective* for **behaviour** now that is not normal.", "example": "Why are you being so nice to me today?", "id": "Sikap/perilaku sekarang yang tidak biasa." }
    ],
    "signals": ["state verbs: know, want, need, like, believe, understand, belong, contain, seem", "think: opinion vs considering", "can + see / hear / smell", "being + adjective = behaviour"],
    "pairs": [
      { "a": "I think he's honest.", "b": "I'm thinking about the job offer.", "diff": "Left: an **opinion**. Right: considering something **now**.", "diff_id": "Kiri: pendapat. Kanan: sedang menimbang tawaran kerja." },
      { "a": "She's selfish.", "b": "She's being selfish.", "diff": "Left: her **character**. Right: her **behaviour now** (not usual).", "diff_id": "Kiri: sifatnya memang egois. Kanan: sekarang ini dia bersikap egois." },
      { "a": "I have a car.", "b": "I'm having a shower.", "diff": "Left: **have** = own (state, no -ing). Right: **have** = take, an action (-ing is fine). See unit 17.", "diff_id": "Kiri: punya (keadaan). Kanan: sedang mandi (kegiatan)." }
    ]
  },
  "sim": {
    "title": "Simulation: state or action?",
    "intro": "Pick a verb and its meaning. Is -ing possible?",
    "controls": [
      { "name": "verb", "label": "Verb", "options": [ { "value": "think", "label": "think" }, { "value": "be", "label": "be (rude)" }, { "value": "have", "label": "have" } ] },
      { "name": "meaning", "label": "Meaning", "options": [ { "value": "state", "label": "a state" }, { "value": "action", "label": "an action / behaviour now" } ] }
    ],
    "results": {
      "think|state": { "en": "I **think** your plan is good.", "note": "opinion → simple only", "id": "Menurutku rencanamu bagus." },
      "think|action": { "en": "I**'m thinking** about your plan.", "note": "considering → -ing is fine", "id": "Aku sedang memikirkan rencanamu." },
      "be|state": { "en": "Joko **is** rude. He never says thank you.", "note": "character → is", "id": "Joko memang orangnya kasar." },
      "be|action": { "en": "Joko **is being** rude today. That's not like him.", "note": "behaviour now → is being", "id": "Hari ini Joko bersikap kasar. Biasanya tidak." },
      "have|state": { "en": "We **have** a big kitchen.", "note": "have = own → simple only", "id": "Kami punya dapur yang besar." },
      "have|action": { "en": "We**'re having** dinner in the kitchen.", "note": "have = eat (action) → -ing is fine", "id": "Kami sedang makan malam di dapur." }
    }
  },
  "mistakes": [
    { "wrong": "I'm knowing the answer.", "right": "I **know** the answer.", "why": "*know* is a state verb → simple form.", "why_id": "*know* = keadaan, bukan kegiatan. Tidak pakai -ing." },
    { "wrong": "I'm wanting a cup of tea.", "right": "I **want** a cup of tea. / I'd like a cup of tea.", "why": "*want* is a state verb.", "why_id": "*want* tidak pakai -ing." },
    { "wrong": "I'm thinking she is very kind.", "right": "I **think** she is very kind.", "why": "Opinion → *I think*.", "why_id": "Untuk pendapat (menurutku) pakai *I think*." },
    { "wrong": "Are you understanding?", "right": "**Do you understand**?", "why": "*understand* is a state verb.", "why_id": "*understand* = keadaan, jadi pakai do." },
    { "wrong": "She is being very tall.", "right": "She **is** very tall.", "why": "*Tall* is not behaviour, so *being* is impossible.", "why_id": "Tinggi bukan perilaku, jadi tidak bisa pakai *being*." }
  ],
  "vocab": [
    { "word": "belong to", "meaning": "milik", "example": "This phone belongs to Rina." },
    { "word": "contain", "meaning": "mengandung, berisi", "example": "This drink contains a lot of sugar." },
    { "word": "consist of", "meaning": "terdiri dari", "example": "The team consists of five people." },
    { "word": "seem", "meaning": "tampaknya", "example": "You seem worried." },
    { "word": "realise", "meaning": "menyadari", "example": "I realise it's late." },
    { "word": "depend on", "meaning": "tergantung pada", "example": "It depends on the weather." },
    { "word": "behave", "meaning": "berperilaku", "example": "The children are behaving well today." },
    { "word": "selfish", "meaning": "egois", "example": "Don't be selfish. Share it." },
    { "word": "prefer", "meaning": "lebih suka", "example": "I prefer tea to coffee." }
  ],
  "listening": [
    { "task": "type", "say": "I don't remember her name." },
    { "task": "type", "say": "You're being very quiet today." },
    { "task": "mcq", "say": "I'm thinking of selling my motorbike.", "q": "What does the speaker mean?", "options": ["He thinks his motorbike is bad.", "He is considering selling it.", "He sold it yesterday."], "answer": 1, "explain": "*I'm thinking of …* = I am considering." },
    { "task": "mcq", "say": "Can you hear that noise?", "q": "What do you hear?", "options": ["Can you hear that noise?", "Are you hearing that noise?", "Can you hear that voice?"], "answer": 0 }
  ],
  "practice": [
    { "type": "mcq", "q": "I ___ what you mean.", "options": ["understand", "am understanding", "understanding"], "answer": 0, "explain": "*understand* is a state verb → **understand**.", "explain_id": "Kata kerja keadaan → simple." },
    { "type": "mcq", "q": "This box ___ old photos.", "options": ["is containing", "contains", "contain"], "answer": 1, "explain": "*contain* is a state verb; *this box* = it → **contains**.", "explain_id": "*contain* tidak pakai -ing." },
    { "type": "mcq", "q": "Who does this umbrella ___ to?", "options": ["belong", "belongs", "belonging"], "answer": 0, "explain": "After *does* → base verb **belong**.", "explain_id": "Setelah does → bentuk dasar." },
    { "type": "gap", "q": "I ___ (need) some help with this form.", "answer": ["need", "I need"], "explain": "*need* is a state verb → **need**.", "explain_id": "*need* = keadaan." },
    { "type": "gap", "q": "We ___ (think) of going to Lombok in July. What do you think?", "answer": ["'re thinking", "are thinking", "We're thinking", "We are thinking"], "explain": "*think of* + -ing = considering → **are thinking**.", "explain_id": "Sedang mempertimbangkan → -ing." },
    { "type": "gap", "q": "What ___ (you / think) of the new teacher? I like her.", "answer": ["do you think"], "explain": "Asking for an opinion → **do** you **think**.", "explain_id": "Menanyakan pendapat → do you think." },
    { "type": "gap", "q": "Mm, this sambal ___ (taste) delicious!", "answer": ["tastes", "This sambal tastes"], "explain": "*taste* (how food is) → simple: **tastes**.", "explain_id": "*taste* untuk rasa makanan → simple." },
    { "type": "order", "words": ["is", "being", "why", "she", "so", "unfriendly"], "answer": ["Why is she being so unfriendly?"], "explain": "Behaviour now → **is being** + adjective.", "explain_id": "Perilaku sekarang → is being." },
    { "type": "order", "words": ["can", "the", "I", "sea", "see"], "answer": ["I can see the sea.", "Can I see the sea?"], "explain": "Senses → **can** + see.", "explain_id": "Indra → can + see." },
    { "type": "fix", "q": "I'm believing you.", "answer": ["I believe you."], "explain": "*believe* is a state verb.", "explain_id": "*believe* tidak pakai -ing." },
    { "type": "fix", "q": "This book is belonging to the library.", "answer": ["This book belongs to the library."], "explain": "*belong* is a state verb → **belongs**.", "explain_id": "*belong* = keadaan." },
    { "type": "mcq", "q": "Which sentence talks about **behaviour now**?", "options": ["Andi is lazy.", "Andi is being lazy today.", "Andi seems lazy."], "answer": 1, "explain": "*is being* + adjective = behaviour at the moment.", "explain_id": "is being = sikap saat ini." },
    { "type": "mcq", "q": "Which **two** forms mean almost the same? Pick the correct pair.", "options": ["I feel tired / I'm feeling tired", "I know / I'm knowing", "I see it / I'm seeing it"], "answer": 0, "explain": "*feel* (and *look*) can be simple or continuous with almost the same meaning.", "explain_id": "*feel* dan *look* boleh simple atau -ing." }
  ],
  "test": [
    { "type": "mcq", "q": "I ___ your phone number. Can you tell me again?", "options": ["'m not remembering", "don't remember", "not remember", "doesn't remember"], "answer": 1, "explain": "*remember* is a state verb → **don't remember**." },
    { "type": "mcq", "q": "Be quiet, please. I ___ about my answer.", "options": ["think", "thinks", "am thinking", "thinking"], "answer": 2, "explain": "My mind is working now → **am thinking**." },
    { "type": "mcq", "q": "Your sister ___ silly today. She's usually serious.", "options": ["is", "is being", "being", "be"], "answer": 1, "explain": "Behaviour now, not normal → **is being**." },
    { "type": "gap", "q": "The team ___ (consist) of six players.", "answer": ["consists", "The team consists"], "explain": "*consist* is a state verb → **consists**." },
    { "type": "gap", "q": "I ___ (prefer) the blue shirt.", "answer": ["prefer", "I prefer"], "explain": "*prefer* is a state verb." },
    { "type": "gap", "q": "Hmm, something ___ (smell) good. Are you cooking rendang?", "answer": ["smells", "Something smells"], "explain": "*smell* (what reaches your nose) → **smells**." },
    { "type": "order", "words": ["you", "do", "this", "means", "word", "know", "what"], "answer": ["Do you know what this word means?"], "explain": "*know* → **Do you know**." },
    { "type": "fix", "q": "Are you liking your new job?", "answer": ["Do you like your new job?"], "explain": "*like* is a state verb → **Do you like**." },
    { "type": "listen", "task": "mcq", "say": "My boss is usually friendly, but he's being very difficult this week.", "q": "What is the boss like normally?", "options": ["Friendly", "Difficult", "Quiet"], "answer": 0, "explain": "*is usually friendly* = character; *is being difficult* = behaviour this week." },
    { "type": "listen", "task": "type", "say": "I think this is the wrong address.", "explain": "*I think* = opinion → simple." }
  ],
  "summary": {
    "en": [
      "**State verbs** (know, want, need, like, believe, belong, contain, seem) → normally **no -ing**.",
      "*I think* = opinion. *I'm thinking (about/of)* = considering.",
      "*see, hear, smell, taste* → simple, often **can see / can hear**. *look / feel* → simple or -ing.",
      "*He's rude* = character. *He's being rude* = behaviour **now**."
    ],
    "id": [
      "Kata kerja **keadaan** (tahu, mau, butuh, suka, punya) biasanya **tidak pakai -ing**.",
      "*I think* = menurutku. *I'm thinking about* = sedang memikirkan.",
      "Indra: *I can see / I can hear*. *look* dan *feel* boleh dua-duanya.",
      "*is being* + sifat = sedang bersikap begitu (sementara)."
    ]
  }
});
