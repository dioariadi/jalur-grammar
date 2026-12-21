registerUnit({
  "id": "u021",
  "hook": "You are in a warung. You read the menu, then you tell the waiter: *OK, I**'ll have** the nasi goreng.* You didn't plan this at home. You decided just now, while you were speaking. That is when English uses **will**.",
  "hook_id": "Di warung kamu baca menu, lalu bilang *OK, I'll have the nasi goreng*. Kamu tidak merencanakannya dari rumah. Kamu memutuskannya **saat itu juga**. Itulah saat bahasa Inggris memakai **will**.",
  "explain": [
    {
      "heading": "I'll: a decision you make now",
      "en": "Use **I'll** (I will) + base verb when you **decide** to do something **at the moment of speaking**. Do not use the present simple for this. We often say **I think I'll…** and **I don't think I'll…**.",
      "form": "I**'ll** + base verb · I **won't** (will not) + base verb · I think I'll …",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": 0, "label": "decision now: I'll call him" },
          { "kind": "point", "at": 1, "label": "I call him" }
        ],
        "caption": "The decision happens now, while you speak.",
        "caption_id": "Keputusannya dibuat sekarang, saat bicara."
      },
      "examples": [
        { "en": "The phone's ringing. I'll get it!", "note": "not: I get it" },
        { "en": "It's cold. I think I'll wear a jacket." },
        { "en": "I'm tired. I don't think I'll go out tonight.", "note": "more natural than *I think I won't*" }
      ],
      "id": "*I'll* = keputusan yang dibuat **saat bicara**, seperti *ya udah, aku …* dalam bahasa Indonesia: *Ya udah, aku telepon dia* = **I'll call him**. Jangan pakai present simple: *I call him now* salah untuk keputusan spontan."
    },
    {
      "heading": "Offers, promises, agreeing, refusing, asking",
      "en": "We also use **will** to **offer** help, to **agree** to do something, to **promise**, and to **refuse** (*won't*). *Won't* can also mean a thing refuses to work: *The car won't start*. **Will you…?** is a request: you ask someone to do something.",
      "visual": {
        "type": "table",
        "headers": ["function", "example"],
        "rows": [
          ["offer", "That bag looks heavy. I'll carry it for you."],
          ["agree", "A: Can you lend me 50,000? B: Sure, I'll lend you some."],
          ["promise", "I'll pay you back tomorrow. I promise."],
          ["promise (not)", "I won't tell anyone."],
          ["refuse", "I asked him to help, but he won't do it."],
          ["thing refuses", "My laptop won't turn on."],
          ["request", "Will you close the window, please?"]
        ]
      },
      "examples": [
        { "en": "Don't worry about the dishes. I'll wash them.", "note": "offer" },
        { "en": "I won't be late again. I promise.", "note": "promise" },
        { "en": "The door won't open. Is it locked?", "note": "a thing refuses" }
      ],
      "id": "*will* juga untuk **menawarkan** (*I'll carry it*: sini, aku bawakan), **berjanji** (*I'll pay you back*), **menyetujui**, dan **menolak** (*he won't help* = dia tidak mau membantu). *My laptop won't turn on* = laptopku tidak mau nyala. *Will you…?* = minta tolong."
    },
    {
      "heading": "Not for plans you made before",
      "en": "Do **not** use *will* for something you **decided or arranged before**. For that, use **going to** (unit 20) or the **present continuous** (unit 19).",
      "visual": {
        "type": "compare",
        "left": { "title": "decided now → will", "items": ["A: There's no milk. B: Oh, I'll buy some.", "A: Dani is in hospital. B: Really? I'll visit him."] },
        "right": { "title": "decided before → going to / -ing", "items": ["I'm going to buy milk after work. (I knew this morning)", "I'm visiting Dani tomorrow. (we arranged it)"] }
      },
      "examples": [
        { "en": "I'm going on holiday next Saturday.", "note": "booked → not *I'll go*" },
        { "en": "Are you going to the cinema tonight?", "note": "asking about a plan → not *Will you go*" }
      ],
      "id": "*will* **bukan** untuk rencana yang sudah dibuat sebelumnya. Rencana lama → *going to* atau *-ing*. *I'll go on holiday next Saturday* terdengar seperti baru memutuskan, padahal tiketnya sudah dipesan."
    },
    {
      "heading": "Shall I…? Shall we…?",
      "en": "**Shall** is mostly used in **questions** with **I** and **we**. *Shall I…?* = an **offer** (do you want me to…?). *Shall we…?* = a **suggestion** (let's…?). We also use it to ask for advice: *What shall I do?*",
      "form": "**Shall I** + base verb? · **Shall we** + base verb?",
      "visual": {
        "type": "compare",
        "left": { "title": "Shall I…? = I offer", "items": ["Shall I open the window?", "Shall I help you with that?"] },
        "right": { "title": "Will you…? = I ask you", "items": ["Will you open the window?", "Will you help me with this?"] }
      },
      "examples": [
        { "en": "It's late. Shall we take a taxi?", "note": "suggestion" },
        { "en": "Shall I make some tea?", "note": "offer" },
        { "en": "Where shall we go for lunch?", "note": "asking for a suggestion" }
      ],
      "id": "*Shall I…?* = **Mau aku…?** (menawarkan). *Shall we…?* = **Gimana kalau kita…?** (mengajak). Bandingkan: *Shall I open the window?* (aku yang buka) vs *Will you open the window?* (minta kamu yang buka)."
    }
  ],
  "when": {
    "uses": [
      { "en": "A **decision** you make **now**, while speaking.", "example": "I'm hungry. I'll make a sandwich.", "id": "Keputusan spontan saat bicara." },
      { "en": "**Offers**, **agreeing** and **promises**.", "example": "I'll help you move on Saturday.", "id": "Menawarkan, menyetujui, berjanji." },
      { "en": "**Refusing**: someone or something **won't**.", "example": "The baby won't eat her vegetables.", "id": "Menolak / tidak mau." },
      { "en": "**Will you…?** to ask someone to do something.", "example": "Will you pass the salt, please?", "id": "Minta tolong." },
      { "en": "**Shall I / Shall we** to offer or suggest.", "example": "Shall we start the meeting?", "id": "Menawarkan atau mengajak." }
    ],
    "signals": ["OK, …", "Oh, …", "I think I'll…", "I promise", "Don't worry, …", "Shall I…?", "Shall we…?", "Will you…?"],
    "pairs": [
      { "a": "A: The door's open. B: I'll shut it.", "b": "A: Why are you getting up? B: I'm going to shut the door.", "diff": "Left: decided **now** → will. Right: decided **before** speaking → going to.", "diff_id": "Kiri: baru memutuskan. Kanan: sudah memutuskan sebelum ditanya." },
      { "a": "Shall I carry your bag?", "b": "Will you carry my bag?", "diff": "Left: I **offer** to do it. Right: I **ask you** to do it.", "diff_id": "Kiri: aku menawarkan. Kanan: aku minta tolong kamu." },
      { "a": "I'll go to Bali on Saturday.", "b": "I'm going to Bali on Saturday.", "diff": "Left: sounds like you **just decided**. Right: the trip is **already arranged**.", "diff_id": "Kiri: baru memutuskan. Kanan: sudah direncanakan (lebih tepat kalau tiket sudah dibeli)." }
    ]
  },
  "sim": {
    "title": "Simulation: what are you doing with will / shall?",
    "intro": "Your friend Sinta is moving house today. Pick what you want to do.",
    "controls": [
      { "name": "func", "label": "What do you want to do?", "options": [ { "value": "decide", "label": "Decide now" }, { "value": "offer", "label": "Offer (I'll)" }, { "value": "shalli", "label": "Offer as a question" }, { "value": "shallwe", "label": "Suggest something together" }, { "value": "promise", "label": "Promise" }, { "value": "refuse", "label": "Say something refuses" }, { "value": "request", "label": "Ask Sinta to do something" }, { "value": "before", "label": "A plan decided before" } ] }
    ],
    "results": {
      "decide": { "en": "Oh, Sinta is moving today? I**'ll go** and help her.", "note": "decision now → I'll", "id": "Oh, Sinta pindahan hari ini? Ya udah, aku bantu dia." },
      "offer": { "en": "That box looks heavy. I**'ll carry** it.", "note": "offer → I'll", "id": "Kardus itu kelihatan berat. Sini aku bawakan." },
      "shalli": { "en": "**Shall I** put these books in the car?", "note": "offer as a question → Shall I", "id": "Mau aku masukkan buku-buku ini ke mobil?" },
      "shallwe": { "en": "**Shall we** order some food? Everyone is hungry.", "note": "suggestion → Shall we", "id": "Gimana kalau kita pesan makanan? Semua sudah lapar." },
      "promise": { "en": "I**'ll be** careful with your TV. I promise.", "note": "promise → I'll", "id": "Aku akan hati-hati dengan TV-mu. Janji." },
      "refuse": { "en": "The truck **won't start**!", "note": "a thing refuses → won't", "id": "Truknya tidak mau nyala!" },
      "request": { "en": "**Will you** hold the door for me, please?", "note": "request → Will you", "id": "Tolong tahan pintunya, ya?" },
      "before": { "en": "I**'m going to** help Sinta on Saturday. I told her last week.", "note": "decided before → going to, not will", "id": "Aku mau bantu Sinta hari Sabtu. Aku sudah bilang minggu lalu." }
    }
  },
  "mistakes": [
    { "wrong": "The phone is ringing. I answer it.", "right": "The phone is ringing. I**'ll answer** it.", "why": "A decision now → **I'll**, not the present simple.", "why_id": "Keputusan spontan → I'll, bukan present simple." },
    { "wrong": "I'll go on holiday next week. I booked it in May.", "right": "I**'m going** on holiday next week. I booked it in May.", "why": "Already arranged → present continuous / going to.", "why_id": "Sudah dipesan → -ing atau going to." },
    { "wrong": "Will you go to the party tonight? (asking about her plan)", "right": "**Are you going** to the party tonight?", "why": "*Will you…?* sounds like a request. To ask about a plan, use the present continuous or going to.", "why_id": "*Will you…?* terdengar seperti meminta. Untuk menanyakan rencana → *Are you going…?*" },
    { "wrong": "I think I won't come.", "right": "I **don't think I'll** come.", "why": "English prefers *I don't think I'll…*.", "why_id": "Lebih alami: *I don't think I'll…*." },
    { "wrong": "Shall you help me?", "right": "**Will** you help me?", "why": "*Shall* is for **I** and **we**. For requests use *Will you…?*", "why_id": "*Shall* hanya dengan I dan we." }
  ],
  "vocab": [
    { "word": "offer", "meaning": "menawarkan", "example": "She offered to drive me home." },
    { "word": "promise", "meaning": "berjanji", "example": "I promise I'll call." },
    { "word": "refuse", "meaning": "menolak", "example": "He refused to answer." },
    { "word": "agree", "meaning": "setuju", "example": "She agreed to help." },
    { "word": "lend", "meaning": "meminjamkan", "example": "Can you lend me your pen?" },
    { "word": "pay back", "meaning": "membayar kembali", "example": "I'll pay you back on Friday." },
    { "word": "turn down (the volume)", "meaning": "mengecilkan (suara)", "example": "Will you turn the music down?" },
    { "word": "get it (the phone / door)", "meaning": "mengangkat telepon / membuka pintu", "example": "Someone's at the door. I'll get it." }
  ],
  "listening": [
    { "task": "type", "say": "I'll pay you back tomorrow." },
    { "task": "type", "say": "Shall we go for a walk?" },
    { "task": "mcq", "say": "My scooter won't start again.", "q": "What is the problem?", "options": ["The scooter doesn't work.", "The speaker doesn't want to ride.", "The scooter is new."], "answer": 0, "explain": "*won't start* = it refuses to work." },
    { "task": "mcq", "say": "Shall I turn on the air conditioner?", "q": "What is the speaker doing?", "options": ["Asking you to do something", "Offering to do something", "Refusing to do something"], "answer": 1, "explain": "*Shall I…?* = an offer." }
  ],
  "practice": [
    { "type": "mcq", "q": "A: I don't have any money for the bus. B: Don't worry. I ___ you some.", "options": ["lend", "'ll lend", "'m lending"], "answer": 1, "explain": "An offer, decided now → **'ll lend**.", "explain_id": "Menawarkan → I'll." },
    { "type": "mcq", "q": "___ I make you a cup of coffee?", "options": ["Will", "Shall", "Do"], "answer": 1, "explain": "An offer with I → **Shall** I…?", "explain_id": "Menawarkan → Shall I." },
    { "type": "mcq", "q": "I've asked him three times, but he ___ answer me.", "options": ["won't", "doesn't will", "shan't"], "answer": 0, "explain": "Refusing → **won't**.", "explain_id": "Menolak → won't." },
    { "type": "gap", "q": "A: It's very dark in here. B: OK, I ___ (turn) on the light.", "answer": ["'ll turn", "will turn", "I'll turn", "I will turn"], "explain": "A decision now → **'ll turn**.", "explain_id": "Keputusan spontan → I'll." },
    { "type": "gap", "q": "I ___ (not / tell) your mum. I promise.", "answer": ["won't tell", "will not tell", "I won't tell", "I will not tell"], "explain": "A promise (negative) → **won't tell**.", "explain_id": "Janji → won't." },
    { "type": "gap", "q": "___ you help me with this suitcase, please?", "answer": ["Will", "Can", "Could", "Would"], "explain": "A request → **Will** you…? (Can / Could / Would also work.)", "explain_id": "Minta tolong → Will you…?" },
    { "type": "gap", "q": "It's a beautiful day. ___ we have lunch outside?", "answer": ["Shall", "Should"], "explain": "A suggestion with we → **Shall** we…?", "explain_id": "Mengajak → Shall we." },
    { "type": "order", "words": ["think", "I", "I'll", "an", "have", "early", "night"], "answer": ["I think I'll have an early night."], "explain": "**I think I'll** + base verb = a decision now.", "explain_id": "I think I'll = kayaknya aku akan…" },
    { "type": "order", "words": ["shall", "what", "we", "tonight", "do"], "answer": ["What shall we do tonight?"], "explain": "Asking for a suggestion → What **shall we** do?", "explain_id": "Minta saran → What shall we do?" },
    { "type": "fix", "q": "A: Somebody's at the door. B: I go.", "answer": ["A: Somebody's at the door. B: I'll go.", "I'll go.", "I will go."], "explain": "A decision now → **I'll go**.", "explain_id": "Keputusan spontan → I'll go." },
    { "type": "fix", "q": "I think I won't go to the gym today.", "answer": ["I don't think I'll go to the gym today.", "I don't think I will go to the gym today."], "explain": "Use **I don't think I'll**.", "explain_id": "Pakai I don't think I'll." },
    { "type": "mcq", "q": "You already bought the tickets last week. What do you say?", "options": ["I'll see the concert on Friday.", "I'm going to the concert on Friday.", "I go to the concert on Friday."], "answer": 1, "explain": "Arranged before → present continuous, not will.", "explain_id": "Sudah dipesan → -ing, bukan will." }
  ],
  "test": [
    { "type": "mcq", "q": "A: This exercise is really difficult. B: Show me. I ___ you.", "options": ["help", "'ll help", "'m helping", "helped"], "answer": 1, "explain": "An offer, decided now → **'ll help**." },
    { "type": "mcq", "q": "The window ___ open. I think it's stuck.", "options": ["won't", "doesn't will", "isn't going", "shan't"], "answer": 0, "explain": "A thing refuses to work → **won't**." },
    { "type": "mcq", "q": "Which one is a **suggestion**?", "options": ["Will you dance with me?", "Shall we dance?", "I'll dance.", "I won't dance."], "answer": 1, "explain": "*Shall we…?* = suggestion." },
    { "type": "gap", "q": "A: Did you call Dani? B: Oh no, I forgot! I ___ (call) him now.", "answer": ["'ll call", "will call", "I'll call", "I will call"], "explain": "A decision now → **'ll call**." },
    { "type": "gap", "q": "A: Which shirt do you want? B: I ___ (take) the white one.", "answer": ["'ll take", "will take", "I'll take", "I will take"], "explain": "A decision in the shop → **'ll take**." },
    { "type": "gap", "q": "I'm full. I don't think I ___ (have) dessert.", "answer": ["'ll have", "will have", "'m going to have", "am going to have"], "explain": "I don't think I**'ll** + base verb." },
    { "type": "order", "words": ["shall", "I", "the", "close", "door"], "answer": ["Shall I close the door?"], "explain": "An offer → **Shall I** + base verb?" },
    { "type": "fix", "q": "Shall she bring the food?", "answer": ["Will she bring the food?", "Is she going to bring the food?", "Is she bringing the food?"], "explain": "*Shall* goes with I and we. With *she* use **will** (or a plan form)." },
    { "type": "listen", "task": "mcq", "say": "Don't worry about the money. I'll pay you back next week, I promise.", "q": "What is the speaker doing?", "options": ["Refusing", "Promising", "Asking for help"], "answer": 1, "explain": "*I'll pay you back … I promise* = a promise." },
    { "type": "listen", "task": "type", "say": "Will you turn down the music, please?", "explain": "*Will you…?* = a request." }
  ],
  "summary": {
    "en": [
      "**I'll + base verb** = a decision made **now**, while speaking.",
      "**will** for offers, agreeing, promises. **won't** = refuse (people or things).",
      "**Will you…?** = a request. **Shall I…?** = an offer. **Shall we…?** = a suggestion.",
      "Not for plans made **before**: use going to or -ing.",
      "*I don't think I'll…* (not *I think I won't*)."
    ],
    "id": [
      "*I'll* = keputusan spontan (*ya udah, aku…*).",
      "*will* untuk menawarkan, setuju, berjanji. *won't* = tidak mau.",
      "*Shall I…?* = mau aku…? *Shall we…?* = gimana kalau kita…?",
      "Rencana lama → going to atau -ing, bukan will."
    ]
  }
});
