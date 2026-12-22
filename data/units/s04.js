registerUnit({
  "id": "s04",
  "hook": "In a shop you hold a T-shirt and say: *How much is **this**?* Then you point at shoes across the room: *And **those**?* Indonesian uses *ini* and *itu* for one thing or many. English also asks a second question: one thing or more than one?",
  "hook_id": "Di toko kamu memegang kaos dan bertanya: *How much is this?* (Yang ini berapa?) Lalu kamu menunjuk sepatu di seberang ruangan: *And those?* (Kalau yang itu?) Bahasa Indonesia cukup pakai *ini* dan *itu*, entah bendanya satu atau banyak. Bahasa Inggris punya empat kata, karena harus memilih dekat atau jauh sekaligus satu atau banyak.",
  "explain": [
    {
      "heading": "Near or far? One or many?",
      "en": "Use this and these for things near you, often in your hand. Use that and those for things far from you, over there. This and that are for one thing. **These** and **those** are for more than one.",
      "visual": {
        "type": "table",
        "headers": [
          "",
          "One (singular)",
          "More than one (plural)"
        ],
        "rows": [
          [
            "Near (here) 🤲",
            "this",
            "these"
          ],
          [
            "Far (there) 👉",
            "that",
            "those"
          ]
        ],
        "caption": "Ask two questions: near or far, and one or many?"
      },
      "examples": [
        {
          "en": "This bag is heavy.",
          "note": "The thing is near, and there is one."
        },
        {
          "en": "These cookies are delicious.",
          "note": "The things are near, and there are many."
        },
        {
          "en": "That car is Bayu's.",
          "note": "The thing is far, and there is one."
        },
        {
          "en": "Those people are my neighbours.",
          "note": "The things are far, and there are many."
        }
      ],
      "id": "*This* artinya ini, untuk satu benda yang dekat, dan *these* juga ini, tapi untuk banyak benda. *That* artinya itu, untuk satu benda yang jauh, dan *those* untuk banyak benda yang jauh. Bahasa Indonesia tidak membedakan satu dan banyak (*buku ini*, *buku-buku ini*). Bahasa Inggris harus membedakannya: *this book*, tapi **these books**."
    },
    {
      "heading": "Pictures: here and there",
      "en": "Look at the scene. The person holds some things near them and points at other things far away.",
      "visual": {
        "type": "scene",
        "items": [
          {
            "emoji": "🤲📱",
            "en": "this phone (in my hand)",
            "id": "HP ini (di tanganku)"
          },
          {
            "emoji": "🤲🔑🔑",
            "en": "these keys (in my hand)",
            "id": "kunci-kunci ini (di tanganku)"
          },
          {
            "emoji": "👉🏠",
            "en": "that house (over there)",
            "id": "rumah itu (di sana)"
          },
          {
            "emoji": "👉🌳🌳",
            "en": "those trees (over there)",
            "id": "pohon-pohon itu (di sana)"
          }
        ],
        "caption": "Use this or these for things here, and that or those for things there."
      },
      "examples": [
        {
          "en": "Is this your phone?"
        },
        {
          "en": "Look at those trees! They're so tall."
        },
        {
          "en": "Who lives in that house?"
        }
      ],
      "id": "Bayangkan jaraknya dari dirimu. Kalau bendanya ada di tangan atau dekat, pakai *this* atau *these*. Kalau kamu menunjuknya dari jauh, pakai *that* atau *those*."
    },
    {
      "heading": "With a noun or alone",
      "en": "You can use these words before a noun (this shirt) or alone (this). The verb follows the number. Say *this is* and *that is*, but **these are** and **those are**.",
      "form": "**This / That is** + one / **These / Those are** + more than one",
      "examples": [
        {
          "en": "This is my brother, Dani.",
          "note": "To introduce a person, say this is."
        },
        {
          "en": "These are my friends, Rina and Maya.",
          "note": "Two people take these are."
        },
        {
          "en": "What's that? — It's a durian.",
          "note": "The answer uses it."
        },
        {
          "en": "Are those your shoes? — Yes, they are.",
          "note": "The answer uses they."
        }
      ],
      "id": "Kata-kata ini bisa dipakai bersama kata benda (*this shirt*) atau sendirian (*this*). Kata kerjanya ikut jumlah: *this is*, tapi **these are**. Untuk memperkenalkan orang, pakai *This is …*, misalnya *This is my mother* (ini ibuku). Waktu menjawab, ganti katanya dengan *it* untuk satu atau *they* untuk banyak."
    },
    {
      "heading": "That for something someone said",
      "en": "We also use **that** for something that someone said or did a moment ago. You hear it often in short replies.",
      "examples": [
        {
          "en": "I passed my exam! — That's great!"
        },
        {
          "en": "Thank you. — That's OK."
        },
        {
          "en": "That's a good idea."
        }
      ],
      "id": "*That's …* juga dipakai untuk menanggapi omongan orang yang baru saja kamu dengar. *That's great!* artinya kurang lebih \"Wah, bagus!\", dan *That's OK* artinya \"Tidak apa-apa\"."
    }
  ],
  "when": {
    "uses": [
      {
        "en": "When there is one thing near you, use **this**.",
        "example": "This tea is sweet.",
        "id": "Kalau ada satu benda di dekatmu, pakai this."
      },
      {
        "en": "When there are many things near you, use **these**.",
        "example": "These shoes are new.",
        "id": "Kalau ada banyak benda di dekatmu, pakai these."
      },
      {
        "en": "When there is one thing far from you, use **that**.",
        "example": "That building is the hospital.",
        "id": "Kalau ada satu benda yang jauh darimu, pakai that."
      },
      {
        "en": "When there are many things far from you, use **those**.",
        "example": "Those birds are beautiful.",
        "id": "Kalau ada banyak benda yang jauh darimu, pakai those."
      },
      {
        "en": "When you introduce someone, say **This is …**",
        "example": "This is my wife, Sari.",
        "id": "Kalau kamu memperkenalkan seseorang, pakai *This is …*"
      }
    ],
    "signals": [
      "here (near)",
      "there / over there (far)",
      "in my hand",
      "Look at …",
      "plural -s"
    ],
    "pairs": [
      {
        "a": "this book",
        "b": "these books",
        "diff": "Both sentences are about things near you. The first has one thing (**this**), and the second has more than one (**these**).",
        "diff_id": "Dua kalimat ini sama-sama tentang benda yang dekat. Kalimat pertama bendanya satu, jadi pakai this. Kalimat kedua bendanya banyak, jadi pakai these."
      },
      {
        "a": "this shirt (in my hand)",
        "b": "that shirt (on the wall)",
        "diff": "Both sentences are about one thing. The first thing is near (**this**), and the second is far (**that**).",
        "diff_id": "Dua kalimat ini sama-sama tentang satu benda. Di kalimat pertama bendanya dekat (this), di kalimat kedua bendanya jauh (that)."
      },
      {
        "a": "That is my car.",
        "b": "Those are my cars.",
        "diff": "The first sentence has one thing, so it uses **that is**. The second has more than one, so it uses **those are**.",
        "diff_id": "Kalimat pertama bendanya satu, jadi pakai *that is*. Kalimat kedua bendanya banyak, jadi pakai *those are*."
      }
    ]
  },
  "sim": {
    "title": "Simulation: this, that, these or those?",
    "intro": "Pick a thing and where it is. Watch the word change.",
    "controls": [
      {
        "name": "what",
        "label": "What?",
        "options": [
          {
            "value": "phone",
            "label": "📱 a phone"
          },
          {
            "value": "keys",
            "label": "🔑 some keys"
          },
          {
            "value": "bag",
            "label": "👜 a bag"
          },
          {
            "value": "shoes",
            "label": "👟 some shoes"
          }
        ]
      },
      {
        "name": "where",
        "label": "Where?",
        "options": [
          {
            "value": "near",
            "label": "In my hand (near)"
          },
          {
            "value": "far",
            "label": "Over there (far)"
          }
        ]
      }
    ],
    "results": {
      "phone|near": {
        "en": "**This** phone is new.",
        "note": "It is one thing and it is near, so use this.",
        "id": "HP ini baru."
      },
      "phone|far": {
        "en": "**That** phone is new.",
        "note": "It is one thing and it is far, so use that.",
        "id": "HP itu baru."
      },
      "keys|near": {
        "en": "**These** keys are mine.",
        "note": "They are many and near, so use these, with are.",
        "id": "Kunci-kunci ini punyaku."
      },
      "keys|far": {
        "en": "**Those** keys are mine.",
        "note": "They are many and far, so use those, with are.",
        "id": "Kunci-kunci itu punyaku."
      },
      "bag|near": {
        "en": "How much is **this** bag?",
        "note": "It is one thing and it is near, so use this.",
        "id": "Tas ini berapa?"
      },
      "bag|far": {
        "en": "How much is **that** bag?",
        "note": "It is one thing and it is far, so use that.",
        "id": "Tas itu berapa?"
      },
      "shoes|near": {
        "en": "**These** shoes are comfortable.",
        "note": "They are many and near, so use these.",
        "id": "Sepatu ini nyaman."
      },
      "shoes|far": {
        "en": "**Those** shoes are comfortable.",
        "note": "They are many and far, so use those.",
        "id": "Sepatu itu nyaman."
      }
    }
  },
  "mistakes": [
    {
      "wrong": "This books are interesting.",
      "right": "**These** books are interesting.",
      "why": "*books* is plural, so the word must be **these**.",
      "why_id": "*Books* itu jamak, jadi pakai **these**, bukan this."
    },
    {
      "wrong": "Those is my house.",
      "right": "**That** is my house.",
      "why": "There is one house, so use **that is**. Those is for more than one.",
      "why_id": "Rumahnya cuma satu, jadi pakai **that is**. *Those* untuk benda yang banyak."
    },
    {
      "wrong": "These is my friend, Rina.",
      "right": "**This** is my friend, Rina.",
      "why": "You introduce one person, so use **this is**.",
      "why_id": "Yang diperkenalkan cuma satu orang, jadi pakai **This is**."
    },
    {
      "wrong": "Look at that mountains!",
      "right": "Look at **those** mountains!",
      "why": "The mountains are many and far away, so use **those**.",
      "why_id": "Gunungnya banyak dan letaknya jauh, jadi pakai **those**."
    }
  ],
  "vocab": [
    {
      "word": "here",
      "meaning": "di sini",
      "example": "Come here, please."
    },
    {
      "word": "over there",
      "meaning": "di sana",
      "example": "My car is over there."
    },
    {
      "word": "How much is…?",
      "meaning": "Berapa harganya…?",
      "example": "How much is this shirt?"
    },
    {
      "word": "heavy",
      "meaning": "berat",
      "example": "This box is heavy."
    },
    {
      "word": "comfortable",
      "meaning": "nyaman",
      "example": "These chairs are comfortable."
    },
    {
      "word": "neighbour",
      "meaning": "tetangga",
      "example": "Those people are our neighbours."
    },
    {
      "word": "Look at…",
      "meaning": "Lihat…",
      "example": "Look at that bird!"
    },
    {
      "word": "That's great!",
      "meaning": "Bagus sekali!",
      "example": "You got the job? That's great!"
    }
  ],
  "listening": [
    {
      "task": "type",
      "say": "These are my keys.",
      "explain_id": "Artinya: \"Ini kunci-kunciku.\" *These* bunyinya panjang, seperti \"diiz\". Kalau pendek, seperti \"dis\", itu *this* untuk satu benda."
    },
    {
      "task": "type",
      "say": "How much is that bag?",
      "explain_id": "Artinya: \"Tas itu berapa harganya?\" *How much is* diucapkan menyambung, jadi *is* gampang terlewat."
    },
    {
      "task": "mcq",
      "say": "Look at those birds!",
      "q": "What do you hear?",
      "options": [
        "Look at that bird!",
        "Look at those birds!",
        "Look at these birds!"
      ],
      "answer": 1,
      "explain_id": "Ada dua petunjuk: *those* (itu, jauh dan banyak) dan -s di *birds*. *These* juga untuk banyak, tapi yang dekat."
    },
    {
      "task": "mcq",
      "say": "This is my sister, Maya.",
      "q": "What is the speaker doing?",
      "options": [
        "introducing a person",
        "asking a price",
        "saying goodbye"
      ],
      "answer": 0,
      "explain": "You use *This is …* to introduce someone.",
      "explain_id": "*This is my sister, Maya* artinya \"Ini kakakku/adikku, Maya\". Bahasa Inggris memakai *This is* untuk mengenalkan orang."
    },
    {
      "task": "mcq",
      "say": "Are these your glasses? Yes, they are.",
      "q": "Are the glasses near or far?",
      "options": [
        "near",
        "far"
      ],
      "answer": 0,
      "explain": "*these* means more than one thing, near you.",
      "explain_id": "Pertanyaannya *Are these your glasses?* Kata *these* dipakai untuk benda jamak yang dekat dengan pembicara."
    }
  ],
  "practice": [
    {
      "type": "mcq",
      "q": "(in your hand) ___ apple is sweet.",
      "options": [
        "This",
        "These",
        "Those"
      ],
      "answer": 0,
      "explain": "It is one thing and near, so use **This**.",
      "explain_id": "Bendanya satu dan dekat, jadi pakai **This**."
    },
    {
      "type": "mcq",
      "q": "(far away) ___ cars are very old.",
      "options": [
        "That",
        "These",
        "Those"
      ],
      "answer": 2,
      "explain": "They are many and far, so use **Those**.",
      "explain_id": "Bendanya banyak dan jauh, jadi pakai **Those**."
    },
    {
      "type": "mcq",
      "q": "(in your hand) ___ cookies are delicious.",
      "options": [
        "This",
        "These",
        "That"
      ],
      "answer": 1,
      "explain": "They are many and near, so use **These**.",
      "explain_id": "Bendanya banyak dan dekat, jadi pakai **These**."
    },
    {
      "type": "mcq",
      "q": "(across the street) ___ restaurant is expensive.",
      "options": [
        "That",
        "Those",
        "These"
      ],
      "answer": 0,
      "explain": "It is one thing and far, so use **That**.",
      "explain_id": "Bendanya satu dan jauh, jadi pakai **That**."
    },
    {
      "type": "gap",
      "q": "(near) ___ are my parents.",
      "answer": [
        "These"
      ],
      "explain": "There are two people near you, so use **These are**.",
      "explain_id": "Ada dua orang di dekatmu, jadi pakai **These are**."
    },
    {
      "type": "gap",
      "q": "(far) ___ is the train station.",
      "answer": [
        "That"
      ],
      "explain": "There is one building far away, so use **That is**.",
      "explain_id": "Bangunannya satu dan jauh, jadi pakai **That is**."
    },
    {
      "type": "gap",
      "q": "These shoes ___ (be) too small.",
      "answer": [
        "are",
        "'re",
        "These shoes are"
      ],
      "explain": "*These* is plural, so it takes **are**.",
      "explain_id": "*These* itu jamak, jadi pakai **are**."
    },
    {
      "type": "gap",
      "q": "Is that your bike? — Yes, ___ is.",
      "answer": [
        "it"
      ],
      "explain": "A question with *that* gets an answer with **it**.",
      "explain_id": "Pertanyaan dengan *that* dijawab dengan **it**."
    },
    {
      "type": "order",
      "words": [
        "is",
        "this",
        "my",
        "Dani",
        "brother"
      ],
      "answer": [
        "This is my brother Dani.",
        "This is Dani my brother."
      ],
      "explain": "To introduce a person, use **This is**.",
      "explain_id": "Untuk memperkenalkan orang, pakai **This is**."
    },
    {
      "type": "order",
      "words": [
        "those",
        "are",
        "yours",
        "bags"
      ],
      "answer": [
        "Are those bags yours?",
        "Those bags are yours."
      ],
      "explain": "In the question, **Are** comes first, then those bags, then yours.",
      "explain_id": "Di pertanyaan, *Are* ada di depan."
    },
    {
      "type": "fix",
      "q": "This flowers are beautiful.",
      "answer": [
        "These flowers are beautiful.",
        "Those flowers are beautiful.",
        "This flower is beautiful."
      ],
      "explain": "*flowers* is plural, so use **These** (or Those).",
      "explain_id": "*Flowers* itu jamak, jadi pakai **These**."
    },
    {
      "type": "fix",
      "q": "Those is a good idea.",
      "answer": [
        "That is a good idea.",
        "That's a good idea.",
        "This is a good idea."
      ],
      "explain": "It is one idea, so say **That's** a good idea.",
      "explain_id": "Idenya cuma satu, jadi bilang **That's** a good idea."
    }
  ],
  "test": [
    {
      "type": "mcq",
      "q": "(pointing at a mountain) ___ mountain is Merapi.",
      "options": [
        "This",
        "That",
        "These",
        "Those"
      ],
      "answer": 1,
      "explain": "It is one thing and far, so use **That**.",
      "explain_id": "Gunungnya satu dan jauh, sampai harus ditunjuk. Jadi \"itu\" di sini **That**. *Those* juga jauh, tapi untuk yang banyak."
    },
    {
      "type": "mcq",
      "q": "(holding two tickets) ___ are our tickets.",
      "options": [
        "This",
        "That",
        "These",
        "Those"
      ],
      "answer": 2,
      "explain": "They are many and near, so use **These**.",
      "explain_id": "Tiketnya dua dan ada di tanganmu. Untuk benda jamak yang dekat, pakai **These**. *This* hanya untuk satu benda."
    },
    {
      "type": "mcq",
      "q": "My friend calls and says, 'I passed the exam!' I say: '___ great news!'",
      "options": [
        "These are",
        "That's",
        "Those are",
        "This are"
      ],
      "answer": 1,
      "explain": "You reply to news from another person, so say **That's**. *News* is singular in English.",
      "explain_id": "Kamu menanggapi kabar dari orang lain, jadi pakai **That's**. *News* berakhiran -s, tapi dihitung satu, jadi bukan *these* atau *those*."
    },
    {
      "type": "gap",
      "q": "(far) Who are ___ people?",
      "answer": [
        "those"
      ],
      "explain": "They are many and far, so use **those**.",
      "explain_id": "*People* artinya banyak orang, dan mereka jauh. Jadi pakai **those**. *That* hanya untuk satu orang atau benda."
    },
    {
      "type": "gap",
      "q": "(in your hand) How much is ___ T-shirt?",
      "answer": [
        "this"
      ],
      "explain": "It is one thing and near, so use **this**.",
      "explain_id": "Kaosnya satu dan sedang kamu pegang. \"Kaos ini\" jadi **this** T-shirt, dengan *this* di depan bendanya."
    },
    {
      "type": "gap",
      "q": "Those glasses ___ (not / be) mine.",
      "answer": [
        "aren't",
        "are not",
        "Those glasses aren't",
        "Those glasses are not"
      ],
      "explain": "*Those* takes **aren't**.",
      "explain_id": "*Those glasses* dihitung jamak, jadi pasangannya *are*. Bentuk negatifnya **aren't**."
    },
    {
      "type": "order",
      "words": [
        "are",
        "these",
        "keys",
        "your"
      ],
      "answer": [
        "Are these your keys?",
        "These are your keys."
      ],
      "explain": "The question starts with **Are these**, then your keys.",
      "explain_id": "Ini pertanyaan, jadi **Are** pindah ke depan *these*. Sesudah itu baru *your keys*."
    },
    {
      "type": "fix",
      "q": "These is my cousin, Bayu.",
      "answer": [
        "This is my cousin, Bayu.",
        "This is my cousin Bayu."
      ],
      "explain": "You introduce one person, so use **This is**.",
      "explain_id": "\"Ini\" dalam bahasa Indonesia sama untuk satu atau banyak. Di sini yang dikenalkan cuma Bayu, jadi pakai **This is**."
    },
    {
      "type": "fix",
      "q": "Look at that birds!",
      "answer": [
        "Look at those birds!",
        "Look at that bird!"
      ],
      "explain": "The birds are many and far, so use **those** birds.",
      "explain_id": "Akhiran -s di *birds* menunjukkan burungnya banyak. Karena itu *that* harus jadi **those**."
    },
    {
      "type": "listen",
      "task": "type",
      "say": "Those are my neighbours.",
      "explain": "*Those are* means many people, far away.",
      "explain_id": "Artinya: \"Itu tetangga-tetanggaku.\" *Those* bunyinya \"douz\", beda dengan *these* yang bunyinya \"diiz\". Jangan lupa -s di *neighbours*."
    }
  ],
  "summary": {
    "en": [
      "For things near you, use **this** (one) or these (many). For things far away, use **that** (one) or those (many).",
      "Say this is and that is, but **these are** and those are.",
      "To introduce someone, say **This is** my friend, Rina.",
      "Answer with **it** for one thing or **they** for many: Is that yours? Yes, it is.",
      "To reply to news, say **That's** great! or That's OK."
    ],
    "id": [
      "Dekat: **this** (satu), **these** (banyak).",
      "Jauh: **that** (satu), **those** (banyak).",
      "Bahasa Indonesia cukup *ini* dan *itu*, tapi bahasa Inggris harus membedakan satu dan banyak.",
      "*These* dan *those* pakai **are**: *These books are new*.",
      "Untuk memperkenalkan orang, pakai *This is …*."
    ]
  }
});
