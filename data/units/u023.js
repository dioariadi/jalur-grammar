registerUnit({
  "id": "u023",
  "hook": "Monday: Rina sees the kitchen is dirty. *Oh, I**'ll clean** it on Saturday.* Saturday morning, her brother asks why she's up early. *I**'m going to clean** the kitchen.* Same plan, two forms. On Monday she decided at that moment. On Saturday the decision was already made.",
  "hook_id": "Senin: Rina lihat dapur kotor. *Oh, I'll clean it on Saturday* (baru memutuskan). Sabtu pagi adiknya bertanya kenapa dia bangun pagi. *I'm going to clean the kitchen* (sudah diputuskan sebelumnya). Rencananya sama, bentuknya beda.",
  "explain": [
    {
      "heading": "Decisions: will (now) or going to (before)?",
      "en": "Use **will** when you **decide now**, at the moment of speaking. Use **going to** when you **decided before**, and you are telling someone about it.",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": -2, "label": "Monday: I'll clean it (new decision)" },
          { "kind": "point", "at": 0, "label": "Saturday: I'm going to clean it (old decision)" }
        ],
        "caption": "First the decision is new (will). Later it is already made (going to).",
        "caption_id": "Awalnya keputusan baru (will). Setelah itu sudah jadi niat (going to)."
      },
      "examples": [
        { "en": "A: We need some eggs. B: Really? I'll get some.", "note": "decided now" },
        { "en": "A: Where are you going? B: To the shop. I'm going to get some eggs.", "note": "decided before" },
        { "en": "A: Did you call Andi? B: Oh no, I forgot. I'll call him now.", "note": "decided now" }
      ],
      "id": "**Keputusan baru** (saat bicara) → *will*: *Ya udah, aku beli*. **Keputusan lama** (sudah ada sebelum bicara) → *going to*: *Aku mau beli telur* (memang sudah niat). Pertanyaannya: **kapan** kamu memutuskannya?"
    },
    {
      "heading": "Predictions: going to (I can see it) or will (I believe it)?",
      "en": "Both can predict the future. Use **going to** when the **present situation** shows what will happen: you can see the evidence now. Use **will** for what you **think or believe**, without clear evidence now.",
      "visual": {
        "type": "compare",
        "left": { "title": "going to: evidence now", "items": ["Look at those clouds. It's going to rain.", "The train is packed. We're not going to get a seat.", "He's swimming too far out. He's going to get into trouble."] },
        "right": { "title": "will: my belief / opinion", "items": ["I think it will rain tomorrow.", "Don't worry. You'll find a seat on the next train.", "Ask Tari. She'll help you. She's very kind."] }
      },
      "examples": [
        { "en": "The road is icy. There's going to be an accident.", "note": "evidence" },
        { "en": "I'm sure Bayu will be a good father.", "note": "belief about him" },
        { "en": "I feel terrible. I'm going to be sick.", "note": "evidence: how I feel now" }
      ],
      "id": "Untuk prediksi: kalau ada **bukti yang terlihat sekarang** (awan hitam, kereta penuh, perut mual) → *going to*. Kalau hanya **pendapat atau keyakinan** → *will*. Dalam bahasa Indonesia keduanya bisa jadi *akan* atau *bakal*, jadi tanyakan: **ada buktinya sekarang?**"
    },
    {
      "heading": "The quick check",
      "en": "Ask two questions. Is it a **decision** or a **prediction**? Then: **when** was it decided, or **what** is it based on?",
      "visual": {
        "type": "table",
        "headers": ["", "will", "going to"],
        "rows": [
          ["decision", "made **now**, while speaking", "made **before** speaking"],
          ["prediction", "based on what you **think / know**", "based on what you **see now**"],
          ["also", "offers, promises, requests (unit 21)", "past plans: was going to (unit 20)"]
        ]
      },
      "examples": [
        { "en": "A: The light is broken. B: I'll fix it.", "note": "decision now → will" },
        { "en": "I bought a new bulb. I'm going to fix the light tonight.", "note": "decision before → going to" }
      ],
      "id": "Cek cepat: **keputusan** atau **prediksi**? Keputusan baru → will; keputusan lama → going to. Prediksi dari pendapat → will; prediksi dari bukti sekarang → going to."
    }
  ],
  "when": {
    "uses": [
      { "en": "**will**: a decision you make **now**.", "example": "It's hot in here. I'll open the window.", "id": "Keputusan spontan → will." },
      { "en": "**going to**: a decision you made **before**.", "example": "I'm going to buy a fan this weekend.", "id": "Keputusan yang sudah ada → going to." },
      { "en": "**going to**: a prediction from **evidence now**.", "example": "She's running very fast. She's going to win!", "id": "Prediksi dengan bukti → going to." },
      { "en": "**will**: a prediction from your **opinion or knowledge**.", "example": "I think she'll win. She's the best runner in school.", "id": "Prediksi dari pendapat → will." }
    ],
    "signals": ["Oh, … / OK, … / Right, … → will (new decision)", "I've decided / I already… → going to", "Look! / Be careful! → going to (evidence)", "I think / I'm sure / probably → often will"],
    "pairs": [
      { "a": "A: The bin is full. B: I'll empty it.", "b": "A: Why do you have that bag? B: I'm going to empty the bin.", "diff": "Left: decided **now**. Right: decided **before** A asked.", "diff_id": "Kiri: baru memutuskan. Kanan: sudah berniat sebelum ditanya." },
      { "a": "Look at the sky! It's going to rain.", "b": "I think it will rain later.", "diff": "Left: **evidence** now (dark sky). Right: my **opinion**.", "diff_id": "Kiri: ada bukti. Kanan: pendapat." },
      { "a": "I've booked my flight. I'm going to visit my aunt.", "b": "My aunt is lonely. I know! I'll visit her.", "diff": "Left: an **old** decision (already booked). Right: a **new** idea right now.", "diff_id": "Kiri: rencana lama. Kanan: ide baru saat itu." }
    ]
  },
  "sim": {
    "title": "Simulation: will or going to?",
    "intro": "Pick a situation. See which form fits, and why.",
    "controls": [
      { "name": "sit", "label": "Situation", "options": [ { "value": "phone", "label": "The phone rings. You decide to answer." }, { "value": "paint", "label": "You bought paint last week for your room." }, { "value": "clouds", "label": "Black clouds are over the city." }, { "value": "friend", "label": "You think about your friend's future." }, { "value": "driver", "label": "A driver is going too fast near a corner." }, { "value": "menu", "label": "You read a menu and choose." } ] }
    ],
    "results": {
      "phone": { "en": "I**'ll get** it!", "note": "decision now → will", "id": "Biar aku yang angkat!" },
      "paint": { "en": "I**'m going to paint** my room this weekend.", "note": "decision before → going to", "id": "Akhir pekan ini aku mau mengecat kamar." },
      "clouds": { "en": "It**'s going to rain**. Take an umbrella.", "note": "evidence now → going to", "id": "Mau hujan. Bawa payung." },
      "friend": { "en": "I'm sure Dani **will be** a great teacher one day.", "note": "belief → will", "id": "Aku yakin suatu hari Dani akan jadi guru yang hebat." },
      "driver": { "en": "Look! That car**'s going to crash**!", "note": "evidence now → going to", "id": "Lihat! Mobil itu bakal tabrakan!" },
      "menu": { "en": "Hmm… I**'ll have** the soto ayam, please.", "note": "decision now → will", "id": "Hmm… saya pesan soto ayam." }
    }
  },
  "mistakes": [
    { "wrong": "Look at those clouds. It will rain.", "right": "Look at those clouds. It**'s going to** rain.", "why": "You can see the evidence now → going to.", "why_id": "Ada bukti (awan) → going to." },
    { "wrong": "A: There's no sugar. B: Oh, I'm going to buy some.", "right": "A: There's no sugar. B: Oh, I**'ll buy** some.", "why": "B decides **now** → will.", "why_id": "B baru memutuskan → will." },
    { "wrong": "I'll visit my aunt next week. I already bought the ticket.", "right": "I**'m going to visit** my aunt next week. (or: I'm visiting…)", "why": "Decided and booked **before** → going to / -ing.", "why_id": "Sudah diputuskan dan dipesan → going to." },
    { "wrong": "I think she's going to like your present. (just your opinion)", "right": "I think she**'ll like** your present.", "why": "Only your opinion, no evidence → will is more natural.", "why_id": "Hanya pendapat → will lebih tepat." }
  ],
  "vocab": [
    { "word": "a decision", "meaning": "keputusan", "example": "It was a quick decision." },
    { "word": "already", "meaning": "sudah", "example": "I've already decided." },
    { "word": "predict", "meaning": "memprediksi", "example": "Nobody can predict the future." },
    { "word": "evidence", "meaning": "bukti", "example": "Dark clouds are evidence of rain." },
    { "word": "an accident", "meaning": "kecelakaan", "example": "There's going to be an accident." },
    { "word": "a wallet", "meaning": "dompet", "example": "I'll lend you my wallet." },
    { "word": "packed", "meaning": "penuh sesak", "example": "The train is packed." },
    { "word": "empty (the bin)", "meaning": "mengosongkan (tempat sampah)", "example": "I'll empty the bin." }
  ],
  "listening": [
    { "task": "type", "say": "Oh, I'll do it now." },
    { "task": "type", "say": "We're going to be late." },
    { "task": "mcq", "say": "A: Do you want to come to the beach? B: Sorry, I'm going to help my dad today.", "q": "When did B decide to help his dad?", "options": ["Just now", "Before the conversation", "We don't know"], "answer": 1, "explain": "*I'm going to* = decided before." },
    { "task": "mcq", "say": "Watch out! That shelf is going to fall!", "q": "Why does the speaker use *going to*?", "options": ["She can see the shelf moving now.", "She decided to drop the shelf.", "It's her opinion about shelves."], "answer": 0, "explain": "Evidence now → going to." }
  ],
  "practice": [
    { "type": "mcq", "q": "A: I need a pen. B: Here, I ___ you mine.", "options": ["'ll lend", "'m going to lend", "lend"], "answer": 0, "explain": "Decision now (an offer) → **'ll lend**.", "explain_id": "Keputusan spontan → will." },
    { "type": "mcq", "q": "I've saved enough money. I ___ a new phone next month.", "options": ["'ll buy", "'m going to buy", "buy"], "answer": 1, "explain": "Decided before → **'m going to buy**.", "explain_id": "Sudah diputuskan → going to." },
    { "type": "mcq", "q": "The bus is completely full. We ___ get on.", "options": ["won't probably", "aren't going to", "don't"], "answer": 1, "explain": "Evidence now → **aren't going to**.", "explain_id": "Ada bukti → going to." },
    { "type": "gap", "q": "A: The baby is crying. B: OK, I ___ (go) and see her.", "answer": ["'ll go", "will go", "I'll go", "I will go"], "explain": "Decision now → **'ll go**.", "explain_id": "Keputusan spontan → will." },
    { "type": "gap", "q": "A: Why are you carrying a ladder? B: I ___ (fix) the roof.", "answer": ["'m going to fix", "am going to fix", "I'm going to fix", "I am going to fix"], "explain": "Decided before (he has the ladder) → **'m going to fix**.", "explain_id": "Sudah berniat → going to." },
    { "type": "gap", "q": "Be careful! You ___ (drop) those plates!", "answer": ["'re going to drop", "are going to drop", "You're going to drop", "You are going to drop"], "explain": "Evidence now → **'re going to drop**.", "explain_id": "Bukti sekarang → going to." },
    { "type": "gap", "q": "I think Indonesia ___ (do) well in the next Olympics.", "answer": ["will do", "'ll do", "is going to do", "'s going to do"], "explain": "An opinion → **will do**.", "explain_id": "Pendapat → will." },
    { "type": "order", "words": ["going", "it's", "snow", "to"], "answer": ["It's going to snow."], "explain": "Evidence (the sky) → **going to**.", "explain_id": "Bukti → going to." },
    { "type": "order", "words": ["I'll", "the", "answer", "door"], "answer": ["I'll answer the door."], "explain": "A decision now → **I'll**.", "explain_id": "Keputusan spontan → I'll." },
    { "type": "fix", "q": "A: My bag is so heavy. B: I'm going to help you.", "answer": ["A: My bag is so heavy. B: I'll help you.", "I'll help you.", "I will help you."], "explain": "B decides now → **I'll help**.", "explain_id": "Baru memutuskan → I'll." },
    { "type": "fix", "q": "We'll move to Bandung in June. We signed the contract yesterday.", "answer": ["We're going to move to Bandung in June. We signed the contract yesterday.", "We're moving to Bandung in June. We signed the contract yesterday.", "We are going to move to Bandung in June. We signed the contract yesterday.", "We are moving to Bandung in June. We signed the contract yesterday."], "explain": "Already decided and signed → **going to** / -ing.", "explain_id": "Sudah diputuskan → going to atau -ing." },
    { "type": "mcq", "q": "Which sentence uses evidence you can see now?", "options": ["I'm sure you'll enjoy the film.", "That tree is going to fall. Look at it!", "I'll call you later."], "answer": 1, "explain": "*Look at it!* + going to = evidence now.", "explain_id": "Ada bukti → going to." }
  ],
  "test": [
    { "type": "mcq", "q": "A: Somebody needs to take Grandma to the clinic. B: I ___ her.", "options": ["take", "'ll take", "'m going to take", "taking"], "answer": 1, "explain": "Decision now → **'ll take**." },
    { "type": "mcq", "q": "A: Have you decided about the course? B: Yes, I ___ the evening class.", "options": ["'ll join", "'m going to join", "join", "joined"], "answer": 1, "explain": "Decided before → **'m going to join**." },
    { "type": "mcq", "q": "Look at that man on the roof! He ___!", "options": ["will fall", "is going to fall", "falls", "fell"], "answer": 1, "explain": "Evidence now → **is going to fall**." },
    { "type": "gap", "q": "A: I can't open this jar. B: Give it to me. I ___ (try).", "answer": ["'ll try", "will try", "I'll try", "I will try"], "explain": "Decision now → **'ll try**." },
    { "type": "gap", "q": "I don't think the new rule ___ (be) a problem next year.", "answer": ["will be", "'ll be", "is going to be", "'s going to be"], "explain": "An opinion → **will be**." },
    { "type": "gap", "q": "The petrol light is on. We ___ (run) out of petrol soon.", "answer": ["'re going to run", "are going to run", "We're going to run", "We are going to run"], "explain": "Evidence now → **'re going to run**." },
    { "type": "order", "words": ["going", "I'm", "my", "to", "sell", "car"], "answer": ["I'm going to sell my car."], "explain": "An earlier decision → **going to**." },
    { "type": "fix", "q": "A: We've got no bread. B: I go to the bakery.", "answer": ["A: We've got no bread. B: I'll go to the bakery.", "I'll go to the bakery.", "I will go to the bakery."], "explain": "Decision now → **I'll go**." },
    { "type": "listen", "task": "mcq", "say": "A: Your car is so dirty! B: I know. I'm going to wash it this afternoon.", "q": "What does *I'm going to wash it* show?", "options": ["B decided just now.", "B decided earlier.", "B is washing it now."], "answer": 1, "explain": "*I know. I'm going to…* = an earlier decision." },
    { "type": "listen", "task": "type", "say": "Don't worry. I'll show you the way.", "explain": "An offer, decided now → **I'll**." }
  ],
  "summary": {
    "en": [
      "Decision **now** → **will**. Decision made **before** → **going to**.",
      "Prediction from **evidence now** → **going to** (Look at the clouds!).",
      "Prediction from **opinion / knowledge** → **will** (I think…, I'm sure…).",
      "Quick check: decision or prediction? When decided / what is it based on?"
    ],
    "id": [
      "Keputusan **baru** → will. Keputusan **lama** → going to.",
      "Ada **bukti** sekarang → going to.",
      "Hanya **pendapat** → will.",
      "Tanya: kapan diputuskan? Ada buktinya?"
    ]
  }
});
