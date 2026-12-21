registerUnit({
  "id": "u022",
  "hook": "Your friend is nervous about a job interview tomorrow. You know she is smart and well prepared. You say: *Don't worry. You**'ll be** great. I'm sure they**'ll like** you.* You are not talking about a plan. You are saying what you **believe** will happen.",
  "hook_id": "Temanmu gugup mau wawancara kerja besok. Kamu tahu dia pintar dan sudah siap. Kamu bilang: *You'll be great. I'm sure they'll like you.* Ini bukan rencana. Kamu menyatakan apa yang kamu **yakini** akan terjadi.",
  "explain": [
    {
      "heading": "will for predictions: what you think will happen",
      "en": "Use **will + base verb** to say what you **think, know or believe** will happen in the future. It is your **prediction**, not a plan. Compare: *I think Rudi **is going to** come* (he has decided, he told me) and *I think Rudi **will** come* (that's my guess about him).",
      "form": "subject + **will ('ll)** + base verb · **won't** + base verb",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": 0, "label": "now: I believe…" },
          { "kind": "point", "at": 2.2, "label": "…you'll pass the exam" }
        ],
        "caption": "From now, you say what you believe about the future.",
        "caption_id": "Dari sekarang, kamu menyatakan keyakinanmu tentang masa depan."
      },
      "examples": [
        { "en": "In 2050 most cars will be electric." },
        { "en": "Ask Dani. He'll know the answer.", "note": "I believe he knows" },
        { "en": "The new mall won't be ready until next year." },
        { "en": "When will you get your results?" }
      ],
      "id": "*will* = **akan** sebagai **prediksi atau keyakinan**: *Tahun 2050 kebanyakan mobil akan listrik*. Bukan untuk rencana yang sudah diputuskan (itu *going to* atau *-ing*)."
    },
    {
      "heading": "probably, I'm sure, I think… and I hope",
      "en": "We often use will with words that show **how sure** we are: **probably**, **I'm sure**, **I think**, **I don't think**, **I wonder**. Note the word order: *will probably*, but *probably won't*. After **I hope**, we usually use the **present simple**.",
      "visual": {
        "type": "table",
        "headers": ["how sure?", "example"],
        "rows": [
          ["very sure", "I'm sure you'll enjoy the trip."],
          ["quite sure", "It will probably rain this afternoon."],
          ["quite sure (not)", "She probably won't come."],
          ["opinion", "I think the price will go up."],
          ["opinion (not)", "I don't think he'll win."],
          ["not sure, asking yourself", "I wonder what will happen."],
          ["wish", "I hope you get the job. (present simple)"]
        ]
      },
      "examples": [
        { "en": "Do you think it will rain tomorrow?" },
        { "en": "I don't think the shop will be open.", "note": "not: I think it won't" },
        { "en": "I hope the bus comes soon.", "note": "hope + present simple" }
      ],
      "id": "Untuk menunjukkan **seberapa yakin**: *I'm sure* (yakin), *probably* (mungkin sekali), *I think* (menurutku), *I don't think* (kayaknya tidak), *I wonder* (aku penasaran). Posisi: *will probably* tapi *probably won't*. Setelah **I hope**, biasanya pakai **present simple**: *I hope you pass* (semoga kamu lulus)."
    },
    {
      "heading": "will for a guess about now",
      "en": "**will** can also be a **guess about now**, about something you can't see. You don't know for sure, but you believe it.",
      "form": "subject + **will be** / will + base verb (about the present)",
      "examples": [
        { "en": "Don't call Mira now. She'll be at work.", "note": "my guess about now" },
        { "en": "Somebody's at the door. That'll be the delivery man." },
        { "en": "It's 2 am. The kids will be asleep." }
      ],
      "id": "*will* juga bisa untuk **menebak keadaan sekarang**: *Jangan telepon Mira sekarang, dia pasti masih di kantor* = **She'll be at work**. Mirip *pasti* atau *paling* dalam bahasa Indonesia (*Itu paling kurir*)."
    },
    {
      "heading": "shall and shan't: only with I and we",
      "en": "You may see **shall** with **I** and **we** as the future: *I shall be late*. It is **formal** or old-fashioned. The negative is **shall not** = **shan't**. With other subjects (you, he, she, they), always use **will**. In normal speaking, just use **I'll / we'll**.",
      "visual": {
        "type": "table",
        "headers": ["subject", "formal", "normal speech"],
        "rows": [
          ["I / we", "I shall / we shan't", "I'll / we won't"],
          ["he / she / it / you / they", "(no shall)", "she'll / they won't"]
        ]
      },
      "examples": [
        { "en": "We shall announce the results on Monday.", "note": "formal" },
        { "en": "I shan't be long.", "note": "= I won't be long" },
        { "en": "She'll be angry.", "note": "not: She shall be angry" }
      ],
      "id": "*shall* untuk masa depan hanya dengan **I** dan **we**, dan terdengar **formal**. Dalam percakapan sehari-hari cukup pakai *I'll / we'll*. Jangan pakai *shall* dengan he, she, they."
    }
  ],
  "when": {
    "uses": [
      { "en": "A **prediction**: what you think or believe will happen.", "example": "I think Indonesia will win the match.", "id": "Prediksi atau keyakinan." },
      { "en": "With **probably, I'm sure, I think, I don't think, I wonder**.", "example": "It'll probably be crowded on Saturday.", "id": "Bersama kata yang menunjukkan tingkat yakin." },
      { "en": "A **guess about now** that you can't see.", "example": "Don't wake him. He'll be tired.", "id": "Menebak keadaan sekarang." },
      { "en": "**I hope** + present simple (not usually will).", "example": "I hope you feel better soon.", "id": "Harapan → present simple." }
    ],
    "signals": ["I think", "I don't think", "I'm sure", "probably", "I expect", "I wonder", "Do you think…?", "in the future", "one day"],
    "pairs": [
      { "a": "I think Rudi is going to come.", "b": "I think Rudi will come.", "diff": "Left: Rudi has **decided** (I know his plan). Right: it's **my guess** about Rudi.", "diff_id": "Kiri: Rudi sudah berencana datang. Kanan: tebakanku saja." },
      { "a": "I hope it doesn't rain.", "b": "I think it will rain.", "diff": "Left: **hope** + present simple. Right: **think** + will.", "diff_id": "Kiri: berharap → present simple. Kanan: berpendapat → will." },
      { "a": "She'll be in Bali next week.", "b": "She'll be at home now.", "diff": "Left: a prediction about the **future**. Right: a **guess about now**.", "diff_id": "Kiri: prediksi minggu depan. Kanan: tebakan tentang sekarang." }
    ]
  },
  "sim": {
    "title": "Simulation: how sure are you?",
    "intro": "Pick a topic and how sure you are. Watch where *will* goes.",
    "controls": [
      { "name": "topic", "label": "Topic", "options": [ { "value": "exam", "label": "Tari's exam" }, { "value": "weather", "label": "Tomorrow's weather" } ] },
      { "name": "sure", "label": "How sure?", "options": [ { "value": "sure", "label": "Very sure" }, { "value": "prob", "label": "Probably" }, { "value": "probnot", "label": "Probably not" }, { "value": "dont", "label": "I don't think so" }, { "value": "wonder", "label": "No idea" }, { "value": "hope", "label": "I hope" } ] }
    ],
    "results": {
      "exam|sure": { "en": "I'm sure Tari **will pass**. She studied hard.", "note": "I'm sure + will", "id": "Aku yakin Tari akan lulus." },
      "exam|prob": { "en": "Tari **will probably pass**.", "note": "will + probably", "id": "Tari mungkin sekali lulus." },
      "exam|probnot": { "en": "Tari **probably won't fail**.", "note": "probably + won't", "id": "Tari kemungkinan besar tidak gagal." },
      "exam|dont": { "en": "I **don't think** Tari **will fail**.", "note": "I don't think + will (not: I think she won't)", "id": "Kayaknya Tari tidak akan gagal." },
      "exam|wonder": { "en": "I **wonder** what score Tari **will get**.", "note": "I wonder + will", "id": "Aku penasaran nilai Tari berapa nanti." },
      "exam|hope": { "en": "I **hope** Tari **passes**.", "note": "I hope + present simple", "id": "Semoga Tari lulus." },
      "weather|sure": { "en": "I'm sure it**'ll be** sunny tomorrow.", "note": "I'm sure + will", "id": "Aku yakin besok cerah." },
      "weather|prob": { "en": "It **will probably rain** tomorrow.", "note": "will + probably", "id": "Besok mungkin sekali hujan." },
      "weather|probnot": { "en": "It **probably won't rain** tomorrow.", "note": "probably + won't", "id": "Besok kemungkinan besar tidak hujan." },
      "weather|dont": { "en": "I **don't think** it**'ll be** cold tomorrow.", "note": "I don't think + will", "id": "Kayaknya besok tidak dingin." },
      "weather|wonder": { "en": "I **wonder** what the weather **will be** like tomorrow.", "note": "I wonder + will", "id": "Aku penasaran cuaca besok seperti apa." },
      "weather|hope": { "en": "I **hope** it **doesn't rain** tomorrow.", "note": "I hope + present simple", "id": "Semoga besok tidak hujan." }
    }
  },
  "mistakes": [
    { "wrong": "I hope you will have a good trip.", "right": "I hope you **have** a good trip.", "why": "After *I hope*, the present simple is more natural.", "why_id": "Setelah *I hope* biasanya pakai present simple." },
    { "wrong": "She shall be very angry.", "right": "She**'ll** be very angry.", "why": "*shall* is only for I and we.", "why_id": "*shall* hanya untuk I dan we." },
    { "wrong": "He won't probably come.", "right": "He **probably won't** come.", "why": "*probably* goes **before** won't (but after will).", "why_id": "*probably* sebelum won't, sesudah will." },
    { "wrong": "I think she won't like it.", "right": "I **don't think** she'll like it.", "why": "English prefers *I don't think … will*.", "why_id": "Lebih alami: *I don't think … will*." },
    { "wrong": "Do you think it rains tomorrow?", "right": "Do you think it **will rain** tomorrow?", "why": "A prediction about the future → **will**.", "why_id": "Prediksi masa depan → will." }
  ],
  "vocab": [
    { "word": "probably", "meaning": "kemungkinan besar", "example": "I'll probably be late." },
    { "word": "I'm sure", "meaning": "aku yakin", "example": "I'm sure you'll love it." },
    { "word": "I wonder", "meaning": "aku penasaran / bertanya-tanya", "example": "I wonder who will win." },
    { "word": "I hope", "meaning": "semoga, aku harap", "example": "I hope you feel better." },
    { "word": "I expect", "meaning": "aku kira (akan)", "example": "I expect he'll be tired." },
    { "word": "pass (an exam)", "meaning": "lulus (ujian)", "example": "She'll pass easily." },
    { "word": "recognise", "meaning": "mengenali", "example": "You won't recognise him. He's so tall now." },
    { "word": "the result", "meaning": "hasil", "example": "When will we get the results?" }
  ],
  "listening": [
    { "task": "type", "say": "I'm sure you'll find a job." },
    { "task": "type", "say": "It probably won't take long." },
    { "task": "mcq", "say": "Don't call Bayu now. He'll be asleep.", "q": "What does the speaker think?", "options": ["Bayu is probably sleeping now.", "Bayu will sleep tomorrow.", "Bayu never sleeps."], "answer": 0, "explain": "*He'll be asleep* = a guess about now." },
    { "task": "mcq", "say": "I hope the traffic isn't bad tonight.", "q": "What do you hear?", "options": ["I hope the traffic won't be bad tonight.", "I hope the traffic isn't bad tonight.", "I think the traffic isn't bad tonight."], "answer": 1 }
  ],
  "practice": [
    { "type": "mcq", "q": "I think the new café ___ very popular.", "options": ["is going", "will be", "be"], "answer": 1, "explain": "My opinion about the future → **will be**.", "explain_id": "Pendapat → will be." },
    { "type": "mcq", "q": "I hope you ___ a nice weekend.", "options": ["have", "will having", "had"], "answer": 0, "explain": "*I hope* + present simple → **have**.", "explain_id": "I hope + present simple." },
    { "type": "mcq", "q": "Choose the correct word order.", "options": ["She won't probably call.", "She probably won't call.", "She will not probably call."], "answer": 1, "explain": "**probably won't**.", "explain_id": "probably sebelum won't." },
    { "type": "gap", "q": "Don't worry about the test. I'm sure you ___ (do) well.", "answer": ["'ll do", "will do", "you'll do", "you will do"], "explain": "I'm sure + **will do**.", "explain_id": "I'm sure + will." },
    { "type": "gap", "q": "I don't think the meeting ___ (finish) before six.", "answer": ["will finish", "'ll finish", "is going to finish", "'s going to finish"], "explain": "I don't think + **will finish**.", "explain_id": "I don't think + will." },
    { "type": "gap", "q": "You ___ (not / recognise) the town. It has changed so much.", "answer": ["won't recognise", "will not recognise", "won't recognize", "will not recognize", "You won't recognise", "You won't recognize", "You will not recognise", "You will not recognize"], "explain": "A prediction → **won't recognise**.", "explain_id": "Prediksi → won't." },
    { "type": "gap", "q": "Where's Rina? She ___ (be) in the library. She always studies there.", "answer": ["'ll be", "will be", "She'll be", "She will be"], "explain": "A guess about now → **'ll be**.", "explain_id": "Tebakan tentang sekarang → she'll be." },
    { "type": "order", "words": ["you", "do", "will", "think", "win", "they"], "answer": ["Do you think they will win?", "Do they think you will win?"], "explain": "Do you think + subject + **will** + verb?", "explain_id": "Do you think + will." },
    { "type": "order", "words": ["wonder", "I", "happen", "will", "what"], "answer": ["I wonder what will happen."], "explain": "I wonder + what + **will** + verb.", "explain_id": "I wonder what will…" },
    { "type": "fix", "q": "My brother shall be twenty next year.", "answer": ["My brother will be twenty next year.", "My brother'll be twenty next year."], "explain": "Not *shall* with he → **will**.", "explain_id": "Bukan shall untuk he." },
    { "type": "fix", "q": "I think it won't be easy.", "answer": ["I don't think it will be easy.", "I don't think it'll be easy."], "explain": "Use **I don't think … will**.", "explain_id": "Pakai I don't think … will." },
    { "type": "mcq", "q": "*It's 9 pm. Dad will be home now.* What is this?", "options": ["A plan for tonight", "A guess about now", "A promise"], "answer": 1, "explain": "*will be … now* = a guess about the present.", "explain_id": "Tebakan tentang sekarang." }
  ],
  "test": [
    { "type": "mcq", "q": "People ___ on Mars one day, I think.", "options": ["live", "are living", "will live", "lives"], "answer": 2, "explain": "A prediction → **will live**." },
    { "type": "mcq", "q": "I ___ think it'll be expensive.", "options": ["won't", "don't", "am not", "shan't"], "answer": 1, "explain": "**I don't think** + will." },
    { "type": "mcq", "q": "Which sentence is **wrong**?", "options": ["We shall see.", "They shall be late.", "I shan't be long.", "We'll be fine."], "answer": 1, "explain": "*shall* is not used with *they*." },
    { "type": "gap", "q": "It ___ (probably / be) cold in Dieng, so bring a jacket.", "answer": ["will probably be", "'ll probably be", "It will probably be", "It'll probably be"], "explain": "**will probably** + base verb." },
    { "type": "gap", "q": "I hope the plane ___ (arrive) on time.", "answer": ["arrives", "the plane arrives", "will arrive", "'ll arrive"], "explain": "*I hope* + present simple → **arrives**." },
    { "type": "gap", "q": "Ask Mr Lee about the tax form. He ___ (know).", "answer": ["'ll know", "will know", "He'll know", "He will know"], "explain": "My belief about him → **'ll know**." },
    { "type": "order", "words": ["sure", "I'm", "love", "you'll", "it"], "answer": ["I'm sure you'll love it."], "explain": "I'm sure + you**'ll** + verb." },
    { "type": "fix", "q": "Do you think she passes the test next week?", "answer": ["Do you think she will pass the test next week?", "Do you think she'll pass the test next week?", "Do you think she is going to pass the test next week?", "Do you think she's going to pass the test next week?"], "explain": "A prediction → **will pass**." },
    { "type": "listen", "task": "mcq", "say": "The phone's ringing. That'll be my mum. She always calls at this time.", "q": "What does *That'll be my mum* mean?", "options": ["Mum will call later.", "I guess it's Mum calling now.", "Mum promised to call."], "answer": 1, "explain": "*That'll be* = a guess about now." },
    { "type": "listen", "task": "type", "say": "I don't think he'll come.", "explain": "**I don't think** + he'll." }
  ],
  "summary": {
    "en": [
      "**will + base verb** = a **prediction**: what you think, know or believe.",
      "With *I'm sure, I think, I don't think, I wonder*. Word order: *will probably* / *probably won't*.",
      "**I hope** + present simple: *I hope you pass*.",
      "**will** can be a guess about **now**: *She'll be at work.*",
      "**shall / shan't** only with I and we, and formal."
    ],
    "id": [
      "*will* = prediksi / keyakinan, bukan rencana.",
      "*I don't think … will* (bukan *I think … won't*).",
      "*I hope* + present simple: *semoga kamu lulus* = *I hope you pass*.",
      "*She'll be at work* = tebakan: pasti dia di kantor.",
      "*shall* hanya untuk I/we dan terdengar formal."
    ]
  }
});
