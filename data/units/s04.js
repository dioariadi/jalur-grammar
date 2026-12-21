registerUnit({
  "id": "s04",
  "hook": "In a shop you hold a T-shirt and say: *How much is **this**?* Then you point at shoes across the room: *And **those**?* Indonesian uses *ini* and *itu* for one or many. English also asks: one thing or more than one?",
  "hook_id": "Di toko kamu memegang kaos dan bertanya: *How much is this?* Lalu menunjuk sepatu di seberang ruangan: *And those?* Bahasa Indonesia cukup *ini* dan *itu*, untuk satu atau banyak. Bahasa Inggris punya empat kata: dekat atau jauh, **dan** satu atau banyak.",
  "explain": [
    {
      "heading": "Near or far? One or many?",
      "en": "Use **this** and **these** for things **near** you (often in your hand). Use **that** and **those** for things **far** from you (over there). **This / that** are for **one** thing. **These / those** are for **more than one**.",
      "visual": {
        "type": "table",
        "headers": ["", "One (singular)", "More than one (plural)"],
        "rows": [
          ["Near (here) 🤲", "this", "these"],
          ["Far (there) 👉", "that", "those"]
        ],
        "caption": "Two questions: near or far? one or many?"
      },
      "examples": [
        { "en": "This bag is heavy.", "note": "near, one" },
        { "en": "These cookies are delicious.", "note": "near, many" },
        { "en": "That car is Bayu's.", "note": "far, one" },
        { "en": "Those people are my neighbours.", "note": "far, many" }
      ],
      "id": "**this** = ini (satu, dekat). **these** = ini (banyak, dekat). **that** = itu (satu, jauh). **those** = itu (banyak, jauh). Bahasa Indonesia tidak membedakan satu dan banyak (*buku ini*, *buku-buku ini*). Bahasa Inggris wajib membedakan: *this book*, tapi **these books**."
    },
    {
      "heading": "Pictures: here and there",
      "en": "Look at the scene. The person is holding some things (near) and pointing at other things (far).",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "🤲📱", "en": "this phone (in my hand)", "id": "HP ini (di tanganku)" },
          { "emoji": "🤲🔑🔑", "en": "these keys (in my hand)", "id": "kunci-kunci ini (di tanganku)" },
          { "emoji": "👉🏠", "en": "that house (over there)", "id": "rumah itu (di sana)" },
          { "emoji": "👉🌳🌳", "en": "those trees (over there)", "id": "pohon-pohon itu (di sana)" }
        ],
        "caption": "Here → this / these. There → that / those."
      },
      "examples": [
        { "en": "Is this your phone?" },
        { "en": "Look at those trees! They're so tall." },
        { "en": "Who lives in that house?" }
      ],
      "id": "Bayangkan jarak dari dirimu. Yang ada di tangan atau dekat → *this / these*. Yang kamu tunjuk dari jauh → *that / those*."
    },
    {
      "heading": "With a noun or alone",
      "en": "You can use these words **before a noun** (this shirt) or **alone** (this). The verb follows the number: **this is**, **that is**, but **these are**, **those are**.",
      "form": "**This / That is** + one / **These / Those are** + more than one",
      "examples": [
        { "en": "This is my brother, Dani.", "note": "introducing a person: this is" },
        { "en": "These are my friends, Rina and Maya.", "note": "two people → these are" },
        { "en": "What's that? — It's a durian.", "note": "answer with it" },
        { "en": "Are those your shoes? — Yes, they are.", "note": "answer with they" }
      ],
      "id": "Kata-kata ini bisa dipakai **dengan** kata benda (*this shirt*) atau **sendiri** (*this*). Kata kerjanya ikut jumlah: *this is*, tapi **these are**. Untuk memperkenalkan orang, pakai **This is …**: *This is my mother* = Ini ibuku. Saat menjawab, ganti dengan **it** (satu) atau **they** (banyak)."
    },
    {
      "heading": "that for something just said",
      "en": "We also use **that** for something someone just said or did. It's very common in short replies.",
      "examples": [
        { "en": "I passed my exam! — That's great!" },
        { "en": "Thank you. — That's OK." },
        { "en": "That's a good idea." }
      ],
      "id": "**That's …** juga dipakai untuk menanggapi sesuatu yang baru saja dikatakan. *That's great!* = Wah, bagus! *That's OK* = Tidak apa-apa."
    }
  ],
  "when": {
    "uses": [
      { "en": "**One** thing **near** you → **this**.", "example": "This tea is sweet.", "id": "Satu benda yang dekat → this." },
      { "en": "**Many** things **near** you → **these**.", "example": "These shoes are new.", "id": "Banyak benda yang dekat → these." },
      { "en": "**One** thing **far** from you → **that**.", "example": "That building is the hospital.", "id": "Satu benda yang jauh → that." },
      { "en": "**Many** things **far** from you → **those**.", "example": "Those birds are beautiful.", "id": "Banyak benda yang jauh → those." },
      { "en": "To **introduce** someone → **This is …**", "example": "This is my wife, Sari.", "id": "Memperkenalkan orang → *This is …*" }
    ],
    "signals": ["here (near)", "there / over there (far)", "in my hand", "Look at …", "plural -s"],
    "pairs": [
      { "a": "this book", "b": "these books", "diff": "Both near. **this** = one; **these** = more than one.", "diff_id": "Sama-sama dekat. this = satu, these = banyak." },
      { "a": "this shirt (in my hand)", "b": "that shirt (on the wall)", "diff": "Both one. **this** = near; **that** = far.", "diff_id": "Sama-sama satu. this = dekat, that = jauh." },
      { "a": "That is my car.", "b": "Those are my cars.", "diff": "**that is** + one; **those are** + more than one.", "diff_id": "that is untuk satu; those are untuk banyak." }
    ]
  },
  "sim": {
    "title": "Simulation: this, that, these or those?",
    "intro": "Pick a thing and where it is. Watch the word change.",
    "controls": [
      { "name": "what", "label": "What?", "options": [ { "value": "phone", "label": "📱 a phone" }, { "value": "keys", "label": "🔑 some keys" }, { "value": "bag", "label": "👜 a bag" }, { "value": "shoes", "label": "👟 some shoes" } ] },
      { "name": "where", "label": "Where?", "options": [ { "value": "near", "label": "In my hand (near)" }, { "value": "far", "label": "Over there (far)" } ] }
    ],
    "results": {
      "phone|near": { "en": "**This** phone is new.", "note": "One + near → this", "id": "HP ini baru." },
      "phone|far": { "en": "**That** phone is new.", "note": "One + far → that", "id": "HP itu baru." },
      "keys|near": { "en": "**These** keys are mine.", "note": "Many + near → these (+ are)", "id": "Kunci-kunci ini punyaku." },
      "keys|far": { "en": "**Those** keys are mine.", "note": "Many + far → those (+ are)", "id": "Kunci-kunci itu punyaku." },
      "bag|near": { "en": "How much is **this** bag?", "note": "One + near → this", "id": "Tas ini berapa?" },
      "bag|far": { "en": "How much is **that** bag?", "note": "One + far → that", "id": "Tas itu berapa?" },
      "shoes|near": { "en": "**These** shoes are comfortable.", "note": "Many + near → these", "id": "Sepatu ini nyaman." },
      "shoes|far": { "en": "**Those** shoes are comfortable.", "note": "Many + far → those", "id": "Sepatu itu nyaman." }
    }
  },
  "mistakes": [
    { "wrong": "This books are interesting.", "right": "**These** books are interesting.", "why": "*books* is plural → **these**.", "why_id": "*books* jamak, jadi pakai **these**, bukan this." },
    { "wrong": "Those is my house.", "right": "**That** is my house.", "why": "One house → **that is**.", "why_id": "Satu rumah → **that is**. *Those* untuk banyak." },
    { "wrong": "These is my friend, Rina.", "right": "**This** is my friend, Rina.", "why": "One person → **this is**.", "why_id": "Memperkenalkan satu orang → **This is**." },
    { "wrong": "Look at that mountains!", "right": "Look at **those** mountains!", "why": "Many and far → **those**.", "why_id": "Gunungnya banyak dan jauh → **those**." }
  ],
  "vocab": [
    { "word": "here", "meaning": "di sini", "example": "Come here, please." },
    { "word": "over there", "meaning": "di sana", "example": "My car is over there." },
    { "word": "How much is…?", "meaning": "Berapa harganya…?", "example": "How much is this shirt?" },
    { "word": "heavy", "meaning": "berat", "example": "This box is heavy." },
    { "word": "comfortable", "meaning": "nyaman", "example": "These chairs are comfortable." },
    { "word": "neighbour", "meaning": "tetangga", "example": "Those people are our neighbours." },
    { "word": "Look at…", "meaning": "Lihat…", "example": "Look at that bird!" },
    { "word": "That's great!", "meaning": "Bagus sekali!", "example": "You got the job? That's great!" }
  ],
  "listening": [
    { "task": "type", "say": "These are my keys." },
    { "task": "type", "say": "How much is that bag?" },
    { "task": "mcq", "say": "Look at those birds!", "q": "What do you hear?", "options": ["Look at that bird!", "Look at those birds!", "Look at these birds!"], "answer": 1 },
    { "task": "mcq", "say": "This is my sister, Maya.", "q": "What is the speaker doing?", "options": ["introducing a person", "asking a price", "saying goodbye"], "answer": 0, "explain": "*This is …* introduces someone." },
    { "task": "mcq", "say": "Are these your glasses? Yes, they are.", "q": "Are the glasses near or far?", "options": ["near", "far"], "answer": 0, "explain": "*these* = near, more than one." }
  ],
  "practice": [
    { "type": "mcq", "q": "(in your hand) ___ apple is sweet.", "options": ["This", "These", "Those"], "answer": 0, "explain": "One + near → **This**.", "explain_id": "Satu + dekat → **This**." },
    { "type": "mcq", "q": "(far away) ___ cars are very old.", "options": ["That", "These", "Those"], "answer": 2, "explain": "Many + far → **Those**.", "explain_id": "Banyak + jauh → **Those**." },
    { "type": "mcq", "q": "(in your hand) ___ cookies are delicious.", "options": ["This", "These", "That"], "answer": 1, "explain": "Many + near → **These**.", "explain_id": "Banyak + dekat → **These**." },
    { "type": "mcq", "q": "(across the street) ___ restaurant is expensive.", "options": ["That", "Those", "These"], "answer": 0, "explain": "One + far → **That**.", "explain_id": "Satu + jauh → **That**." },
    { "type": "gap", "q": "(near) ___ are my parents.", "answer": ["These"], "explain": "Two people + near → **These are**.", "explain_id": "Dua orang + dekat → **These are**." },
    { "type": "gap", "q": "(far) ___ is the train station.", "answer": ["That"], "explain": "One building + far → **That is**.", "explain_id": "Satu bangunan + jauh → **That is**." },
    { "type": "gap", "q": "These shoes ___ (be) too small.", "answer": ["are", "'re", "These shoes are"], "explain": "*These* → **are**.", "explain_id": "*These* (jamak) → **are**." },
    { "type": "gap", "q": "Is that your bike? — Yes, ___ is.", "answer": ["it"], "explain": "Answer *that* with **it**.", "explain_id": "Jawab *that* dengan **it**." },
    { "type": "order", "words": ["is", "this", "my", "Dani", "brother"], "answer": ["This is my brother Dani.", "This is Dani my brother."], "explain": "Introduce: **This is** + person.", "explain_id": "Memperkenalkan: **This is** + orang." },
    { "type": "order", "words": ["those", "are", "yours", "bags"], "answer": ["Are those bags yours?", "Those bags are yours."], "explain": "Question: **Are** + those bags + yours?", "explain_id": "Pertanyaan: Are di depan." },
    { "type": "fix", "q": "This flowers are beautiful.", "answer": ["These flowers are beautiful.", "Those flowers are beautiful.", "This flower is beautiful."], "explain": "*flowers* is plural → **These** (or Those).", "explain_id": "*flowers* jamak → **These**." },
    { "type": "fix", "q": "Those is a good idea.", "answer": ["That is a good idea.", "That's a good idea.", "This is a good idea."], "explain": "One idea → **That's** a good idea.", "explain_id": "Satu ide → **That's** a good idea." }
  ],
  "test": [
    { "type": "mcq", "q": "(pointing at a mountain) ___ mountain is Merapi.", "options": ["This", "That", "These", "Those"], "answer": 1, "explain": "One + far → **That**." },
    { "type": "mcq", "q": "(holding two tickets) ___ are our tickets.", "options": ["This", "That", "These", "Those"], "answer": 2, "explain": "Many + near → **These**." },
    { "type": "mcq", "q": "My friend says, 'I'm getting married!' You say:", "options": ["This is great!", "That's great!", "Those are great!", "These great!"], "answer": 1, "explain": "Reply to news → **That's great!**" },
    { "type": "gap", "q": "(far) Who are ___ people?", "answer": ["those"], "explain": "Many + far → **those**." },
    { "type": "gap", "q": "(in your hand) How much is ___ T-shirt?", "answer": ["this"], "explain": "One + near → **this**." },
    { "type": "gap", "q": "Those glasses ___ (not / be) mine.", "answer": ["aren't", "are not", "Those glasses aren't", "Those glasses are not"], "explain": "*Those* → **aren't**." },
    { "type": "order", "words": ["are", "these", "keys", "your"], "answer": ["Are these your keys?", "These are your keys."], "explain": "**Are these** + your keys?" },
    { "type": "fix", "q": "These is my cousin, Bayu.", "answer": ["This is my cousin, Bayu.", "This is my cousin Bayu."], "explain": "One person → **This is**." },
    { "type": "fix", "q": "Look at that birds!", "answer": ["Look at those birds!", "Look at that bird!"], "explain": "Many + far → **those** birds." },
    { "type": "listen", "task": "type", "say": "Those are my neighbours.", "explain": "*Those are* = many people, far away." }
  ],
  "summary": {
    "en": [
      "Near: **this** (one), **these** (many). Far: **that** (one), **those** (many).",
      "**this / that is**; **these / those are**.",
      "Introduce people: **This is** my friend, Rina.",
      "Answer with **it** (one) or **they** (many): Is that yours? — Yes, it is.",
      "Reply to news: **That's** great! **That's** OK."
    ],
    "id": [
      "Dekat: **this** (satu), **these** (banyak).",
      "Jauh: **that** (satu), **those** (banyak).",
      "Bahasa Indonesia cukup *ini/itu*. Bahasa Inggris wajib membedakan satu dan banyak.",
      "*these/those* + **are**: *These books are new*.",
      "Kenalkan orang dengan *This is …*."
    ]
  }
});
