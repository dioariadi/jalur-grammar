registerUnit({
  "id": "s05",
  "hook": "A friend asks about your new boarding house (kos). You say: ***There's** a bed and a desk. **There are** two windows. **There isn't** a kitchen.* In Indonesian you just say *ada* and *tidak ada*. English uses **there is** and **there are**.",
  "hook_id": "Temanmu bertanya tentang kos barumu. Kamu bilang: *Ada kasur dan meja. Ada dua jendela. Tidak ada dapur.* Dalam bahasa Inggris, *ada* untuk menyatakan keberadaan = **there is / there are**.",
  "explain": [
    {
      "heading": "there is (one) / there are (many)",
      "en": "Use **there is** / **there are** to say that something **exists** in a place. Use **there is** for one thing. Use **there are** for more than one. The short form of *there is* is **there's**.",
      "form": "**There is** + a / an + one thing  /  **There are** + two, some, many + plural",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "🛏️", "en": "There's a bed.", "id": "Ada (sebuah) kasur." },
          { "emoji": "🪟🪟", "en": "There are two windows.", "id": "Ada dua jendela." },
          { "emoji": "📚", "en": "There are some books.", "id": "Ada beberapa buku." },
          { "emoji": "💡", "en": "There's a lamp.", "id": "Ada lampu." },
          { "emoji": "🚫🍳", "en": "There isn't a kitchen.", "id": "Tidak ada dapur." }
        ],
        "caption": "My room in the kos."
      },
      "examples": [
        { "en": "There's a bank near my house.", "note": "one → there's" },
        { "en": "There are five people in my family.", "note": "many → there are" },
        { "en": "There's a problem with my phone." }
      ],
      "id": "*Ada* yang artinya *sesuatu berada di suatu tempat* = **there is / there are**. Satu benda → **there is** (singkatnya *there's*). Lebih dari satu → **there are**. Kata *there* di sini **tidak berarti 'di sana'**. Itu hanya pembuka kalimat."
    },
    {
      "heading": "Not 'have' and not 'is there' at the start",
      "en": "Indonesian speakers often say *In my room have a bed* or *Is a bed in my room*. In English, start with **There is / There are**. Use *have* only when a person owns something (unit s06).",
      "visual": {
        "type": "compare",
        "left": { "title": "Indonesian", "items": ["Di kamarku **ada** kasur.", "**Ada** dua jendela.", "**Ada** apa?"] },
        "right": { "title": "English", "items": ["**There's** a bed in my room.", "**There are** two windows.", "What's wrong? / What is it?"] },
        "caption": "ada (exists somewhere) → there is / there are. ada (someone owns it) → have."
      },
      "examples": [
        { "en": "There's a cat on the roof.", "note": "not: Have a cat on the roof." },
        { "en": "There are many malls in Jakarta.", "note": "also correct: Jakarta has many malls" },
        { "en": "I have a cat.", "note": "a person owns it → have" }
      ],
      "id": "Kata *ada* dalam bahasa Indonesia punya dua arti. (1) **Ada di suatu tempat** → *there is / there are*: *Di meja ada buku* = **There's a book on the table**. (2) **Seseorang punya** → *have*: *Aku ada mobil* = **I have a car**. Jangan memulai kalimat dengan *Have*: *Have a book on the table* salah."
    },
    {
      "heading": "Negatives: there isn't / there aren't + any",
      "en": "For a negative, use **there isn't** (one) or **there aren't** (many). With plurals, we usually add **any**. We also use **any** with things we can't count, like water, rice or money.",
      "form": "**There isn't** a / an … / **There aren't any** + plural / **There isn't any** + water, rice, money",
      "visual": {
        "type": "table",
        "headers": ["", "Positive", "Negative"],
        "rows": [
          ["one", "There's a chair.", "There isn't a chair."],
          ["many", "There are some chairs.", "There aren't any chairs."],
          ["can't count (water, money)", "There's some water.", "There isn't any water."]
        ],
        "caption": "some = in positive sentences. any = in negatives and questions."
      },
      "examples": [
        { "en": "There isn't a lift in this building." },
        { "en": "There aren't any buses after 10 pm." },
        { "en": "There isn't any milk in the fridge.", "note": "milk: can't count → isn't any" }
      ],
      "id": "Negatif: **there isn't** (satu) dan **there aren't** (banyak). Untuk jamak, biasanya tambah **any**: *There aren't any buses* = Tidak ada bus sama sekali. Benda yang **tidak bisa dihitung** (air, nasi, uang, susu) memakai **is**, walaupun jumlahnya banyak: *There's some water*, *There isn't any money*."
    },
    {
      "heading": "Questions and short answers",
      "en": "For a question, put **is / are** before **there**. Use **any** in questions with plurals. Short answers: **Yes, there is. / No, there isn't.** To ask about number, use **How many … are there?**",
      "form": "**Is there** a …? / **Are there any** …? / **How many** … **are there**?",
      "examples": [
        { "en": "Is there an ATM near here? — Yes, there is." },
        { "en": "Are there any good restaurants in this street? — No, there aren't." },
        { "en": "How many students are there in your class? — There are thirty." }
      ],
      "id": "Untuk bertanya, tukar posisinya: **Is there …?** / **Are there …?** *Is there an ATM near here?* = Ada ATM di dekat sini? Jawab pendek: *Yes, there is* / *No, there isn't*. Untuk bertanya jumlah: *How many … are there?* = Ada berapa …?"
    }
  ],
  "when": {
    "uses": [
      { "en": "Say that something **exists** in a place, for the first time.", "example": "There's a new café on my street.", "id": "Mengatakan sesuatu **ada** di suatu tempat." },
      { "en": "**Describe** a room, a town, a picture.", "example": "There are two beds and a TV in the room.", "id": "Menggambarkan ruangan, kota, gambar." },
      { "en": "**Ask** if something is available.", "example": "Is there Wi-Fi here?", "id": "Bertanya apakah sesuatu tersedia." },
      { "en": "Ask or say **how many**.", "example": "How many people are there?", "id": "Bertanya atau menyebut **jumlah**." }
    ],
    "signals": ["a / an", "some", "any", "How many…?", "in / on / near + place"],
    "pairs": [
      { "a": "There's a car outside.", "b": "I have a car.", "diff": "Left: it exists in a place → **there is**. Right: I own it → **have**.", "diff_id": "Kiri: ada di suatu tempat → there is. Kanan: milik seseorang → have." },
      { "a": "There's a book on the table.", "b": "There are some books on the table.", "diff": "**There's** + one; **There are** + more than one.", "diff_id": "There's untuk satu; there are untuk banyak." },
      { "a": "There are some eggs.", "b": "There aren't any eggs.", "diff": "**some** in positive sentences; **any** in negatives and questions.", "diff_id": "*some* untuk kalimat positif; *any* untuk negatif dan pertanyaan." },
      { "a": "There's a park over there.", "b": "The park is over there.", "diff": "Left: new information (a park exists). Right: we already know the park; we say **where** it is.", "diff_id": "Kiri: info baru, ada taman. Kanan: kita sudah tahu tamannya, hanya menyebut lokasinya." }
    ]
  },
  "sim": {
    "title": "Simulation: what's in the fridge?",
    "intro": "Pick a thing and a sentence type. Watch is / are and a / some / any change.",
    "controls": [
      { "name": "what", "label": "What?", "options": [ { "value": "one", "label": "🍉 one watermelon" }, { "value": "many", "label": "🥚 eggs (many)" }, { "value": "mass", "label": "🥛 milk (can't count)" } ] },
      { "name": "type", "label": "Sentence type", "options": [ { "value": "pos", "label": "Positive" }, { "value": "neg", "label": "Negative" }, { "value": "q", "label": "Question" } ] }
    ],
    "results": {
      "one|pos": { "en": "**There's a** watermelon in the fridge.", "note": "One → there is + a", "id": "Ada semangka di kulkas." },
      "one|neg": { "en": "**There isn't a** watermelon in the fridge.", "note": "One, negative → there isn't + a", "id": "Tidak ada semangka di kulkas." },
      "one|q": { "en": "**Is there a** watermelon in the fridge?", "note": "Question → Is there + a", "id": "Ada semangka di kulkas?" },
      "many|pos": { "en": "**There are some** eggs in the fridge.", "note": "Many → there are + some", "id": "Ada beberapa telur di kulkas." },
      "many|neg": { "en": "**There aren't any** eggs in the fridge.", "note": "Many, negative → there aren't + any", "id": "Tidak ada telur sama sekali di kulkas." },
      "many|q": { "en": "**Are there any** eggs in the fridge?", "note": "Question → Are there + any", "id": "Ada telur di kulkas?" },
      "mass|pos": { "en": "**There's some** milk in the fridge.", "note": "Can't count → is + some", "id": "Ada susu di kulkas." },
      "mass|neg": { "en": "**There isn't any** milk in the fridge.", "note": "Can't count, negative → isn't + any", "id": "Tidak ada susu di kulkas." },
      "mass|q": { "en": "**Is there any** milk in the fridge?", "note": "Can't count, question → Is there + any", "id": "Ada susu di kulkas?" }
    }
  },
  "mistakes": [
    { "wrong": "Have a bank near my house.", "right": "**There's** a bank near my house.", "why": "To say something exists in a place, use **there is / are**, not have.", "why_id": "*Ada bank* → **There's a bank**. Jangan terjemahkan *ada* jadi *have* kalau maksudnya keberadaan." },
    { "wrong": "There is three bedrooms.", "right": "There **are** three bedrooms.", "why": "More than one → **there are**.", "why_id": "Lebih dari satu → **there are**." },
    { "wrong": "There aren't some apples.", "right": "There aren't **any** apples.", "why": "In negatives, use **any**, not some.", "why_id": "Kalimat negatif pakai **any**." },
    { "wrong": "Is a hospital in this town?", "right": "**Is there** a hospital in this town?", "why": "The question needs **there**: Is there …?", "why_id": "Jangan lupa kata **there**: *Is there …?*" },
    { "wrong": "There are many waters.", "right": "There **is** a lot of water.", "why": "*water* can't be counted → **is**, no -s.", "why_id": "Air tidak bisa dihitung, jadi pakai **is** dan tanpa -s." }
  ],
  "vocab": [
    { "word": "near here", "meaning": "di dekat sini", "example": "Is there a pharmacy near here?" },
    { "word": "fridge", "meaning": "kulkas", "example": "There isn't any milk in the fridge." },
    { "word": "some", "meaning": "beberapa, sedikit", "example": "There are some chairs outside." },
    { "word": "any", "meaning": "(sama sekali) — untuk negatif dan tanya", "example": "Are there any questions?" },
    { "word": "How many…?", "meaning": "Berapa (banyak)…?", "example": "How many rooms are there?" },
    { "word": "lift", "meaning": "lift", "example": "There isn't a lift in my building." },
    { "word": "pharmacy", "meaning": "apotek", "example": "There's a pharmacy on the corner." },
    { "word": "traffic jam", "meaning": "kemacetan", "example": "There's a traffic jam on Jalan Sudirman." }
  ],
  "listening": [
    { "task": "type", "say": "There's a cat under the table." },
    { "task": "type", "say": "Are there any eggs?" },
    { "task": "mcq", "say": "There aren't any buses tonight.", "q": "Can you take a bus tonight?", "options": ["Yes, many buses.", "No, there are no buses.", "Yes, one bus."], "answer": 1, "explain": "*There aren't any* = there are no buses." },
    { "task": "mcq", "say": "How many people are there in your family? There are four.", "q": "How many people are in the family?", "options": ["three", "four", "five"], "answer": 1 },
    { "task": "mcq", "say": "Is there an ATM near here? Yes, there is.", "q": "What do you hear?", "options": ["Is there an ATM near here?", "Is that an ATM near here?", "Are there ATMs near here?"], "answer": 0 }
  ],
  "practice": [
    { "type": "mcq", "q": "___ a supermarket near my house.", "options": ["There is", "There are", "Have"], "answer": 0, "explain": "One supermarket → **There is**.", "explain_id": "Satu supermarket → **There is**." },
    { "type": "mcq", "q": "___ two cats in the garden.", "options": ["There is", "There are", "It is"], "answer": 1, "explain": "Two → **There are**.", "explain_id": "Dua → **There are**." },
    { "type": "mcq", "q": "There aren't ___ chairs in the room.", "options": ["some", "any", "a"], "answer": 1, "explain": "Negative + plural → **any**.", "explain_id": "Negatif + jamak → **any**." },
    { "type": "mcq", "q": "There's ___ rice in the pot.", "options": ["some", "a", "any"], "answer": 0, "explain": "Positive + can't count → **some**.", "explain_id": "Kalimat positif, benda tak terhitung → **some**." },
    { "type": "gap", "q": "There ___ (be) a lot of traffic today.", "answer": ["is", "'s", "There is", "There's"], "explain": "*traffic* can't be counted → **is**.", "explain_id": "*traffic* tidak bisa dihitung → **is**." },
    { "type": "gap", "q": "There ___ (not / be) a kitchen in my kos.", "answer": ["isn't", "is not", "There isn't", "There is not", "There's not", "'s not"], "explain": "One, negative → **isn't**.", "explain_id": "Satu, negatif → **isn't**." },
    { "type": "gap", "q": "___ there any apples? — Yes, there are.", "answer": ["Are"], "explain": "Plural question → **Are** there …?", "explain_id": "Pertanyaan jamak → **Are there …?**" },
    { "type": "gap", "q": "Is there a toilet here? — No, there ___.", "answer": ["isn't", "is not"], "explain": "Short answer: **No, there isn't.**", "explain_id": "Jawaban pendek: *No, there isn't*." },
    { "type": "order", "words": ["many", "how", "there", "are", "students"], "answer": ["How many students are there?"], "explain": "**How many** + plural + **are there**?", "explain_id": "How many + jamak + are there?" },
    { "type": "order", "words": ["is", "there", "near", "a", "here", "bank"], "answer": ["Is there a bank near here?"], "explain": "Question: **Is there** + a bank + place?", "explain_id": "Pertanyaan: Is there + benda + tempat." },
    { "type": "fix", "q": "Have many people at the beach.", "answer": ["There are many people at the beach.", "There are a lot of people at the beach."], "explain": "Exists in a place → **There are**.", "explain_id": "Keberadaan → **There are**, bukan have." },
    { "type": "fix", "q": "There is two windows in the room.", "answer": ["There are two windows in the room."], "explain": "Two → **There are**.", "explain_id": "Dua → **There are**." },
    { "type": "fix", "q": "Is a park in your town?", "answer": ["Is there a park in your town?"], "explain": "Add **there**: Is there …?", "explain_id": "Tambahkan **there**." }
  ],
  "test": [
    { "type": "mcq", "q": "___ an English test tomorrow.", "options": ["There is", "There are", "Has", "It has"], "answer": 0, "explain": "One test → **There is**." },
    { "type": "mcq", "q": "Are there ___ restaurants on this street?", "options": ["a", "some", "any", "an"], "answer": 2, "explain": "Question + plural → **any**." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["There isn't any money in my wallet.", "There aren't any money in my wallet.", "There isn't some money in my wallet.", "Isn't money in my wallet."], "answer": 0, "explain": "*money* can't be counted → **isn't any**." },
    { "type": "gap", "q": "There ___ (be) three bedrooms in our house.", "answer": ["are", "There are"], "explain": "Three → **are**." },
    { "type": "gap", "q": "There ___ (not / be) any tomatoes left.", "answer": ["aren't", "are not", "There aren't", "There are not"], "explain": "Plural, negative → **aren't**." },
    { "type": "gap", "q": "Is there a hospital in your village? — Yes, there ___.", "answer": ["is"], "explain": "Short answer: **Yes, there is.** (not there's)" },
    { "type": "order", "words": ["any", "are", "there", "questions"], "answer": ["Are there any questions?"], "explain": "**Are there any** + plural?" },
    { "type": "fix", "q": "In my bag have a book and a pen.", "answer": ["There is a book and a pen in my bag.", "There's a book and a pen in my bag.", "In my bag there is a book and a pen.", "In my bag there's a book and a pen."], "explain": "Exists in a place → **There is**." },
    { "type": "fix", "q": "There are a lot of water on the floor.", "answer": ["There is a lot of water on the floor.", "There's a lot of water on the floor."], "explain": "*water* can't be counted → **There is**." },
    { "type": "listen", "task": "type", "say": "There isn't any sugar in my coffee.", "explain": "*sugar* can't be counted → isn't any." }
  ],
  "summary": {
    "en": [
      "**There is** (there's) + one thing. **There are** + more than one.",
      "Negative: **there isn't** a … / **there aren't any** + plural.",
      "Question: **Is there** a …? / **Are there any** …? / **How many** … **are there**?",
      "**some** in positive sentences, **any** in negatives and questions.",
      "Things you can't count (water, money, rice) use **is**."
    ],
    "id": [
      "*Ada* (keberadaan) = **there is / there are**, bukan *have*.",
      "Satu → there is. Banyak → there are.",
      "Negatif: there isn't / there aren't **any**.",
      "Tanya: *Is there…? Are there any…?* Jawab: *Yes, there is / No, there aren't*.",
      "Air, uang, nasi (tak terhitung) → **is**: *There's some water*."
    ]
  }
});
