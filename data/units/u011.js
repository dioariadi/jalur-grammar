registerUnit({
  "id": "u011",
  "hook": "Your new neighbours are Pak Budi and Bu Sri. They are married. You want to know about the time from their wedding until now. You cannot say *How long are you married?* You ask: *How long **have you been married**?*",
  "hook_id": "Tetangga barumu adalah Pak Budi dan Bu Sri, pasangan suami istri. Kamu ingin tahu sudah berapa lama, **dari hari pernikahan sampai sekarang**. Jangan bilang *How long are you married?* Yang benar *How long have you been married?* (Sudah berapa lama Bapak dan Ibu menikah?)",
  "explain": [
    {
      "heading": "Present or present perfect?",
      "en": "The present (*is*, *are*, *know*) describes a situation now. If you add **how long**, *for* or *since*, you talk about a period. It began in the past and continues now. Then you must use the **present perfect**.",
      "form": "How long **have / has** + subject + **been** / past participle …? · have / has been … **for / since** …",
      "visual": {
        "type": "timeline",
        "marks": [
          {
            "kind": "point",
            "at": -2.5,
            "label": "wedding, 2004"
          },
          {
            "kind": "span",
            "from": -2.5,
            "to": 0,
            "open": true,
            "label": "have been married"
          }
        ],
        "caption": "*They are married* (now). *They have been married since 2004* (from 2004 until now).",
        "caption_id": "*They are married* artinya mereka sudah menikah, keadaan sekarang. *They have been married since 2004* artinya mereka menikah sejak 2004 sampai sekarang."
      },
      "examples": [
        {
          "en": "Pak Budi is in hospital. He's been in hospital since Monday.",
          "note": "Not He is in hospital since Monday."
        },
        {
          "en": "We know each other well. We've known each other for ten years.",
          "note": "Not We know each other for ten years."
        },
        {
          "en": "Do they have a car? How long have they had it?"
        },
        {
          "en": "She's waiting for the bus. She's been waiting for twenty minutes."
        }
      ],
      "id": "Kita cukup bilang \"Mereka sudah menikah 20 tahun\" tanpa mengubah kata kerja. Dalam bahasa Inggris, begitu ada *for*, *since* atau *how long* (dari dulu sampai sekarang), kata kerjanya wajib present perfect. Contohnya **have been married**, *have known* dan *has been in hospital*. Jadi *He is in hospital since Monday* itu salah."
    },
    {
      "heading": "State verbs: use the simple form",
      "en": "Some verbs describe a state, not an action: *know*, *be*, *have* (own), *like*, *believe*. With these, use **have + past participle**, not the continuous. With action verbs like *learn*, *work*, *wait* and *drive*, the continuous **have been + -ing** is usual.",
      "visual": {
        "type": "compare",
        "left": {
          "title": "State verbs → simple",
          "items": [
            "How long have you known Rina?",
            "I've had this phone for two years.",
            "She's been ill since Friday."
          ]
        },
        "right": {
          "title": "Action verbs → usually continuous",
          "items": [
            "How long have you been learning Korean?",
            "He's been driving since 7 a.m.",
            "We've been waiting for ages."
          ]
        },
        "caption": "know, have (own), be and like take the simple. learn, wait, drive and work take been + -ing."
      },
      "examples": [
        {
          "en": "How long have you had this motorbike?",
          "note": "Not have you been having."
        },
        {
          "en": "I've known Dani since we were at school."
        },
        {
          "en": "My uncle has been driving taxis for fifteen years.",
          "note": "This is an action verb, so it takes the continuous."
        }
      ],
      "id": "Kata kerja keadaan (state verb) seperti *know*, *have* (punya), *be* dan *like* tidak dipakai dengan -ing. Jadi \"Sudah berapa lama kamu punya motor ini?\" jadi **How long have you had this motorbike?**, bukan *have you been having*. Untuk kegiatan seperti *learn*, *drive* dan *wait*, biasanya pakai *have been* + -ing."
    },
    {
      "heading": "live and work, and always",
      "en": "With **live** and *work*, both forms are fine and mean almost the same. But with **always**, use the simple form.",
      "form": "have lived = have been living · **always** + have lived (not always been living)",
      "examples": [
        {
          "en": "Rina has lived in Bandung for six years. / Rina has been living in Bandung for six years.",
          "note": "Both forms have the same meaning."
        },
        {
          "en": "How long have you worked here? / How long have you been working here?"
        },
        {
          "en": "My grandmother has always lived in this village.",
          "note": "With always, use the simple."
        }
      ],
      "id": "Untuk **live** dan *work*, dua-duanya benar. *have lived* artinya sama dengan *have been living*. Tapi kalau ada **always** (selalu, sejak dulu), pakai simple: *She has always lived here* (dari dulu dia tinggal di sini)."
    },
    {
      "heading": "I haven't done it since / for …",
      "en": "**haven't + past participle + since / for** tells us when something last happened. The time of not doing it started then and continues now.",
      "form": "subject + **haven't / hasn't** + past participle + **since** (a start) / **for** (a length)",
      "visual": {
        "type": "timeline",
        "marks": [
          {
            "kind": "point",
            "at": -2,
            "label": "last saw Tom (May)"
          },
          {
            "kind": "span",
            "from": -2,
            "to": 0,
            "open": true,
            "label": "haven't seen him"
          }
        ],
        "caption": "*I haven't seen Tom since May.* The last time was in May. From May until now, there is no Tom.",
        "caption_id": "*I haven't seen Tom since May* artinya terakhir aku ketemu Tom bulan Mei. Dari Mei sampai sekarang kami belum ketemu lagi."
      },
      "examples": [
        {
          "en": "I haven't eaten since breakfast.",
          "note": "I last ate at breakfast."
        },
        {
          "en": "Bayu hasn't called me for two weeks."
        },
        {
          "en": "It hasn't rained here for a month."
        }
      ],
      "id": "\"Aku belum makan sejak sarapan\" jadi **I haven't eaten since breakfast**. Artinya, terakhir kamu makan waktu sarapan, dan dari situ sampai sekarang belum makan lagi. Pola ini juga present perfect: *haven't* + V3 + *since* atau *for*."
    }
  ],
  "when": {
    "uses": [
      {
        "en": "When a situation began in the past and is still true now. Use it with how long, for or since.",
        "example": "How long have you lived in Jakarta?",
        "id": "Kalau keadaannya mulai di masa lalu dan masih benar sekarang, misalnya saat kamu bertanya sudah berapa lama."
      },
      {
        "en": "When a state verb like know, have, be or like goes with how long. Use have + the past participle.",
        "example": "I've had this bag since 2020.",
        "id": "Kalau state verb dipakai untuk berapa lama, pakai *have* + V3."
      },
      {
        "en": "When an action verb goes with how long. Usually use have been + -ing.",
        "example": "She's been teaching English for eight years.",
        "id": "Kalau kata kerja kegiatan dipakai untuk berapa lama, biasanya pakai *have been* + -ing."
      },
      {
        "en": "When you say when something last happened: haven't … since / for.",
        "example": "We haven't been to the beach for ages.",
        "id": "Kalau kamu mau bilang kapan terakhir sesuatu terjadi, dengan pola \"belum … sejak\" atau \"belum … selama\"."
      }
    ],
    "signals": [
      "how long",
      "for",
      "since",
      "always",
      "for ages",
      "a long time",
      "since + a past moment"
    ],
    "pairs": [
      {
        "a": "Rina is ill.",
        "b": "Rina has been ill since Friday.",
        "diff": "The first sentence is a fact now. The second goes from Friday until now with *since*, so it uses the present perfect.",
        "diff_id": "Kalimat pertama soal keadaan sekarang. Kalimat kedua soal dari Jumat sampai sekarang, jadi pakai present perfect."
      },
      {
        "a": "I know Bayu.",
        "b": "I've known Bayu for years.",
        "diff": "The first sentence is about now. The second is about a period up to now. Never say *I know Bayu for years*.",
        "diff_id": "Kalimat pertama soal sekarang. Kalimat kedua soal bertahun-tahun sampai sekarang. *I know him for years* itu salah."
      },
      {
        "a": "How long have you been learning guitar?",
        "b": "How long have you had this guitar?",
        "diff": "The first sentence has an action verb, so it uses the continuous. In the second, *have* means own, a state verb, so it uses the simple.",
        "diff_id": "Kalimat pertama berisi kegiatan, jadi pakai continuous. Di kalimat kedua *have* artinya punya, sebuah keadaan, jadi pakai simple."
      }
    ]
  },
  "sim": {
    "title": "Simulation: now, or how long?",
    "intro": "Pick a situation. Then choose: describe it now, or say how long it has lasted.",
    "controls": [
      {
        "name": "sit",
        "label": "Situation",
        "options": [
          {
            "value": "married",
            "label": "Budi & Sri / be married"
          },
          {
            "value": "know",
            "label": "I / know Dani"
          },
          {
            "value": "learn",
            "label": "Rina / learn Korean"
          },
          {
            "value": "hospital",
            "label": "Grandpa / be in hospital"
          }
        ]
      },
      {
        "name": "view",
        "label": "What do you say?",
        "options": [
          {
            "value": "now",
            "label": "The situation now"
          },
          {
            "value": "long",
            "label": "How long (start → now)"
          }
        ]
      }
    ],
    "results": {
      "married|now": {
        "en": "Budi and Sri **are** married.",
        "note": "This is about now, so use the present simple.",
        "id": "Budi dan Sri sudah menikah."
      },
      "married|long": {
        "en": "Budi and Sri **have been** married for twenty years.",
        "note": "for goes up to now, and be is a state. Use have been.",
        "id": "Budi dan Sri sudah menikah dua puluh tahun."
      },
      "know|now": {
        "en": "I **know** Dani very well.",
        "note": "This is about now, so use the present simple.",
        "id": "Aku kenal baik dengan Dani."
      },
      "know|long": {
        "en": "I**'ve known** Dani since primary school.",
        "note": "Know is a state verb, so use have known, not have been knowing.",
        "id": "Aku sudah kenal Dani sejak SD."
      },
      "learn|now": {
        "en": "Rina **is learning** Korean.",
        "note": "This is in progress now, so use the present continuous.",
        "id": "Rina sedang belajar bahasa Korea."
      },
      "learn|long": {
        "en": "Rina **has been learning** Korean for two years.",
        "note": "This is an action verb with how long, so use has been + -ing.",
        "id": "Rina sudah dua tahun belajar bahasa Korea."
      },
      "hospital|now": {
        "en": "Grandpa **is** in hospital.",
        "note": "This is about now, so use the present simple.",
        "id": "Kakek sedang dirawat di rumah sakit."
      },
      "hospital|long": {
        "en": "Grandpa **has been** in hospital since Monday.",
        "note": "since goes up to now, so use has been.",
        "id": "Kakek sudah dirawat di rumah sakit sejak Senin."
      }
    }
  },
  "mistakes": [
    {
      "wrong": "How long are you married?",
      "right": "How long **have you been** married?",
      "why": "*How long* asks about the time from the start until now, so use the present perfect.",
      "why_id": "\"Sudah berapa lama\" butuh *have been*, bukan *are*."
    },
    {
      "wrong": "My father is in hospital since Monday.",
      "right": "My father **has been** in hospital since Monday.",
      "why": "*since Monday* means from Monday until now, so use **has been**.",
      "why_id": "Ada *since*, jadi pakai present perfect."
    },
    {
      "wrong": "I've been having this car for five years.",
      "right": "I**'ve had** this car for five years.",
      "why": "*have* (own) is a state verb, so use the simple **have had**.",
      "why_id": "*have* yang artinya punya itu state verb, jadi *have had*."
    },
    {
      "wrong": "I know her for a long time.",
      "right": "I**'ve known** her for a long time.",
      "why": "*for a long time* runs up to now, so use **have known**.",
      "why_id": "*for a long time* artinya sudah lama sampai sekarang, jadi *have known*."
    },
    {
      "wrong": "She has always been living in Solo.",
      "right": "She has always **lived** in Solo.",
      "why": "**always** looks at the whole period as one fact, so use the simple form.",
      "why_id": "Kalau ada **always**, pakai simple: *has always lived*."
    }
  ],
  "vocab": [
    {
      "word": "married",
      "meaning": "menikah, sudah berkeluarga",
      "example": "They've been married for ten years."
    },
    {
      "word": "in hospital",
      "meaning": "dirawat di rumah sakit",
      "example": "She's been in hospital since Sunday."
    },
    {
      "word": "for ages",
      "meaning": "lama sekali",
      "example": "I haven't seen you for ages!"
    },
    {
      "word": "a long time",
      "meaning": "waktu yang lama",
      "example": "We've known each other a long time."
    },
    {
      "word": "ill",
      "meaning": "sakit",
      "example": "He's been ill all week."
    },
    {
      "word": "teach",
      "meaning": "mengajar",
      "example": "She's been teaching for ten years."
    },
    {
      "word": "always",
      "meaning": "selalu, dari dulu",
      "example": "I've always liked spicy food."
    },
    {
      "word": "own",
      "meaning": "memiliki",
      "example": "How long have you owned this shop?"
    }
  ],
  "listening": [
    {
      "task": "type",
      "say": "How long have you been married?",
      "explain_id": "Artinya: \"Sudah berapa lama kamu menikah?\" Akhiran -ed di *married* terdengar seperti d pelan, tapi harus tetap ditulis."
    },
    {
      "task": "type",
      "say": "I haven't eaten since breakfast.",
      "explain_id": "Artinya: \"Aku belum makan sejak sarapan.\" *Haven't eaten* tersambung, jadi bunyi t di *haven't* hampir hilang."
    },
    {
      "task": "mcq",
      "say": "We've known each other since we were kids.",
      "q": "What do you hear?",
      "options": [
        "We know each other since we were kids.",
        "We've known each other since we were kids.",
        "We've been knowing each other since we were kids."
      ],
      "answer": 1,
      "explain_id": "Bunyi v di *We've* dan akhiran n di *known* menunjukkan \"sudah saling kenal\". *Know* tidak dipakai dalam bentuk -ing di sini."
    },
    {
      "task": "mcq",
      "say": "My brother has been in Japan since March.",
      "q": "Where is the brother now?",
      "options": [
        "In Japan",
        "Back home",
        "On the way to Japan"
      ],
      "answer": 0,
      "explain": "*has been in Japan since March* means from March until now, so he is still there.",
      "explain_id": "*Has been in Japan since March* artinya di Jepang dari Maret sampai sekarang. Beda dengan *has been to Japan*, yang berarti sudah pulang."
    },
    {
      "task": "mcq",
      "say": "I haven't played tennis for three years.",
      "q": "When did the speaker last play tennis?",
      "options": [
        "Three years ago",
        "Last week",
        "Never"
      ],
      "answer": 0,
      "explain": "*haven't … for three years* means the last time was three years ago.",
      "explain_id": "*I haven't played tennis for three years* artinya sudah tiga tahun tidak main tenis. Jadi terakhir mainnya tiga tahun lalu, bukan tidak pernah sama sekali."
    }
  ],
  "practice": [
    {
      "type": "mcq",
      "q": "My sister ___ in Bali since 2021.",
      "options": [
        "lives",
        "is living",
        "has lived",
        "live"
      ],
      "answer": 2,
      "explain": "*since 2021* runs until now, so use **has lived** or has been living.",
      "explain_id": "Sejak 2021 sampai sekarang, jadi *has lived*."
    },
    {
      "type": "mcq",
      "q": "How long ___ this laptop?",
      "options": [
        "do you have",
        "have you had",
        "have you been having",
        "are you having"
      ],
      "answer": 1,
      "explain": "*have* means own here, a state verb, so use **have you had**.",
      "explain_id": "*have* di sini artinya punya, jadi *have you had*."
    },
    {
      "type": "mcq",
      "q": "Bayu ___ Dani since college.",
      "options": [
        "knows",
        "has known",
        "has been knowing",
        "is knowing"
      ],
      "answer": 1,
      "explain": "Know is a state verb and since is there, so use **has known**.",
      "explain_id": "*know* + *since*, jadi *has known*."
    },
    {
      "type": "gap",
      "q": "Pak Joko is a teacher. He ___ (teach) for 25 years.",
      "answer": [
        "has been teaching",
        "'s been teaching",
        "has taught",
        "He has been teaching",
        "He's been teaching",
        "He has taught",
        "He's taught",
        "'s taught"
      ],
      "explain": "This is an action verb with how long, so use **has been teaching**. *has taught* is also possible.",
      "explain_id": "Kegiatan dan lamanya, jadi *has been teaching*."
    },
    {
      "type": "gap",
      "q": "Lina ___ (be) ill since Tuesday.",
      "answer": [
        "has been",
        "'s been",
        "Lina has been",
        "Lina's been"
      ],
      "explain": "*since Tuesday* runs up to now, so use **has been**.",
      "explain_id": "Ada *since*, jadi *has been*."
    },
    {
      "type": "gap",
      "q": "I ___ (not / see) my old friends for ages.",
      "answer": [
        "haven't seen",
        "have not seen",
        "I haven't seen",
        "I have not seen"
      ],
      "explain": "The last time was ages ago, so use **haven't seen**.",
      "explain_id": "Terakhir ketemu sudah lama sekali, jadi *haven't seen*."
    },
    {
      "type": "gap",
      "q": "We ___ (always / live) near the sea.",
      "answer": [
        "'ve always lived",
        "have always lived",
        "We've always lived",
        "We have always lived",
        "'ve always been living",
        "have always been living",
        "We've always been living",
        "We have always been living"
      ],
      "explain": "always takes the simple: **have always lived**.",
      "explain_id": "Ada *always*, jadi *have always lived*."
    },
    {
      "type": "order",
      "words": [
        "how",
        "long",
        "you",
        "have",
        "been",
        "waiting"
      ],
      "answer": [
        "How long have you been waiting?"
      ],
      "explain": "The order is How long + have + subject + been + the -ing form?",
      "explain_id": "Polanya *How long* + *have* + subjek + *been* + -ing?"
    },
    {
      "type": "order",
      "words": [
        "she",
        "hasn't",
        "called",
        "me",
        "since",
        "Friday"
      ],
      "answer": [
        "She hasn't called me since Friday.",
        "Since Friday she hasn't called me.",
        "Hasn't she called me since Friday?"
      ],
      "explain": "The order is hasn't + the past participle + since.",
      "explain_id": "Polanya *hasn't* + V3 + *since*."
    },
    {
      "type": "fix",
      "q": "How long do you know Rina?",
      "answer": [
        "How long have you known Rina?"
      ],
      "explain": "This asks how long up to now, so use **have you known**.",
      "explain_id": "Sudah berapa lama, jadi *have you known*."
    },
    {
      "type": "fix",
      "q": "They are here since nine o'clock.",
      "answer": [
        "They have been here since nine o'clock.",
        "They've been here since nine o'clock."
      ],
      "explain": "since runs up to now, so use **have been**.",
      "explain_id": "Ada *since*, jadi *have been*."
    },
    {
      "type": "mcq",
      "q": "*I haven't had a holiday for two years.* What does this mean?",
      "options": [
        "My last holiday was two years ago.",
        "I will have a holiday in two years.",
        "My holiday lasted two years."
      ],
      "answer": 0,
      "explain": "haven't … for two years means the last time was two years ago.",
      "explain_id": "Artinya terakhir liburan dua tahun yang lalu."
    }
  ],
  "test": [
    {
      "type": "mcq",
      "q": "How long ___ a vegetarian?",
      "options": [
        "are you",
        "have you been",
        "do you be",
        "you have been"
      ],
      "answer": 1,
      "explain": "This asks how long up to now, so use **have you been**.",
      "explain_id": "\"Sudah berapa lama\" dihitung sampai sekarang, jadi pakai **have you been**. *Are you* hanya bicara tentang keadaan saat ini."
    },
    {
      "type": "mcq",
      "q": "Dani ___ for this company since 2019.",
      "options": [
        "works",
        "is working",
        "has been working",
        "work"
      ],
      "answer": 2,
      "explain": "since 2019 runs up to now, so use **has been working**. *has worked* is also correct.",
      "explain_id": "*Since 2019* menarik waktunya dari 2019 sampai sekarang, jadi pakai **has been working**. *Works* dan *is working* tidak cocok dengan *since*."
    },
    {
      "type": "mcq",
      "q": "Which is correct?",
      "options": [
        "I've been liking K-pop since I was ten.",
        "I like K-pop since I was ten.",
        "I've liked K-pop since I was ten.",
        "I'm liking K-pop since I was ten."
      ],
      "answer": 2,
      "explain": "*like* is a state verb, so use **have liked**.",
      "explain_id": "*Since I was ten* butuh *have* + V3. *Like* menunjukkan perasaan, bukan kegiatan, jadi pakai **have liked**, bukan bentuk -ing."
    },
    {
      "type": "gap",
      "q": "My grandparents ___ (have) this house for fifty years.",
      "answer": [
        "have had",
        "'ve had",
        "My grandparents have had"
      ],
      "explain": "have means own, so use **have had**.",
      "explain_id": "*For fifty years* dihitung sampai sekarang. *Have* di sini artinya punya, jadi tidak pakai -ing. Bentuknya **have had**: *have*, lalu V3 *had*."
    },
    {
      "type": "gap",
      "q": "Bayu ___ (not / drink) coffee since last month.",
      "answer": [
        "hasn't drunk",
        "has not drunk",
        "Bayu hasn't drunk",
        "Bayu has not drunk",
        "hasn't been drinking",
        "has not been drinking",
        "Bayu hasn't been drinking"
      ],
      "explain": "The last time was last month, so use **hasn't drunk**.",
      "explain_id": "*Since last month* artinya dari bulan lalu sampai sekarang. Bayu belum minum kopi lagi, jadi pakai **hasn't drunk**."
    },
    {
      "type": "gap",
      "q": "How long ___ (you / live) in Medan?",
      "answer": [
        "have you lived",
        "have you been living"
      ],
      "explain": "With live, both forms are fine.",
      "explain_id": "*How long* menanyakan waktu dari dulu sampai sekarang, jadi *have* maju ke depan *you*: **have you lived**. *Have you been living* juga benar."
    },
    {
      "type": "order",
      "words": [
        "has",
        "always",
        "my",
        "mother",
        "worked",
        "hard"
      ],
      "answer": [
        "My mother has always worked hard.",
        "Has my mother always worked hard?"
      ],
      "explain": "always takes the simple: **has always worked**.",
      "explain_id": "*Always* duduk di antara *has* dan V3 *worked*. *Hard* menjelaskan cara kerjanya, jadi tempatnya di akhir."
    },
    {
      "type": "fix",
      "q": "I am a nurse for twelve years.",
      "answer": [
        "I have been a nurse for twelve years.",
        "I've been a nurse for twelve years."
      ],
      "explain": "for runs up to now, so use **have been**.",
      "explain_id": "\"Aku perawat selama 12 tahun\" dihitung sampai sekarang. *Am* tidak bisa memuat arti itu, jadi pakai **have been**."
    },
    {
      "type": "listen",
      "task": "mcq",
      "say": "How long have you had your cat?",
      "q": "What is the question about?",
      "options": [
        "How old the cat is",
        "How long the cat has been yours",
        "Where the cat lives"
      ],
      "answer": 1,
      "explain": "*have had* means owned from the start until now.",
      "explain_id": "*How long have you had your cat?* artinya \"Sudah berapa lama kamu punya kucing itu?\" *Had* di sini berarti memiliki. Umur kucing ditanya dengan *How old*."
    },
    {
      "type": "listen",
      "task": "type",
      "say": "It hasn't rained for six weeks.",
      "explain": "The order is hasn't + the past participle + for.",
      "explain_id": "Artinya: \"Sudah enam minggu tidak hujan.\" *Rained for* bersambung, jadi akhiran -ed-nya gampang terlewat."
    }
  ],
  "summary": {
    "en": [
      "With **how long**, for or since, use the present perfect, not the present: *How long have you been married?*",
      "State verbs like know, have (own), be and like take **have + past participle**: *I've known her for years.*",
      "Action verbs usually take **have been + -ing**: *She's been learning Korean since May.*",
      "With live and work, both forms are OK. With **always**, use the simple: *I've always lived here.*",
      "**haven't + past participle + since / for** tells you the last time: *I haven't eaten since breakfast.*"
    ],
    "id": [
      "Kalau ada berapa lama, *for* atau *since*, pakai **present perfect**. *How long are you married?* itu salah.",
      "*know*, *have* (punya), *be* dan *like* pakai **have + V3**, tanpa -ing.",
      "Kata kerja kegiatan seperti *learn*, *work* dan *drive* biasanya pakai *have been* + -ing.",
      "Kalau ada **always**, pakai simple: *She has always lived here.*",
      "\"Belum … sejak\" atau \"belum … selama\" jadi *haven't* + V3 + *since* atau *for*."
    ]
  }
});
