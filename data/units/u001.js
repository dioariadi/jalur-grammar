registerUnit({
  "id": "u001",
  "hook": "Your friend calls you. You say: *I can't talk now. I'm **cooking**.* The cooking started before the call and hasn't finished yet.",
  "hook_id": "Temanmu menelepon. Kamu bilang: *I'm cooking* (aku sedang masak). Kegiatannya sudah mulai sebelum telepon dan belum selesai.",
  "explain": [
    {
      "heading": "The form: am / is / are + -ing",
      "en": "Use **am**, **is** or **are**, then a verb with **-ing**. In speaking we usually shorten them: I'm, she's, we're.",
      "form": "I **am** / he, she, it **is** / we, you, they **are** + verb-**ing**",
      "visual": {
        "type": "table",
        "headers": ["", "Positive", "Negative", "Question"],
        "rows": [
          ["I", "I'm working", "I'm not working", "Am I working?"],
          ["he / she / it", "she's working", "she isn't working", "Is she working?"],
          ["we / you / they", "they're working", "they aren't working", "Are they working?"]
        ]
      },
      "examples": [
        { "en": "I'm reading an email.", "note": "I'm = I am" },
        { "en": "She isn't sleeping. She's watching TV.", "note": "isn't = is not" },
        { "en": "Are you listening to me?" }
      ],
      "id": "Polanya: **am/is/are + kata kerja-ing**. Mirip kata **sedang** dalam bahasa Indonesia. Bahasa Indonesia tidak wajib memakai 'sedang', tapi bahasa Inggris **wajib** memakai am/is/are + -ing. Jadi *Aku masak sekarang* = **I'm cooking now**, bukan *I cook now*."
    },
    {
      "heading": "Meaning: in the middle of an action",
      "en": "The action **started** and is **not finished**. You are in the middle of it. It is happening at the time of speaking.",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "span", "from": -1.2, "to": 0, "open": true, "label": "I'm cooking" }
        ],
        "caption": "The action began before now and continues after now.",
        "caption_id": "Kegiatannya mulai sebelum sekarang dan masih berlanjut setelah sekarang."
      },
      "examples": [
        { "en": "Please be quiet. The baby's sleeping." },
        { "en": "Look! It's raining again." },
        { "en": "Where's Dani? He's having a shower." }
      ],
      "id": "Artinya: kegiatan sudah **mulai** dan **belum selesai**. Kita sedang berada di tengah-tengahnya."
    },
    {
      "heading": "Not always at this exact second",
      "en": "The action can be in progress around now, even if you are not doing it this second. *I'm reading a great book* can be true while you eat lunch, because you haven't finished the book.",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "span", "from": -2, "to": 0, "open": true, "label": "reading the book (this month)" },
          { "kind": "point", "at": 0, "label": "eating lunch now" }
        ],
        "caption": "Reading the book is in progress, even while you do something else.",
        "caption_id": "Membaca buku masih berlangsung, walaupun saat ini kamu sedang makan siang."
      },
      "examples": [
        { "en": "Kevin is studying for his exams this week." },
        { "en": "I'm learning to drive at the moment." },
        { "en": "They're building a new hospital in our town." }
      ],
      "id": "Tidak harus terjadi detik ini. Yang penting kegiatannya **masih berlangsung** di periode sekarang. Contoh: *I'm learning to drive* (aku sedang belajar nyetir) tetap benar walaupun sekarang kamu sedang duduk di kantor."
    },
    {
      "heading": "Changing situations: getting, becoming, improving",
      "en": "Use the present continuous for things that are **changing now**: getting, becoming, rising, improving, falling.",
      "form": "is / are + **getting / becoming / rising / improving**",
      "examples": [
        { "en": "Your English is getting better." },
        { "en": "Food prices are rising every month." },
        { "en": "The city is becoming more crowded." }
      ],
      "id": "Untuk perubahan yang **sedang** terjadi: semakin baik, semakin mahal, semakin ramai. *Your English is getting better* = bahasa Inggrismu makin bagus."
    }
  ],
  "when": {
    "uses": [
      { "en": "Something is happening **now**, at the time of speaking.", "example": "I'm talking on the phone.", "id": "Sesuatu sedang terjadi **sekarang**." },
      { "en": "Something is in progress **around now** (today, this week, this year), and it is not finished.", "example": "She's working from home this week.", "id": "Sedang berlangsung di **periode sekarang** (hari ini, minggu ini), walaupun tidak tepat di detik ini." },
      { "en": "A situation is **changing**.", "example": "The weather is getting hotter.", "id": "Keadaan yang **sedang berubah**." }
    ],
    "signals": ["now", "right now", "at the moment", "today", "this week", "this year", "Look!", "Listen!", "currently"],
    "pairs": [
      { "a": "I'm drinking coffee.", "b": "I drink coffee every morning.", "diff": "Left: happening **now**. Right: a **habit** (present simple, unit 2).", "diff_id": "Kiri: sedang minum sekarang. Kanan: kebiasaan setiap pagi." },
      { "a": "He's living with his cousin this month.", "b": "He lives in Bandung.", "diff": "Left: **temporary**, for a short time. Right: **permanent**, his normal home.", "diff_id": "Kiri: sementara saja. Kanan: tempat tinggal tetap." }
    ]
  },
  "sim": {
    "title": "Simulation: what is Rina doing?",
    "intro": "Pick who and when. Watch the sentence change.",
    "controls": [
      { "name": "who", "label": "Who?", "options": [ { "value": "rina", "label": "Rina" }, { "value": "i", "label": "I" }, { "value": "they", "label": "My parents" } ] },
      { "name": "when", "label": "When?", "options": [ { "value": "now", "label": "Right now" }, { "value": "habit", "label": "Every day" } ] }
    ],
    "results": {
      "rina|now": { "en": "Rina **is studying** in her room.", "note": "Now → is + -ing", "id": "Rina sedang belajar di kamarnya." },
      "rina|habit": { "en": "Rina **studies** every evening.", "note": "Habit → present simple (unit 2), not -ing", "id": "Rina belajar setiap sore (kebiasaan)." },
      "i|now": { "en": "I**'m studying** in my room.", "note": "Now → am + -ing", "id": "Aku sedang belajar di kamar." },
      "i|habit": { "en": "I **study** every evening.", "note": "Habit → present simple", "id": "Aku belajar setiap sore." },
      "they|now": { "en": "My parents **are watching** the news.", "note": "Now → are + -ing", "id": "Orang tuaku sedang menonton berita." },
      "they|habit": { "en": "My parents **watch** the news every night.", "note": "Habit → present simple", "id": "Orang tuaku menonton berita setiap malam." }
    }
  },
  "mistakes": [
    { "wrong": "I cooking now.", "right": "I**'m** cooking now.", "why": "You need **am/is/are** before the -ing verb.", "why_id": "Jangan lupa **am/is/are**. Dalam bahasa Indonesia 'aku masak' cukup, tapi bahasa Inggris butuh *am*." },
    { "wrong": "She is work at the moment.", "right": "She is work**ing** at the moment.", "why": "After am/is/are, the verb needs **-ing**.", "why_id": "Setelah is, kata kerjanya harus pakai **-ing**." },
    { "wrong": "Look! The bus come.", "right": "Look! The bus **is coming**.", "why": "*Look!* shows it is happening now, so use the present continuous.", "why_id": "*Look!* berarti sedang terjadi sekarang, jadi pakai is + -ing." },
    { "wrong": "Is raining.", "right": "**It**'s raining.", "why": "English sentences need a subject. For weather we use **it**.", "why_id": "Kalimat bahasa Inggris wajib punya subjek. Untuk cuaca pakai **it**." }
  ],
  "vocab": [
    { "word": "at the moment", "meaning": "saat ini", "example": "I'm busy at the moment." },
    { "word": "right now", "meaning": "sekarang juga", "example": "She's driving right now." },
    { "word": "get better", "meaning": "menjadi lebih baik", "example": "My cough is getting better." },
    { "word": "rise", "meaning": "naik (harga, angka)", "example": "Prices are rising." },
    { "word": "wait for", "meaning": "menunggu", "example": "We're waiting for the bus." },
    { "word": "look for", "meaning": "mencari", "example": "I'm looking for my keys." },
    { "word": "have a shower", "meaning": "mandi (pakai shower)", "example": "He's having a shower." },
    { "word": "work from home", "meaning": "bekerja dari rumah", "example": "I'm working from home today." }
  ],
  "listening": [
    { "task": "type", "say": "I'm waiting for the bus." },
    { "task": "type", "say": "They aren't watching TV." },
    { "task": "mcq", "say": "Is your sister working today?", "q": "What do you hear?", "options": ["Is your sister working today?", "Does your sister work today?", "Is your sister walking today?"], "answer": 0 },
    { "task": "mcq", "say": "Shh! The baby's sleeping.", "q": "Why should you be quiet?", "options": ["The baby sleeps every day.", "The baby is sleeping now.", "The baby wants to sleep."], "answer": 1, "explain": "*The baby's sleeping* = the baby is sleeping now." }
  ],
  "practice": [
    { "type": "mcq", "q": "Listen! Somebody ___ at the door.", "options": ["knocks", "is knocking", "knocking"], "answer": 1, "explain": "*Listen!* means it is happening now → **is knocking**.", "explain_id": "*Listen!* = sedang terjadi sekarang." },
    { "type": "mcq", "q": "We ___ for a taxi. It's late.", "options": ["are waiting", "is waiting", "waiting"], "answer": 0, "explain": "*We* goes with **are**.", "explain_id": "Subjek *we* pakai **are**." },
    { "type": "gap", "q": "Please be quiet. I ___ (study).", "answer": ["'m studying", "am studying", "I'm studying", "I am studying"], "explain": "I → **am** + studying. Contraction: I'm studying.", "explain_id": "I pakai am. Bentuk pendeknya I'm." },
    { "type": "gap", "q": "Where is Bayu? He ___ (have) lunch.", "answer": ["'s having", "is having", "He's having", "He is having"], "explain": "*have lunch* = eat lunch, so the continuous is fine here: **is having**.", "explain_id": "*have lunch* artinya makan siang, jadi boleh pakai -ing." },
    { "type": "gap", "q": "Look! It ___ (snow).", "answer": ["'s snowing", "is snowing", "It's snowing", "It is snowing"], "explain": "Weather happening now → **is snowing**." },
    { "type": "gap", "q": "Turn off the TV. You ___ (not / watch) it.", "answer": ["aren't watching", "are not watching", "'re not watching", "You aren't watching", "You're not watching", "You are not watching"], "explain": "Negative: **aren't** + -ing.", "explain_id": "Negatif: aren't/are not + -ing." },
    { "type": "order", "words": ["are", "you", "what", "doing"], "answer": ["What are you doing?"], "explain": "Question: question word + **are** + subject + -ing.", "explain_id": "Pertanyaan: kata tanya + are + subjek + -ing." },
    { "type": "order", "words": ["is", "getting", "the", "weather", "colder"], "answer": ["The weather is getting colder.", "Is the weather getting colder?"], "explain": "A change in progress: **is getting**." },
    { "type": "fix", "q": "My brother play football right now.", "answer": ["My brother is playing football right now.", "My brother's playing football right now."], "explain": "*right now* → **is playing**." },
    { "type": "fix", "q": "They is building a new bridge.", "answer": ["They are building a new bridge.", "They're building a new bridge."], "explain": "*They* goes with **are**, not is." },
    { "type": "mcq", "q": "Which sentence is about a **temporary** situation?", "options": ["Ana lives in Jakarta.", "Ana is living with her aunt this month.", "Ana likes Jakarta."], "answer": 1, "explain": "*this month* shows it is temporary → present continuous.", "explain_id": "*this month* menunjukkan keadaan sementara." }
  ],
  "test": [
    { "type": "mcq", "q": "Be careful! A car ___.", "options": ["comes", "is coming", "coming", "are coming"], "answer": 1, "explain": "Happening now; *a car* is singular → **is coming**." },
    { "type": "mcq", "q": "I ___ my homework at the moment.", "options": ["do", "am doing", "is doing", "doing"], "answer": 1, "explain": "*at the moment* + I → **am doing**." },
    { "type": "gap", "q": "The children ___ (play) in the garden now.", "answer": ["are playing", "'re playing", "The children are playing"], "explain": "Plural subject → **are playing**." },
    { "type": "gap", "q": "Sorry, I can't help you. I ___ (work).", "answer": ["'m working", "am working", "I'm working", "I am working"], "explain": "**am working** (I'm working)." },
    { "type": "gap", "q": "Prices ___ (rise) very fast this year.", "answer": ["are rising", "'re rising", "Prices are rising"], "explain": "A change in progress → **are rising**." },
    { "type": "gap", "q": "She ___ (not / sleep). She's reading.", "answer": ["isn't sleeping", "is not sleeping", "'s not sleeping", "She isn't sleeping", "She's not sleeping", "She is not sleeping"], "explain": "Negative: **isn't sleeping**." },
    { "type": "order", "words": ["is", "why", "crying", "she"], "answer": ["Why is she crying?"], "explain": "Question word + **is** + she + crying." },
    { "type": "fix", "q": "Listen! Somebody sing outside.", "answer": ["Listen! Somebody is singing outside.", "Listen! Somebody's singing outside.", "Somebody is singing outside."], "explain": "*Listen!* → **is singing**." },
    { "type": "listen", "task": "type", "say": "We're looking for a cheap hotel.", "explain": "*We're looking for* = we are looking for." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["I learning English this year.", "I'm learning English this year.", "I am learn English this year.", "I'm learn English this year."], "answer": 1, "explain": "am + **-ing**: I'm learning." }
  ],
  "summary": {
    "en": [
      "Form: **am / is / are + verb-ing** (I'm working, she isn't working, are you working?).",
      "Use it for an action **in progress now**: started, not finished.",
      "Also for something in progress **around now** (this week, this year) and for **temporary** situations.",
      "Use it for **changes**: getting better, becoming, rising.",
      "Signal words: now, at the moment, Look!, Listen!, today, this week."
    ],
    "id": [
      "Pola: **am/is/are + kata kerja-ing**.",
      "Dipakai untuk kegiatan yang **sedang** terjadi: sudah mulai, belum selesai.",
      "Juga untuk kegiatan di **periode sekarang** dan keadaan **sementara**.",
      "Juga untuk **perubahan**: makin baik, makin mahal.",
      "Jangan lupa am/is/are. *I cooking* salah, yang benar *I'm cooking*."
    ]
  }
});
