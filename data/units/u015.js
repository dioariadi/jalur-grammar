registerUnit({
  "id": "u015",
  "hook": "You arrive at Rina's party at ten. You look for Dani, but he is not there. He left at nine. Later you tell a friend: *When I arrived, Dani had already left.* There are two past events, and *had left* shows which one came **first**.",
  "hook_id": "Kamu datang ke pesta Rina jam sepuluh. Kamu mencari Dani, tapi dia tidak ada. Ternyata dia sudah pulang jam sembilan. Besoknya kamu bercerita: *When I arrived, Dani had already left* (waktu aku datang, Dani sudah pulang). Ada dua kejadian di masa lalu, dan *had left* menunjukkan mana yang terjadi lebih dulu.",
  "explain": [
    {
      "heading": "Form and meaning: the past before the past",
      "en": "The past perfect is **had + the past participle (V3)**. It is the same for every subject. You use it when you already talk about the past. It takes you further back, to an earlier event.",
      "form": "I / you / he / she / we / they **had** (= 'd) + past participle · negative: **hadn't** + past participle",
      "visual": {
        "type": "timeline",
        "marks": [
          {
            "kind": "point",
            "at": -2.2,
            "label": "9:00 Dani left (had left)"
          },
          {
            "kind": "point",
            "at": -1,
            "label": "10:00 I arrived"
          },
          {
            "kind": "point",
            "at": 0,
            "label": "now (telling the story)"
          }
        ],
        "caption": "The story is at 10:00, and *had left* goes back to 9:00.",
        "caption_id": "Ceritanya ada di jam 10:00, lalu *had left* mundur ke jam 9:00."
      },
      "examples": [
        {
          "en": "When we got to the station, the train had gone.",
          "note": "the train went first"
        },
        {
          "en": "Rina wasn't hungry. She'd eaten before she came.",
          "note": "She'd is short for She had"
        },
        {
          "en": "I didn't know the way because I hadn't been there before."
        }
      ],
      "id": "Dalam bahasa Indonesia kamu cukup bilang \"sudah\": waktu aku datang, Dani sudah pulang. Bahasa Inggris memakai **had + V3** untuk kejadian yang terjadi lebih dulu dari kejadian lampau lain. Bentuknya sama untuk semua subjek: *I had, she had, they had*."
    },
    {
      "heading": "Present perfect or past perfect?",
      "en": "The present perfect (**have done**) looks back from now. The past perfect (**had done**) looks back from a moment in the past.",
      "visual": {
        "type": "compare",
        "left": {
          "title": "have done (from now)",
          "items": [
            "I've seen this film, so I don't want to watch it.",
            "The shop has closed. It's dark inside.",
            "Bayu isn't here. He's gone home."
          ]
        },
        "right": {
          "title": "had done (from a past moment)",
          "items": [
            "I'd seen the film, so I didn't want to watch it.",
            "The shop had closed when we got there.",
            "Bayu wasn't there. He'd gone home."
          ]
        },
        "caption": "If you move the reference point from now to the past, *have* becomes *had*."
      },
      "examples": [
        {
          "en": "I'm not hungry. I've just had lunch.",
          "note": "you look back from now"
        },
        {
          "en": "I wasn't hungry. I'd just had lunch.",
          "note": "you look back from a past moment"
        },
        {
          "en": "Lina was nervous. She had never flown before."
        }
      ],
      "id": "Present perfect melihat ke belakang dari sekarang. Past perfect melihat ke belakang dari suatu saat di masa lalu. Jadi kalau ceritanya pindah ke masa lalu, *have* atau *has* berubah jadi **had**. *I'm not hungry. I've eaten.* jadi *I wasn't hungry. I'd eaten.*"
    },
    {
      "heading": "Past simple or past perfect?",
      "en": "If the events happen in order, the past simple is enough: *I arrived, and then Dani left*. Use the past perfect only for an event **before** the moment you talk about. The choice changes the meaning.",
      "visual": {
        "type": "table",
        "headers": [
          "Sentence",
          "What happened first?"
        ],
        "rows": [
          [
            "When I arrived, Dani **left**.",
            "I arrived → then Dani left (maybe he didn't want to see me)."
          ],
          [
            "When I arrived, Dani **had left**.",
            "Dani left → then I arrived. I didn't see him."
          ],
          [
            "When the teacher came in, the students **stood up**.",
            "The teacher came in → then they stood up."
          ],
          [
            "When the teacher came in, the students **had** already **started**.",
            "They started → then the teacher came in."
          ]
        ]
      },
      "examples": [
        {
          "en": "I called Bayu, but he had already gone to bed.",
          "note": "he went to bed before my call"
        },
        {
          "en": "We were late. The meeting had started ten minutes before."
        },
        {
          "en": "She opened the box and took out the cake.",
          "note": "the events are in order, so past simple"
        }
      ],
      "id": "Kalau kejadiannya berurutan seperti dalam cerita, cukup pakai **past simple**. Pakai *had* + V3 hanya untuk kejadian yang terjadi sebelum titik cerita. *When I arrived, Dani left* artinya aku datang, lalu Dani pergi. *When I arrived, Dani had left* artinya Dani sudah pergi sebelum aku datang."
    }
  ],
  "when": {
    "uses": [
      {
        "en": "When you tell a past story and go back to an earlier event.",
        "example": "I got to the office and saw that someone had opened my drawer.",
        "id": "Kalau kamu bercerita tentang masa lalu, lalu mundur ke kejadian yang lebih awal."
      },
      {
        "en": "When you explain a past situation with something that happened before it.",
        "example": "He was tired because he hadn't slept well.",
        "id": "Kalau kamu menjelaskan keadaan di masa lalu dengan kejadian sebelumnya."
      },
      {
        "en": "When a past story has *already, before, by the time* or *never … before*.",
        "example": "By the time we arrived, the food had gone.",
        "id": "Kalau cerita lampau memakai *already, before, by the time* atau *never … before*."
      },
      {
        "en": "When you talk about experience up to a past moment.",
        "example": "It was the first time I had seen snow.",
        "id": "Kalau kamu bicara soal pengalaman sampai suatu saat di masa lalu, misalnya \"itu pertama kalinya aku …\"."
      }
    ],
    "signals": [
      "already",
      "before",
      "by the time",
      "when",
      "after",
      "never … before",
      "just",
      "It was the first time"
    ],
    "pairs": [
      {
        "a": "When I got home, my mum cooked dinner.",
        "b": "When I got home, my mum had cooked dinner.",
        "diff": "In the first sentence, I got home and then she cooked. In the second, dinner was already ready when I got home.",
        "diff_id": "Di kalimat pertama, aku pulang, lalu ibu masak. Di kalimat kedua, makanannya sudah siap waktu aku pulang."
      },
      {
        "a": "I've lost my wallet.",
        "b": "I had lost my wallet.",
        "diff": "The first sentence looks from now: I do not have it now. The second looks from a past moment: I did not have it then.",
        "diff_id": "Kalimat pertama dilihat dari sekarang. Kalimat kedua dilihat dari suatu saat di masa lalu."
      },
      {
        "a": "The film started at 7. We arrived at 7:30.",
        "b": "When we arrived, the film had started.",
        "diff": "The first sentence has two events with clock times in order, so the past simple is fine. The second has one story moment and goes back from it, so it needs the past perfect.",
        "diff_id": "Kalimat pertama punya dua kejadian berurutan dengan jam yang jelas, jadi past simple sudah cukup. Kalimat kedua punya satu titik cerita dan mundur ke sebelumnya, jadi pakai past perfect."
      }
    ]
  },
  "sim": {
    "title": "Simulation: what happened first?",
    "intro": "You arrive somewhere. Pick what happened and when. See when you need the past simple and when you need the past perfect.",
    "controls": [
      {
        "name": "ev",
        "label": "Event",
        "options": [
          {
            "value": "dani",
            "label": "Dani / leave the party"
          },
          {
            "value": "film",
            "label": "the film / start"
          },
          {
            "value": "train",
            "label": "the train / go"
          }
        ]
      },
      {
        "name": "order",
        "label": "When?",
        "options": [
          {
            "value": "before",
            "label": "Before I arrived"
          },
          {
            "value": "right",
            "label": "Right after I arrived"
          },
          {
            "value": "later",
            "label": "Much later"
          }
        ]
      }
    ],
    "results": {
      "dani|before": {
        "en": "When I arrived, Dani **had** already **left**.",
        "note": "This event came earlier, so use *had* and the past participle.",
        "id": "Waktu aku datang, Dani sudah pulang."
      },
      "dani|right": {
        "en": "When I arrived, Dani **left**.",
        "note": "I arrived and then he left, so use the past simple.",
        "id": "Waktu aku datang, Dani (langsung) pergi."
      },
      "dani|later": {
        "en": "I arrived at ten, and Dani **left** at midnight.",
        "note": "The events are in order, so use the past simple.",
        "id": "Aku datang jam sepuluh, dan Dani pulang tengah malam."
      },
      "film|before": {
        "en": "When we got to the cinema, the film **had** already **started**.",
        "note": "The film started earlier, so use *had started*.",
        "id": "Waktu kami sampai di bioskop, filmnya sudah mulai."
      },
      "film|right": {
        "en": "When we sat down, the film **started**.",
        "note": "We sat down and then it started, so use the past simple.",
        "id": "Begitu kami duduk, filmnya mulai."
      },
      "film|later": {
        "en": "We arrived early. The film **started** twenty minutes later.",
        "note": "The events are in order, so use the past simple.",
        "id": "Kami datang lebih awal. Filmnya mulai dua puluh menit kemudian."
      },
      "train|before": {
        "en": "When I reached the platform, the train **had gone**.",
        "note": "The train went earlier, so use *had gone*.",
        "id": "Waktu aku sampai di peron, keretanya sudah berangkat."
      },
      "train|right": {
        "en": "When I reached the platform, the train **left**. I just missed it!",
        "note": "I arrived and then it left, so use the past simple.",
        "id": "Begitu aku sampai di peron, keretanya berangkat. Aku pas ketinggalan!"
      },
      "train|later": {
        "en": "I reached the platform at 8:00, and the train **left** at 8:20.",
        "note": "The events are in order, so use the past simple.",
        "id": "Aku sampai di peron jam 8:00, dan keretanya berangkat jam 8:20."
      }
    }
  },
  "mistakes": [
    {
      "wrong": "When I got home, the cat already ate its food.",
      "right": "When I got home, the cat **had** already **eaten** its food.",
      "why": "The cat ate **before** I got home, so the eating needs the past perfect.",
      "why_id": "Kucingnya makan sebelum aku pulang, jadi pakai **had eaten**."
    },
    {
      "wrong": "When I arrived, Bayu already left.",
      "right": "When I arrived, Bayu **had** already **left**.",
      "why": "The reader needs to see which event came first. Mark the earlier event with *had* and the past participle.",
      "why_id": "Pembaca perlu tahu mana yang terjadi duluan. Jadi kejadian yang lebih dulu ditandai dengan *had* + V3."
    },
    {
      "wrong": "When we got there, the concert started, so we missed the first song.",
      "right": "When we got there, the concert **had started**, so we missed the first song.",
      "why": "The concert started before we got there, so use **had started**.",
      "why_id": "Konsernya mulai sebelum kami datang, jadi pakai **had started**."
    },
    {
      "wrong": "I had seen her yesterday.",
      "right": "I **saw** her yesterday.",
      "why": "There is only one past event and no earlier moment to go back from. So the past simple is enough.",
      "why_id": "Kejadian lampaunya cuma satu, tidak ada titik cerita lain. Jadi cukup past simple. Jangan pakai *had* untuk semua kejadian lampau."
    },
    {
      "wrong": "She was nervous because she had never fly before.",
      "right": "She was nervous because she had never **flown** before.",
      "why": "After *had*, you need the past participle (V3), and for *fly* that is **flown**.",
      "why_id": "Setelah *had* harus V3. Bentuk *fly* adalah fly, flew, **flown**."
    }
  ],
  "vocab": [
    {
      "word": "already",
      "meaning": "sudah (lebih dulu)",
      "example": "The bus had already gone."
    },
    {
      "word": "by the time",
      "meaning": "pada saat, sebelum",
      "example": "By the time I woke up, everyone had left."
    },
    {
      "word": "break into",
      "meaning": "membobol (rumah, mobil)",
      "example": "Someone had broken into the car."
    },
    {
      "word": "cancel",
      "meaning": "membatalkan",
      "example": "They had cancelled the flight."
    },
    {
      "word": "arrange",
      "meaning": "mengatur, membuat janji",
      "example": "We had arranged to meet at six."
    },
    {
      "word": "go out of business",
      "meaning": "bangkrut, tutup usaha",
      "example": "The shop had gone out of business."
    },
    {
      "word": "miss (a train)",
      "meaning": "ketinggalan (kereta)",
      "example": "I missed the train because it had left early."
    },
    {
      "word": "recognise",
      "meaning": "mengenali",
      "example": "I didn't recognise him. He had changed a lot."
    }
  ],
  "listening": [
    {
      "task": "type",
      "say": "The film had already started.",
      "explain_id": "Artinya: \"Filmnya sudah mulai waktu itu.\" Akhiran -ed di *started* terdengar sebagai suku kata tambahan, \"start-ed\"."
    },
    {
      "task": "type",
      "say": "I hadn't seen her before.",
      "explain_id": "Artinya: \"Aku belum pernah bertemu dia sebelumnya.\" *Hadn't* terdengar cepat, tapi *seen* memberi tahu ada *had* di depannya."
    },
    {
      "task": "mcq",
      "say": "When I called him, he'd gone to bed.",
      "q": "What happened first?",
      "options": [
        "He went to bed.",
        "I called him.",
        "Both at the same time."
      ],
      "answer": 0,
      "explain": "*He'd gone* means he had gone. Going to bed is the earlier event.",
      "explain_id": "Bunyi d di *he'd gone to bed* adalah *had*. Bentuk *had* + V3 menandai kejadian yang lebih dulu, jadi dia tidur sebelum ditelepon."
    },
    {
      "task": "mcq",
      "say": "When the teacher arrived, the students stood up.",
      "q": "What happened first?",
      "options": [
        "The students stood up.",
        "The teacher arrived.",
        "We can't tell."
      ],
      "answer": 1,
      "explain": "Both verbs are in the past simple, so the events are in order. The teacher arrived, and then they stood up.",
      "explain_id": "*Arrived* dan *stood up* sama-sama past simple (V2), jadi urutannya mengikuti cerita. Guru datang, lalu murid berdiri."
    },
    {
      "task": "mcq",
      "say": "It was the first time I'd eaten durian.",
      "q": "What do you hear?",
      "options": [
        "It was the first time I ate durian.",
        "It was the first time I'd eaten durian.",
        "It's the first time I've eaten durian."
      ],
      "answer": 1,
      "explain_id": "Ada *was* dan bunyi d di *I'd eaten*. Ini cerita masa lalu, jadi pasangannya *had* + V3. Kalau *It's*, pasangannya *I've*."
    }
  ],
  "practice": [
    {
      "type": "mcq",
      "q": "When we arrived at the restaurant, the lights were off. It ___.",
      "options": [
        "closes",
        "had closed",
        "has closed",
        "was close"
      ],
      "answer": 1,
      "explain": "The restaurant closed before we arrived, so use **had closed**.",
      "explain_id": "Restorannya tutup sebelum kami datang, jadi pakai *had closed*."
    },
    {
      "type": "mcq",
      "q": "I wasn't hungry because I ___ a big breakfast.",
      "options": [
        "had had",
        "have had",
        "was having",
        "have"
      ],
      "answer": 0,
      "explain": "The breakfast came before that past moment, so use **had had**. It is *had* plus the past participle of *have*.",
      "explain_id": "*Had had* itu benar. Bentuknya *had* + V3 dari *have*."
    },
    {
      "type": "mcq",
      "q": "I'm not hungry. I ___ lunch.",
      "options": [
        "had had",
        "'ve had",
        "was having",
        "had have"
      ],
      "answer": 1,
      "explain": "The reference point is now, so use the present perfect **'ve had**.",
      "explain_id": "Titik acuannya sekarang, jadi pakai present perfect."
    },
    {
      "type": "gap",
      "q": "When I got to the bank, it ___ (already / close).",
      "answer": [
        "had already closed",
        "'d already closed",
        "it had already closed",
        "it'd already closed"
      ],
      "explain": "The bank closed earlier, so use **had already closed**.",
      "explain_id": "Banknya tutup lebih dulu, jadi pakai *had already closed*."
    },
    {
      "type": "gap",
      "q": "Lina was excited. She ___ (never / see) the sea before.",
      "answer": [
        "had never seen",
        "'d never seen",
        "She had never seen",
        "She'd never seen"
      ],
      "explain": "This is experience up to a past moment, so use **had never seen**.",
      "explain_id": "Ini pengalaman sampai suatu saat di masa lalu, jadi pakai *had never seen*."
    },
    {
      "type": "gap",
      "q": "We couldn't get in because someone ___ (lock) the door.",
      "answer": [
        "had locked",
        "'d locked",
        "someone had locked",
        "someone'd locked",
        "locked",
        "someone locked"
      ],
      "explain": "The locking happened first, so **had locked** is best. *Locked* is also possible, because *because* already shows the order. But *had locked* is clearer.",
      "explain_id": "Pintunya sudah dikunci lebih dulu, jadi pakai *had locked*."
    },
    {
      "type": "gap",
      "q": "I didn't recognise Bayu. He ___ (change) a lot.",
      "answer": [
        "had changed",
        "'d changed",
        "He had changed",
        "He'd changed"
      ],
      "explain": "He changed before I saw him, so use **had changed**.",
      "explain_id": "Bayu sudah berubah sebelum aku melihatnya, jadi pakai *had changed*."
    },
    {
      "type": "order",
      "words": [
        "the",
        "train",
        "had",
        "already",
        "left"
      ],
      "answer": [
        "The train had already left.",
        "Had the train already left?"
      ],
      "explain": "The order is *had*, then *already*, then the past participle.",
      "explain_id": "Urutannya *had*, lalu *already*, lalu V3."
    },
    {
      "type": "order",
      "words": [
        "she",
        "hadn't",
        "finished",
        "her",
        "homework"
      ],
      "answer": [
        "She hadn't finished her homework.",
        "Hadn't she finished her homework?"
      ],
      "explain": "For the negative, use **hadn't** and the past participle.",
      "explain_id": "Bentuk negatifnya *hadn't* + V3."
    },
    {
      "type": "fix",
      "q": "When I got to the cinema, the film already started.",
      "answer": [
        "When I got to the cinema, the film had already started."
      ],
      "explain": "The film started earlier, so use **had already started**.",
      "explain_id": "Filmnya sudah mulai lebih dulu, jadi pakai *had already started*."
    },
    {
      "type": "fix",
      "q": "Dani was tired because he had work all night.",
      "answer": [
        "Dani was tired because he had worked all night.",
        "Dani was tired because he'd worked all night."
      ],
      "explain": "After *had*, use the past participle: **worked**.",
      "explain_id": "Setelah *had* harus V3, yaitu *worked*."
    },
    {
      "type": "mcq",
      "q": "*When Rina arrived, Bayu went home.* What does this mean?",
      "options": [
        "Bayu went home before Rina arrived.",
        "Rina arrived, then Bayu went home.",
        "They never met."
      ],
      "answer": 1,
      "explain": "Both verbs are in the past simple, so the events are in order.",
      "explain_id": "Dua-duanya past simple, jadi kejadiannya berurutan."
    }
  ],
  "test": [
    {
      "type": "mcq",
      "q": "By the time the police came, the thieves ___.",
      "options": [
        "escaped",
        "had escaped",
        "have escaped",
        "were escape"
      ],
      "answer": 1,
      "explain": "*By the time* points to an earlier event, so use **had escaped**.",
      "explain_id": "*By the time* artinya \"waktu polisi datang, sudah…\". Pencurinya kabur lebih dulu, jadi pakai **had escaped**."
    },
    {
      "type": "mcq",
      "q": "I knew the story because I ___ the book.",
      "options": [
        "had read",
        "have read",
        "read already",
        "was reading"
      ],
      "answer": 0,
      "explain": "The reading came before that past moment, so use **had read**.",
      "explain_id": "Ceritanya sudah diketahui karena bukunya sudah dibaca sebelumnya. *Knew* sudah lampau, jadi kejadian yang lebih awal memakai **had read**."
    },
    {
      "type": "mcq",
      "q": "Which sentence means the guests arrived **first**?",
      "options": [
        "When we finished cooking, the guests arrived.",
        "When we finished cooking, the guests had arrived.",
        "The guests arrive when we finish cooking."
      ],
      "answer": 1,
      "explain": "*Had arrived* shows that the guests came before *we finished*.",
      "explain_id": "*Had arrived* menandai kejadian yang lebih awal. Kalau dua-duanya V2, *finished* dan *arrived*, artinya selesai masak dulu, baru tamunya datang."
    },
    {
      "type": "gap",
      "q": "I went to see Pak Joko, but he ___ (move) to another city.",
      "answer": [
        "had moved",
        "'d moved",
        "he had moved",
        "he'd moved"
      ],
      "explain": "He moved before my visit, so use **had moved**.",
      "explain_id": "Waktu aku datang, Pak Joko sudah tidak ada. Pindahnya lebih dulu daripada kunjunganku, jadi pakai **had moved**."
    },
    {
      "type": "gap",
      "q": "It was the first time Dani ___ (drive) on a toll road.",
      "answer": [
        "had driven",
        "'d driven",
        "Dani had driven"
      ],
      "explain": "*It was the first time* talks about experience up to then, so use **had driven**.",
      "explain_id": "Karena awalnya *It was the first time*, bukan *It is*, pakai *had* + V3. V3 dari *drive* adalah *driven*: **had driven**."
    },
    {
      "type": "gap",
      "q": "The kitchen was a mess. The kids ___ (make) pancakes.",
      "answer": [
        "had made",
        "had been making",
        "'d made",
        "'d been making",
        "The kids had made",
        "The kids had been making"
      ],
      "explain": "An earlier activity explains the mess, so use **had made**. *Had been making* is also correct (unit 16).",
      "explain_id": "Dapurnya sudah berantakan karena kejadian sebelumnya. Anak-anak bikin pancake lebih dulu, jadi pakai **had made**."
    },
    {
      "type": "order",
      "words": [
        "we",
        "had",
        "never",
        "met",
        "before",
        "that",
        "day"
      ],
      "answer": [
        "We had never met before that day.",
        "Before that day we had never met."
      ],
      "explain": "The order is *had*, then *never*, then the past participle.",
      "explain_id": "*Never* ada di antara *had* dan V3 *met*. *Before that day* menutup kalimat, artinya \"sebelum hari itu\"."
    },
    {
      "type": "fix",
      "q": "When I opened the fridge, someone ate my cake.",
      "answer": [
        "When I opened the fridge, someone had eaten my cake."
      ],
      "explain": "Someone ate the cake before I opened the fridge, so use **had eaten**.",
      "explain_id": "Kuenya sudah habis sebelum kulkas dibuka, jadi pakai **had eaten**. Dengan *ate*, kesannya kue itu baru dimakan setelah kulkasnya terbuka."
    },
    {
      "type": "listen",
      "task": "mcq",
      "say": "When I woke up, my parents had already gone to work.",
      "q": "Did the speaker see the parents in the morning?",
      "options": [
        "Yes",
        "No"
      ],
      "answer": 1,
      "explain": "*Had already gone* means they left before the speaker woke up.",
      "explain_id": "*My parents had already gone to work* artinya orang tuanya sudah berangkat kerja lebih dulu. Waktu dia bangun, mereka sudah tidak ada."
    },
    {
      "type": "listen",
      "task": "type",
      "say": "She'd never been on a plane before.",
      "explain": "*She'd* is short for *She had*.",
      "explain_id": "Artinya: \"Dia belum pernah naik pesawat sebelumnya.\" Bunyi d di *She'd* adalah *had*, dan mudah hilang di depan *never*."
    }
  ],
  "summary": {
    "en": [
      "The form is **had + the past participle** for every subject: *I'd gone, she hadn't seen*.",
      "Use it for an event before another past moment: *When I arrived, Dani had left.*",
      "*Have done* looks from now. *Had done* looks from a past moment.",
      "If the events are in order, use the past simple. For an earlier event, use the **past perfect**.",
      "Do not use *had* for every past event. Use it only when you go further back."
    ],
    "id": [
      "Polanya **had + V3** untuk semua subjek.",
      "Dipakai untuk kejadian yang terjadi lebih dulu dari kejadian lampau lain.",
      "*Have done* dilihat dari sekarang. *Had done* dilihat dari suatu saat di masa lalu.",
      "*When I arrived, Dani left* artinya aku datang, lalu dia pergi. *Dani had left* artinya dia sudah pergi duluan.",
      "Jangan pakai *had* untuk semua kejadian lampau."
    ]
  }
});
