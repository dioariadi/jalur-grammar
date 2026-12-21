registerUnit({
  "id": "u017",
  "hook": "You meet a friend in a café. She says: *I**'ve got** a new job!* Then the waiter comes and asks: *Are you **having** lunch?* Both use *have*. But the first is about owning something, and the second is about doing something.",
  "hook_id": "Temanmu bilang *I've got a new job!* (aku punya kerjaan baru). Lalu pelayan bertanya *Are you having lunch?* (mau makan siang?). Dua-duanya pakai *have*, tapi yang pertama tentang **punya**, yang kedua tentang **melakukan** sesuatu.",
  "explain": [
    {
      "heading": "have and have got = possess (punya)",
      "en": "For **things you own**, **family and friends**, **illnesses** and **appointments**, you can say **have** or **have got**. They mean the same. *Have got* is common in British speaking. With these meanings, do **not** use the continuous (-ing).",
      "form": "I / you / we / they **have** = **have got** ('ve got) · he / she / it **has** = **has got** ('s got)",
      "visual": {
        "type": "table",
        "headers": ["meaning", "have", "have got"],
        "rows": [
          ["things", "I have a laptop.", "I've got a laptop."],
          ["family", "She has two sisters.", "She's got two sisters."],
          ["illness", "He has a sore throat.", "He's got a sore throat."],
          ["appointments", "We have a meeting at ten.", "We've got a meeting at ten."]
        ]
      },
      "examples": [
        { "en": "Tari has long hair.", "note": "= Tari's got long hair" },
        { "en": "I've got a headache.", "note": "not: I'm having a headache" },
        { "en": "We have a nice room with a view.", "note": "not: We're having a nice room" }
      ],
      "id": "Untuk **punya** (barang, keluarga, penyakit, janji/jadwal), *have* dan *have got* artinya sama. Jangan pakai -ing: *Aku lagi sakit kepala* = **I've got a headache** atau **I have a headache**, bukan *I'm having a headache*."
    },
    {
      "heading": "Questions, negatives and the past",
      "en": "With **have**, make questions and negatives with **do / does**. With **have got**, move **have** to the front, or add **not**. In the past, use **had**, and **did / didn't have** for questions and negatives. We don't normally say *had got* for the past.",
      "visual": {
        "type": "table",
        "headers": ["", "have", "have got", "past"],
        "rows": [
          ["positive", "I have a car.", "I've got a car.", "I had a car."],
          ["negative", "I don't have a car.", "I haven't got a car.", "I didn't have a car."],
          ["question", "Do you have a car?", "Have you got a car?", "Did you have a car?"],
          ["he / she", "Does she have a car?", "Has she got a car?", "Did she have a car?"]
        ]
      },
      "examples": [
        { "en": "Do you have any brothers? / Have you got any brothers?" },
        { "en": "Dani doesn't have time today. / Dani hasn't got time today." },
        { "en": "When I was a child, I had a dog. I didn't have a bike.", "note": "past: had / didn't have" }
      ],
      "id": "Dua pola: **Do you have…?** atau **Have you got…?** Negatif: **I don't have** atau **I haven't got**. Untuk masa lalu pakai **had**, dan untuk tanya/negatif **Did you have…? / I didn't have**. Jangan campur: *Do you have got* salah."
    },
    {
      "heading": "have for actions: have lunch, have a shower",
      "en": "**have** is also used for **actions** and **experiences**: have breakfast, have a shower, have a good time, have a look, have a break, have a chat, have a baby. With these, you **cannot** use *have got*. And the continuous **is** possible: *I'm having a shower*.",
      "form": "have + **breakfast / a shower / a break / a good time / a look …**",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "🍳", "en": "have breakfast", "id": "sarapan" },
          { "emoji": "🚿", "en": "have a shower", "id": "mandi" },
          { "emoji": "☕", "en": "have a break", "id": "istirahat sebentar" },
          { "emoji": "🎉", "en": "have a party / a good time", "id": "mengadakan pesta / bersenang-senang" },
          { "emoji": "👀", "en": "have a look", "id": "melihat sebentar" },
          { "emoji": "💬", "en": "have a chat", "id": "ngobrol" }
        ],
        "caption": "In these phrases, have = do or take. No *got*."
      },
      "examples": [
        { "en": "Bayu can't come to the phone. He's having a shower.", "note": "action → -ing is fine" },
        { "en": "We usually have dinner at seven.", "note": "not: have got dinner" },
        { "en": "Have a good time in Lombok!" },
        { "en": "How often do you have a haircut?", "note": "do + have" }
      ],
      "id": "*have* juga berarti **melakukan**: *have breakfast* (sarapan), *have a shower* (mandi), *have a break* (istirahat). Di sini **tidak boleh** pakai *got*, dan **boleh** pakai -ing: *I'm having lunch* (aku sedang makan siang)."
    }
  ],
  "when": {
    "uses": [
      { "en": "**have / have got** for things you own, family, illness and appointments.", "example": "I've got a dentist appointment at four.", "id": "Punya barang, keluarga, penyakit, janji." },
      { "en": "**had** (not *had got*) for possession in the past.", "example": "My grandfather had a small shop.", "id": "Punya di masa lalu → had." },
      { "en": "**have** (no *got*) for actions: meals, a shower, a break, a party.", "example": "Let's have a break.", "id": "Have untuk kegiatan, tanpa got." },
      { "en": "**be having** for an action in progress now.", "example": "We're having a great time here!", "id": "Kegiatan yang sedang berlangsung → having." }
    ],
    "signals": ["own / family / illness / appointment → have or have got, no -ing", "meals, shower, break, party, look, chat → have only, -ing possible", "past → had / did you have / didn't have"],
    "pairs": [
      { "a": "I have a big bathroom.", "b": "I'm having a bath.", "diff": "Left: **own** (state, no -ing). Right: an **action** now (-ing fine).", "diff_id": "Kiri: punya kamar mandi besar. Kanan: sedang berendam." },
      { "a": "Have you got a pen?", "b": "Do you have lunch at home?", "diff": "Left: possession → *have got* OK. Right: an action (lunch) → only *do you have*.", "diff_id": "Kiri: punya pulpen? Kanan: makan siang (kegiatan), tidak bisa pakai got." },
      { "a": "I didn't have a phone then.", "b": "I haven't got a phone.", "diff": "Left: **past** → didn't have. Right: **now** → haven't got.", "diff_id": "Kiri: dulu tidak punya. Kanan: sekarang tidak punya." }
    ]
  },
  "sim": {
    "title": "Simulation: have, have got or having?",
    "intro": "Pick a meaning and a sentence type. See which forms work.",
    "controls": [
      { "name": "meaning", "label": "Meaning", "options": [ { "value": "own", "label": "Own (a scooter)" }, { "value": "ill", "label": "Illness (a cold)" }, { "value": "action", "label": "Action (breakfast)" } ] },
      { "name": "type", "label": "Sentence", "options": [ { "value": "pos", "label": "Positive" }, { "value": "neg", "label": "Negative" }, { "value": "q", "label": "Question" } ] }
    ],
    "results": {
      "own|pos": { "en": "Sari **has** a scooter. / Sari**'s got** a scooter.", "note": "possession → have or have got", "id": "Sari punya motor skuter." },
      "own|neg": { "en": "Sari **doesn't have** a scooter. / Sari **hasn't got** a scooter.", "note": "doesn't have = hasn't got", "id": "Sari tidak punya motor skuter." },
      "own|q": { "en": "**Does** Sari **have** a scooter? / **Has** Sari **got** a scooter?", "note": "two question patterns", "id": "Apakah Sari punya motor skuter?" },
      "ill|pos": { "en": "I **have** a cold. / I**'ve got** a cold.", "note": "illness → no -ing", "id": "Aku lagi pilek." },
      "ill|neg": { "en": "I **don't have** a fever. / I **haven't got** a fever.", "note": "don't have = haven't got", "id": "Aku tidak demam." },
      "ill|q": { "en": "**Do** you **have** a cough? / **Have** you **got** a cough?", "note": "two question patterns", "id": "Kamu batuk?" },
      "action|pos": { "en": "We **have** breakfast at six. (Now: We**'re having** breakfast.)", "note": "action → have, never have got; -ing possible", "id": "Kami sarapan jam enam. (Sekarang: sedang sarapan.)" },
      "action|neg": { "en": "We **don't have** breakfast on Sundays.", "note": "do-negative only, no *haven't got*", "id": "Kami tidak sarapan di hari Minggu." },
      "action|q": { "en": "What time **do** you **have** breakfast?", "note": "do-question only, no *have you got*", "id": "Jam berapa kamu sarapan?" }
    }
  },
  "mistakes": [
    { "wrong": "I'm having a headache.", "right": "I **have** a headache. / I**'ve got** a headache.", "why": "Illness = a state → no -ing.", "why_id": "Sakit = keadaan, tidak pakai -ing." },
    { "wrong": "Do you have got a pen?", "right": "**Do you have** a pen? / **Have you got** a pen?", "why": "Use one pattern, not both.", "why_id": "Pilih salah satu: *Do you have* atau *Have you got*." },
    { "wrong": "When I was young, I had got a bicycle.", "right": "When I was young, I **had** a bicycle.", "why": "For past possession, use **had** (without got).", "why_id": "Masa lalu cukup *had*." },
    { "wrong": "I hadn't any money yesterday.", "right": "I **didn't have** any money yesterday.", "why": "Past negative → **didn't have**.", "why_id": "Negatif masa lalu → didn't have." },
    { "wrong": "I've got lunch at twelve every day.", "right": "I **have** lunch at twelve every day.", "why": "Meals are actions → **have**, not have got.", "why_id": "Makan = kegiatan, jadi tanpa got." }
  ],
  "vocab": [
    { "word": "have got", "meaning": "punya (lisan, British)", "example": "Have you got a minute?" },
    { "word": "a sore throat", "meaning": "sakit tenggorokan", "example": "I've got a sore throat." },
    { "word": "an appointment", "meaning": "janji temu (dokter, dll.)", "example": "She has an appointment at three." },
    { "word": "have a break", "meaning": "istirahat sebentar", "example": "Let's have a break for ten minutes." },
    { "word": "have a look", "meaning": "melihat sebentar", "example": "Can I have a look at your photos?" },
    { "word": "have a chat", "meaning": "ngobrol santai", "example": "We had a chat over coffee." },
    { "word": "have trouble", "meaning": "kesulitan", "example": "I'm having trouble with my laptop." },
    { "word": "have a baby", "meaning": "melahirkan, punya bayi", "example": "My cousin is having a baby in May." },
    { "word": "plenty of time", "meaning": "banyak waktu", "example": "Relax, we've got plenty of time." }
  ],
  "listening": [
    { "task": "type", "say": "Have you got a charger?" },
    { "task": "type", "say": "We're having dinner at the moment." },
    { "task": "mcq", "say": "Sorry, I haven't got any cash.", "q": "What is the problem?", "options": ["The speaker has no cash.", "The speaker lost his card.", "The speaker has a lot of cash."], "answer": 0, "explain": "*haven't got* = don't have." },
    { "task": "mcq", "say": "Did you have a good time at the wedding?", "q": "What do you hear?", "options": ["Do you have a good time at the wedding?", "Did you have a good time at the wedding?", "Had you a good time at the wedding?"], "answer": 1 }
  ],
  "practice": [
    { "type": "mcq", "q": "My father ___ a small farm in Garut.", "options": ["has", "is having", "have"], "answer": 0, "explain": "Possession; *my father* = he → **has**.", "explain_id": "Punya; he → has." },
    { "type": "mcq", "q": "___ you got a spare umbrella?", "options": ["Do", "Have", "Are"], "answer": 1, "explain": "*have got* pattern → **Have** you got…?", "explain_id": "Pola have got → Have you got." },
    { "type": "mcq", "q": "I can't talk now. I ___ a shower.", "options": ["have got", "'m having", "had"], "answer": 1, "explain": "The shower is happening now (an action) → **'m having**.", "explain_id": "Rapatnya sedang berlangsung → having." },
    { "type": "gap", "q": "She ___ (not / have) any brothers or sisters.", "answer": ["doesn't have", "does not have", "She doesn't have", "She does not have", "hasn't got", "has not got", "She hasn't got", "She has not got"], "explain": "do-pattern negative: **doesn't have**.", "explain_id": "Negatif: doesn't have." },
    { "type": "gap", "q": "We ___ (not / have got) much time. Hurry!", "answer": ["haven't got", "have not got", "We haven't got", "We have not got"], "explain": "got-pattern negative: **haven't got**.", "explain_id": "Negatif have got: haven't got." },
    { "type": "gap", "q": "Last year I ___ (have) a part-time job in a café.", "answer": ["had", "I had"], "explain": "Past → **had**.", "explain_id": "Masa lalu → had." },
    { "type": "gap", "q": "___ you have a big breakfast this morning?", "answer": ["Did"], "explain": "Past question → **Did** you have…?", "explain_id": "Pertanyaan masa lalu → Did." },
    { "type": "order", "words": ["got", "has", "she", "eyes", "brown"], "answer": ["She has got brown eyes.", "Has she got brown eyes?"], "explain": "has + **got** + noun.", "explain_id": "has got = punya." },
    { "type": "order", "words": ["a", "let's", "break", "have"], "answer": ["Let's have a break."], "explain": "have + **a break** (action).", "explain_id": "have a break = istirahat." },
    { "type": "fix", "q": "How often have you got a haircut?", "answer": ["How often do you have a haircut?", "How often do you get a haircut?"], "explain": "A haircut is an action → **do you have**.", "explain_id": "Potong rambut = kegiatan → do you have." },
    { "type": "fix", "q": "Are you having a car?", "answer": ["Do you have a car?", "Have you got a car?"], "explain": "Possession → no -ing.", "explain_id": "Punya → tanpa -ing." },
    { "type": "mcq", "q": "Which sentence is **wrong**?", "options": ["We usually have lunch at one.", "We've usually got lunch at one.", "We're having lunch now."], "answer": 1, "explain": "Lunch is an action → **have**, never *have got*.", "explain_id": "Makan siang = kegiatan, jadi tidak boleh pakai got." }
  ],
  "test": [
    { "type": "mcq", "q": "Ana ___ a bad cough, so she's staying at home.", "options": ["is having", "has got", "have got", "having"], "answer": 1, "explain": "Illness → **has got** (or has). No -ing." },
    { "type": "mcq", "q": "Shh! The baby ___ a nap.", "options": ["has got", "is having", "have", "has"], "answer": 1, "explain": "*have a nap* = an action now → **is having**." },
    { "type": "mcq", "q": "I ___ a phone when I was at school.", "options": ["hadn't got", "didn't have", "don't have", "haven't"], "answer": 1, "explain": "Past negative → **didn't have**." },
    { "type": "gap", "q": "___ your brother have a driving licence?", "answer": ["Does"], "explain": "do-pattern with he → **Does**." },
    { "type": "gap", "q": "Mira can't answer the door. She ___ (have) a shower.", "answer": ["is having", "'s having", "She is having", "She's having"], "explain": "An action in progress now → **is having**." },
    { "type": "gap", "q": "They ___ (have got) three children.", "answer": ["'ve got", "have got", "They've got", "They have got"], "explain": "**have got** = have." },
    { "type": "order", "words": ["got", "you", "have", "a", "minute"], "answer": ["Have you got a minute?"], "explain": "Question: **Have** + you + **got**…?" },
    { "type": "fix", "q": "We're having a lovely garden.", "answer": ["We have a lovely garden.", "We've got a lovely garden.", "We have got a lovely garden."], "explain": "Possession → no -ing." },
    { "type": "listen", "task": "mcq", "say": "Can I call you back? I'm having lunch with a client.", "q": "Why can't the speaker talk?", "options": ["He has a client meeting tomorrow.", "He is eating lunch now.", "He has no phone."], "answer": 1, "explain": "*I'm having lunch* = eating lunch now." },
    { "type": "listen", "task": "type", "say": "She hasn't got a sister.", "explain": "*hasn't got* = doesn't have." }
  ],
  "summary": {
    "en": [
      "**have = have got** for things, family, illness, appointments. No -ing.",
      "Questions: *Do you have…?* or *Have you got…?* Negatives: *I don't have* / *I haven't got*.",
      "Past: **had**, *Did you have…?*, *I didn't have*. Not *had got*.",
      "**have** for actions (breakfast, a shower, a break, fun): no *got*, -ing is OK."
    ],
    "id": [
      "Punya → *have* atau *have got*, tanpa -ing.",
      "Jangan campur: *Do you have* ATAU *Have you got*.",
      "Masa lalu → *had*, *did you have*, *didn't have*.",
      "*have* = melakukan (sarapan, mandi, istirahat): tanpa got, boleh -ing."
    ]
  }
});
