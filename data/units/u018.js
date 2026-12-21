registerUnit({
  "id": "u018",
  "hook": "You look at an old photo with your grandmother. She points and says: *We **used to** live in this house. I **used to** walk to the market every morning.* She doesn't live there now, and she doesn't walk to that market any more. *Used to* tells you: it was true before, but not now.",
  "hook_id": "Kamu melihat foto lama bersama nenek. Nenek bilang: *We used to live in this house* (dulu kami tinggal di rumah ini). Sekarang tidak lagi. *Used to* = **dulu** begitu, **sekarang tidak**.",
  "explain": [
    {
      "heading": "Past habits that stopped",
      "en": "Use **used to + base verb** for something you did **regularly** in the past, but you **don't do now**. It shows a contrast between then and now.",
      "form": "subject + **used to** + base verb",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "repeat", "from": -3, "to": -1, "count": 5, "label": "I used to play futsal every Friday" },
          { "kind": "point", "at": 0, "label": "now: I don't play" }
        ],
        "caption": "The habit happened again and again in the past. Now it has stopped.",
        "caption_id": "Kebiasaan itu terjadi berulang kali di masa lalu. Sekarang sudah berhenti."
      },
      "examples": [
        { "en": "I used to play futsal every Friday, but I stopped after my knee injury." },
        { "en": "Bayu used to smoke. He gave up last year." },
        { "en": "We used to go to the beach every holiday." }
      ],
      "id": "*used to* + kata kerja dasar = **dulu biasanya**, sekarang tidak lagi. Mirip kata **dulu** atau **dulu sering** dalam bahasa Indonesia: *Dulu aku sering main futsal* = **I used to play futsal**."
    },
    {
      "heading": "Past states that are not true now",
      "en": "**used to** is also for **states** (situations, not actions) that were true in the past but are not true now: *used to be, used to have, used to live, used to think, used to like*.",
      "examples": [
        { "en": "This café used to be a bookshop.", "note": "a building's old use" },
        { "en": "Rina used to have long hair. Now it's short." },
        { "en": "I used to think English was impossible. Now I enjoy it!", "note": "an old opinion" },
        { "en": "There used to be a cinema here." }
      ],
      "id": "*used to* juga untuk **keadaan** di masa lalu yang sekarang sudah berubah: *Kafe ini dulunya toko buku* = **This café used to be a bookshop**. *Dulu aku kira…* = **I used to think…**"
    },
    {
      "heading": "Only for the past. For now, use the present simple",
      "en": "**used to** has **no present form**. You cannot say *I use to* for now. For habits now, use the **present simple** (often with *usually*).",
      "visual": {
        "type": "compare",
        "left": { "title": "past: used to", "items": ["I used to drink a lot of soda.", "She used to work at night."] },
        "right": { "title": "now: present simple", "items": ["Now I usually drink water.", "Now she works during the day."] }
      },
      "examples": [
        { "en": "I used to take the bus. These days I ride a motorbike.", "note": "now → ride (present simple)" },
        { "en": "He usually gets up at five.", "note": "not: He uses to get up" }
      ],
      "id": "*used to* **hanya** untuk masa lalu. Untuk kebiasaan **sekarang** pakai present simple: *Sekarang aku biasanya bangun jam lima* = **I usually get up at five**, bukan *I use to get up*."
    },
    {
      "heading": "Questions and negatives: did … use to / didn't use to",
      "en": "In questions and negatives, use **did / didn't** + **use to** (no *-d*, because *did* already shows the past). In formal writing you may see **used not to**.",
      "form": "**Did** + subject + **use to** + verb? · subject + **didn't use to** + verb",
      "visual": {
        "type": "table",
        "headers": ["positive", "negative", "question"],
        "rows": [
          ["I used to like it.", "I didn't use to like it.", "Did you use to like it?"],
          ["She used to live here.", "She didn't use to live here.", "Where did she use to live?"],
          ["", "(formal) I used not to like it.", ""]
        ]
      },
      "examples": [
        { "en": "Did you use to wear glasses?" },
        { "en": "I didn't use to like vegetables, but now I love them." },
        { "en": "What did people use to do before phones?" }
      ],
      "id": "Seperti past simple: setelah **did / didn't**, kata kerja kembali ke bentuk dasar, jadi **use to** (tanpa -d). *Did you **use** to…?* bukan *Did you used to…?*"
    },
    {
      "heading": "used to vs was doing vs be used to doing",
      "en": "**used to** = a habit or state **repeated** over a long time. The **past continuous** (was doing) = **one action** in progress at a past moment. And **be used to + -ing** is different: it means **familiar** with something, so it is not strange for you (Indonesian *sudah terbiasa*).",
      "visual": {
        "type": "table",
        "headers": ["form", "meaning", "example"],
        "rows": [
          ["used to + verb", "past habit, not now", "I used to work at night."],
          ["was + -ing", "one action in progress then", "At 2 am I was working."],
          ["am / is / are used to + -ing", "familiar, not strange", "I'm used to working at night."],
          ["get used to + -ing", "become familiar", "I'm getting used to the noise."]
        ]
      },
      "examples": [
        { "en": "I used to live alone.", "note": "in the past, not now" },
        { "en": "I'm used to living alone.", "note": "I live alone and it's normal for me" },
        { "en": "Rina was cooking when I called.", "note": "one action at one moment, not a habit" }
      ],
      "id": "Hati-hati, tiga bentuk ini mirip. *I used to live alone* = **dulu** aku tinggal sendiri. *I'm used to living alone* = aku **sudah terbiasa** tinggal sendiri. *I was living alone in 2020* = pada saat itu (satu periode). Ingat: *be used to* diikuti **-ing**."
    }
  ],
  "when": {
    "uses": [
      { "en": "A **habit** in the past that you don't have now.", "example": "My dad used to drive a taxi.", "id": "Kebiasaan dulu yang sudah berhenti." },
      { "en": "A **state** in the past that is not true now.", "example": "There used to be rice fields here. Now there's a mall.", "id": "Keadaan dulu yang sekarang sudah berubah." },
      { "en": "**Comparing** then and now (often with *but now, any more, these days*).", "example": "I used to hate coffee, but now I drink it every day.", "id": "Membandingkan dulu dan sekarang." },
      { "en": "**be used to + -ing** (different!): something is **normal** and **familiar** for you.", "example": "She's used to getting up early.", "id": "Sudah terbiasa dengan sesuatu." }
    ],
    "signals": ["when I was a child", "back then", "in the past", "but now", "not … any more", "these days (for now → present simple)", "never used to"],
    "pairs": [
      { "a": "I used to walk to school.", "b": "I walked to school yesterday.", "diff": "Left: a **repeated habit** over a long time, not now. Right: **one time**, past simple.", "diff_id": "Kiri: kebiasaan dulu. Kanan: satu kali, kemarin." },
      { "a": "I used to get up at five.", "b": "I'm used to getting up at five.", "diff": "Left: in the past, **not now**. Right: I do it now and it's **easy/normal** for me.", "diff_id": "Kiri: dulu bangun jam lima, sekarang tidak. Kanan: sudah terbiasa bangun jam lima." },
      { "a": "I used to read comics.", "b": "I was reading a comic when you came.", "diff": "Left: a **habit** (many times). Right: **one action** in progress at one moment.", "diff_id": "Kiri: dulu sering baca komik. Kanan: sedang baca komik pada saat itu." }
    ]
  },
  "sim": {
    "title": "Simulation: used to, now, or used to -ing?",
    "intro": "Pick a person and what you want to say.",
    "controls": [
      { "name": "who", "label": "Who?", "options": [ { "value": "i", "label": "I" }, { "value": "budi", "label": "Pak Budi" } ] },
      { "name": "meaning", "label": "What do you want to say?", "options": [ { "value": "pasthabit", "label": "Past habit, stopped" }, { "value": "paststate", "label": "Past state, not true now" }, { "value": "now", "label": "Habit now" }, { "value": "moment", "label": "One action at a past moment" }, { "value": "familiar", "label": "It's normal for me now" } ] }
    ],
    "results": {
      "i|pasthabit": { "en": "I **used to eat** instant noodles every night.", "note": "used to + base verb", "id": "Dulu aku makan mi instan setiap malam." },
      "i|paststate": { "en": "I **used to be** very shy.", "note": "used to + be (state)", "id": "Dulu aku sangat pemalu." },
      "i|now": { "en": "Now I usually **cook** rice and vegetables.", "note": "habit now → present simple", "id": "Sekarang aku biasanya masak nasi dan sayur." },
      "i|moment": { "en": "At midnight I **was eating** noodles in the kitchen.", "note": "one action in progress → was + -ing", "id": "Tengah malam aku sedang makan mi di dapur." },
      "i|familiar": { "en": "I**'m used to cooking** for myself.", "note": "be used to + -ing = familiar", "id": "Aku sudah terbiasa masak sendiri." },
      "budi|pasthabit": { "en": "Pak Budi **used to drive** a bus.", "note": "used to + base verb", "id": "Dulu Pak Budi menyetir bus." },
      "budi|paststate": { "en": "Pak Budi **used to have** a big moustache.", "note": "used to + have (state)", "id": "Dulu Pak Budi punya kumis tebal." },
      "budi|now": { "en": "Now he **sells** fruit at the market.", "note": "habit now → present simple", "id": "Sekarang dia berjualan buah di pasar." },
      "budi|moment": { "en": "At ten o'clock Pak Budi **was driving** through Bogor.", "note": "one action in progress → was + -ing", "id": "Jam sepuluh Pak Budi sedang menyetir melewati Bogor." },
      "budi|familiar": { "en": "Pak Budi **is used to working** early.", "note": "be used to + -ing = familiar", "id": "Pak Budi sudah terbiasa bekerja pagi-pagi." }
    }
  },
  "mistakes": [
    { "wrong": "I use to play tennis when I was young.", "right": "I **used** to play tennis when I was young.", "why": "Positive past: **used** to, with -d.", "why_id": "Kalimat positif: *used* (pakai -d)." },
    { "wrong": "Did you used to live here?", "right": "Did you **use** to live here?", "why": "After **did**, no -d: *use to*.", "why_id": "Setelah did, tanpa -d: *use to*." },
    { "wrong": "I use to get up at six every day. (now)", "right": "I usually **get up** at six every day.", "why": "There is no present *used to*. Use the present simple.", "why_id": "Tidak ada bentuk sekarang. Untuk kebiasaan sekarang pakai present simple." },
    { "wrong": "I'm used to live in a big city.", "right": "I'm used to **living** in a big city. / I **used to live** in a big city.", "why": "*be used to* + **-ing** (familiar). *used to* + base verb (past habit).", "why_id": "*be used to* + -ing = sudah terbiasa. *used to* + kata dasar = dulu." },
    { "wrong": "I didn't used to like spicy food.", "right": "I didn't **use** to like spicy food.", "why": "After **didn't**, write *use to*.", "why_id": "Setelah didn't, tulis *use to*." }
  ],
  "vocab": [
    { "word": "used to", "meaning": "dulu (biasanya)", "example": "I used to live in Solo." },
    { "word": "be used to + -ing", "meaning": "sudah terbiasa", "example": "I'm used to the heat." },
    { "word": "any more", "meaning": "lagi (dalam kalimat negatif)", "example": "I don't smoke any more." },
    { "word": "these days", "meaning": "sekarang-sekarang ini", "example": "These days I work from home." },
    { "word": "back then", "meaning": "waktu itu, dulu", "example": "Back then, we didn't have internet." },
    { "word": "give up", "meaning": "berhenti (kebiasaan)", "example": "He gave up sugar." },
    { "word": "afford", "meaning": "mampu membeli", "example": "We couldn't afford a car." },
    { "word": "rice field", "meaning": "sawah", "example": "There used to be rice fields here." }
  ],
  "listening": [
    { "task": "type", "say": "I used to have a bicycle." },
    { "task": "type", "say": "Did you use to live in Bali?" },
    { "task": "mcq", "say": "My uncle used to be a teacher, but now he runs a restaurant.", "q": "What is the uncle's job now?", "options": ["Teacher", "Restaurant owner", "Student"], "answer": 1, "explain": "*used to be a teacher* = in the past. *now he runs a restaurant*." },
    { "task": "mcq", "say": "Don't worry about me. I'm used to working late.", "q": "What does the speaker mean?", "options": ["He worked late in the past, but not now.", "Working late is normal for him.", "He wants to work late."], "answer": 1, "explain": "*be used to + -ing* = familiar, normal." }
  ],
  "practice": [
    { "type": "mcq", "q": "When I was a child, I ___ climb trees.", "options": ["use to", "used to", "am used to"], "answer": 1, "explain": "Past habit → **used to** + base verb.", "explain_id": "Kebiasaan dulu → used to." },
    { "type": "mcq", "q": "___ you use to go to the same school as Dani?", "options": ["Did", "Do", "Were"], "answer": 0, "explain": "Question → **Did** + you + use to.", "explain_id": "Pertanyaan → Did … use to." },
    { "type": "gap", "q": "This building ___ (be) a hospital. Now it's a hotel.", "answer": ["used to be", "This building used to be", "It used to be", "was", "This building was", "It was"], "explain": "Past state, not true now → **used to be**.", "explain_id": "Keadaan dulu → used to be." },
    { "type": "gap", "q": "Tari ___ (not / like) cats, but now she has three.", "answer": ["didn't use to like", "did not use to like", "used not to like", "Tari didn't use to like", "She didn't use to like", "didn't like", "did not like", "Tari didn't like", "Tari did not like", "She didn't like"], "explain": "Negative → **didn't use to like**.", "explain_id": "Negatif → didn't use to." },
    { "type": "gap", "q": "My grandfather ___ (work) on a ship for twenty years.", "answer": ["used to work", "worked", "My grandfather used to work", "My grandfather worked", "He used to work", "He worked"], "explain": "A finished past situation → **used to work** (past simple *worked* is also fine).", "explain_id": "Keadaan dulu → used to work (atau worked)." },
    { "type": "gap", "q": "Where ___ (you / use to) live?", "answer": ["did you use to"], "explain": "Where + **did** + you + **use to**.", "explain_id": "Where + did you use to." },
    { "type": "gap", "q": "I didn't like the noise at first, but now I'm used to ___ (hear) it.", "answer": ["hearing"], "explain": "*be used to* + **-ing**.", "explain_id": "*be used to* + -ing." },
    { "type": "order", "words": ["used", "there", "be", "to", "a", "park", "here"], "answer": ["There used to be a park here."], "explain": "There **used to be** … = there was, but not now.", "explain_id": "Dulu ada taman di sini." },
    { "type": "order", "words": ["she", "use", "didn't", "wear", "to", "glasses"], "answer": ["She didn't use to wear glasses."], "explain": "**didn't use to** + base verb.", "explain_id": "didn't use to + kata dasar." },
    { "type": "fix", "q": "He uses to walk to work these days.", "answer": ["He usually walks to work these days.", "He walks to work these days."], "explain": "Now → present simple. *used to* has no present form.", "explain_id": "Sekarang → present simple." },
    { "type": "fix", "q": "I used to living in a small village.", "answer": ["I used to live in a small village.", "I'm used to living in a small village.", "I am used to living in a small village."], "explain": "*used to* + **base verb** (past), or *I'm used to* + **-ing** (familiar).", "explain_id": "used to + kata dasar, atau I'm used to + -ing." },
    { "type": "mcq", "q": "Which sentence means *it's normal for me now*?", "options": ["I used to drive on the left.", "I'm used to driving on the left.", "I was driving on the left."], "answer": 1, "explain": "*be used to + -ing* = familiar now.", "explain_id": "be used to + -ing = sudah terbiasa." }
  ],
  "test": [
    { "type": "mcq", "q": "We ___ go camping every year, but we don't have time now.", "options": ["used to", "are used to", "use to", "were"], "answer": 0, "explain": "Past habit that stopped → **used to**." },
    { "type": "mcq", "q": "Did your mother ___ cook every day?", "options": ["used to", "use to", "using to", "uses to"], "answer": 1, "explain": "After *did* → **use to**." },
    { "type": "mcq", "q": "Now that I live in Jakarta, I ___ the traffic.", "options": ["used to", "am used to", "use to", "used"], "answer": 1, "explain": "Familiar now → **am used to** + noun/-ing." },
    { "type": "gap", "q": "Kevin ___ (be) very thin. Now he goes to the gym and he's strong.", "answer": ["used to be", "Kevin used to be", "He used to be", "was", "Kevin was", "He was"], "explain": "Past state → **used to be**." },
    { "type": "gap", "q": "I ___ (not / use to) eat breakfast, but now I always do.", "answer": ["didn't use to", "did not use to", "I didn't use to", "I did not use to", "used not to", "I used not to"], "explain": "Negative → **didn't use to**." },
    { "type": "gap", "q": "At eight o'clock last night I ___ (study) for my exam.", "answer": ["was studying", "I was studying"], "explain": "One action in progress at a past moment → **was studying**, not used to." },
    { "type": "order", "words": ["did", "to", "what", "use", "you", "do", "weekends", "at"], "answer": ["What did you use to do at weekends?"], "explain": "What + **did** + you + **use to** + verb." },
    { "type": "fix", "q": "My sister is used to work night shifts.", "answer": ["My sister is used to working night shifts.", "My sister used to work night shifts."], "explain": "*be used to* + **-ing**, or *used to* + base verb." },
    { "type": "listen", "task": "mcq", "say": "There used to be a small river behind our house, but it dried up.", "q": "Is the river there now?", "options": ["Yes, it is.", "No, it isn't.", "We don't know."], "answer": 1, "explain": "*used to be* = not now." },
    { "type": "listen", "task": "type", "say": "We didn't use to have a car.", "explain": "**didn't use to** + have." }
  ],
  "summary": {
    "en": [
      "**used to + base verb** = a past habit or state that is **not true now**.",
      "No present form. For now: present simple (*I usually walk*).",
      "Questions / negatives: **Did you use to…? / I didn't use to…** (no -d).",
      "*used to* = many times. *was -ing* = one action at one moment.",
      "**be used to + -ing** = familiar, normal for you (*sudah terbiasa*)."
    ],
    "id": [
      "*used to* = **dulu**, sekarang tidak lagi.",
      "Hanya untuk masa lalu. Sekarang → present simple.",
      "Setelah did/didn't → *use to* (tanpa -d).",
      "*I'm used to + -ing* = aku **sudah terbiasa**. Beda arti!"
    ]
  }
});
