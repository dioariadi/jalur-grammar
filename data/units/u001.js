registerUnit({
  "id": "u001",
  "hook": "Your friend calls you. You say: *I can't talk now. I'm **cooking**.* The cooking started before the call, and it is not finished yet.",
  "hook_id": "Temanmu menelepon. Kamu bilang: *I can't talk now. I'm cooking.* (Aku nggak bisa ngobrol sekarang, aku lagi masak.) Masaknya sudah mulai sebelum telepon berbunyi, dan sekarang belum selesai.",
  "explain": [
    {
      "heading": "The form: am, is or are and the -ing form",
      "en": "Use am, is or are, then a verb with **-ing**. In speaking, we usually use the short forms: I'm, she's, we're.",
      "form": "I **am** / he, she, it **is** / we, you, they **are** + verb-**ing**",
      "visual": {
        "type": "table",
        "headers": [
          "",
          "Positive",
          "Negative",
          "Question"
        ],
        "rows": [
          [
            "I",
            "I'm working",
            "I'm not working",
            "Am I working?"
          ],
          [
            "he / she / it",
            "she's working",
            "she isn't working",
            "Is she working?"
          ],
          [
            "we / you / they",
            "they're working",
            "they aren't working",
            "Are they working?"
          ]
        ]
      },
      "examples": [
        {
          "en": "I'm reading an email.",
          "note": "I'm is the short form of I am."
        },
        {
          "en": "She isn't sleeping. She's watching TV.",
          "note": "Isn't is the short form of is not."
        },
        {
          "en": "Are you listening to me?"
        }
      ],
      "id": "Polanya **am/is/are + kata kerja-ing**, mirip kata *sedang* di bahasa Indonesia. Bedanya, kita tidak harus bilang *sedang*, tapi bahasa Inggris tidak bisa melewatkan am, is atau are dan -ing. Jadi *Aku masak sekarang* bahasa Inggrisnya **I'm cooking now**, bukan *I cook now*."
    },
    {
      "heading": "Meaning: in the middle of an action",
      "en": "The action **started**, and it is **not finished**. You are in the middle of it. It is happening at the time of speaking.",
      "visual": {
        "type": "timeline",
        "marks": [
          {
            "kind": "span",
            "from": -1.2,
            "to": 0,
            "open": true,
            "label": "I'm cooking"
          }
        ],
        "caption": "The action began before now and continues after now.",
        "caption_id": "Kegiatannya mulai sebelum sekarang dan masih berlanjut setelah sekarang."
      },
      "examples": [
        {
          "en": "Please be quiet. The baby's sleeping."
        },
        {
          "en": "Look! It's raining again."
        },
        {
          "en": "Where's Dani? He's having a shower."
        }
      ],
      "id": "Kegiatannya sudah **mulai** dan **belum selesai**. Kamu sedang ada di tengah-tengahnya."
    },
    {
      "heading": "Not always at this second",
      "en": "The action can be in progress around now, even if you are not doing it this second. *I'm reading a great book* can be true while you eat lunch. You are still in the middle of the book.",
      "visual": {
        "type": "timeline",
        "marks": [
          {
            "kind": "span",
            "from": -2,
            "to": 0,
            "open": true,
            "label": "reading the book (this month)"
          },
          {
            "kind": "point",
            "at": 0,
            "label": "eating lunch now"
          }
        ],
        "caption": "You are in the middle of the book, even while you do something else.",
        "caption_id": "Membaca buku masih berlangsung, walaupun saat ini kamu sedang makan siang."
      },
      "examples": [
        {
          "en": "Kevin is studying for his exams this week."
        },
        {
          "en": "I'm learning to drive at the moment."
        },
        {
          "en": "They're building a new hospital in our town."
        }
      ],
      "id": "Kegiatannya tidak harus terjadi detik ini. Asal masih **berlangsung** di periode sekarang, bentuk ini tetap dipakai. Contohnya, *I'm learning to drive* (aku sedang belajar nyetir) tetap benar walaupun saat ini kamu sedang duduk di kantor."
    },
    {
      "heading": "Changing situations: getting, becoming, improving",
      "en": "Use the present continuous for things that are **changing now**: getting, becoming, rising, improving, falling.",
      "form": "is / are + **getting / becoming / rising / improving**",
      "examples": [
        {
          "en": "Your English is getting better."
        },
        {
          "en": "Food prices are rising every month."
        },
        {
          "en": "The city is becoming more crowded."
        }
      ],
      "id": "Bentuk ini juga dipakai untuk perubahan yang sedang terjadi, seperti makin baik, makin mahal atau makin ramai. *Your English is getting better* artinya bahasa Inggrismu makin bagus."
    }
  ],
  "when": {
    "uses": [
      {
        "en": "When something is happening now, at the time of speaking.",
        "example": "I'm talking on the phone.",
        "id": "Kalau sesuatu sedang terjadi sekarang."
      },
      {
        "en": "When something is in progress around now (today, this week, this year), and it is not finished.",
        "example": "She's working from home this week.",
        "id": "Kalau sesuatu sedang berlangsung di periode sekarang (hari ini, minggu ini), walaupun tidak tepat di detik ini."
      },
      {
        "en": "When a situation is changing.",
        "example": "The weather is getting hotter.",
        "id": "Kalau keadaan sedang berubah."
      }
    ],
    "signals": [
      "now",
      "right now",
      "at the moment",
      "today",
      "this week",
      "this year",
      "Look!",
      "Listen!",
      "currently"
    ],
    "pairs": [
      {
        "a": "I'm drinking coffee.",
        "b": "I drink coffee every morning.",
        "diff": "The first sentence is about something happening **now**. The second is about a **habit**, so it uses the present simple (unit 2).",
        "diff_id": "Kalimat pertama berarti dia sedang minum sekarang. Kalimat kedua berarti kebiasaannya setiap pagi."
      },
      {
        "a": "He's living with his cousin this month.",
        "b": "He lives in Bandung.",
        "diff": "The first sentence is **temporary**, for a short time. The second is **permanent**: it is his normal home.",
        "diff_id": "Kalimat pertama cuma sementara. Kalimat kedua menunjukkan tempat tinggalnya yang tetap."
      }
    ]
  },
  "sim": {
    "title": "Simulation: what is Rina doing?",
    "intro": "Pick who and when. Watch the sentence change.",
    "controls": [
      {
        "name": "who",
        "label": "Who?",
        "options": [
          {
            "value": "rina",
            "label": "Rina"
          },
          {
            "value": "i",
            "label": "I"
          },
          {
            "value": "they",
            "label": "My parents"
          }
        ]
      },
      {
        "name": "when",
        "label": "When?",
        "options": [
          {
            "value": "now",
            "label": "Right now"
          },
          {
            "value": "habit",
            "label": "Every day"
          }
        ]
      }
    ],
    "results": {
      "rina|now": {
        "en": "Rina **is studying** in her room.",
        "note": "It is happening now, so use is and the -ing form.",
        "id": "Rina sedang belajar di kamarnya."
      },
      "rina|habit": {
        "en": "Rina **studies** every evening.",
        "note": "It is a habit, so use the present simple (unit 2), not -ing.",
        "id": "Rina belajar setiap sore (kebiasaan)."
      },
      "i|now": {
        "en": "I**'m studying** in my room.",
        "note": "It is happening now, so use am and the -ing form.",
        "id": "Aku sedang belajar di kamar."
      },
      "i|habit": {
        "en": "I **study** every evening.",
        "note": "It is a habit, so use the present simple.",
        "id": "Aku belajar setiap sore."
      },
      "they|now": {
        "en": "My parents **are watching** the news.",
        "note": "It is happening now, so use are and the -ing form.",
        "id": "Orang tuaku sedang menonton berita."
      },
      "they|habit": {
        "en": "My parents **watch** the news every night.",
        "note": "It is a habit, so use the present simple.",
        "id": "Orang tuaku menonton berita setiap malam."
      }
    }
  },
  "mistakes": [
    {
      "wrong": "I cooking now.",
      "right": "I**'m** cooking now.",
      "why": "The -ing form cannot be the verb alone. It needs **am, is or are** before it.",
      "why_id": "Jangan lupa **am/is/are**. Di bahasa Indonesia *aku masak* sudah cukup, tapi bahasa Inggris butuh *am*."
    },
    {
      "wrong": "She is work at the moment.",
      "right": "She is work**ing** at the moment.",
      "why": "After am, is or are, the verb needs **-ing**.",
      "why_id": "Setelah *is*, kata kerjanya harus pakai **-ing**."
    },
    {
      "wrong": "Look! The bus come.",
      "right": "Look! The bus **is coming**.",
      "why": "*Look!* shows that it is happening now, so use the present continuous.",
      "why_id": "*Look!* tandanya sedang terjadi sekarang, jadi pakai *is* dan -ing."
    },
    {
      "wrong": "Is raining.",
      "right": "**It**'s raining.",
      "why": "An English sentence needs a subject. For weather, we use **it**.",
      "why_id": "Kalimat bahasa Inggris harus punya subjek. Untuk cuaca, subjeknya **it**."
    }
  ],
  "vocab": [
    {
      "word": "at the moment",
      "meaning": "saat ini",
      "example": "I'm busy at the moment."
    },
    {
      "word": "right now",
      "meaning": "sekarang juga",
      "example": "She's driving right now."
    },
    {
      "word": "get better",
      "meaning": "menjadi lebih baik",
      "example": "My cough is getting better."
    },
    {
      "word": "rise",
      "meaning": "naik (harga, angka)",
      "example": "Prices are rising."
    },
    {
      "word": "wait for",
      "meaning": "menunggu",
      "example": "We're waiting for the bus."
    },
    {
      "word": "look for",
      "meaning": "mencari",
      "example": "I'm looking for my keys."
    },
    {
      "word": "have a shower",
      "meaning": "mandi (pakai shower)",
      "example": "He's having a shower."
    },
    {
      "word": "work from home",
      "meaning": "bekerja dari rumah",
      "example": "I'm working from home today."
    }
  ],
  "listening": [
    {
      "task": "type",
      "say": "I'm waiting for the bus.",
      "explain_id": "Artinya: \"Aku sedang menunggu bus.\" *I'm* terdengar pendek sekali. *For* juga diucapkan lemah, hampir seperti \"fe\"."
    },
    {
      "task": "type",
      "say": "They aren't watching TV.",
      "explain_id": "Artinya: \"Mereka sedang tidak menonton TV.\" Dengarkan *aren't* sebelum *watching*. Bunyi -t di akhirnya sering lemah."
    },
    {
      "task": "mcq",
      "say": "Is your sister working today?",
      "q": "What do you hear?",
      "options": [
        "Is your sister working today?",
        "Does your sister work today?",
        "Is your sister walking today?"
      ],
      "answer": 0,
      "explain_id": "Audio dimulai dengan *Is*, lalu ada *working*, artinya sedang bekerja. *Walking* artinya berjalan, dan vokalnya terdengar beda."
    },
    {
      "task": "mcq",
      "say": "Shh! The baby's sleeping.",
      "q": "Why should you be quiet?",
      "options": [
        "The baby sleeps every day.",
        "The baby is sleeping now.",
        "The baby wants to sleep."
      ],
      "answer": 1,
      "explain": "*The baby's sleeping* means the baby is sleeping now.",
      "explain_id": "*The baby's sleeping* artinya bayinya sedang tidur. Bunyi -s di *baby's* itu singkatan dari *is*. *Shh!* juga tanda kejadiannya sekarang."
    }
  ],
  "practice": [
    {
      "type": "mcq",
      "q": "Listen! Somebody ___ at the door.",
      "options": [
        "knocks",
        "is knocking",
        "knocking"
      ],
      "answer": 1,
      "explain": "*Listen!* means it is happening now, so use **is knocking**.",
      "explain_id": "*Listen!* tandanya sedang terjadi sekarang, jadi pakai **is knocking**."
    },
    {
      "type": "mcq",
      "q": "We ___ for a taxi. It's late.",
      "options": [
        "are waiting",
        "is waiting",
        "waiting"
      ],
      "answer": 0,
      "explain": "*We* goes with **are**.",
      "explain_id": "Subjek *we* pakai **are**."
    },
    {
      "type": "gap",
      "q": "Please be quiet. I ___ (study).",
      "answer": [
        "'m studying",
        "am studying",
        "I'm studying",
        "I am studying"
      ],
      "explain": "I takes **am**, then studying. The short form is I'm studying.",
      "explain_id": "*I* pakai am. Bentuk pendeknya *I'm*."
    },
    {
      "type": "gap",
      "q": "Where is Bayu? He ___ (have) lunch.",
      "answer": [
        "'s having",
        "is having",
        "He's having",
        "He is having"
      ],
      "explain": "*have lunch* means eat lunch, so the continuous is fine here: **is having**.",
      "explain_id": "*Have lunch* artinya makan siang, jadi di sini boleh pakai -ing."
    },
    {
      "type": "gap",
      "q": "Look! It ___ (snow).",
      "answer": [
        "'s snowing",
        "is snowing",
        "It's snowing",
        "It is snowing"
      ],
      "explain": "The weather is happening now, so use **is snowing**.",
      "explain_id": "*Look!* tandanya kejadiannya sedang kamu lihat. \"Sedang\" di sini jadi *is* ditambah -ing: **is snowing**, atau disingkat *It's snowing*."
    },
    {
      "type": "gap",
      "q": "Turn off the TV. You ___ (not / watch) it.",
      "answer": [
        "aren't watching",
        "are not watching",
        "'re not watching",
        "You aren't watching",
        "You're not watching",
        "You are not watching"
      ],
      "explain": "The negative is **aren't** and the -ing form.",
      "explain_id": "Bentuk negatifnya *aren't* (are not), lalu kata kerja -ing."
    },
    {
      "type": "order",
      "words": [
        "are",
        "you",
        "what",
        "doing"
      ],
      "answer": [
        "What are you doing?"
      ],
      "explain": "The question order is question word, **are**, subject, then the -ing form.",
      "explain_id": "Urutan pertanyaannya kata tanya, *are*, subjek, lalu kata kerja -ing."
    },
    {
      "type": "order",
      "words": [
        "is",
        "getting",
        "the",
        "weather",
        "colder"
      ],
      "answer": [
        "The weather is getting colder.",
        "Is the weather getting colder?"
      ],
      "explain": "This is a change in progress, so use **is getting**.",
      "explain_id": "Cuacanya sedang berubah, \"makin dingin\". Untuk perubahan yang sedang berjalan, pakai **is getting**, lalu *colder*."
    },
    {
      "type": "fix",
      "q": "My brother play football right now.",
      "answer": [
        "My brother is playing football right now.",
        "My brother's playing football right now."
      ],
      "explain": "*right now* means at this moment, so use **is playing**.",
      "explain_id": "*Right now* artinya sekarang juga, jadi mainnya sedang berlangsung. Pakai **is playing**. Kata *play* saja belum menunjukkan arti \"sedang\"."
    },
    {
      "type": "fix",
      "q": "They is building a new bridge.",
      "answer": [
        "They are building a new bridge.",
        "They're building a new bridge."
      ],
      "explain": "*They* goes with **are**, not is.",
      "explain_id": "*They* berpasangan dengan **are**. *Is* hanya untuk *he*, *she* dan *it*. Bagian *building* sudah benar."
    },
    {
      "type": "mcq",
      "q": "Which sentence is about a **temporary** situation?",
      "options": [
        "Ana lives in Jakarta.",
        "Ana is living with her aunt this month.",
        "Ana likes Jakarta."
      ],
      "answer": 1,
      "explain": "*this month* shows that it is temporary, so use the present continuous.",
      "explain_id": "*This month* menunjukkan keadaannya cuma sementara."
    }
  ],
  "test": [
    {
      "type": "mcq",
      "q": "Be careful! A car ___.",
      "options": [
        "comes",
        "is coming",
        "coming",
        "are coming"
      ],
      "answer": 1,
      "explain": "It is happening now, and *a car* is one thing, so use **is coming**.",
      "explain_id": "*Be careful!* itu peringatan, jadi mobilnya sedang mendekat sekarang. Mobilnya satu, jadi **is coming**. *Comes* dipakai untuk kebiasaan atau jadwal."
    },
    {
      "type": "mcq",
      "q": "I ___ my homework at the moment.",
      "options": [
        "do",
        "am doing",
        "is doing",
        "doing"
      ],
      "answer": 1,
      "explain": "*at the moment* and the subject I give **am doing**.",
      "explain_id": "*At the moment* artinya saat ini, jadi pakai bentuk -ing. Pasangan *I* adalah *am*, jadi **am doing**."
    },
    {
      "type": "gap",
      "q": "The children ___ (play) in the garden now.",
      "answer": [
        "are playing",
        "'re playing",
        "The children are playing"
      ],
      "explain": "The subject is plural, so use **are playing**.",
      "explain_id": "*Now* menunjukkan sedang terjadi. *Children* artinya anak-anak, sudah jamak walaupun tanpa -s, jadi pakai **are playing**."
    },
    {
      "type": "gap",
      "q": "Sorry, I can't help you. I ___ (work).",
      "answer": [
        "'m working",
        "am working",
        "I'm working",
        "I am working"
      ],
      "explain": "The answer is **am working** (I'm working).",
      "explain_id": "Aku tidak bisa bantu karena sedang kerja sekarang. Untuk *I*, \"sedang bekerja\" jadi **am working**, disingkat *I'm working*."
    },
    {
      "type": "gap",
      "q": "Prices ___ (rise) very fast this year.",
      "answer": [
        "are rising",
        "'re rising",
        "Prices are rising"
      ],
      "explain": "This is a change in progress, so use **are rising**.",
      "explain_id": "Harga-harga terus naik sepanjang tahun ini, dan perubahannya masih berjalan. *Prices* jamak, jadi **are rising**."
    },
    {
      "type": "gap",
      "q": "She ___ (not / sleep). She's reading.",
      "answer": [
        "isn't sleeping",
        "is not sleeping",
        "'s not sleeping",
        "She isn't sleeping",
        "She's not sleeping",
        "She is not sleeping"
      ],
      "explain": "The negative is **isn't sleeping**.",
      "explain_id": "Kalimat berikutnya bilang dia sedang membaca, jadi dia sedang tidak tidur. Taruh *not* sesudah *is*: **isn't sleeping**."
    },
    {
      "type": "order",
      "words": [
        "is",
        "why",
        "crying",
        "she"
      ],
      "answer": [
        "Why is she crying?"
      ],
      "explain": "The order is question word, **is**, she, then crying.",
      "explain_id": "Kata tanya *Why* paling depan, lalu **is** maju ke depan *she*. Kata kerja -ing menyusul di akhir."
    },
    {
      "type": "fix",
      "q": "Listen! Somebody sing outside.",
      "answer": [
        "Listen! Somebody is singing outside.",
        "Listen! Somebody's singing outside.",
        "Somebody is singing outside."
      ],
      "explain": "*Listen!* means it is happening now, so use **is singing**.",
      "explain_id": "*Listen!* menunjukkan nyanyiannya terdengar sekarang. *Somebody* dihitung satu orang, jadi pakai **is singing**."
    },
    {
      "type": "listen",
      "task": "type",
      "say": "We're looking for a cheap hotel.",
      "explain": "*We're looking for* means we are looking for.",
      "explain_id": "Artinya: \"Kami sedang mencari hotel murah.\" *We're* terdengar pendek dan gampang terlewat. *Looking for* artinya mencari."
    },
    {
      "type": "mcq",
      "q": "Which sentence is correct?",
      "options": [
        "I learning English this year.",
        "I'm learning English this year.",
        "I am learn English this year.",
        "I'm learn English this year."
      ],
      "answer": 1,
      "explain": "Use am and the **-ing** form: I'm learning.",
      "explain_id": "\"Aku sedang belajar\" butuh dua bagian: *am* dan kata kerja -ing. *I learning* kurang *am*, sedangkan *I'm learn* kurang -ing."
    }
  ],
  "summary": {
    "en": [
      "The form is **am, is or are and the -ing form**: I'm working, she isn't working, are you working?",
      "Use it for an action **in progress now**: it started and it is not finished.",
      "Use it also for something in progress around now (this week, this year) and for **temporary** situations.",
      "Use it for **changes**: getting better, becoming, rising.",
      "Words that show it: now, at the moment, Look!, Listen!, today, this week."
    ],
    "id": [
      "Polanya **am/is/are + kata kerja-ing**.",
      "Dipakai untuk kegiatan yang **sedang** terjadi: sudah mulai, tapi belum selesai.",
      "Juga untuk kegiatan di periode sekarang dan keadaan yang **sementara**.",
      "Juga untuk perubahan, misalnya makin baik atau makin mahal.",
      "Jangan lupa am, is atau are. *I cooking* salah, yang benar *I'm cooking*."
    ]
  }
});
