registerUnit({
  "id": "u012",
  "hook": "You are waiting for an ojek. It is 8:40 now, and you started waiting at 8:00. You can say it two ways: *I've been waiting **for** forty minutes* or *I've been waiting **since** eight o'clock*. Indonesian often mixes *sejak* and *selama*. English does not: for goes with a length, and since goes with a starting point.",
  "hook_id": "Kamu sedang menunggu ojek. Sekarang jam 8:40, dan kamu mulai menunggu jam 8:00. Ada dua cara bilangnya: *I've been waiting **for** forty minutes* (selama 40 menit) atau *I've been waiting **since** eight o'clock* (sejak jam 8). Bahasa Inggris tidak bisa ditukar-tukar. *for* untuk lamanya waktu, *since* untuk titik mulainya.",
  "explain": [
    {
      "heading": "for + a length, since + a starting point",
      "en": "Use **for** + a period of time to say how long it lasts: two hours, three days, ages. Use **since** + the start of the period to say when it began: 8 o'clock, Monday, 2019.",
      "form": "**for** + two hours / six months / a long time · **since** + 8 o'clock / Monday / May / 2019",
      "visual": {
        "type": "timeline",
        "marks": [
          {
            "kind": "point",
            "at": -2,
            "label": "since 8:00"
          },
          {
            "kind": "span",
            "from": -2,
            "to": 0,
            "open": true,
            "label": "for 40 minutes"
          }
        ],
        "caption": "**since** points at the start. **for** measures the whole length up to now.",
        "caption_id": "**since** menunjuk titik awal, artinya sejak. **for** mengukur panjang waktunya, artinya selama."
      },
      "examples": [
        {
          "en": "Rina has worked at the bank for six months.",
          "note": "This is a length, so use for."
        },
        {
          "en": "Rina has worked at the bank since April.",
          "note": "This is a start, so use since."
        },
        {
          "en": "I haven't seen Bayu for three weeks."
        },
        {
          "en": "I haven't seen Bayu since his birthday."
        }
      ],
      "id": "**for** artinya *selama*, untuk berapa lama. **since** artinya *sejak*, untuk mulai kapan. Orang Indonesia sering bilang *since two hours* karena terbawa \"sejak dua jam\". Itu salah. Dua jam itu lamanya waktu, jadi pakai *for two hours*."
    },
    {
      "heading": "What can come after since?",
      "en": "After **since**, you can put a clock time, a day, a month, a year or a holiday. You can also put a past event with its own verb: *since I got up*, *since we moved*. That verb is in the past simple.",
      "visual": {
        "type": "table",
        "headers": [
          "for (a length)",
          "since (a starting point)"
        ],
        "rows": [
          [
            "for ten minutes",
            "since 9:30"
          ],
          [
            "for three days",
            "since Friday"
          ],
          [
            "for two years",
            "since 2023"
          ],
          [
            "for a long time / for ages",
            "since Lebaran"
          ],
          [
            "for a week",
            "since we moved here / since I got up"
          ]
        ],
        "caption": "In positive sentences, we often leave out for: *They've been married ten years*. We usually keep it in negatives. Never use for before all: *all day*, *all my life*."
      },
      "examples": [
        {
          "en": "I've felt sick since I got up.",
          "note": "Use since + the past simple."
        },
        {
          "en": "It has rained every day since we arrived in Bogor."
        },
        {
          "en": "She's lived here all her life.",
          "note": "Not for all her life."
        }
      ],
      "id": "Setelah **since**, kamu bisa pakai jam, hari, bulan, tahun, hari raya, atau kejadian di masa lalu. Contohnya *since I got up* (sejak aku bangun) dan *since we moved* (sejak kami pindah). Kata kerja setelah *since* pakai past simple. Untuk \"seharian\" atau \"seumur hidup\", pakai *all day* atau *all my life* tanpa *for*."
    },
    {
      "heading": "When …? or How long …?",
      "en": "**When** asks about a point in the past, so it takes the past simple. The answer is a time or *… ago*. **How long** asks about the length up to now, so it takes the present perfect. The answer uses for or since.",
      "visual": {
        "type": "compare",
        "left": {
          "title": "When …? → past simple",
          "items": [
            "When did you start learning Korean?",
            "In 2022. / Three years ago."
          ]
        },
        "right": {
          "title": "How long …? → present perfect",
          "items": [
            "How long have you been learning Korean?",
            "Since 2022. / For three years."
          ]
        },
        "caption": "ago goes with the past simple. for and since go with the present perfect."
      },
      "examples": [
        {
          "en": "When did Dani arrive? — An hour ago.",
          "note": "This is a point, so use the past simple + ago."
        },
        {
          "en": "How long has Dani been here? — For an hour.",
          "note": "This is a length, so use the present perfect + for."
        },
        {
          "en": "When did they get married? — In 2015. How long have they been married? — Since 2015."
        }
      ],
      "id": "**When** (kapan) pakai past simple, dan jawabannya titik waktu atau *… ago* (… yang lalu). **How long** (sudah berapa lama) pakai present perfect, dan jawabannya pakai *for* atau *since*. Jangan dicampur. *When have you started?* salah, yang benar *When did you start?*"
    },
    {
      "heading": "It's (been) … since …",
      "en": "Sometimes there is a long gap since something last happened. For this, use **It's** or *It's been* + a length + **since** + the past simple.",
      "form": "It's / It's been + **a length** + since + **past simple**",
      "visual": {
        "type": "timeline",
        "marks": [
          {
            "kind": "point",
            "at": -2.5,
            "label": "last beach trip"
          },
          {
            "kind": "span",
            "from": -2.5,
            "to": 0,
            "label": "two years"
          }
        ],
        "caption": "*It's been two years since we went to the beach.*",
        "caption_id": "*It's been two years since we went to the beach* artinya sudah dua tahun sejak terakhir kami ke pantai."
      },
      "examples": [
        {
          "en": "It's been ages since I had a holiday."
        },
        {
          "en": "It's three months since Bayu started his new job."
        },
        {
          "en": "How long is it since you last saw a dentist?",
          "note": "This is the question form."
        }
      ],
      "id": "\"Sudah dua tahun sejak terakhir kami ke pantai\" jadi **It's been two years since we went to the beach**. Polanya *It's (been)* + lamanya + *since* + kalimat past simple. Untuk bertanya, pakai *How long is it since …?*"
    }
  ],
  "when": {
    "uses": [
      {
        "en": "When you give a length of time, like minutes, days, years or ages, use **for**.",
        "example": "We've lived in this flat for five years.",
        "id": "Kalau kamu menyebut lamanya waktu, pakai *for* (selama)."
      },
      {
        "en": "When you give the moment the period started, like a time, a date or an event, use **since**.",
        "example": "We've lived in this flat since 2020.",
        "id": "Kalau kamu menyebut titik mulainya, pakai *since* (sejak)."
      },
      {
        "en": "When you ask about a point in the past, use When …? and the past simple, with ago, in or at.",
        "example": "When did you buy it? — Two weeks ago.",
        "id": "Kalau kamu bertanya kapan, pakai *When* dan past simple. Jawabannya pakai *ago*, *in* atau *at*."
      },
      {
        "en": "When you ask about the length up to now, use How long …? and the present perfect, with for or since.",
        "example": "How long have you had it? — For two weeks.",
        "id": "Kalau kamu bertanya sudah berapa lama, pakai *How long* dan present perfect. Jawabannya pakai *for* atau *since*."
      },
      {
        "en": "When you talk about a long gap, use It's (been) … since ….",
        "example": "It's been a year since I saw my cousins.",
        "id": "Kalau kamu membicarakan jeda waktu yang lama, pakai *It's (been) … since …*."
      }
    ],
    "signals": [
      "for",
      "since",
      "how long",
      "when",
      "ago",
      "all day",
      "all my life",
      "It's been … since"
    ],
    "pairs": [
      {
        "a": "I've been here for two hours.",
        "b": "I've been here since two o'clock.",
        "diff": "The first sentence gives a length: two hours. The second gives a starting point: two o'clock.",
        "diff_id": "Kalimat pertama artinya selama dua jam. Kalimat kedua artinya sejak jam dua."
      },
      {
        "a": "When did you move here?",
        "b": "How long have you lived here?",
        "diff": "The first sentence asks about a point, so it uses the past simple. The second asks about a length up to now, so it uses the present perfect.",
        "diff_id": "Kalimat pertama bertanya kapan, jadi pakai past simple. Kalimat kedua bertanya sudah berapa lama, jadi pakai present perfect."
      },
      {
        "a": "I moved here three years ago.",
        "b": "I've lived here for three years.",
        "diff": "*ago* goes with the past simple. *for* goes with the present perfect.",
        "diff_id": "*ago* (yang lalu) dipakai dengan past simple. *for* (selama) dipakai dengan present perfect."
      }
    ]
  },
  "sim": {
    "title": "Simulation: Rina's job at the café",
    "intro": "Rina works at a café. Pick the time information and the question. Watch for, since, ago and in.",
    "controls": [
      {
        "name": "info",
        "label": "Time information",
        "options": [
          {
            "value": "months",
            "label": "6 months"
          },
          {
            "value": "april",
            "label": "April"
          },
          {
            "value": "years",
            "label": "3 years"
          },
          {
            "value": "y2022",
            "label": "2022"
          },
          {
            "value": "school",
            "label": "she left school"
          }
        ]
      },
      {
        "name": "q",
        "label": "Which question?",
        "options": [
          {
            "value": "long",
            "label": "How long has she worked there?"
          },
          {
            "value": "when",
            "label": "When did she start?"
          }
        ]
      }
    ],
    "results": {
      "months|long": {
        "en": "She's worked there **for six months**.",
        "note": "Six months is a length, so use for + the present perfect.",
        "id": "Dia sudah enam bulan bekerja di sana."
      },
      "months|when": {
        "en": "She started **six months ago**.",
        "note": "This asks when, so use the past simple + ago.",
        "id": "Dia mulai enam bulan yang lalu."
      },
      "april|long": {
        "en": "She's worked there **since April**.",
        "note": "April is a start, so use since + the present perfect.",
        "id": "Dia sudah bekerja di sana sejak April."
      },
      "april|when": {
        "en": "She started **in April**.",
        "note": "This asks when, so use the past simple + in.",
        "id": "Dia mulai bulan April."
      },
      "years|long": {
        "en": "She's worked there **for three years**.",
        "note": "Three years is a length, so use for.",
        "id": "Dia sudah tiga tahun bekerja di sana."
      },
      "years|when": {
        "en": "She started **three years ago**.",
        "note": "This asks when, so use ago.",
        "id": "Dia mulai tiga tahun yang lalu."
      },
      "y2022|long": {
        "en": "She's worked there **since 2022**.",
        "note": "2022 is a start, so use since.",
        "id": "Dia sudah bekerja di sana sejak 2022."
      },
      "y2022|when": {
        "en": "She started **in 2022**.",
        "note": "This asks when, so use in + the year.",
        "id": "Dia mulai tahun 2022."
      },
      "school|long": {
        "en": "She's worked there **since she left school**.",
        "note": "Use since + a past event in the past simple.",
        "id": "Dia sudah bekerja di sana sejak lulus sekolah."
      },
      "school|when": {
        "en": "She started **when she left school**.",
        "note": "This asks when, so use the past simple.",
        "id": "Dia mulai bekerja waktu lulus sekolah."
      }
    }
  },
  "mistakes": [
    {
      "wrong": "I've been waiting since two hours.",
      "right": "I've been waiting **for** two hours.",
      "why": "*two hours* is a length, not a starting point, so use **for**.",
      "why_id": "Dua jam itu lamanya waktu, jadi pakai **for**, bukan *since*. Kata \"sejak\" dalam bahasa kita sering menjebak."
    },
    {
      "wrong": "I haven't seen him since a week.",
      "right": "I haven't seen him **for** a week.",
      "why": "*a week* is a length, so use **for**. With since, you need a start: *since last Monday*.",
      "why_id": "Seminggu itu lamanya, jadi pakai *for*. Kalau mau pakai *since*, sebut titik mulainya: *since last Monday*."
    },
    {
      "wrong": "When have you started this job?",
      "right": "When **did** you **start** this job?",
      "why": "*When* asks for a point in the past, so use the past simple.",
      "why_id": "*When* menanyakan kapan, jadi pakai past simple."
    },
    {
      "wrong": "She has lived here for all her life.",
      "right": "She has lived here **all her life**.",
      "why": "**all** already gives the whole period, so do not put for before it.",
      "why_id": "Sebelum **all**, misalnya *all day* atau *all my life*, tidak perlu *for*."
    },
    {
      "wrong": "I moved here since three years.",
      "right": "I moved here **three years ago**. / I**'ve lived** here **for** three years.",
      "why": "The past simple goes with **ago**. The present perfect goes with **for**.",
      "why_id": "Past simple pakai **ago**. Present perfect pakai *for* atau *since*."
    }
  ],
  "vocab": [
    {
      "word": "for",
      "meaning": "selama (lamanya waktu)",
      "example": "for ten minutes"
    },
    {
      "word": "since",
      "meaning": "sejak (titik mulai)",
      "example": "since Monday"
    },
    {
      "word": "ago",
      "meaning": "… yang lalu",
      "example": "I arrived two hours ago."
    },
    {
      "word": "ages",
      "meaning": "lama sekali",
      "example": "I haven't seen you for ages."
    },
    {
      "word": "lunchtime",
      "meaning": "waktu makan siang",
      "example": "I've been here since lunchtime."
    },
    {
      "word": "since then",
      "meaning": "sejak saat itu",
      "example": "We met in 2019 and have been friends since then."
    },
    {
      "word": "a few weeks",
      "meaning": "beberapa minggu",
      "example": "He's been away for a few weeks."
    },
    {
      "word": "move (house)",
      "meaning": "pindah rumah",
      "example": "It's been a year since we moved."
    }
  ],
  "listening": [
    {
      "task": "type",
      "say": "We've been here since nine o'clock.",
      "explain_id": "Artinya: \"Kami sudah di sini sejak jam sembilan.\" *Been* pendek sekali. Bunyi v di *We've* juga pelan."
    },
    {
      "task": "type",
      "say": "It's been ages since we met.",
      "explain_id": "Artinya: \"Sudah lama sekali sejak kita bertemu.\" *It's been* di sini kependekan dari *It has been*."
    },
    {
      "task": "mcq",
      "say": "I haven't eaten for six hours.",
      "q": "What do you hear?",
      "options": [
        "I haven't eaten since six hours.",
        "I haven't eaten for six hours.",
        "I didn't eat for six hours."
      ],
      "answer": 1,
      "explain_id": "*Six hours* adalah lamanya, jadi pasangannya *for*, bukan *since*. Di awal kalimat terdengar *haven't eaten*, bukan *didn't eat*."
    },
    {
      "task": "mcq",
      "say": "When did you arrive? — Twenty minutes ago.",
      "q": "What did the person ask?",
      "options": [
        "How long they have been here",
        "The time they arrived",
        "When they will leave"
      ],
      "answer": 1,
      "explain": "*When did …?* asks for a point in the past.",
      "explain_id": "*When did you arrive?* artinya \"Kapan kamu tiba?\" Jawabannya, *twenty minutes ago*, menunjuk satu titik waktu, bukan lamanya."
    },
    {
      "task": "mcq",
      "say": "They've been friends since primary school.",
      "q": "Are they friends now?",
      "options": [
        "Yes",
        "No, not any more",
        "We can't tell"
      ],
      "answer": 0,
      "explain": "*since* with the present perfect means from then until now.",
      "explain_id": "*They've been friends since primary school* artinya mereka berteman sejak SD dan masih sampai sekarang."
    }
  ],
  "practice": [
    {
      "type": "mcq",
      "q": "I've lived in Depok ___ 2018.",
      "options": [
        "for",
        "since",
        "ago",
        "from"
      ],
      "answer": 1,
      "explain": "2018 is a starting point, so use **since**.",
      "explain_id": "2018 itu titik mulai, jadi *since*."
    },
    {
      "type": "mcq",
      "q": "She's been on the phone ___ forty minutes.",
      "options": [
        "since",
        "for",
        "ago",
        "during"
      ],
      "answer": 1,
      "explain": "Forty minutes is a length, so use **for**.",
      "explain_id": "40 menit itu lamanya, jadi *for*."
    },
    {
      "type": "mcq",
      "q": "___ did you buy your car? — Last year.",
      "options": [
        "How long",
        "When",
        "Since when have",
        "How long ago have"
      ],
      "answer": 1,
      "explain": "*Last year* is a point, so ask **When** did you …?",
      "explain_id": "Jawabannya titik waktu, jadi pakai *When*."
    },
    {
      "type": "gap",
      "q": "We've known each other ___ we were children.",
      "answer": [
        "since"
      ],
      "explain": "*we were children* is a past event, so use **since**.",
      "explain_id": "Ini kejadian di masa lalu, jadi *since*."
    },
    {
      "type": "gap",
      "q": "Bayu hasn't phoned me ___ ages.",
      "answer": [
        "for"
      ],
      "explain": "*ages* is a length, so use **for**.",
      "explain_id": "*ages* itu lamanya, jadi *for*."
    },
    {
      "type": "gap",
      "q": "It's been raining ___ lunchtime.",
      "answer": [
        "since"
      ],
      "explain": "*lunchtime* is a starting point, so use **since**.",
      "explain_id": "*lunchtime* itu titik mulai, jadi *since*."
    },
    {
      "type": "gap",
      "q": "Lina started her course two months ___.",
      "answer": [
        "ago"
      ],
      "explain": "The past simple goes with **ago**.",
      "explain_id": "Past simple pakai *ago* (yang lalu)."
    },
    {
      "type": "gap",
      "q": "How long ___ (you / have) your cat? — Since March.",
      "answer": [
        "have you had"
      ],
      "explain": "This asks how long, and have means own. Use **have you had**.",
      "explain_id": "Bertanya sudah berapa lama, jadi *have you had*."
    },
    {
      "type": "order",
      "words": [
        "it's",
        "been",
        "a",
        "year",
        "since",
        "I",
        "saw",
        "her"
      ],
      "answer": [
        "It's been a year since I saw her."
      ],
      "explain": "The pattern is It's been + a length + since + the past simple.",
      "explain_id": "Polanya *It's been* + lamanya + *since* + past simple."
    },
    {
      "type": "order",
      "words": [
        "when",
        "did",
        "you",
        "start",
        "learning",
        "English"
      ],
      "answer": [
        "When did you start learning English?"
      ],
      "explain": "The order is When + **did** + subject + verb.",
      "explain_id": "Polanya *When* + *did* + subjek + kata kerja."
    },
    {
      "type": "fix",
      "q": "My parents have been married since thirty years.",
      "answer": [
        "My parents have been married for thirty years.",
        "My parents have been married thirty years."
      ],
      "explain": "*thirty years* is a length, so use **for**.",
      "explain_id": "30 tahun itu lamanya, jadi *for*."
    },
    {
      "type": "fix",
      "q": "I've been studying for all day.",
      "answer": [
        "I've been studying all day.",
        "I have been studying all day."
      ],
      "explain": "Do not put for before **all day**.",
      "explain_id": "Sebelum *all day* tidak pakai *for*."
    },
    {
      "type": "mcq",
      "q": "*How long is it since you last went to the cinema?* Choose the best answer.",
      "options": [
        "Since three months.",
        "About three months.",
        "Three months ago I have been.",
        "For last month."
      ],
      "answer": 1,
      "explain": "The question asks for a length, so answer *about three months* or *it's three months*.",
      "explain_id": "Yang ditanya lamanya, jadi jawab *about three months*."
    }
  ],
  "test": [
    {
      "type": "mcq",
      "q": "Dani has been in the gym ___ six o'clock.",
      "options": [
        "for",
        "since",
        "ago",
        "at"
      ],
      "answer": 1,
      "explain": "Six o'clock is a start, so use **since**.",
      "explain_id": "*Six o'clock* adalah titik mulai, sama seperti \"sejak jam enam\". Titik mulai berpasangan dengan **since**, sedangkan *for* untuk lamanya."
    },
    {
      "type": "mcq",
      "q": "I haven't had a day off ___ three weeks.",
      "options": [
        "since",
        "for",
        "ago",
        "before"
      ],
      "answer": 1,
      "explain": "Three weeks is a length, so use **for**.",
      "explain_id": "*Three weeks* menunjukkan lamanya, \"selama tiga minggu\", jadi pakai **for**. *Since* butuh titik mulai, misalnya *since Monday*."
    },
    {
      "type": "mcq",
      "q": "___ have you been a teacher? — For ten years.",
      "options": [
        "When",
        "How long",
        "What time",
        "How often"
      ],
      "answer": 1,
      "explain": "The answer is a length, so ask **How long**.",
      "explain_id": "Jawabannya *For ten years*, yaitu lamanya waktu. Jadi yang ditanya \"sudah berapa lama\", **How long**. *When* menanyakan kapan."
    },
    {
      "type": "gap",
      "q": "Rina has felt much better ___ she started yoga.",
      "answer": [
        "since"
      ],
      "explain": "Use since + a past event.",
      "explain_id": "*She started yoga* adalah kejadian yang menjadi titik mulai. \"Sejak dia mulai yoga\" memakai **since**."
    },
    {
      "type": "gap",
      "q": "When ___ (they / move) to Bandung?",
      "answer": [
        "did they move"
      ],
      "explain": "This asks when, so use the past simple: **did they move**.",
      "explain_id": "*When* menanyakan waktu di masa lalu, jadi pakai past simple. Dalam pertanyaan, *did* yang berubah dan kata kerjanya tetap: **did they move**."
    },
    {
      "type": "gap",
      "q": "It's five years ___ my grandfather died.",
      "answer": [
        "since"
      ],
      "explain": "The pattern is It's + a length + **since** + the past simple.",
      "explain_id": "Kalimat ini artinya \"Sudah lima tahun sejak kakekku meninggal.\" Kejadian meninggalnya adalah titik mulai, jadi pakai **since**."
    },
    {
      "type": "order",
      "words": [
        "haven't",
        "we",
        "spoken",
        "since",
        "the",
        "party"
      ],
      "answer": [
        "We haven't spoken since the party.",
        "Since the party we haven't spoken.",
        "Haven't we spoken since the party?"
      ],
      "explain": "The order is haven't + the past participle + since + a starting point.",
      "explain_id": "*The party* adalah titik mulai, jadi letaknya setelah *since* di akhir kalimat. *Haven't spoken* datang tepat setelah *We*."
    },
    {
      "type": "fix",
      "q": "The shop has opened two years ago.",
      "answer": [
        "The shop opened two years ago."
      ],
      "explain": "*ago* goes with the past simple: **opened**.",
      "explain_id": "*Ago* menunjuk waktu yang sudah lewat, jadi pakai V2 **opened** tanpa *has*. \"Sudah buka dua tahun lalu\" jangan diterjemahkan dengan *has*."
    },
    {
      "type": "listen",
      "task": "mcq",
      "say": "I've been learning the piano for four years.",
      "q": "When did the speaker start?",
      "options": [
        "Four years ago",
        "In four years",
        "Last week"
      ],
      "answer": 0,
      "explain": "*for four years* up to now means it started four years ago.",
      "explain_id": "*I've been learning the piano for four years* artinya dia sudah empat tahun belajar piano. Hitung mundur dari sekarang, berarti mulainya empat tahun lalu."
    },
    {
      "type": "listen",
      "task": "type",
      "say": "How long have you lived here?",
      "explain": "This asks about the time up to now, so use the present perfect.",
      "explain_id": "Artinya: \"Sudah berapa lama kamu tinggal di sini?\" Akhiran -d di *lived* hampir tidak terdengar sebelum *here*."
    }
  ],
  "summary": {
    "en": [
      "Use **for** + a length, like *for two hours*. Use **since** + a start, like *since Monday* or *since I got up*.",
      "Do not put for before all: *all day*, *all my life*.",
      "**When …?** takes the past simple. **How long …?** takes the present perfect.",
      "**ago** goes with the past simple: *I arrived an hour ago.*",
      "For a long gap, use It's (been) + a length + **since** + the past simple."
    ],
    "id": [
      "**for** artinya selama, untuk lamanya. **since** artinya sejak, untuk titik mulai.",
      "*Since two hours* itu salah. Yang benar **for two hours**.",
      "**When** (kapan) pakai past simple. *How long* (sudah berapa lama) pakai present perfect.",
      "**ago** (yang lalu) pakai past simple: *two days ago*.",
      "\"Sudah setahun sejak …\" jadi **It's been a year since** + past simple."
    ]
  }
});
