registerUnit({
  "id": "u013",
  "hook": "Bayu stands at his door and calls you: *I've **lost** my keys!* That tells you about **now**: he can't get in. Later he finds them and tells the story: *Yesterday I **lost** my keys, but they were in my bag.* That is only about the **past**.",
  "hook_id": "Bayu berdiri di depan pintu dan menelepon: *I've lost my keys!* (Kunciku hilang!). Itu memberi tahu keadaan **sekarang**: dia tidak bisa masuk. Besoknya dia sudah menemukan kuncinya dan bercerita: *Yesterday I lost my keys…* Itu hanya cerita **masa lalu**.",
  "explain": [
    {
      "heading": "A link to now, or only the past?",
      "en": "The **present perfect** (*has lost*) tells us about the situation **now**. It has a link to the present. The **past simple** (*lost*) only tells us about the past. It says nothing about now. Maybe the situation is still true, maybe not. (American English often uses the past simple for news too, e.g. *I lost my keys!* This course follows British English, but both are correct.)",
      "form": "present perfect: have / has + past participle · past simple: verb-ed / irregular past",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": -1.5, "label": "lost the keys" },
          { "kind": "span", "from": -1.5, "to": 0, "open": true, "label": "still no keys → I've lost my keys" }
        ],
        "caption": "Present perfect: the loss in the past + the result now (no keys).",
        "caption_id": "Present perfect: kehilangan di masa lalu + akibatnya sekarang (kuncinya belum ketemu)."
      },
      "examples": [
        { "en": "Rina has gone to Surabaya.", "note": "she is there now" },
        { "en": "Rina went to Surabaya.", "note": "only the past; maybe she is back now" },
        { "en": "The rain has stopped. Let's go out.", "note": "it is dry now" },
        { "en": "The rain stopped for an hour, then it started again.", "note": "a past story" }
      ],
      "id": "Bahasa Indonesia sering pakai kata **sudah** untuk dua-duanya. Bahasa Inggris memilih bentuk sesuai pesannya. **Present perfect** = kejadian lampau yang **akibatnya masih terasa sekarang**. **Past simple** = cerita masa lalu saja, tanpa informasi tentang sekarang. *I've lost my keys* = kunciku hilang (dan sekarang belum ketemu)."
    },
    {
      "heading": "New news vs old facts",
      "en": "Use the **present perfect** for **news**: new or recent events. Use the **past simple** for **older events and history**, for example the life of someone who has died, or who invented something.",
      "visual": {
        "type": "compare",
        "left": { "title": "News → present perfect", "items": ["The government has raised fuel prices.", "Scientists have found a new species of frog.", "I've fixed the washing machine. It works now."] },
        "right": { "title": "History / finished facts → past simple", "items": ["Bung Hatta studied in the Netherlands.", "Who invented the telephone?", "My grandfather built this house."] },
        "caption": "News is connected to now. History is finished."
      },
      "examples": [
        { "en": "Have you heard? Dani has got a new job!", "note": "news" },
        { "en": "Chairil Anwar wrote many famous poems.", "note": "he died long ago → past simple" },
        { "en": "The Chinese invented paper.", "note": "history → past simple" }
      ],
      "id": "Berita baru → present perfect: *Dani has got a new job!* Sejarah atau tokoh yang sudah meninggal → past simple: *Chairil Anwar wrote many poems* (bukan *has written*, karena hidupnya sudah selesai)."
    },
    {
      "heading": "News first, then details in the past simple",
      "en": "We often **start** with the present perfect to give the news. When we **continue** and talk about details (when, where, how), we use the **past simple**. The event is now a fixed moment in the past.",
      "visual": {
        "type": "table",
        "headers": ["Person", "Says", "Form"],
        "rows": [
          ["Lina", "I**'ve cut** my finger!", "news → present perfect"],
          ["You", "Oh no! How **did** you **do** that?", "detail → past simple"],
          ["Lina", "I **was** cooking and the knife **slipped**.", "detail → past simple"]
        ]
      },
      "examples": [
        { "en": "Someone has taken my umbrella. — Really? When did you last see it?" },
        { "en": "I've found my phone! — Great! Where was it?", "note": "detail → past simple" },
        { "en": "Bayu has passed his driving test. He did it on his first try." }
      ],
      "id": "Pola percakapan yang umum: kabarnya dulu pakai **present perfect** (*I've cut my finger!*), lalu detailnya pakai **past simple** (*How did you do that? Where was it?*). Begitu kita bertanya kapan, di mana, atau bagaimana, kejadiannya sudah jadi momen tertentu di masa lalu."
    }
  ],
  "when": {
    "uses": [
      { "en": "A past action with a **result now** → present perfect.", "example": "I've broken my glasses, so I can't read this.", "id": "Kejadian lampau yang **akibatnya masih ada sekarang** → present perfect." },
      { "en": "Telling **news** or recent events → present perfect.", "example": "The new MRT line has opened.", "id": "Menyampaikan **berita / kabar baru** → present perfect." },
      { "en": "Asking or telling **details** (when, where, how) about the news → past simple.", "example": "When did it open? — It opened last Monday.", "id": "Bertanya atau menceritakan **detail** (kapan, di mana, bagaimana) → past simple." },
      { "en": "**History**, people who have died, finished events → past simple.", "example": "Kartini wrote many letters.", "id": "**Sejarah**, tokoh yang sudah meninggal, kejadian yang selesai → past simple." }
    ],
    "signals": ["Have you heard?", "Guess what!", "just", "now (as a result)", "How did …?", "Where was …?", "When did …?", "history", "was born", "invented"],
    "pairs": [
      { "a": "Lina has left the company.", "b": "Lina left the company.", "diff": "Left: she doesn't work there **now** (news). Right: only the past; maybe she came back later.", "diff_id": "Kiri: sekarang dia sudah tidak di perusahaan itu. Kanan: hanya cerita masa lalu, mungkin dia sudah kembali." },
      { "a": "I've forgotten his name.", "b": "I forgot his name, but then I remembered.", "diff": "Left: I **still** can't remember. Right: a past moment, now I remember.", "diff_id": "Kiri: sampai sekarang masih lupa. Kanan: dulu sempat lupa, sekarang sudah ingat." },
      { "a": "Someone has stolen my bike!", "b": "How did they steal it?", "diff": "Left: the **news**. Right: a **detail** question → past simple.", "diff_id": "Kiri: kabarnya. Kanan: pertanyaan detail → past simple." }
    ]
  },
  "sim": {
    "title": "Simulation: is it still true now?",
    "intro": "Pick an event. Then say if the result is still true now, or if things changed.",
    "controls": [
      { "name": "ev", "label": "Event", "options": [
        { "value": "keys", "label": "Bayu / lose his keys" },
        { "value": "rain", "label": "the rain / stop" },
        { "value": "lina", "label": "Lina / go out" },
        { "value": "arm", "label": "I / break my arm" }
      ] },
      { "name": "now", "label": "Now?", "options": [
        { "value": "still", "label": "Result still true now" },
        { "value": "changed", "label": "Things changed later" }
      ] }
    ],
    "results": {
      "keys|still": { "en": "Bayu **has lost** his keys. He can't get into the house.", "note": "Result now → present perfect", "id": "Kunci Bayu hilang. Dia tidak bisa masuk rumah." },
      "keys|changed": { "en": "Bayu **lost** his keys, but he found them in his car.", "note": "Only the past → past simple", "id": "Bayu sempat kehilangan kunci, tapi dia menemukannya di mobil." },
      "rain|still": { "en": "The rain **has stopped**. We can go out now.", "note": "It's dry now → present perfect", "id": "Hujannya sudah berhenti. Kita bisa keluar sekarang." },
      "rain|changed": { "en": "The rain **stopped** for a while, but now it's raining again.", "note": "No link to now → past simple", "id": "Hujannya sempat berhenti, tapi sekarang hujan lagi." },
      "lina|still": { "en": "Lina **has gone** out. She isn't here.", "note": "She is out now → present perfect", "id": "Lina sedang keluar. Dia tidak ada di sini." },
      "lina|changed": { "en": "Lina **went** out this morning, but she's back now.", "note": "She is back → past simple", "id": "Tadi pagi Lina keluar, tapi sekarang sudah kembali." },
      "arm|still": { "en": "I**'ve broken** my arm, so I can't write.", "note": "Result now → present perfect", "id": "Tanganku patah, jadi aku tidak bisa menulis." },
      "arm|changed": { "en": "I **broke** my arm when I was twelve, but it's fine now.", "note": "Finished past → past simple", "id": "Tanganku pernah patah waktu umur dua belas, tapi sekarang sudah sembuh." }
    }
  },
  "mistakes": [
    { "wrong": "My mother has grown up in Padang.", "right": "My mother **grew up** in Padang.", "why": "Her childhood is finished → past simple.", "why_id": "Masa kecil ibumu sudah selesai → past simple." },
    { "wrong": "Who has invented the light bulb?", "right": "Who **invented** the light bulb?", "why": "History → past simple.", "why_id": "Sejarah → past simple." },
    { "wrong": "Where have you been born?", "right": "Where **were** you **born**?", "why": "Your birth is a fixed past event → past simple.", "why_id": "Kelahiran adalah kejadian lampau yang tetap → *Where were you born?*" },
    { "wrong": "I've cut my hand! — Oh no! How have you done that?", "right": "How **did** you **do** that?", "why": "Details about the news → past simple.", "why_id": "Detail tentang kabarnya → past simple." },
    { "wrong": "How many novels has Pramoedya written?", "right": "How many novels **did** Pramoedya **write**?", "why": "The writer has died. His life is finished → past simple.", "why_id": "Pramoedya sudah meninggal, jadi hidupnya sudah selesai → past simple." }
  ],
  "vocab": [
    { "word": "lose (lost, lost)", "meaning": "kehilangan", "example": "I've lost my wallet." },
    { "word": "forget (forgot, forgotten)", "meaning": "lupa", "example": "I've forgotten her name." },
    { "word": "break down", "meaning": "mogok, rusak (mesin)", "example": "Our car has broken down." },
    { "word": "give up", "meaning": "berhenti (kebiasaan), menyerah", "example": "My dad has given up smoking." },
    { "word": "invent", "meaning": "menemukan (alat baru)", "example": "Who invented the radio?" },
    { "word": "grow up", "meaning": "tumbuh besar", "example": "I grew up in Makassar." },
    { "word": "arrest", "meaning": "menangkap (polisi)", "example": "The police have arrested two men." },
    { "word": "improve", "meaning": "membaik, meningkat", "example": "Your English has improved a lot." }
  ],
  "listening": [
    { "task": "type", "say": "I've forgotten my password." },
    { "task": "type", "say": "Where were you born?" },
    { "task": "mcq", "say": "The police have arrested a man.", "q": "What kind of sentence is this?", "options": ["Old history", "News", "A plan"], "answer": 1, "explain": "Present perfect is often used for news." },
    { "task": "mcq", "say": "Dani has gone home.", "q": "Where is Dani now?", "options": ["At home", "Here with us", "We don't know"], "answer": 0, "explain": "*has gone* = he went and he is there now." },
    { "task": "mcq", "say": "I've found my wallet! It was under the bed.", "q": "Why does the speaker say 'it was'?", "options": ["It is a detail about the past.", "The wallet is still lost.", "It is a future plan."], "answer": 0, "explain": "News → present perfect, details → past simple." }
  ],
  "practice": [
    { "type": "mcq", "q": "I can't open the door. I ___ my key.", "options": ["has lost", "have lost", "lose", "am losing"], "answer": 1, "explain": "Result now (I can't open the door) → **have lost**. *I* goes with **have**.", "explain_id": "Akibatnya sekarang → have lost." },
    { "type": "mcq", "q": "Who ___ the first Indonesian dictionary?", "options": ["has written", "wrote", "has wrote", "writes"], "answer": 1, "explain": "History → **wrote**.", "explain_id": "Sejarah → past simple." },
    { "type": "mcq", "q": "A: I've had an accident. B: Oh no! What ___?", "options": ["has happened", "happened", "happens", "is happened"], "answer": 1, "explain": "Asking for details after the news → **happened**.", "explain_id": "Pertanyaan detail → past simple." },
    { "type": "gap", "q": "Look! Somebody ___ (break) the window.", "answer": ["has broken", "'s broken", "Somebody has broken", "Somebody's broken", "broke", "Somebody broke"], "explain": "News with a result now → **has broken**. (American English also says *broke*.)", "explain_id": "Kabar + akibat sekarang → has broken." },
    { "type": "gap", "q": "My grandmother ___ (live) in a small village all her life. She died in 2010.", "answer": ["lived", "My grandmother lived"], "explain": "She has died → her life is finished → **lived**.", "explain_id": "Sudah meninggal → past simple." },
    { "type": "gap", "q": "A: Bayu has passed his exam. B: Great! When ___ (he / get) the result?", "answer": ["did he get"], "explain": "Detail question → **did he get**.", "explain_id": "Pertanyaan detail → did he get." },
    { "type": "gap", "q": "Your Indonesian ___ (improve) a lot. Well done!", "answer": ["has improved", "'s improved", "Your Indonesian has improved", "improved", "Your Indonesian improved"], "explain": "A change with a result now → **has improved**. (American English also says *improved*.)", "explain_id": "Perubahan yang hasilnya terlihat sekarang → has improved." },
    { "type": "order", "words": ["has", "the", "car", "broken", "down", "again"], "answer": ["The car has broken down again.", "Has the car broken down again?"], "explain": "News with a result now → **has broken down**.", "explain_id": "Mobilnya mogok (sekarang) → has broken down." },
    { "type": "order", "words": ["where", "did", "you", "find", "it"], "answer": ["Where did you find it?"], "explain": "Detail → past simple.", "explain_id": "Detail → past simple." },
    { "type": "fix", "q": "Where have you been born?", "answer": ["Where were you born?"], "explain": "A fixed past event → **were you born**.", "explain_id": "*Where were you born?*" },
    { "type": "fix", "q": "Who has painted the Mona Lisa?", "answer": ["Who painted the Mona Lisa?"], "explain": "History → **painted**.", "explain_id": "Sejarah → past simple." },
    { "type": "mcq", "q": "Which sentence tells us Lina is **still** away?", "options": ["Lina went to Japan.", "Lina has gone to Japan.", "Lina goes to Japan.", "Lina was in Japan."], "answer": 1, "explain": "**has gone** = she is there now.", "explain_id": "has gone = sekarang masih di sana." }
  ],
  "test": [
    { "type": "mcq", "q": "I ___ his name. Can you remind me?", "options": ["has forgotten", "have forgotten", "am forgetting", "have forgot"], "answer": 1, "explain": "I still can't remember now → **have forgotten** (forget → forgot → forgotten)." },
    { "type": "mcq", "q": "Soekarno ___ in Surabaya.", "options": ["has been born", "was born", "is born", "has born"], "answer": 1, "explain": "Birth, history → **was born**." },
    { "type": "mcq", "q": "A: I've bought a new phone. B: Nice! How much ___?", "options": ["has it cost", "did it cost", "does it costed", "has it costed"], "answer": 1, "explain": "Detail about the news → **did it cost**." },
    { "type": "gap", "q": "Good news! They ___ (open) a new library near my house.", "answer": ["have opened", "'ve opened", "They have opened", "They've opened", "opened", "They opened"], "explain": "News → **have opened**. (American English also says *opened*.)" },
    { "type": "gap", "q": "Bung Tomo ___ (give) famous speeches in 1945.", "answer": ["gave", "Bung Tomo gave"], "explain": "History → **gave**." },
    { "type": "gap", "q": "I ___ (cut) my finger. Do you have a plaster?", "answer": ["'ve cut", "have cut", "I've cut", "I have cut", "cut", "I cut"], "explain": "Result now (I need a plaster) → **have cut**. (American English also says *I cut*.)" },
    { "type": "order", "words": ["has", "given", "my", "dad", "up", "smoking"], "answer": ["My dad has given up smoking.", "Has my dad given up smoking?"], "explain": "News / result now → **has given up**." },
    { "type": "fix", "q": "A: I've lost my bag. B: Where have you lost it?", "answer": ["Where did you lose it?"], "explain": "Detail → past simple: **did you lose**." },
    { "type": "listen", "task": "mcq", "say": "My brother has broken his leg.", "q": "What is true now?", "options": ["His leg is broken now.", "His leg is fine now.", "He will break his leg."], "answer": 0, "explain": "*has broken* = result now." },
    { "type": "listen", "task": "type", "say": "Who invented the telephone?", "explain": "History → past simple." }
  ],
  "summary": {
    "en": [
      "**Present perfect** = past action + **link to now** (result now). *I've lost my keys* (I don't have them).",
      "**Past simple** = only the past, no information about now. *I lost my keys* (maybe I found them).",
      "**News** → present perfect: *The police have arrested a man.*",
      "**Details** of the news (when, where, how) → past simple: *How did it happen?*",
      "**History**, people who have died → past simple: *Kartini wrote many letters.*"
    ],
    "id": [
      "**Present perfect** = kejadian lampau yang **akibatnya masih ada** sekarang.",
      "**Past simple** = cerita masa lalu saja, tidak menjelaskan keadaan sekarang.",
      "**Kabar baru** → present perfect. **Detailnya** (kapan, di mana, bagaimana) → past simple.",
      "**Sejarah** atau tokoh yang sudah meninggal → past simple.",
      "*Where were you born?* bukan *Where have you been born?*"
    ]
  }
});
