registerUnit({
  "id": "u015",
  "hook": "You arrive at Rina's party at ten. You look for Dani, but he isn't there. He left at nine. Later you tell a friend: *When I arrived, Dani **had** already **left**.* Two past events, and *had left* shows which one came **first**.",
  "hook_id": "Kamu datang ke pesta Rina jam sepuluh. Kamu mencari Dani, tapi dia tidak ada. Ternyata dia pulang jam sembilan. Besoknya kamu bercerita: *When I arrived, Dani had already left* (waktu aku datang, Dani sudah pulang). Ada dua kejadian lampau, dan *had left* menunjukkan mana yang terjadi **lebih dulu**.",
  "explain": [
    {
      "heading": "The form and the meaning: the past before the past",
      "en": "The past perfect is **had + past participle**. It is the same for every subject. Use it when you are already talking about the past and you want to go **further back** to an earlier event.",
      "form": "I / you / he / she / we / they **had** (= 'd) + past participle · negative: **hadn't** + past participle",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": -2.2, "label": "9:00 Dani left (had left)" },
          { "kind": "point", "at": -1, "label": "10:00 I arrived" },
          { "kind": "point", "at": 0, "label": "now (telling the story)" }
        ],
        "caption": "The story is at 10:00. *had left* goes further back, to 9:00.",
        "caption_id": "Ceritanya ada di jam 10:00. *had left* mundur lebih jauh ke jam 9:00."
      },
      "examples": [
        { "en": "When we got to the station, the train had gone.", "note": "the train went first" },
        { "en": "Rina wasn't hungry. She'd eaten before she came.", "note": "She'd = She had" },
        { "en": "I didn't know the way because I hadn't been there before." }
      ],
      "id": "Bahasa Indonesia memakai kata **sudah** atau **tadi sudah**: *waktu aku datang, Dani sudah pulang*. Bahasa Inggris memakai **had + V3** untuk kejadian yang **lebih dulu** dari kejadian lampau lain. Bentuknya sama untuk semua subjek: *I had, she had, they had*."
    },
    {
      "heading": "Present perfect or past perfect?",
      "en": "**have done** (present perfect) looks back from **now**. **had done** (past perfect) looks back from a moment **in the past**.",
      "visual": {
        "type": "compare",
        "left": { "title": "have done (from now)", "items": ["I've seen this film, so I don't want to watch it.", "The shop has closed. It's dark inside.", "Bayu isn't here. He's gone home."] },
        "right": { "title": "had done (from a past moment)", "items": ["I'd seen the film, so I didn't want to watch it.", "The shop had closed when we got there.", "Bayu wasn't there. He'd gone home."] },
        "caption": "Move the reference point from now to the past: have → had."
      },
      "examples": [
        { "en": "I'm not hungry. I've just had lunch.", "note": "reference point = now" },
        { "en": "I wasn't hungry. I'd just had lunch.", "note": "reference point = a past moment" },
        { "en": "Lina was nervous. She had never flown before." }
      ],
      "id": "Present perfect = melihat ke belakang dari **sekarang**. Past perfect = melihat ke belakang dari **suatu saat di masa lalu**. Jadi kalau ceritanya pindah ke masa lalu, *have/has* berubah jadi **had**: *I'm not hungry. I've eaten.* → *I wasn't hungry. I'd eaten.*"
    },
    {
      "heading": "Past simple or past perfect?",
      "en": "When events happen **in order**, the past simple is enough: *I arrived, and then Dani left*. Use the past perfect only for an event that happened **before** the moment you are talking about. The meaning changes!",
      "visual": {
        "type": "table",
        "headers": ["Sentence", "What happened first?"],
        "rows": [
          ["When I arrived, Dani **left**.", "I arrived → then Dani left (maybe he didn't want to see me)."],
          ["When I arrived, Dani **had left**.", "Dani left → then I arrived. I didn't see him."],
          ["When the teacher came in, the students **stood up**.", "The teacher came in → then they stood up."],
          ["When the teacher came in, the students **had** already **started**.", "They started → then the teacher came in."]
        ]
      },
      "examples": [
        { "en": "I called Bayu, but he had already gone to bed.", "note": "he went to bed before my call" },
        { "en": "We were late. The meeting had started ten minutes before." },
        { "en": "She opened the box and took out the cake.", "note": "events in order → past simple" }
      ],
      "id": "Kalau kejadiannya berurutan sesuai cerita (pertama, lalu, lalu), cukup **past simple**. Pakai **had + V3** hanya untuk kejadian yang terjadi **sebelum** titik cerita. *When I arrived, Dani left* = aku datang, lalu Dani pergi. *When I arrived, Dani had left* = Dani sudah pergi sebelum aku datang."
    }
  ],
  "when": {
    "uses": [
      { "en": "Telling a past story and going **back** to an earlier event.", "example": "I got to the office and saw that someone had opened my drawer.", "id": "Bercerita tentang masa lalu lalu **mundur** ke kejadian yang lebih awal." },
      { "en": "Explaining a past situation with something that happened **before** it.", "example": "He was tired because he hadn't slept well.", "id": "Menjelaskan keadaan di masa lalu dengan kejadian **sebelumnya**." },
      { "en": "With **already, before, by the time, never … before** in a past story.", "example": "By the time we arrived, the food had gone.", "id": "Dengan *already, before, by the time, never … before* dalam cerita lampau." },
      { "en": "Experience up to a past moment.", "example": "It was the first time I had seen snow.", "id": "Pengalaman sampai titik tertentu di masa lalu: *pertama kalinya aku (pernah) …*" }
    ],
    "signals": ["already", "before", "by the time", "when", "after", "never … before", "just", "It was the first time"],
    "pairs": [
      { "a": "When I got home, my mum cooked dinner.", "b": "When I got home, my mum had cooked dinner.", "diff": "Left: I got home, **then** she cooked. Right: dinner was **already ready** when I got home.", "diff_id": "Kiri: aku pulang, lalu ibu masak. Kanan: waktu aku pulang, makanannya sudah siap." },
      { "a": "I've lost my wallet.", "b": "I had lost my wallet.", "diff": "Left: from **now** (I don't have it now). Right: from a **past** moment (I didn't have it then).", "diff_id": "Kiri: dari sudut sekarang. Kanan: dari sudut suatu saat di masa lalu." },
      { "a": "The film started at 7. We arrived at 7:30.", "b": "When we arrived, the film had started.", "diff": "Left: two events with clock times, in order → past simple is fine. Right: one story moment, going back → past perfect.", "diff_id": "Kiri: dua kejadian berurutan dengan jam jelas → past simple cukup. Kanan: satu titik cerita, mundur ke sebelumnya → past perfect." }
    ]
  },
  "sim": {
    "title": "Simulation: what happened first?",
    "intro": "You arrived somewhere. Pick what happened and when it happened. Watch past simple vs past perfect.",
    "controls": [
      { "name": "ev", "label": "Event", "options": [
        { "value": "dani", "label": "Dani / leave the party" },
        { "value": "film", "label": "the film / start" },
        { "value": "train", "label": "the train / go" }
      ] },
      { "name": "order", "label": "When?", "options": [
        { "value": "before", "label": "Before I arrived" },
        { "value": "right", "label": "Right after I arrived" },
        { "value": "later", "label": "Much later" }
      ] }
    ],
    "results": {
      "dani|before": { "en": "When I arrived, Dani **had** already **left**.", "note": "Earlier event → had + past participle", "id": "Waktu aku datang, Dani sudah pulang." },
      "dani|right": { "en": "When I arrived, Dani **left**.", "note": "I arrived → then he left → past simple", "id": "Waktu aku datang, Dani (langsung) pergi." },
      "dani|later": { "en": "I arrived at ten, and Dani **left** at midnight.", "note": "Events in order → past simple", "id": "Aku datang jam sepuluh, dan Dani pulang tengah malam." },
      "film|before": { "en": "When we got to the cinema, the film **had** already **started**.", "note": "Earlier event → had started", "id": "Waktu kami sampai di bioskop, filmnya sudah mulai." },
      "film|right": { "en": "When we sat down, the film **started**.", "note": "We sat down → then it started → past simple", "id": "Begitu kami duduk, filmnya mulai." },
      "film|later": { "en": "We arrived early. The film **started** twenty minutes later.", "note": "In order → past simple", "id": "Kami datang lebih awal. Filmnya mulai dua puluh menit kemudian." },
      "train|before": { "en": "When I reached the platform, the train **had gone**.", "note": "Earlier event → had gone", "id": "Waktu aku sampai di peron, keretanya sudah berangkat." },
      "train|right": { "en": "When I reached the platform, the train **left**. I just missed it!", "note": "I arrived → then it left → past simple", "id": "Begitu aku sampai di peron, keretanya berangkat. Aku pas ketinggalan!" },
      "train|later": { "en": "I reached the platform at 8:00, and the train **left** at 8:20.", "note": "In order → past simple", "id": "Aku sampai di peron jam 8:00, dan keretanya berangkat jam 8:20." }
    }
  },
  "mistakes": [
    { "wrong": "When I got home, the cat already ate its food.", "right": "When I got home, the cat **had** already **eaten** its food.", "why": "The cat ate **before** I got home → past perfect.", "why_id": "Kucingnya makan **sebelum** aku pulang → had eaten." },
    { "wrong": "When I arrived, Bayu already left.", "right": "When I arrived, Bayu **had** already **left**.", "why": "Mark the earlier event with **had + past participle**.", "why_id": "Kejadian yang lebih dulu ditandai dengan had + V3." },
    { "wrong": "When we got there, the concert started, so we missed the first song.", "right": "When we got there, the concert **had started**, so we missed the first song.", "why": "It started before we got there → **had started**.", "why_id": "Konsernya mulai sebelum kami datang → had started." },
    { "wrong": "I had seen her yesterday.", "right": "I **saw** her yesterday.", "why": "Only one past event, no earlier past moment → past simple.", "why_id": "Hanya satu kejadian lampau, tidak ada titik cerita lain → past simple saja. Jangan pakai *had* untuk semua kejadian lampau." },
    { "wrong": "She was nervous because she had never fly before.", "right": "She was nervous because she had never **flown** before.", "why": "After **had**, use the **past participle**: flown.", "why_id": "Setelah *had* pakai V3: fly → flew → **flown**." }
  ],
  "vocab": [
    { "word": "already", "meaning": "sudah (lebih dulu)", "example": "The bus had already gone." },
    { "word": "by the time", "meaning": "pada saat, sebelum", "example": "By the time I woke up, everyone had left." },
    { "word": "break into", "meaning": "membobol (rumah, mobil)", "example": "Someone had broken into the car." },
    { "word": "cancel", "meaning": "membatalkan", "example": "They had cancelled the flight." },
    { "word": "arrange", "meaning": "mengatur, membuat janji", "example": "We had arranged to meet at six." },
    { "word": "go out of business", "meaning": "bangkrut, tutup usaha", "example": "The shop had gone out of business." },
    { "word": "miss (a train)", "meaning": "ketinggalan (kereta)", "example": "I missed the train because it had left early." },
    { "word": "recognise", "meaning": "mengenali", "example": "I didn't recognise him. He had changed a lot." }
  ],
  "listening": [
    { "task": "type", "say": "The film had already started." },
    { "task": "type", "say": "I hadn't seen her before." },
    { "task": "mcq", "say": "When I called him, he'd gone to bed.", "q": "What happened first?", "options": ["He went to bed.", "I called him.", "Both at the same time."], "answer": 0, "explain": "*he'd gone* = he had gone, the earlier event." },
    { "task": "mcq", "say": "When the teacher arrived, the students stood up.", "q": "What happened first?", "options": ["The students stood up.", "The teacher arrived.", "We can't tell."], "answer": 1, "explain": "Past simple + past simple = in order: the teacher arrived, then they stood up." },
    { "task": "mcq", "say": "It was the first time I'd eaten durian.", "q": "What do you hear?", "options": ["It was the first time I ate durian.", "It was the first time I'd eaten durian.", "It's the first time I've eaten durian."], "answer": 1 }
  ],
  "practice": [
    { "type": "mcq", "q": "When we arrived at the restaurant, the lights were off. It ___.", "options": ["closes", "had closed", "has closed", "was close"], "answer": 1, "explain": "It closed before we arrived → **had closed**.", "explain_id": "Restorannya tutup sebelum kami datang → had closed." },
    { "type": "mcq", "q": "I wasn't hungry because I ___ a big breakfast.", "options": ["had had", "have had", "was having", "have"], "answer": 0, "explain": "The breakfast was before the past moment → **had had** (had + had).", "explain_id": "*had had* itu benar: had + V3 dari *have*." },
    { "type": "mcq", "q": "I'm not hungry. I ___ lunch.", "options": ["had had", "'ve had", "was having", "had have"], "answer": 1, "explain": "Reference point = now → present perfect **'ve had**.", "explain_id": "Titik acuannya sekarang → present perfect." },
    { "type": "gap", "q": "When I got to the bank, it ___ (already / close).", "answer": ["had already closed", "'d already closed", "it had already closed", "it'd already closed"], "explain": "Earlier event → **had already closed**.", "explain_id": "Kejadian lebih dulu → had already closed." },
    { "type": "gap", "q": "Lina was excited. She ___ (never / see) the sea before.", "answer": ["had never seen", "'d never seen", "She had never seen", "She'd never seen"], "explain": "Experience up to a past moment → **had never seen**.", "explain_id": "Pengalaman sampai titik di masa lalu → had never seen." },
    { "type": "gap", "q": "We couldn't get in because someone ___ (lock) the door.", "answer": ["had locked", "'d locked", "someone had locked", "someone'd locked", "locked", "someone locked"], "explain": "The locking happened first → **had locked**. (*locked* is also possible here, because *because* already shows the order, but *had locked* is clearer.)", "explain_id": "Pintunya dikunci lebih dulu → had locked." },
    { "type": "gap", "q": "I didn't recognise Bayu. He ___ (change) a lot.", "answer": ["had changed", "'d changed", "He had changed", "He'd changed"], "explain": "He changed before I saw him → **had changed**.", "explain_id": "Bayu berubah sebelum aku melihatnya → had changed." },
    { "type": "order", "words": ["the", "train", "had", "already", "left"], "answer": ["The train had already left.", "Had the train already left?"], "explain": "had + **already** + past participle.", "explain_id": "had + already + V3." },
    { "type": "order", "words": ["she", "hadn't", "finished", "her", "homework"], "answer": ["She hadn't finished her homework.", "Hadn't she finished her homework?"], "explain": "Negative: **hadn't** + past participle.", "explain_id": "Negatif: hadn't + V3." },
    { "type": "fix", "q": "When I got to the cinema, the film already started.", "answer": ["When I got to the cinema, the film had already started."], "explain": "Earlier event → **had already started**.", "explain_id": "Filmnya mulai lebih dulu → had already started." },
    { "type": "fix", "q": "Dani was tired because he had work all night.", "answer": ["Dani was tired because he had worked all night.", "Dani was tired because he'd worked all night."], "explain": "had + past participle: **worked**.", "explain_id": "Setelah had → V3: worked." },
    { "type": "mcq", "q": "*When Rina arrived, Bayu went home.* What does this mean?", "options": ["Bayu went home before Rina arrived.", "Rina arrived, then Bayu went home.", "They never met."], "answer": 1, "explain": "Two past simple verbs → events in order.", "explain_id": "Dua past simple → kejadiannya berurutan." }
  ],
  "test": [
    { "type": "mcq", "q": "By the time the police came, the thieves ___.", "options": ["escaped", "had escaped", "have escaped", "were escape"], "answer": 1, "explain": "*By the time* + earlier event → **had escaped**." },
    { "type": "mcq", "q": "I knew the story because I ___ the book.", "options": ["had read", "have read", "read already", "was reading"], "answer": 0, "explain": "Before the past moment → **had read**." },
    { "type": "mcq", "q": "Which sentence means the guests arrived **first**?", "options": ["When we finished cooking, the guests arrived.", "When we finished cooking, the guests had arrived.", "The guests arrive when we finish cooking."], "answer": 1, "explain": "**had arrived** = earlier than *we finished*." },
    { "type": "gap", "q": "I went to see Pak Joko, but he ___ (move) to another city.", "answer": ["had moved", "'d moved", "he had moved", "he'd moved"], "explain": "He moved before my visit → **had moved**." },
    { "type": "gap", "q": "It was the first time Dani ___ (drive) on a toll road.", "answer": ["had driven", "'d driven", "Dani had driven"], "explain": "*It was the first time* → **had driven**." },
    { "type": "gap", "q": "The kitchen was a mess. The kids ___ (make) pancakes.", "answer": ["had made", "had been making", "'d made", "'d been making", "The kids had made", "The kids had been making"], "explain": "Earlier activity explaining the mess → **had made** (or had been making, unit 16)." },
    { "type": "order", "words": ["we", "had", "never", "met", "before", "that", "day"], "answer": ["We had never met before that day.", "Before that day we had never met."], "explain": "had + never + past participle." },
    { "type": "fix", "q": "When I opened the fridge, someone ate my cake.", "answer": ["When I opened the fridge, someone had eaten my cake."], "explain": "The cake was eaten before I opened the fridge → **had eaten**." },
    { "type": "listen", "task": "mcq", "say": "When I woke up, my parents had already gone to work.", "q": "Did the speaker see the parents in the morning?", "options": ["Yes", "No"], "answer": 1, "explain": "*had already gone* = they left before the speaker woke up." },
    { "type": "listen", "task": "type", "say": "She'd never been on a plane before.", "explain": "*She'd* = She had." }
  ],
  "summary": {
    "en": [
      "Form: **had + past participle** for every subject (I'd gone, she hadn't seen).",
      "Use it for an event **before** another past moment: *When I arrived, Dani had left.*",
      "**have done** = from now. **had done** = from a past moment.",
      "Events in order → past simple: *I arrived and Dani left.* Earlier event → past perfect.",
      "Don't use *had* for every past event. Only when you go **further back**."
    ],
    "id": [
      "Pola: **had + V3** untuk semua subjek.",
      "Untuk kejadian yang **lebih dulu** dari kejadian lampau lain (*sudah … waktu itu*).",
      "*have done* = dilihat dari sekarang. *had done* = dilihat dari suatu saat di masa lalu.",
      "*When I arrived, Dani left* (aku datang, lalu dia pergi) ≠ *Dani had left* (dia sudah pergi duluan).",
      "Jangan pakai *had* untuk semua kejadian lampau."
    ]
  }
});
