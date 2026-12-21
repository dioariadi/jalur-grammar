registerUnit({
  "id": "u016",
  "hook": "Yesterday Rina waited at the bus stop in the rain. The bus finally came at 7:40. She started waiting at 7:00. Today she tells you: *I **had been waiting** for forty minutes when the bus came!* The waiting went on for a long time **before** another past moment.",
  "hook_id": "Kemarin Rina menunggu bus di bawah hujan. Busnya akhirnya datang jam 7:40, padahal dia sudah menunggu dari jam 7:00. Hari ini dia cerita: *I had been waiting for forty minutes when the bus came!* (Aku sudah menunggu empat puluh menit waktu busnya datang!). Kegiatan menunggu itu berlangsung lama **sebelum** satu saat di masa lalu.",
  "explain": [
    {
      "heading": "The form and the meaning",
      "en": "The past perfect continuous is **had been + -ing**. It is the same for every subject. Use it for an activity that **went on for some time before** a moment in the past. It often explains how things were at that moment: wet, tired, angry.",
      "form": "subject + **had been** (= 'd been) + verb-**ing** · negative: **hadn't been** + -ing",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "span", "from": -2.6, "to": -1, "label": "had been waiting (40 min)" },
          { "kind": "point", "at": -1, "label": "the bus came" }
        ],
        "caption": "The waiting went on up to the moment the bus came.",
        "caption_id": "Kegiatan menunggu berlangsung sampai saat busnya datang."
      },
      "examples": [
        { "en": "The ground was wet. It had been raining all night.", "note": "result at that past moment" },
        { "en": "Dani was tired because he'd been working since 6 a.m.", "note": "he'd = he had" },
        { "en": "We'd been playing for an hour when the lights went out." }
      ],
      "id": "Polanya: **had + been + kata kerja-ing**. Artinya: *sudah … (selama beberapa waktu)* sampai satu titik di masa lalu. *Tanahnya basah. Semalaman hujan* → **It had been raining all night**. Sering dipakai untuk menjelaskan keadaan waktu itu (capek, basah, marah)."
    },
    {
      "heading": "have been doing or had been doing?",
      "en": "**have been + -ing** looks back from **now**. **had been + -ing** looks back from a **past moment**. It is the same idea, with the reference point moved into the past.",
      "visual": {
        "type": "compare",
        "left": { "title": "From now: have been -ing", "items": ["I've been waiting for twenty minutes.", "Bayu is out of breath. He's been running."] },
        "right": { "title": "From the past: had been -ing", "items": ["I'd been waiting for twenty minutes when she called.", "Bayu was out of breath. He'd been running."] },
        "caption": "Change the reference point: have → had."
      },
      "examples": [
        { "en": "Lina's eyes are red. She's been crying.", "note": "now" },
        { "en": "Lina's eyes were red. She'd been crying.", "note": "a past moment" },
        { "en": "How long had you been living in Bali when you met him?" }
      ],
      "id": "Sama seperti unit 9, tapi titik acuannya **di masa lalu**. *Bayu terengah-engah. Dia habis lari* → sekarang: *He's been running*. Kemarin: *He'd been running*."
    },
    {
      "heading": "was doing or had been doing?",
      "en": "**was / were + -ing** (past continuous): in the middle of the activity **at** that moment. **had been + -ing**: the activity went on **before** that moment. Maybe it had already stopped.",
      "visual": {
        "type": "table",
        "headers": ["Sentence", "Meaning"],
        "rows": [
          ["When we went out, it **was raining**.", "Rain was falling at that moment."],
          ["When we went out, it **wasn't raining**, but it **had been raining**.", "The rain had stopped. The streets were wet."],
          ["When I saw Dani, he **was running**.", "He was in the middle of running."],
          ["When I saw Dani, he was red and hot. He**'d been running**.", "He had stopped. He was red because of the running."]
        ]
      },
      "examples": [
        { "en": "Mum was sitting down because she'd been cleaning all day." },
        { "en": "The kids were sleeping. They'd been playing for hours and were very tired." },
        { "en": "I was reading when the phone rang.", "note": "in progress at that moment → past continuous" }
      ],
      "id": "**was + -ing** = sedang berlangsung tepat pada saat itu. **had been + -ing** = sudah berlangsung sebelum saat itu (mungkin sudah berhenti), dan biasanya menjelaskan keadaan saat itu. *It wasn't raining, but it had been raining* = waktu itu tidak hujan, tapi sebelumnya hujan."
    },
    {
      "heading": "State verbs: had known, not had been knowing",
      "en": "State verbs (*know, have* = own, *like, want, be*) do not normally use the continuous. Use the past perfect simple: **had + past participle**.",
      "form": "had **known** / had **had** / had **wanted** (not had been knowing)",
      "examples": [
        { "en": "We were close friends. We had known each other since school.", "note": "not: had been knowing" },
        { "en": "He sold the car. He'd had it for twelve years.", "note": "have = own → had had" },
        { "en": "Lina finally bought a guitar. She'd wanted one for years." }
      ],
      "id": "Kata kerja keadaan tidak pakai -ing, termasuk di sini. *Kami sudah kenal sejak SMA* (waktu itu) → **We had known each other since school**, bukan *had been knowing*."
    }
  ],
  "when": {
    "uses": [
      { "en": "An activity went on for a period **up to a past moment** (often with for / since / all day).", "example": "She'd been studying for six hours when her friends came.", "id": "Kegiatan berlangsung **sampai suatu saat di masa lalu** (sering dengan for / since / all day)." },
      { "en": "Explaining a **past situation** with the activity before it.", "example": "His clothes were dirty. He'd been fixing the car.", "id": "Menjelaskan **keadaan di masa lalu** dengan kegiatan sebelumnya." },
      { "en": "Telling a story: background activity that had been going on.", "example": "We'd been driving for hours when we finally saw the hotel.", "id": "Dalam cerita: kegiatan latar yang sudah berlangsung lama." }
    ],
    "signals": ["for (an hour)", "since", "all day", "how long", "when …", "before …", "tired", "wet", "out of breath"],
    "pairs": [
      { "a": "I've been waiting for an hour.", "b": "I'd been waiting for an hour when she arrived.", "diff": "Left: up to **now**. Right: up to a **past** moment (she arrived).", "diff_id": "Kiri: sampai sekarang. Kanan: sampai saat dia datang (masa lalu)." },
      { "a": "When I got home, Bayu was cooking.", "b": "When I got home, Bayu had been cooking.", "diff": "Left: he was **in the middle** of cooking. Right: he had cooked **before** I got home; the kitchen was hot and messy.", "diff_id": "Kiri: waktu aku pulang, Bayu sedang masak. Kanan: sebelum aku pulang Bayu habis masak; dapurnya panas dan berantakan." },
      { "a": "She'd been painting the room.", "b": "She'd painted the room.", "diff": "Left: the **activity** (maybe not finished). Right: the job was **finished**.", "diff_id": "Kiri: kegiatannya (mungkin belum selesai). Kanan: pekerjaannya sudah selesai." }
    ]
  },
  "sim": {
    "title": "Simulation: Bayu and his run",
    "intro": "Choose where you look from (now or a past moment) and what you want to say.",
    "controls": [
      { "name": "ref", "label": "Look from", "options": [
        { "value": "now", "label": "Now" },
        { "value": "past", "label": "Yesterday, when I saw him" }
      ] },
      { "name": "sit", "label": "What do you say?", "options": [
        { "value": "middle", "label": "He's in the middle of it" },
        { "value": "long", "label": "How long (one hour)" },
        { "value": "result", "label": "He stopped; you see the result" }
      ] }
    ],
    "results": {
      "now|middle": { "en": "Bayu **is running** in the park.", "note": "Now, in progress → present continuous", "id": "Bayu sedang lari di taman." },
      "now|long": { "en": "Bayu **has been running** for an hour.", "note": "Up to now → have been + -ing", "id": "Bayu sudah lari selama satu jam." },
      "now|result": { "en": "Bayu is out of breath. He**'s been running**.", "note": "Result now → have been + -ing", "id": "Bayu terengah-engah. Dia habis lari." },
      "past|middle": { "en": "When I saw Bayu, he **was running**.", "note": "In progress at that moment → past continuous", "id": "Waktu aku melihat Bayu, dia sedang lari." },
      "past|long": { "en": "Bayu **had been running** for an hour when I saw him.", "note": "Up to a past moment → had been + -ing", "id": "Waktu aku melihatnya, Bayu sudah lari selama satu jam." },
      "past|result": { "en": "Bayu was out of breath. He**'d been running**.", "note": "Result at a past moment → had been + -ing", "id": "Bayu terengah-engah. Dia habis lari." }
    }
  },
  "mistakes": [
    { "wrong": "I had been knowing him for years.", "right": "I **had known** him for years.", "why": "*know* is a state verb → **had known**.", "why_id": "*know* tidak pakai -ing → had known." },
    { "wrong": "He was running for an hour when I arrived.", "right": "He **had been running** for an hour when I arrived.", "why": "*for an hour* up to a past moment → **had been running**.", "why_id": "Lamanya sampai saat aku datang → had been running." },
    { "wrong": "She had been wait for twenty minutes.", "right": "She had been **waiting** for twenty minutes.", "why": "After **been** → **-ing**.", "why_id": "Setelah *been* pakai -ing." },
    { "wrong": "I'd been having that bike since I was ten.", "right": "I**'d had** that bike since I was ten.", "why": "*have* = own (state) → **had had**.", "why_id": "*have* = punya → had had." },
    { "wrong": "The road was wet. It has been raining.", "right": "The road was wet. It **had been** raining.", "why": "The story is in the past (*was*), so use **had been**.", "why_id": "Ceritanya di masa lalu (*was*), jadi pakai **had been**, bukan *has been*." }
  ],
  "vocab": [
    { "word": "all day", "meaning": "seharian", "example": "She'd been working all day." },
    { "word": "for half an hour", "meaning": "selama setengah jam", "example": "We'd been waiting for half an hour." },
    { "word": "out of breath", "meaning": "terengah-engah", "example": "He was out of breath." },
    { "word": "impatient", "meaning": "tidak sabar", "example": "I was impatient. I'd been waiting for ages." },
    { "word": "wet", "meaning": "basah", "example": "The grass was wet." },
    { "word": "look forward to", "meaning": "menantikan", "example": "She'd been looking forward to the trip for weeks." },
    { "word": "go out (lights)", "meaning": "padam (lampu)", "example": "The lights went out." },
    { "word": "lose (weight)", "meaning": "turun (berat badan)", "example": "He looked thin. He'd been losing weight." }
  ],
  "listening": [
    { "task": "type", "say": "It had been raining all night." },
    { "task": "type", "say": "We'd been waiting for an hour." },
    { "task": "mcq", "say": "When I got home, my sister had been crying.", "q": "Was the sister crying when the speaker got home?", "options": ["Yes, she was crying at that moment.", "Not necessarily. She had cried before, and you could see it.", "No, she never cried."], "answer": 1, "explain": "*had been crying* = before that moment; we see the result (red eyes)." },
    { "task": "mcq", "say": "How long had you been working there when you left?", "q": "What do you hear?", "options": ["How long have you been working there?", "How long had you been working there when you left?", "How long were you working there?"], "answer": 1 },
    { "task": "mcq", "say": "The kids were dirty. They'd been playing football.", "q": "Why were the kids dirty?", "options": ["They were playing at that moment.", "They had played football before.", "They will play football."], "answer": 1, "explain": "*They'd been playing* explains the past situation." }
  ],
  "practice": [
    { "type": "mcq", "q": "When I finally saw the doctor, I ___ for two hours.", "options": ["was waiting", "had been waiting", "have been waiting", "waited"], "answer": 1, "explain": "*for two hours* up to a past moment → **had been waiting**.", "explain_id": "Lamanya sampai saat di masa lalu → had been waiting." },
    { "type": "mcq", "q": "When we arrived, the band ___. We could hear the music from outside.", "options": ["was playing", "had been playing", "has played", "played already"], "answer": 0, "explain": "In progress at that moment → **was playing**.", "explain_id": "Sedang berlangsung pada saat itu → was playing." },
    { "type": "mcq", "q": "We were good friends. We ___ each other since we were five.", "options": ["had been knowing", "had known", "were knowing", "have known"], "answer": 1, "explain": "State verb in the past → **had known**.", "explain_id": "*know* → had known." },
    { "type": "gap", "q": "Bayu was tired because he ___ (drive) all day.", "answer": ["had been driving", "'d been driving", "he had been driving", "he'd been driving", "had driven", "'d driven", "he had driven"], "explain": "Activity explaining a past situation → **had been driving** (had driven is possible, but the continuous is more natural for a long activity).", "explain_id": "Kegiatan yang menjelaskan keadaan waktu itu → had been driving." },
    { "type": "gap", "q": "The floor was wet. Somebody ___ (wash) it.", "answer": ["had been washing", "'d been washing", "had washed", "'d washed", "Somebody had been washing", "Somebody had washed"], "explain": "Earlier activity, result visible → **had been washing** (had washed is also possible).", "explain_id": "Kegiatan sebelumnya, hasilnya terlihat → had been washing." },
    { "type": "gap", "q": "Lina ___ (study) English for three years when she moved to London.", "answer": ["had been studying", "'d been studying", "Lina had been studying", "had studied", "Lina had studied"], "explain": "Duration up to a past moment → **had been studying**.", "explain_id": "Lamanya sampai saat dia pindah → had been studying." },
    { "type": "gap", "q": "Dani's hands were black. He ___ (fix) his motorbike.", "answer": ["had been fixing", "'d been fixing", "He had been fixing", "He'd been fixing", "had fixed", "'d fixed", "He had fixed"], "explain": "Activity before, result then → **had been fixing**. (*had fixed* is also possible, but it says the job was finished.)", "explain_id": "Kegiatan sebelumnya → had been fixing." },
    { "type": "order", "words": ["had", "it", "been", "snowing", "all", "night"], "answer": ["It had been snowing all night.", "Had it been snowing all night?"], "explain": "had + been + -ing.", "explain_id": "had + been + -ing." },
    { "type": "order", "words": ["long", "had", "you", "been", "waiting", "how"], "answer": ["How long had you been waiting?"], "explain": "How long + **had** + subject + **been** + -ing?", "explain_id": "How long + had + subjek + been + -ing?" },
    { "type": "fix", "q": "She was angry. She has been waiting for an hour.", "answer": ["She was angry. She had been waiting for an hour.", "She was angry. She'd been waiting for an hour."], "explain": "Past story → **had been waiting**.", "explain_id": "Cerita lampau → had been waiting." },
    { "type": "fix", "q": "We had been having the house for ten years when we sold it.", "answer": ["We had had the house for ten years when we sold it.", "We'd had the house for ten years when we sold it."], "explain": "*have* = own → **had had**.", "explain_id": "*have* = punya → had had." },
    { "type": "mcq", "q": "*When I went outside, it wasn't raining, but the street was wet.* Which sentence fits next?", "options": ["It was raining.", "It had been raining.", "It has been raining.", "It rains."], "answer": 1, "explain": "The rain had stopped before that moment → **had been raining**.", "explain_id": "Hujannya sudah berhenti sebelum saat itu → had been raining." }
  ],
  "test": [
    { "type": "mcq", "q": "Her eyes were red because she ___.", "options": ["was crying since an hour", "had been crying", "has been crying", "cried already"], "answer": 1, "explain": "Activity explaining a past situation → **had been crying**." },
    { "type": "mcq", "q": "I ___ in Jakarta for five years when I got my first job.", "options": ["had been living", "have been living", "was living since", "am living"], "answer": 0, "explain": "Duration up to a past moment → **had been living**." },
    { "type": "mcq", "q": "He was very happy with his new phone. He ___ one for months.", "options": ["had been wanted", "had wanted", "was wanting", "has wanted"], "answer": 1, "explain": "*want* is a state verb → **had wanted**." },
    { "type": "gap", "q": "The children were hungry. They ___ (swim) all afternoon.", "answer": ["had been swimming", "'d been swimming", "They had been swimming", "They'd been swimming", "had swum", "'d swum", "They had swum"], "explain": "Activity before, result then → **had been swimming** (had swum is possible but less natural)." },
    { "type": "gap", "q": "When the boss arrived, we ___ (work) for three hours.", "answer": ["had been working", "'d been working", "we had been working", "we'd been working", "had worked", "'d worked", "we had worked"], "explain": "*for three hours* up to a past moment → **had been working** (had worked is also possible)." },
    { "type": "gap", "q": "Rina ___ (not / sleep) well, so she felt terrible at the meeting.", "answer": ["hadn't been sleeping", "had not been sleeping", "hadn't slept", "had not slept", "Rina hadn't been sleeping", "Rina hadn't slept"], "explain": "Negative: **hadn't been sleeping** (or hadn't slept)." },
    { "type": "order", "words": ["we", "had", "been", "driving", "for", "hours"], "answer": ["We had been driving for hours.", "Had we been driving for hours?"], "explain": "had been + -ing + for." },
    { "type": "fix", "q": "He was running for twenty minutes when he fell.", "answer": ["He had been running for twenty minutes when he fell.", "He'd been running for twenty minutes when he fell."], "explain": "*for twenty minutes* up to the fall → **had been running**." },
    { "type": "listen", "task": "mcq", "say": "When I met him, he'd been working there since 2015.", "q": "When did he start working there?", "options": ["In 2015", "When I met him", "After I met him"], "answer": 0, "explain": "*since 2015* up to the past moment *when I met him*." },
    { "type": "listen", "task": "type", "say": "She'd been looking forward to it for weeks.", "explain": "*She'd been* = She had been." }
  ],
  "summary": {
    "en": [
      "Form: **had been + verb-ing** for every subject.",
      "An activity that went on **before a past moment**, often with for / since / all day.",
      "It often **explains a past situation**: *The street was wet. It had been raining.*",
      "**have been -ing** = up to now. **had been -ing** = up to a past moment.",
      "**was -ing** = in the middle at that moment. State verbs → **had known**, not had been knowing."
    ],
    "id": [
      "Pola: **had + been + kata kerja-ing**.",
      "Kegiatan yang sudah berlangsung lama **sampai satu titik di masa lalu**.",
      "Menjelaskan keadaan waktu itu: *Jalannya basah. Tadi (sebelumnya) hujan* → *It had been raining*.",
      "*was + -ing* = sedang terjadi tepat saat itu. *had been + -ing* = sudah berlangsung sebelumnya.",
      "*know, have* (punya), *want* → had known, had had, had wanted."
    ]
  }
});
