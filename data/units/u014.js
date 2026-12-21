registerUnit({
  "id": "u014",
  "hook": "Your boss asks at 4 p.m.: *Have you called the client **today**?* Today is not over yet, so she uses the present perfect. You answer: *Yes, I **called** her **at ten o'clock**.* Ten o'clock is a finished time, so you use the past simple.",
  "hook_id": "Jam 4 sore bosmu bertanya: *Have you called the client today?* (Hari ini sudah telepon klien?). Hari ini belum selesai, jadi dia pakai present perfect. Kamu menjawab: *Yes, I called her at ten o'clock.* Jam sepuluh adalah waktu yang sudah lewat, jadi pakai past simple.",
  "explain": [
    {
      "heading": "Finished time → past simple",
      "en": "When you say or ask **when** something happened, the time is **finished**. Use the **past simple**, not the present perfect. Finished times: *yesterday, last week, ten minutes ago, in 2019, on Monday, when I was a child*. Questions with **When …?** and **What time …?** also take the past simple.",
      "form": "finished time + **past simple** · **When / What time + did** …?",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "span", "from": -2.6, "to": -1.4, "label": "yesterday (finished)" },
          { "kind": "point", "at": -2, "label": "I met Rina" }
        ],
        "caption": "*I met Rina yesterday.* Yesterday is closed. It does not touch now.",
        "caption_id": "*I met Rina yesterday* = kemarin aku ketemu Rina. Kemarin sudah tertutup, tidak sampai ke sekarang."
      },
      "examples": [
        { "en": "Bayu arrived ten minutes ago.", "note": "not: has arrived ten minutes ago" },
        { "en": "It was very hot in Jakarta last week." },
        { "en": "When did you buy this jacket?", "note": "not: When have you bought" },
        { "en": "What time did the film start?" }
      ],
      "id": "Ini aturan yang paling penting: **present perfect tidak boleh dipakai dengan waktu yang sudah selesai**. Begitu ada *yesterday, last week, … ago, in 2019, when I was a child*, pakai **past simple**. Bahasa Indonesia boleh bilang *Aku sudah ketemu dia kemarin*, tapi bahasa Inggrisnya *I met him yesterday*, bukan *I have met him yesterday*."
    },
    {
      "heading": "Unfinished period or finished period?",
      "en": "Look at the **time period**. Does it continue until **now**? Then use the present perfect (*today, this week, this year, so far, recently, since …*). Is it **closed**? Then use the past simple (*yesterday, last week, last year, from 2015 to 2019*).",
      "visual": {
        "type": "compare",
        "left": { "title": "Unfinished → present perfect", "items": ["I've drunk three coffees today.", "We've had a lot of rain this month.", "She's worked here since 2018. (still here)", "Have you seen Dani recently?"] },
        "right": { "title": "Finished → past simple", "items": ["I drank three coffees yesterday.", "We had a lot of rain last month.", "She worked here from 2015 to 2019. (not now)", "Did you see Dani on Sunday?"] },
        "caption": "Same action, different period. The period decides the tense."
      },
      "examples": [
        { "en": "I haven't seen Lina this week.", "note": "this week is not over" },
        { "en": "I didn't see Lina last week.", "note": "last week is over" },
        { "en": "Dani has lived in Bogor since 2020. He loves it.", "note": "still lives there" },
        { "en": "Dani lived in Bogor from 2015 to 2020. Then he moved.", "note": "not there now" }
      ],
      "id": "Tanyakan pada dirimu: **periode waktunya sudah selesai atau belum?** Hari ini, minggu ini, tahun ini, akhir-akhir ini, sejak … → **belum selesai** → present perfect. Kemarin, minggu lalu, tahun lalu, dari 2015 sampai 2019 → **sudah selesai** → past simple. Ingat juga: *worked from 2015 to 2019* = sekarang sudah tidak bekerja di sana."
    },
    {
      "heading": "Same words, different moment",
      "en": "Words like *this morning* or *this afternoon* can be finished or unfinished. It depends on **when you are speaking**.",
      "visual": {
        "type": "table",
        "headers": ["Time of speaking", "Is the period finished?", "Sentence"],
        "rows": [
          ["10 a.m.", "No, it is still morning.", "I**'ve had** two cups of coffee this morning."],
          ["3 p.m.", "Yes, the morning is over.", "I **had** two cups of coffee this morning."],
          ["Thursday", "No, this week is not over.", "I**'ve been** to the gym twice this week."],
          ["Monday of the next week", "Last week is over.", "I **went** to the gym twice last week."]
        ]
      },
      "examples": [
        { "en": "(at 9 a.m.) Have you had breakfast this morning?" },
        { "en": "(at 8 p.m.) Did you have a meeting this morning?" },
        { "en": "I haven't seen Bayu recently, but I saw him at Rina's wedding in May." }
      ],
      "id": "*this morning* (pagi ini) bisa belum selesai atau sudah selesai, tergantung **kapan kamu bicara**. Jam 10 pagi → masih pagi → present perfect. Jam 3 sore → paginya sudah lewat → past simple."
    }
  ],
  "when": {
    "uses": [
      { "en": "A **finished time** is said or understood → past simple.", "example": "We went to Yogyakarta last Christmas.", "id": "Ada **waktu yang sudah selesai** (disebut atau dipahami) → past simple." },
      { "en": "Questions with **When …? / What time …?** → past simple.", "example": "When did you get home?", "id": "Pertanyaan **kapan / jam berapa** → past simple." },
      { "en": "A period that **continues until now** → present perfect.", "example": "I've read two books this month.", "id": "Periode yang **masih berjalan sampai sekarang** → present perfect." },
      { "en": "A situation from a past start **until now** (since) vs a closed period (from … to …).", "example": "He's taught here since 2015. / He taught there from 2010 to 2015.", "id": "Sejak … sampai sekarang → present perfect. Dari … sampai … (sudah selesai) → past simple." }
    ],
    "signals": ["yesterday", "last week / year", "… ago", "in 2019", "on Monday", "when I was a child", "from … to …", "today", "this week / month / year", "so far", "recently", "since …", "until now"],
    "pairs": [
      { "a": "I've been very busy this week.", "b": "I was very busy last week.", "diff": "Left: this week is **not finished**. Right: last week is **finished**.", "diff_id": "Kiri: minggu ini belum selesai. Kanan: minggu lalu sudah selesai." },
      { "a": "Have you seen Rina today?", "b": "Did you see Rina yesterday?", "diff": "Left: **open** period. Right: **closed** period.", "diff_id": "Kiri: hari ini (masih berjalan). Kanan: kemarin (sudah lewat)." },
      { "a": "She has worked at the hospital since 2010.", "b": "She worked at the hospital from 2010 to 2014.", "diff": "Left: she **still** works there. Right: she **doesn't** work there now.", "diff_id": "Kiri: sampai sekarang masih bekerja di sana. Kanan: sekarang sudah tidak." }
    ]
  },
  "sim": {
    "title": "Simulation: finished time vs unfinished time",
    "intro": "Pick a time expression. Is the period still open? Watch the verb change.",
    "controls": [
      { "name": "time", "label": "Time expression", "options": [
        { "value": "today", "label": "today" },
        { "value": "week", "label": "this week" },
        { "value": "recently", "label": "recently" },
        { "value": "yesterday", "label": "yesterday" },
        { "value": "lastweek", "label": "last week" },
        { "value": "ago", "label": "ten minutes ago" }
      ] },
      { "name": "type", "label": "Sentence", "options": [
        { "value": "pos", "label": "Positive" },
        { "value": "neg", "label": "Negative" }
      ] }
    ],
    "results": {
      "today|pos": { "en": "I**'ve seen** Dani today.", "note": "today = unfinished → present perfect", "id": "Hari ini aku sudah ketemu Dani." },
      "today|neg": { "en": "I **haven't seen** Dani today.", "note": "today = unfinished → present perfect", "id": "Hari ini aku belum ketemu Dani." },
      "week|pos": { "en": "I**'ve seen** Dani twice this week.", "note": "this week = unfinished → present perfect", "id": "Minggu ini aku sudah dua kali ketemu Dani." },
      "week|neg": { "en": "I **haven't seen** Dani this week.", "note": "this week = unfinished → present perfect", "id": "Minggu ini aku belum ketemu Dani." },
      "recently|pos": { "en": "I**'ve seen** Dani a lot recently.", "note": "recently = up to now → present perfect", "id": "Akhir-akhir ini aku sering ketemu Dani." },
      "recently|neg": { "en": "I **haven't seen** Dani recently.", "note": "recently = up to now → present perfect", "id": "Akhir-akhir ini aku tidak ketemu Dani." },
      "yesterday|pos": { "en": "I **saw** Dani yesterday.", "note": "yesterday = finished → past simple", "id": "Kemarin aku ketemu Dani." },
      "yesterday|neg": { "en": "I **didn't see** Dani yesterday.", "note": "yesterday = finished → didn't + verb", "id": "Kemarin aku tidak ketemu Dani." },
      "lastweek|pos": { "en": "I **saw** Dani last week.", "note": "last week = finished → past simple", "id": "Minggu lalu aku ketemu Dani." },
      "lastweek|neg": { "en": "I **didn't see** Dani last week.", "note": "last week = finished → past simple", "id": "Minggu lalu aku tidak ketemu Dani." },
      "ago|pos": { "en": "I **saw** Dani ten minutes ago.", "note": "ago = finished → past simple", "id": "Sepuluh menit yang lalu aku melihat Dani." },
      "ago|neg": { "en": "I **didn't see** Dani ten minutes ago. He wasn't there.", "note": "ago = finished → past simple", "id": "Sepuluh menit yang lalu aku tidak melihat Dani. Dia tidak ada di sana." }
    }
  },
  "mistakes": [
    { "wrong": "I have bought a new phone last week.", "right": "I **bought** a new phone last week.", "why": "*last week* is finished → past simple.", "why_id": "*last week* sudah lewat → past simple. Kata *sudah* dalam bahasa Indonesia jangan otomatis jadi *have*." },
    { "wrong": "Rina and Bayu have arrived ten minutes ago.", "right": "Rina and Bayu **arrived** ten minutes ago.", "why": "*ago* always goes with the past simple.", "why_id": "*ago* selalu dengan past simple." },
    { "wrong": "It has been very cold yesterday.", "right": "It **was** very cold yesterday.", "why": "*yesterday* is finished → **was**.", "why_id": "*yesterday* → past simple: was." },
    { "wrong": "When have you finished university?", "right": "When **did** you **finish** university?", "why": "*When …?* asks for a finished time → past simple.", "why_id": "Pertanyaan *When* → past simple." },
    { "wrong": "Have you played games a lot when you were a child?", "right": "**Did** you **play** games a lot when you were a child?", "why": "Your childhood is a finished period → past simple.", "why_id": "Masa kecil sudah selesai → past simple." }
  ],
  "vocab": [
    { "word": "ago", "meaning": "… yang lalu", "example": "She called an hour ago." },
    { "word": "last week", "meaning": "minggu lalu", "example": "I was in Bali last week." },
    { "word": "this week", "meaning": "minggu ini", "example": "I've worked late every day this week." },
    { "word": "so far", "meaning": "sejauh ini", "example": "So far this year we've had no problems." },
    { "word": "until now", "meaning": "sampai sekarang", "example": "Until now, everything has been fine." },
    { "word": "from … to …", "meaning": "dari … sampai …", "example": "He lived in Kediri from 2010 to 2015." },
    { "word": "finished", "meaning": "sudah selesai", "example": "Yesterday is a finished time." },
    { "word": "unfinished", "meaning": "belum selesai", "example": "Today is an unfinished time." }
  ],
  "listening": [
    { "task": "type", "say": "I didn't see her last week." },
    { "task": "type", "say": "Have you been busy this week?" },
    { "task": "mcq", "say": "We arrived two hours ago.", "q": "What do you hear?", "options": ["We have arrived two hours ago.", "We arrived two hours ago.", "We arrive two hours ago."], "answer": 1 },
    { "task": "mcq", "say": "My uncle worked in Dubai from 2012 to 2018.", "q": "Does the uncle work in Dubai now?", "options": ["Yes", "No", "We can't tell"], "answer": 1, "explain": "*worked … from … to …* = a finished period. He doesn't work there now." },
    { "task": "mcq", "say": "I've had three meetings this morning.", "q": "When is the speaker talking?", "options": ["In the morning", "In the evening", "Tomorrow"], "answer": 0, "explain": "Present perfect + *this morning* = the morning is not over." }
  ],
  "practice": [
    { "type": "mcq", "q": "I ___ Bayu at the mall yesterday.", "options": ["have seen", "saw", "have saw", "see"], "answer": 1, "explain": "*yesterday* → past simple **saw**.", "explain_id": "*yesterday* → past simple." },
    { "type": "mcq", "q": "We ___ much rain so far this year.", "options": ["didn't have", "haven't had", "don't have", "hadn't"], "answer": 1, "explain": "*so far this year* → unfinished → **haven't had**.", "explain_id": "*so far this year* → belum selesai → present perfect." },
    { "type": "mcq", "q": "What time ___ home last night?", "options": ["have you got", "did you get", "you got", "have you gotten"], "answer": 1, "explain": "*What time …?* + *last night* → **did you get**.", "explain_id": "*What time* + last night → past simple." },
    { "type": "gap", "q": "Dani ___ (start) his new job two weeks ago.", "answer": ["started", "Dani started"], "explain": "*ago* → **started**.", "explain_id": "*ago* → past simple." },
    { "type": "gap", "q": "I ___ (not / eat) anything today. I'm hungry!", "answer": ["haven't eaten", "have not eaten", "I haven't eaten", "I have not eaten", "didn't eat", "did not eat", "I didn't eat"], "explain": "*today* + still hungry now → **haven't eaten**. (American English also says *didn't eat*.)", "explain_id": "*today* belum selesai → haven't eaten." },
    { "type": "gap", "q": "Rina ___ (live) in Malang from 2016 to 2021.", "answer": ["lived", "Rina lived"], "explain": "*from … to …* = finished → **lived**.", "explain_id": "*from … to …* (sudah selesai) → lived." },
    { "type": "gap", "q": "Rina ___ (live) in Jakarta since 2021.", "answer": ["has lived", "'s lived", "has been living", "'s been living", "Rina has lived", "Rina's lived", "Rina has been living"], "explain": "*since 2021* until now → **has lived**.", "explain_id": "*since 2021* sampai sekarang → has lived." },
    { "type": "gap", "q": "When ___ (this bridge / build)?", "answer": ["was this bridge built"], "explain": "When → past simple passive: **was … built**.", "explain_id": "*When* → past simple: was … built." },
    { "type": "order", "words": ["did", "you", "when", "meet", "your", "wife"], "answer": ["When did you meet your wife?"], "explain": "When + **did** + subject + verb.", "explain_id": "When + did + subjek + verb." },
    { "type": "order", "words": ["I've", "worked", "every", "weekend", "this", "month"], "answer": ["I've worked every weekend this month.", "This month I've worked every weekend.", "Every weekend this month I've worked."], "explain": "*this month* (unfinished) → **I've worked**.", "explain_id": "Bulan ini belum selesai → present perfect." },
    { "type": "fix", "q": "I have finished school in 2015.", "answer": ["I finished school in 2015."], "explain": "*in 2015* → **finished**.", "explain_id": "*in 2015* → past simple." },
    { "type": "fix", "q": "I have visited my grandmother on Sunday.", "answer": ["I visited my grandmother on Sunday."], "explain": "*on Sunday* is a finished time → **visited**.", "explain_id": "*on Sunday* sudah lewat → past simple." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["I've drunk five glasses of water today.", "I've drunk five glasses of water at lunch.", "I drink five glasses of water yesterday.", "I've drunk five glasses of water yesterday."], "answer": 0, "explain": "*today* is still open → **I've drunk** … today. *at lunch* or *yesterday* would need the past simple **drank**.", "explain_id": "*today* masih berjalan → present perfect. Kalau ada *at lunch* atau *yesterday*, pakai past simple." }
  ],
  "test": [
    { "type": "mcq", "q": "My sister ___ to Australia in 2022.", "options": ["has moved", "moved", "has been moving", "moves"], "answer": 1, "explain": "*in 2022* → **moved**." },
    { "type": "mcq", "q": "I ___ my keys three times this week!", "options": ["has lost", "have lost", "was losing", "lose"], "answer": 1, "explain": "*this week* is not over → **have lost**." },
    { "type": "mcq", "q": "When ___ learning English?", "options": ["have you started", "did you start", "have you start", "you started"], "answer": 1, "explain": "When → **did you start**." },
    { "type": "gap", "q": "It ___ (rain) a lot last month.", "answer": ["rained", "It rained"], "explain": "*last month* → **rained**." },
    { "type": "gap", "q": "Lina ___ (not / call) me since Sunday.", "answer": ["hasn't called", "has not called", "Lina hasn't called", "Lina has not called"], "explain": "*since Sunday* → **hasn't called**." },
    { "type": "gap", "q": "Pak Andi ___ (teach) at that school from 1990 to 2020. Now he is retired.", "answer": ["taught", "Pak Andi taught"], "explain": "finished period → **taught**." },
    { "type": "order", "words": ["the", "train", "left", "five", "minutes", "ago"], "answer": ["The train left five minutes ago.", "Five minutes ago the train left."], "explain": "*ago* → past simple." },
    { "type": "fix", "q": "Have you gone out last night?", "answer": ["Did you go out last night?"], "explain": "*last night* → **Did you go**." },
    { "type": "listen", "task": "mcq", "say": "I haven't had a holiday this year.", "q": "What do we know?", "options": ["This year is not finished.", "The year is over.", "The speaker had a holiday."], "answer": 0, "explain": "Present perfect + *this year* = the year is still open." },
    { "type": "listen", "task": "type", "say": "When did you get home?", "explain": "When → past simple." }
  ],
  "summary": {
    "en": [
      "**Finished time** (yesterday, last week, … ago, in 2019, when I was a child) → **past simple**.",
      "**When …? / What time …?** → past simple: *When did you arrive?*",
      "**Unfinished period** (today, this week, this year, so far, recently, since …) → **present perfect**.",
      "*since 2018* (still true) → present perfect. *from 2015 to 2019* (closed) → past simple.",
      "*this morning*: present perfect if it is still morning, past simple if the morning is over."
    ],
    "id": [
      "**Waktu sudah selesai** (kemarin, minggu lalu, … yang lalu) → **past simple**.",
      "*I have met him yesterday* salah → **I met him yesterday**.",
      "Pertanyaan **kapan / jam berapa** → past simple.",
      "**Periode belum selesai** (hari ini, minggu ini, sejauh ini, akhir-akhir ini) → **present perfect**.",
      "Tanya dirimu: periodenya sudah tertutup atau masih berjalan sampai sekarang?"
    ]
  }
});
