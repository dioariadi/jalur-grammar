registerUnit({
  "id": "s09",
  "hook": "Your teacher says: ***Open** your books. **Don't** use your phones.* At lunch your friend says: ***Let's** get bakso!* Instructions, warnings and ideas for the group all start with the verb.",
  "hook_id": "Gurumu bilang: *Buka bukunya. Jangan pakai HP.* Saat istirahat temanmu bilang: *Yuk, makan bakso!* Perintah, larangan, dan ajakan dalam bahasa Inggris semuanya dimulai dengan **kata kerja**.",
  "explain": [
    {
      "heading": "Imperative: start with the verb",
      "en": "The **imperative** is the form for telling someone to do something. Use the **basic verb** at the start. There is no subject: we don't say *you*. It is the same for one person or many.",
      "form": "**Verb** + … (Open the door. / Sit down. / Be quiet.)",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "🚪", "en": "Open the door.", "id": "Buka pintunya." },
          { "emoji": "🪑", "en": "Sit down.", "id": "Duduk." },
          { "emoji": "🤫", "en": "Be quiet.", "id": "Diam / jangan berisik." },
          { "emoji": "👂", "en": "Listen carefully.", "id": "Dengarkan baik-baik." },
          { "emoji": "➡️", "en": "Turn right at the traffic lights.", "id": "Belok kanan di lampu merah." }
        ]
      },
      "examples": [
        { "en": "Close the window, it's cold.", "note": "verb first" },
        { "en": "Be careful! The floor is wet.", "note": "be + adjective" },
        { "en": "Take the second street on the left.", "note": "directions" }
      ],
      "id": "**Kalimat perintah** dimulai dengan kata kerja dasar, tanpa subjek: *Open the door* = Buka pintunya. Sama untuk satu orang atau banyak orang. Untuk kata sifat, pakai **Be**: *Be quiet* (jangan berisik), *Be careful* (hati-hati). Bahasa Indonesia juga sering langsung kata kerja (*Duduk!*), jadi pola ini cukup mudah."
    },
    {
      "heading": "Negative: Don't + verb",
      "en": "To tell someone **not** to do something, use **Don't** + the basic verb. Use it for warnings and rules.",
      "form": "**Don't** + verb (Don't touch. / Don't be late.)",
      "examples": [
        { "en": "Don't touch that! It's hot." },
        { "en": "Don't be late tomorrow.", "note": "don't + be + adjective" },
        { "en": "Don't worry. Everything is OK." }
      ],
      "id": "**Jangan** = **Don't** + kata kerja. *Jangan sentuh!* = **Don't touch!** *Jangan terlambat* = **Don't be late** (perlu *be* karena *late* kata sifat). *Jangan khawatir* = **Don't worry**. Jangan pakai *No*: *No touch* tidak benar."
    },
    {
      "heading": "Polite: please, and softer forms",
      "en": "An imperative can sound strong. Add **please** at the start or the end to sound polite. For people you don't know, a question with **Can you …?** (unit s08) is softer still.",
      "visual": {
        "type": "table",
        "headers": ["Strong", "Polite", "Softer"],
        "rows": [
          ["Wait.", "Please wait.", "Can you wait a moment, please?"],
          ["Close the door.", "Close the door, please.", "Can you close the door, please?"],
          ["Sit down.", "Please sit down.", "Please have a seat."]
        ],
        "caption": "Tone matters too: a friendly voice makes an imperative polite."
      },
      "examples": [
        { "en": "Please come in.", "note": "an invitation" },
        { "en": "Have a nice day!", "note": "imperatives also give good wishes" },
        { "en": "Help yourself to some food.", "note": "= take what you want" }
      ],
      "id": "Kalimat perintah bisa terdengar keras. Tambahkan **please** (silakan / tolong) di awal atau akhir. *Please come in* = Silakan masuk. Kalimat perintah juga dipakai untuk **ucapan baik**: *Have a nice day!* (semoga harimu menyenangkan), *Enjoy your meal!* (selamat makan)."
    },
    {
      "heading": "Let's: a plan for us",
      "en": "Use **Let's** + the basic verb to suggest that **we** do something together (you and me). *Let's* = *let us*. The negative is **Let's not** + verb.",
      "form": "**Let's** + verb / **Let's not** + verb",
      "visual": {
        "type": "compare",
        "left": { "title": "Imperative (you do it)", "items": ["Go home.", "Take a taxi.", "Don't wait."] },
        "right": { "title": "Let's (we do it)", "items": ["Let's go home.", "Let's take a taxi.", "Let's not wait."] }
      },
      "examples": [
        { "en": "It's hot. Let's go to the beach!" },
        { "en": "Let's not argue. Let's talk about it later." },
        { "en": "Are you hungry? — Yes, let's eat!" }
      ],
      "id": "**Let's** = *Ayo / Yuk* (kita). Kamu ikut melakukannya. *Yuk makan!* = **Let's eat!** Bandingkan: *Eat!* (kamu makan) dan *Let's eat!* (kita makan). Negatifnya **Let's not** + kata kerja: *Let's not go* = Jangan pergi, yuk / Kita tidak usah pergi. Setelah *let's*, kata kerjanya dasar: *Let's go*, bukan *Let's to go* atau *Let's going*."
    }
  ],
  "when": {
    "uses": [
      { "en": "**Instructions** and directions.", "example": "Turn left and go straight.", "id": "**Instruksi** dan petunjuk arah." },
      { "en": "**Warnings** and rules: Don't…", "example": "Don't swim here. It's dangerous.", "id": "**Peringatan** dan larangan: Don't…" },
      { "en": "**Invitations** and offers: Please…", "example": "Please sit down.", "id": "**Mempersilakan**: Please…" },
      { "en": "**Wishes**: Have…, Enjoy…", "example": "Have a good trip!", "id": "**Ucapan**: Have a good trip!" },
      { "en": "**Suggestions** for you and me: Let's…", "example": "Let's take a break.", "id": "**Ajakan** untuk kita: Let's…" }
    ],
    "signals": ["please", "don't", "be careful", "let's", "OK?"],
    "pairs": [
      { "a": "Go to bed.", "b": "Let's go to bed.", "diff": "Left: **you** go. Right: **we** go (you and me).", "diff_id": "Kiri: kamu yang pergi tidur. Kanan: kita sama-sama." },
      { "a": "Close the window.", "b": "Can you close the window, please?", "diff": "Left: a direct **imperative**, fine with friends and family. Right: a **request** with can and please, softer for people you don't know.", "diff_id": "Kiri: perintah langsung, cocok untuk teman dan keluarga. Kanan: permintaan yang lebih halus untuk orang yang belum akrab." },
      { "a": "Don't go.", "b": "Let's not go.", "diff": "**Don't go** tells you. **Let's not go** is a plan for both of us.", "diff_id": "*Don't go* = jangan pergi (kamu). *Let's not go* = kita tidak usah pergi." }
    ]
  },
  "sim": {
    "title": "Simulation: tell, warn or suggest",
    "intro": "Pick a place and what you want to say. Watch the sentence.",
    "controls": [
      { "name": "place", "label": "Where?", "options": [ { "value": "class", "label": "🏫 Classroom" }, { "value": "kitchen", "label": "🍳 Kitchen" } ] },
      { "name": "kind", "label": "What do you want?", "options": [ { "value": "do", "label": "Tell someone to do it" }, { "value": "dont", "label": "Tell someone NOT to do it" }, { "value": "please", "label": "Ask politely" }, { "value": "lets", "label": "Suggest we do it" }, { "value": "letsnot", "label": "Suggest we don't" } ] }
    ],
    "results": {
      "class|do": { "en": "**Open** your books.", "note": "Instruction → verb first", "id": "Buka buku kalian." },
      "class|dont": { "en": "**Don't use** your phones.", "note": "Rule → Don't + verb", "id": "Jangan pakai HP." },
      "class|please": { "en": "**Please be** quiet.", "note": "Polite → Please + be + adjective", "id": "Tolong tenang, ya." },
      "class|lets": { "en": "**Let's start** the lesson.", "note": "Suggestion for us → Let's + verb", "id": "Ayo kita mulai pelajarannya." },
      "class|letsnot": { "en": "**Let's not stay** late today.", "note": "Negative suggestion → Let's not + verb", "id": "Hari ini kita jangan pulang terlambat, ya." },
      "kitchen|do": { "en": "**Wash** your hands.", "note": "Instruction → verb first", "id": "Cuci tanganmu." },
      "kitchen|dont": { "en": "**Don't touch** the pan. It's hot!", "note": "Warning → Don't + verb", "id": "Jangan sentuh wajannya. Panas!" },
      "kitchen|please": { "en": "**Pass** me the salt, **please**.", "note": "Polite → verb … please", "id": "Tolong ambilkan garamnya." },
      "kitchen|lets": { "en": "**Let's make** nasi goreng.", "note": "Suggestion for us → Let's + verb", "id": "Yuk, kita bikin nasi goreng." },
      "kitchen|letsnot": { "en": "**Let's not cook** tonight. Let's order food.", "note": "Negative suggestion → Let's not + verb", "id": "Malam ini kita tidak usah masak. Pesan makanan saja." }
    }
  },
  "mistakes": [
    { "wrong": "No touch!", "right": "**Don't** touch!", "why": "Negative imperative: **Don't** + verb.", "why_id": "*Jangan* = **Don't**, bukan *No*." },
    { "wrong": "Don't late!", "right": "Don't **be** late!", "why": "*late* is an adjective, so you need **be**.", "why_id": "*late* kata sifat, jadi perlu **be**: *Don't be late*." },
    { "wrong": "Let's to go!", "right": "Let's **go**!", "why": "After **Let's**, use the basic verb, no *to*.", "why_id": "Setelah *Let's*, kata kerja dasar tanpa *to*." },
    { "wrong": "You open the window.", "right": "**Open** the window, please.", "why": "An imperative has no subject. *You open…* sounds rude or like a statement.", "why_id": "Kalimat perintah **tanpa subjek**. *You open the window* malah terdengar seperti pernyataan atau kasar." },
    { "wrong": "Let's don't go.", "right": "Let's **not** go.", "why": "Negative: **Let's not** + verb.", "why_id": "Negatif dari *let's* adalah **let's not**." }
  ],
  "vocab": [
    { "word": "sit down", "meaning": "duduk", "example": "Please sit down." },
    { "word": "be careful", "meaning": "hati-hati", "example": "Be careful! The road is busy." },
    { "word": "touch", "meaning": "menyentuh", "example": "Don't touch the paint." },
    { "word": "worry", "meaning": "khawatir", "example": "Don't worry about it." },
    { "word": "turn left / right", "meaning": "belok kiri / kanan", "example": "Turn left at the mosque." },
    { "word": "go straight", "meaning": "jalan lurus", "example": "Go straight for 200 metres." },
    { "word": "take a break", "meaning": "istirahat sebentar", "example": "Let's take a break." },
    { "word": "Help yourself.", "meaning": "Silakan ambil sendiri.", "example": "There's cake. Help yourself!" }
  ],
  "listening": [
    { "task": "type", "say": "Please close the door." },
    { "task": "type", "say": "Let's take a break." },
    { "task": "mcq", "say": "Don't drink the water. It's not clean.", "q": "What should you do?", "options": ["Drink the water.", "Not drink the water.", "Clean the water."], "answer": 1 },
    { "task": "mcq", "say": "Go straight, then turn left at the bank.", "q": "Where do you turn left?", "options": ["at the bank", "at the school", "at the station"], "answer": 0 },
    { "task": "mcq", "say": "Let's not watch a movie. Let's go for a walk.", "q": "What does the speaker want to do?", "options": ["watch a movie", "go for a walk", "stay home"], "answer": 1 }
  ],
  "practice": [
    { "type": "mcq", "q": "The teacher wants the class to listen. She says:", "options": ["You listen.", "Listen, please.", "Listening, please."], "answer": 1, "explain": "Imperative → basic verb, + **please**.", "explain_id": "Kalimat perintah: kata kerja dasar + please." },
    { "type": "mcq", "q": "The floor is wet. You say:", "options": ["Be careful!", "Careful be!", "You careful!"], "answer": 0, "explain": "**Be** + adjective.", "explain_id": "Be + kata sifat." },
    { "type": "mcq", "q": "You and your friend are bored. You say:", "options": ["Let's play a game!", "Let's playing a game!", "Let's to play a game!"], "answer": 0, "explain": "**Let's** + basic verb.", "explain_id": "Let's + kata kerja dasar." },
    { "type": "gap", "q": "___ worry. I can help you.", "answer": ["Don't", "Do not"], "explain": "Negative imperative → **Don't**.", "explain_id": "Larangan → **Don't**." },
    { "type": "gap", "q": "Don't ___ noisy. The baby is sleeping.", "answer": ["be"], "explain": "*noisy* is an adjective → **be**.", "explain_id": "*noisy* kata sifat → perlu **be**." },
    { "type": "gap", "q": "It's late. ___ go home.", "answer": ["Let's", "Let us"], "explain": "A suggestion for us → **Let's**.", "explain_id": "Ajakan untuk kita → **Let's**." },
    { "type": "gap", "q": "Let's ___ take the toll road. There's a traffic jam.", "answer": ["not"], "explain": "Negative suggestion → **Let's not**.", "explain_id": "Ajakan negatif → **Let's not**." },
    { "type": "gap", "q": "___ (have) a nice weekend!", "answer": ["Have"], "explain": "A good wish → **Have** …!", "explain_id": "Ucapan → **Have…!**" },
    { "type": "order", "words": ["touch", "don't", "that"], "answer": ["Don't touch that!"], "explain": "**Don't** + verb.", "explain_id": "Don't + kata kerja." },
    { "type": "order", "words": ["eat", "let's", "outside", "tonight"], "answer": ["Let's eat outside tonight.", "Tonight let's eat outside.", "Tonight, let's eat outside."], "explain": "**Let's** + verb + place + time.", "explain_id": "Let's + kata kerja + tempat + waktu." },
    { "type": "fix", "q": "No shout in the library.", "answer": ["Don't shout in the library.", "Please don't shout in the library.", "Don't shout in the library, please."], "explain": "Negative imperative → **Don't** + verb, not *No*.", "explain_id": "Larangan → **Don't** + kata kerja, bukan *No*." },
    { "type": "fix", "q": "Let's going to the mall.", "answer": ["Let's go to the mall."], "explain": "**Let's** + basic verb.", "explain_id": "Let's + kata kerja dasar." },
    { "type": "fix", "q": "Don't angry.", "answer": ["Don't be angry."], "explain": "Adjective → **Don't be** angry.", "explain_id": "Kata sifat → *Don't be angry*." }
  ],
  "test": [
    { "type": "mcq", "q": "Which sentence tells someone NOT to do something?", "options": ["Let's eat.", "Don't eat that.", "Eat that.", "Please eat."], "answer": 1, "explain": "**Don't** + verb." },
    { "type": "mcq", "q": "'Ayo kita pulang' in English is:", "options": ["Go home.", "Let's go home.", "Let's going home.", "We go home!"], "answer": 1, "explain": "Suggestion for us → **Let's** go home." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["Don't be shy.", "Don't shy.", "No be shy.", "Not be shy."], "answer": 0, "explain": "Adjective → **Don't be** shy." },
    { "type": "gap", "q": "___ quiet, please. I'm on the phone.", "answer": ["Be"], "explain": "**Be** + adjective." },
    { "type": "gap", "q": "Let's ___ (watch) a film tonight.", "answer": ["watch"], "explain": "**Let's** + basic verb." },
    { "type": "gap", "q": "___ forget your umbrella. It's raining outside.", "answer": ["Don't", "Do not"], "explain": "Warning → **Don't**." },
    { "type": "order", "words": ["right", "turn", "the", "at", "corner"], "answer": ["Turn right at the corner.", "At the corner turn right.", "At the corner, turn right."], "explain": "Directions → verb first." },
    { "type": "fix", "q": "Let's don't argue.", "answer": ["Let's not argue."], "explain": "Negative → **Let's not**." },
    { "type": "fix", "q": "You sit down, please.", "answer": ["Sit down, please.", "Please sit down."], "explain": "No subject in an imperative." },
    { "type": "listen", "task": "type", "say": "Don't be late tomorrow.", "explain": "*Don't be* + adjective." }
  ],
  "summary": {
    "en": [
      "Imperative: start with the **basic verb**, no subject: Open the door.",
      "Negative: **Don't** + verb: Don't touch.",
      "With adjectives: **Be** careful. / **Don't be** late.",
      "Add **please** to be polite. Use imperatives for wishes too: Have a nice day!",
      "**Let's** + verb = a plan for us. Negative: **Let's not** + verb."
    ],
    "id": [
      "Perintah: langsung kata kerja dasar, tanpa *you*.",
      "Jangan = **Don't** + kata kerja, bukan *No*.",
      "Kata sifat perlu *be*: *Be careful*, *Don't be late*.",
      "*Please* membuat perintah lebih sopan.",
      "Ayo / yuk (kita) = **Let's** + kata kerja. Negatif: **Let's not**."
    ]
  }
});
