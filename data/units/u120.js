registerUnit({
  "id": "u120",
  "hook": "Your boss says: *Send me the report by Friday.* Your friend says: *I'm staying in Bali until Friday.* Both use Friday, but the meaning is different. **By** Friday means \"not later than Friday\", so Wednesday is fine too. **Until** Friday means the stay goes on and stops on Friday.",
  "hook_id": "Bosmu bilang, *Send me the report by Friday* (kirim laporannya paling lambat Jumat, hari Rabu juga boleh). Temanmu bilang, *I'm staying in Bali until Friday* (aku di Bali sampai Jumat). Liburannya terus berlangsung, lalu selesai hari Jumat. Sama-sama Friday, tapi **by** artinya \"paling lambat\", sedangkan **until** artinya \"sampai\".",
  "explain": [
    {
      "heading": "by: not later than a deadline",
      "en": "**By** + a time means \"not later than\" that time. The action happens at that time or before it. *By Monday* means on Monday or before Monday. **By now** means now or before now. You expect it to be true already.",
      "form": "**by** + time / day / date  (by 5 o'clock, by Monday, by now)",
      "visual": {
        "type": "timeline",
        "marks": [
          {
            "kind": "span",
            "from": -1,
            "to": 1.2,
            "label": "do it any time here"
          },
          {
            "kind": "point",
            "at": 1.6,
            "label": "by Friday (deadline)"
          }
        ],
        "caption": "With *by*, the action must happen at or before the deadline.",
        "caption_id": "Dengan *by*, kejadiannya harus sebelum atau tepat pada batas waktu."
      },
      "examples": [
        {
          "en": "I posted the package today, so it should arrive by Thursday.",
          "note": "On Thursday or earlier."
        },
        {
          "en": "Hurry up! We have to be at the airport by six.",
          "note": "Not later than six."
        },
        {
          "en": "Where's Dani? He should be here by now.",
          "note": "We expect him to be here already."
        },
        {
          "en": "This yoghurt must be eaten by 12 March."
        }
      ],
      "id": "**by** + waktu artinya \"paling lambat\" atau \"sebelum\". *By Thursday* artinya hari Kamis atau sebelumnya. **By now** artinya \"seharusnya sudah\", sekarang atau sebelumnya. Jadi *He should be here by now* artinya seharusnya dia sudah sampai sekarang."
    },
    {
      "heading": "until or till: a situation continues up to a time",
      "en": "Use **until**, or informal *till*, to say how long a situation continues. It goes on, then it stops at that time. After *until*, you can put a time or a subject + verb: *until it stops raining*. Note: *I didn't get up until ten* means I got up at ten, which is late.",
      "form": "**until / till** + time  /  **until** + subject + verb",
      "visual": {
        "type": "timeline",
        "marks": [
          {
            "kind": "span",
            "from": 0,
            "to": 1.6,
            "label": "Joe is away"
          },
          {
            "kind": "point",
            "at": 1.6,
            "label": "until Monday"
          }
        ],
        "caption": "With *until*, the situation continues and stops at that point.",
        "caption_id": "Dengan *until*, keadaannya berlanjut lalu berhenti di titik itu."
      },
      "examples": [
        {
          "en": "Let's stay inside until the rain stops.",
          "note": "*Until* + subject + verb."
        },
        {
          "en": "The library is open until 9 pm."
        },
        {
          "en": "I was so tired that I stayed in bed till eleven.",
          "note": "*Till* means the same as *until*."
        },
        {
          "en": "I didn't get up until eleven.",
          "note": "This means I got up at eleven."
        }
      ],
      "id": "**until** atau *till* artinya \"sampai\". Keadaannya terus berlangsung, lalu berhenti pada waktu itu. *The library is open until 9 pm* artinya perpustakaan buka sampai jam 9 malam. Perhatikan juga pola *didn't … until*: *I didn't get up until eleven* artinya aku baru bangun jam sebelas."
    },
    {
      "heading": "until or by?",
      "en": "Ask yourself one question. Does a situation continue up to that time? Then use **until**. Does something happen not later than that time? Then use **by**.",
      "visual": {
        "type": "compare",
        "left": {
          "title": "until = continues up to then",
          "items": [
            "Joe will be away until Monday. (back on Monday)",
            "I'll be working until 11.30. (I stop at 11.30)",
            "Wait here until I come back."
          ]
        },
        "right": {
          "title": "by = happens not later than",
          "items": [
            "Joe will be back by Monday. (Monday or before)",
            "I'll have finished my work by 11.30. (11.30 or earlier)",
            "Be back by ten, please."
          ]
        },
        "caption": "*Until* means \"sampai\". *By* means \"paling lambat\"."
      },
      "examples": [
        {
          "en": "My cousin is staying with us until Sunday.",
          "note": "The stay continues."
        },
        {
          "en": "I need your answer by Sunday.",
          "note": "This is a deadline."
        },
        {
          "en": "The shop is open until 10, so get there by 9.45."
        }
      ],
      "id": "Tanyakan dulu ke dirimu. Apakah keadaannya terus berlangsung sampai waktu itu? Kalau ya, pakai **until**. Atau sesuatu terjadi paling lambat pada waktu itu? Kalau begitu, pakai **by**. Orang Indonesia sering bilang *I'll finish it until Friday*. Padahal selesai itu kejadian, bukan keadaan yang berlanjut, jadi yang benar *by Friday*."
    },
    {
      "heading": "by the time … and by then",
      "en": "**By the time** + subject + verb means \"at or before the moment something happens\". Usually the other thing is already finished. So the main clause often has *will have done* for the future, or *had done* for the past. For the future, use the present after *by the time*. You can also say **by then** or *by that time*.",
      "form": "**By the time** + present, … will / will have done  /  **By the time** + past, … had done",
      "visual": {
        "type": "timeline",
        "marks": [
          {
            "kind": "point",
            "at": -2,
            "label": "most guests left"
          },
          {
            "kind": "point",
            "at": -0.8,
            "label": "by the time Karin arrived"
          }
        ],
        "caption": "The guests left first. When Karin arrived, it was already finished.",
        "caption_id": "Para tamu pulang duluan. Waktu Karin datang, mereka sudah tidak ada."
      },
      "examples": [
        {
          "en": "It's 3.55. By the time we get to the post office, it will be closed.",
          "note": "For the future, use the present after *by the time*."
        },
        {
          "en": "Hurry! By the time we arrive, the concert will have started."
        },
        {
          "en": "By the time Karin arrived at the party, most guests had left.",
          "note": "For the past, use *had left*."
        },
        {
          "en": "We finally found a parking space at eight, but by then the film had started.",
          "note": "*By then* means \"by that time\"."
        }
      ],
      "id": "**By the time** + kalimat artinya \"saat …\", dan biasanya hal lain sudah selesai duluan. *By the time Karin arrived, most guests had left* artinya saat Karin datang, kebanyakan tamu sudah pulang. Untuk masa depan, setelah *by the time* kamu pakai present: *By the time we get there…*, bukan *will get*. **By then** artinya \"pada saat itu (sudah)\"."
    }
  ],
  "when": {
    "uses": [
      {
        "en": "When there is a deadline and something must happen not later than a time. Use *by*.",
        "example": "Please reply by Wednesday.",
        "id": "Kalau ada batas waktu, atau \"paling lambat\". Pakai *by*."
      },
      {
        "en": "When a situation continues and then stops at a time. Use *until* or *till*.",
        "example": "We'll stay at the beach until sunset.",
        "id": "Kalau keadaannya berlanjut lalu berhenti, atau \"sampai\". Pakai *until*."
      },
      {
        "en": "When something happens late. Use *didn't … until*.",
        "example": "The bus didn't come until ten.",
        "id": "Kalau sesuatu baru terjadi, terlambat dari biasanya. Pola *didn't … until* artinya \"baru … jam …\"."
      },
      {
        "en": "When one thing is already done when another happens. Use *by the time* + clause, or *by then*.",
        "example": "By the time the ambulance came, he had stopped breathing.",
        "id": "Kalau satu hal sudah terjadi saat hal lain terjadi. Pakai *by the time* atau *by then*."
      }
    ],
    "signals": [
      "by Friday / by 5 o'clock (deadline)",
      "by now",
      "until / till + time",
      "until it stops",
      "didn't … until",
      "by the time + subject + verb",
      "by then / by that time"
    ],
    "pairs": [
      {
        "a": "I'll be in the office until 6.",
        "b": "I'll be in the office by 6.",
        "diff": "In the first sentence, I stay there up to 6. In the second, I arrive not later than 6.",
        "diff_id": "Kalimat pertama: aku di kantor sampai jam 6. Kalimat kedua: aku sudah sampai di kantor paling lambat jam 6."
      },
      {
        "a": "Dani will be away until Monday.",
        "b": "Dani will be back by Monday.",
        "diff": "In the first sentence, being away continues. In the second, coming back happens on or before Monday.",
        "diff_id": "Kalimat pertama: perginya berlanjut sampai Senin. Kalimat kedua: pulangnya paling lambat Senin."
      },
      {
        "a": "When we arrived, the film started.",
        "b": "By the time we arrived, the film had started.",
        "diff": "In the first sentence, the film started at that moment. In the second, it was already running when we arrived.",
        "diff_id": "Kalimat pertama: film mulai tepat saat kami datang. Kalimat kedua: film sudah mulai sebelum kami datang."
      }
    ]
  },
  "sim": {
    "title": "Simulation: by or until?",
    "intro": "Pick a situation and the meaning you want. Watch *by* and *until* swap.",
    "controls": [
      {
        "name": "meaning",
        "label": "What do you mean?",
        "options": [
          {
            "value": "until",
            "label": "It continues up to then (sampai)"
          },
          {
            "value": "by",
            "label": "Not later than (paling lambat)"
          }
        ]
      },
      {
        "name": "topic",
        "label": "Situation",
        "options": [
          {
            "value": "trip",
            "label": "Dani's trip"
          },
          {
            "value": "work",
            "label": "My work tonight"
          },
          {
            "value": "shop",
            "label": "The online shop"
          }
        ]
      }
    ],
    "results": {
      "until|trip": {
        "en": "Dani will be away **until** Monday.",
        "note": "Being away continues, then stops on Monday.",
        "id": "Dani pergi sampai Senin. Hari Senin dia pulang."
      },
      "by|trip": {
        "en": "Dani will be back **by** Monday.",
        "note": "Coming back happens on or before Monday.",
        "id": "Dani sudah pulang paling lambat hari Senin."
      },
      "until|work": {
        "en": "I'll be working **until** 11.30 tonight.",
        "note": "The work continues and stops at 11.30.",
        "id": "Malam ini aku kerja sampai jam 11.30."
      },
      "by|work": {
        "en": "I'll have finished the report **by** 11.30 tonight.",
        "note": "Finishing happens at 11.30 or earlier.",
        "id": "Laporannya sudah selesai paling lambat jam 11.30 malam ini."
      },
      "until|shop": {
        "en": "Our online sale runs **until** midnight.",
        "note": "The sale continues, then ends at midnight.",
        "id": "Diskon online kami berlangsung sampai tengah malam."
      },
      "by|shop": {
        "en": "Order **by** 2 pm and we'll deliver today.",
        "note": "This is a deadline: 2 pm or earlier.",
        "id": "Pesan paling lambat jam 2 siang, dan kami kirim hari ini juga."
      }
    }
  },
  "mistakes": [
    {
      "wrong": "I'll finish this work until Friday.",
      "right": "I'll finish this work **by** Friday.",
      "why": "Finishing is one event with a deadline, so use **by**. *Until* is for something that continues.",
      "why_id": "Selesai itu satu kejadian dengan batas waktu, jadi pakai *by*. *Until* untuk keadaan yang berlanjut."
    },
    {
      "wrong": "We have to be home 11 o'clock.",
      "right": "We have to be home **by** 11 o'clock.",
      "why": "The sentence needs a preposition before the time. For a deadline, use **by**.",
      "why_id": "Sebelum jamnya perlu kata depan. Untuk batas waktu, pakai *by*."
    },
    {
      "wrong": "Let's wait by the rain stops.",
      "right": "Let's wait **until** the rain stops.",
      "why": "The waiting continues up to that moment, so use **until**.",
      "why_id": "Menunggu itu berlanjut sampai hujan berhenti, jadi pakai *until*."
    },
    {
      "wrong": "By the time we will get there, the shop will be closed.",
      "right": "By the time we **get** there, the shop will be closed.",
      "why": "The meaning is future, but you use the present after *by the time*.",
      "why_id": "Artinya masa depan, tapi setelah *by the time* kamu pakai present."
    }
  ],
  "vocab": [
    {
      "word": "by now",
      "meaning": "seharusnya sudah (sekarang)",
      "example": "The package should be here by now."
    },
    {
      "word": "until / till",
      "meaning": "sampai",
      "example": "Wait till I call you."
    },
    {
      "word": "by the time",
      "meaning": "saat … (sudah)",
      "example": "By the time I woke up, everyone had gone."
    },
    {
      "word": "by then / by that time",
      "meaning": "pada saat itu (sudah)",
      "example": "I'll be 30 by then."
    },
    {
      "word": "deadline",
      "meaning": "batas waktu",
      "example": "The deadline is Friday."
    },
    {
      "word": "be back",
      "meaning": "kembali, pulang",
      "example": "I'll be back by ten."
    },
    {
      "word": "stay open",
      "meaning": "tetap buka",
      "example": "The café stays open until midnight."
    },
    {
      "word": "check in",
      "meaning": "check-in, lapor diri",
      "example": "Please check in by 5 pm."
    }
  ],
  "listening": [
    {
      "task": "type",
      "say": "The shop stays open until midnight.",
      "explain_id": "Artinya: tokonya buka terus sampai tengah malam. Akhiran -s di *stays* bunyinya /z/ dan menyambung ke *open*."
    },
    {
      "task": "type",
      "say": "Please be here by seven o'clock.",
      "explain_id": "Artinya: tolong sudah ada di sini paling lambat jam tujuh. *By* itu batas waktu: boleh lebih awal, asal tidak lewat."
    },
    {
      "task": "mcq",
      "say": "By the time we arrived, all the food had gone.",
      "q": "What happened?",
      "options": [
        "The food finished before we arrived.",
        "The food arrived with us.",
        "We ate all the food."
      ],
      "answer": 0,
      "explain": "*Had gone* means the food was already finished when we arrived.",
      "explain_id": "*By the time we arrived* artinya waktu kami sampai, dan *had gone* artinya sudah habis. Jadi makanannya habis sebelum mereka datang."
    },
    {
      "task": "mcq",
      "say": "I'll be working until eleven tonight.",
      "q": "When will the speaker stop working?",
      "options": [
        "Before eleven.",
        "At eleven.",
        "Not later than eleven, maybe earlier."
      ],
      "answer": 1,
      "explain": "*Until eleven* means the work continues and stops at eleven.",
      "explain_id": "*Until eleven* artinya sampai jam sebelas. Kerjanya jalan terus dan baru berhenti jam itu. Kalau \"paling lambat jam sebelas\", bilangnya *by eleven*."
    },
    {
      "task": "mcq",
      "say": "Can you send me the photos by Tuesday?",
      "q": "When should the photos arrive?",
      "options": [
        "Only on Tuesday.",
        "After Tuesday.",
        "On Tuesday or before."
      ],
      "answer": 2,
      "explain": "*By Tuesday* means not later than Tuesday.",
      "explain_id": "*By Tuesday* artinya paling lambat hari Selasa. Dikirim hari Senin juga boleh, asal tidak lewat Selasa."
    }
  ],
  "practice": [
    {
      "type": "mcq",
      "q": "Please send me the report ___ Friday.",
      "options": [
        "by",
        "until",
        "during"
      ],
      "answer": 0,
      "explain": "Friday is a deadline, so use **by**.",
      "explain_id": "Jumat itu batas waktunya, jadi pakai *by*."
    },
    {
      "type": "mcq",
      "q": "Let's wait ___ the rain stops.",
      "options": [
        "by",
        "until",
        "for"
      ],
      "answer": 1,
      "explain": "The waiting continues up to that moment, so use **until**.",
      "explain_id": "Menunggu berlanjut sampai hujan berhenti, jadi pakai *until*."
    },
    {
      "type": "gap",
      "q": "I was so tired that I stayed in bed ___ eleven.",
      "answer": [
        "until",
        "till"
      ],
      "explain": "Staying in bed continues, so use **until** or *till*.",
      "explain_id": "Tetap di tempat tidur itu berlanjut, jadi pakai *until*."
    },
    {
      "type": "gap",
      "q": "She left an hour ago. She should be home ___ now.",
      "answer": [
        "by"
      ],
      "explain": "*By now* means now or before now. She is probably home already.",
      "explain_id": "*By now* artinya saat ini sudah. Jadi dia seharusnya sudah sampai di rumah sekarang."
    },
    {
      "type": "gap",
      "q": "The pharmacy is open ___ 9 pm every day.",
      "answer": [
        "until",
        "till"
      ],
      "explain": "Being open continues and stops at 9, so use **until**.",
      "explain_id": "Apoteknya buka terus sampai jam 9, jadi pakai *until*."
    },
    {
      "type": "gap",
      "q": "If we take a taxi, we'll be home ___ ten o'clock. (= not later than)",
      "answer": [
        "by"
      ],
      "explain": "The clue says \"not later than ten\", so use **by**.",
      "explain_id": "Petunjuknya \"paling lambat jam sepuluh\", jadi pakai *by*."
    },
    {
      "type": "gap",
      "q": "The bus was very late. It didn't come ___ half past nine.",
      "answer": [
        "until",
        "till"
      ],
      "explain": "*Didn't … until* means the bus came only at 9.30.",
      "explain_id": "*Didn't … until* artinya busnya baru datang jam setengah sepuluh."
    },
    {
      "type": "gap",
      "q": "By the time we ___ (get) to the cinema, the film will have started.",
      "answer": [
        "get",
        "we get"
      ],
      "explain": "The meaning is future, so use the present after *by the time*.",
      "explain_id": "Artinya masa depan, jadi setelah *by the time* pakai present."
    },
    {
      "type": "gap",
      "q": "By the time Rina arrived at the party, most guests ___ (leave).",
      "answer": [
        "had left",
        "'d left",
        "had gone"
      ],
      "explain": "The guests left before she arrived, so use **had left**.",
      "explain_id": "Tamunya pulang sebelum Rina datang, jadi pakai *had left*."
    },
    {
      "type": "mcq",
      "q": "*Pak Joko will be away until Monday.* When will he be back?",
      "options": [
        "On Monday.",
        "Some time before Monday.",
        "After next week."
      ],
      "answer": 0,
      "explain": "*Until Monday* means being away stops on Monday. So he is back on Monday.",
      "explain_id": "Perginya sampai Senin, jadi hari Senin dia kembali."
    },
    {
      "type": "order",
      "words": [
        "by",
        "the",
        "time",
        "I",
        "finished,",
        "I",
        "was",
        "very",
        "tired."
      ],
      "answer": [
        "By the time I finished, I was very tired."
      ],
      "explain": "Start with **By the time** + subject + verb. Then add the main clause.",
      "explain_id": "Mulai dengan *By the time* + kalimat, lalu kalimat utama."
    },
    {
      "type": "fix",
      "q": "I'll finish this work until Friday.",
      "answer": [
        "I'll finish this work by Friday.",
        "I will finish this work by Friday."
      ],
      "explain": "Finishing is an event with a deadline, so use **by**.",
      "explain_id": "Selesai itu kejadian dengan batas waktu, jadi pakai *by*."
    },
    {
      "type": "fix",
      "q": "We waited by the bus came.",
      "answer": [
        "We waited until the bus came.",
        "We waited till the bus came."
      ],
      "explain": "The waiting continues, so use **until**.",
      "explain_id": "Menunggunya berlanjut, jadi pakai *until*."
    }
  ],
  "test": [
    {
      "type": "mcq",
      "q": "The tickets must be paid for ___ 5 pm tomorrow.",
      "options": [
        "by",
        "until",
        "for",
        "during"
      ],
      "answer": 0,
      "explain": "5 pm is a deadline, so use **by**.",
      "explain_id": "Jam 5 sore itu batas akhirnya, dan bayar lebih awal juga boleh. Untuk \"paling lambat\", pakai **by**. *Until* untuk kegiatan yang berlangsung terus."
    },
    {
      "type": "mcq",
      "q": "I'll be at the office ___ 7 tonight. Then I'll go home.",
      "options": [
        "by",
        "until",
        "since",
        "while"
      ],
      "answer": 1,
      "explain": "Being at the office continues up to 7, so use **until**.",
      "explain_id": "Dia ada di kantor terus, lalu pulang jam 7. Keadaannya berlanjut sampai jam itu, jadi pakai **until**. *By* artinya \"paling lambat\"."
    },
    {
      "type": "gap",
      "q": "Dani is on holiday. He'll be back ___ the 20th. (= not later than)",
      "answer": [
        "by"
      ],
      "explain": "The clue says \"not later than\", so use **by**.",
      "explain_id": "Petunjuknya *not later than*, artinya paling lambat tanggal 20. Dani boleh pulang lebih awal. Untuk batas waktu seperti ini, pakai **by**."
    },
    {
      "type": "gap",
      "q": "Don't open the box ___ your birthday.",
      "answer": [
        "until",
        "till"
      ],
      "explain": "Not opening the box continues up to your birthday, so use **until**.",
      "explain_id": "Kotaknya harus tetap tertutup sampai hari ulang tahunmu. Keadaan itu berlangsung terus, jadi pakai **until**. *Till* juga bisa."
    },
    {
      "type": "gap",
      "q": "It's too late to go to the bank. By the time we get there, it ___ (be) closed.",
      "answer": [
        "will be",
        "'ll be",
        "it'll be",
        "it will be",
        "will have closed",
        "'ll have closed"
      ],
      "explain": "This is a result in the future, so use **will be** closed.",
      "explain_id": "Sesudah *by the time* pakai bentuk sekarang, *we get*, walaupun kejadiannya nanti. Hasilnya ada di bagian kedua, dan di situ pakai **will be**."
    },
    {
      "type": "gap",
      "q": "Karin got to the station at nine, but ___ then the train had left.",
      "answer": [
        "by"
      ],
      "explain": "*By then* means by that time. The train was already gone.",
      "explain_id": "*Had left* artinya keretanya sudah berangkat sebelum Karin sampai. Untuk \"saat itu sudah\", pakai **by** then. *Until then* artinya \"sampai saat itu\"."
    },
    {
      "type": "order",
      "words": [
        "let's",
        "wait",
        "until",
        "it",
        "stops",
        "raining"
      ],
      "answer": [
        "Let's wait until it stops raining."
      ],
      "explain": "Use **until** + subject + verb.",
      "explain_id": "Artinya: ayo tunggu sampai hujannya berhenti. Sesudah **until** pakai *it stops*, tanpa *will*, walaupun hujannya berhenti nanti."
    },
    {
      "type": "fix",
      "q": "We have to be home 11 o'clock.",
      "answer": [
        "We have to be home by 11 o'clock.",
        "We have to be home by 11."
      ],
      "explain": "The time is a deadline, so it needs **by**.",
      "explain_id": "Jam 11 itu batas waktunya: paling lambat jam segitu sudah di rumah. Untuk \"paling lambat\", taruh **by** di depan jamnya."
    },
    {
      "type": "listen",
      "task": "mcq",
      "say": "I'll have finished the report by Thursday.",
      "q": "When will the report be finished?",
      "options": [
        "On Thursday or before.",
        "It will take all the time up to Thursday and then continue.",
        "After Thursday."
      ],
      "answer": 0,
      "explain": "*By Thursday* means not later than Thursday.",
      "explain_id": "*By Thursday* artinya paling lambat hari Kamis, dan *I'll have finished* artinya sudah selesai. Jadi bisa selesai Kamis atau sebelumnya."
    },
    {
      "type": "mcq",
      "q": "Which Indonesian meaning matches *by 10 o'clock*?",
      "options": [
        "paling lambat jam 10",
        "sampai jam 10",
        "setelah jam 10"
      ],
      "answer": 0,
      "explain": "*By* means \"paling lambat\". *Until* means \"sampai\".",
      "explain_id": "*By* itu batas waktu, jadi sebelum jam 10 juga boleh. Kalau \"sampai jam 10\", bahasa Inggrisnya *until 10 o'clock*."
    }
  ],
  "summary": {
    "en": [
      "**by** + a time means \"not later than\": *by Friday*, *by 6*, *by now*.",
      "**until** or *till* means a situation continues up to that time, then stops.",
      "*Didn't … until ten* means it happened only at ten.",
      "*By the time* + clause means the other thing was already done: *had left*, *will have started*.",
      "For the future, use the present after *by the time*. *By then* means \"by that time\"."
    ],
    "id": [
      "**by** artinya paling lambat atau sebelum: *by Friday*.",
      "**until** atau *till* artinya sampai. Keadaannya berlanjut lalu berhenti.",
      "Untuk selesai dan kirim, biasanya pakai *by*. Untuk tunggu, tinggal dan buka, biasanya pakai *until*.",
      "*By the time …* artinya \"saat …\", dan hal lain sudah terjadi duluan.",
      "Bilang *By the time we get there*, bukan *will get*."
    ]
  }
});
