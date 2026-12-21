registerUnit({
  "id": "u010",
  "hook": "Bayu's shirt has blue paint on it. He says: *I've **been painting** my room.* The next day his room is blue and he is happy: *I've **painted** my room!* Same verb, two forms. The first talks about the **activity**. The second talks about the **finished result**.",
  "hook_id": "Baju Bayu kena cat biru. Dia bilang: *I've been painting my room* (aku lagi/habis ngecat kamar). Besoknya kamarnya sudah biru: *I've painted my room!* (kamarku sudah selesai dicat). Kata kerjanya sama, bentuknya beda. Yang pertama fokus ke **kegiatannya**. Yang kedua fokus ke **hasil yang sudah selesai**.",
  "explain": [
    {
      "heading": "Activity or finished result?",
      "en": "**have been + -ing** (continuous) is about the **activity**. Maybe it is finished, maybe not. It doesn't matter. **have + past participle** (simple) is about the **result**: the job is **done**.",
      "form": "activity: have / has **been** + -ing · result: have / has + **past participle**",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "span", "from": -2.5, "to": 0, "open": true, "label": "I've been painting (not done yet)" },
          { "kind": "span", "from": -2.5, "to": -0.6, "label": "I've painted" },
          { "kind": "point", "at": -0.6, "label": "done ✓" }
        ],
        "caption": "Continuous: the activity, maybe still going. Simple: the job is complete.",
        "caption_id": "Continuous: kegiatannya, mungkin belum selesai. Simple: pekerjaannya sudah selesai."
      },
      "examples": [
        { "en": "Rina has been reading my novel. She's on page 80.", "note": "activity, not finished" },
        { "en": "Rina has read my novel. She liked the ending.", "note": "finished: she read all of it" },
        { "en": "We've been cleaning the house all morning.", "note": "the activity" },
        { "en": "We've cleaned the house. It looks great now.", "note": "the result" }
      ],
      "id": "Bahasa Indonesia sering membedakan dengan kata: *lagi / habis* (kegiatan) vs *sudah selesai* (hasil). Bahasa Inggris membedakan dengan bentuk: **have been + -ing** untuk kegiatan, **have + V3** untuk hasil yang sudah tuntas. Kalau kamu ingin bilang 'sudah beres', pakai **have + V3**."
    },
    {
      "heading": "How long? → continuous",
      "en": "To say **how long** an activity has been going on, use the **continuous**. The activity is still happening, or it has only just stopped.",
      "form": "How long have you **been** + -ing? · have been + -ing **for / since** …",
      "examples": [
        { "en": "How long have you been waiting for the ojek?" },
        { "en": "Dani has been studying since breakfast." },
        { "en": "I haven't been working here very long.", "note": "negative: a short period" }
      ],
      "id": "Untuk **lamanya** kegiatan (berapa lama, sejak kapan), pakai **continuous**: *How long have you been waiting?* (Sudah berapa lama kamu menunggu?)."
    },
    {
      "heading": "How much, how many, how many times? → simple",
      "en": "To say **how much**, **how many** or **how many times**, use the **simple**. You are counting finished things.",
      "form": "have / has + past participle + **a number / how many / how much / … times**",
      "visual": {
        "type": "compare",
        "left": { "title": "How long? → continuous", "items": ["I've been writing emails all morning.", "She's been running for an hour."] },
        "right": { "title": "How many? → simple", "items": ["I've written ten emails.", "She's run five kilometres."] },
        "caption": "Length of time → been + -ing. A number of finished things → past participle."
      },
      "examples": [
        { "en": "How many emails have you sent today?", "note": "not: have you been sending" },
        { "en": "Bayu has eaten three plates of nasi goreng!" },
        { "en": "Indonesia has won that cup twice." }
      ],
      "id": "Kalau ada **angka** atau **jumlah** (berapa banyak, berapa kali), pakai **simple**: *I've written ten emails* (aku sudah menulis 10 email). Kalau yang dibahas **lamanya**, pakai continuous: *I've been writing emails all morning*."
    },
    {
      "heading": "Explaining what you see now",
      "en": "The **continuous** often explains a situation now: tired eyes, a wet floor, sore fingers. It names the activity that caused it. The **simple** states a finished fact.",
      "visual": {
        "type": "table",
        "headers": ["What you see now", "Explanation (activity)", "Finished fact (result)"],
        "rows": [
          ["My fingers hurt.", "I've **been typing** all day.", "I've **typed** the whole report."],
          ["The floor is wet.", "Someone has **been mopping** it.", "Someone has **mopped** it. It's clean."],
          ["Lina is very tired.", "She's **been driving** for hours.", "She's **driven** 400 km."]
        ]
      },
      "examples": [
        { "en": "Why are your eyes red? — I've been swimming." },
        { "en": "The table is clean now. I've wiped it." },
        { "en": "I've been meaning to call you for weeks.", "note": "*mean* and *want* can use the continuous like this" }
      ],
      "id": "Kalau kamu menjelaskan **kenapa** sesuatu terlihat begitu sekarang (capek, basah, kotor), pakai continuous: *I've been swimming* (aku habis berenang). Ingat: kata kerja keadaan seperti **know, like, have** (punya) tetap pakai simple: *I've known her for years*, bukan *I've been knowing*."
    }
  ],
  "when": {
    "uses": [
      { "en": "Use **have been + -ing** to talk about the **activity** itself (finished or not).", "example": "I've been fixing the fan. I'm not finished yet.", "id": "**have been + -ing** untuk **kegiatannya** (sudah atau belum selesai, tidak penting)." },
      { "en": "Use **have + past participle** when the job is **complete** and the result matters.", "example": "I've fixed the fan. It works now.", "id": "**have + V3** kalau pekerjaannya **sudah tuntas** dan hasilnya penting." },
      { "en": "**How long** → continuous. **How many / how much / how many times** → simple.", "example": "She's been baking all day. She's baked 60 cakes.", "id": "**Berapa lama** → continuous. **Berapa banyak / berapa kali** → simple." },
      { "en": "Explaining a situation you see now → continuous.", "example": "You're all wet! Have you been walking in the rain?", "id": "Menjelaskan keadaan yang terlihat sekarang → continuous." }
    ],
    "signals": ["how long", "all day", "since", "for", "how many", "how much", "… times", "a number (three emails)", "finished", "not finished yet"],
    "pairs": [
      { "a": "I've been reading the report.", "b": "I've read the report.", "diff": "Left: the **activity**, maybe not finished. Right: **finished**, I read all of it.", "diff_id": "Kiri: sedang/habis membaca, belum tentu selesai. Kanan: sudah selesai dibaca semuanya." },
      { "a": "She's been writing emails all morning.", "b": "She's written fifteen emails.", "diff": "Left: **how long** (all morning). Right: **how many** (fifteen).", "diff_id": "Kiri: lamanya (sepanjang pagi). Kanan: jumlahnya (lima belas)." },
      { "a": "How long have you been learning Korean?", "b": "How many words have you learned?", "diff": "Left: length of time → continuous. Right: a count → simple.", "diff_id": "Kiri: berapa lama → continuous. Kanan: berapa banyak → simple." }
    ]
  },
  "sim": {
    "title": "Simulation: activity, result or number?",
    "intro": "Pick a task and what you want to say about it.",
    "controls": [
      { "name": "task", "label": "Task", "options": [
        { "value": "paint", "label": "Paint the bedroom" },
        { "value": "email", "label": "Write emails" },
        { "value": "book", "label": "Read a novel" }
      ] },
      { "name": "focus", "label": "What do you want to say?", "options": [
        { "value": "long", "label": "How long (the activity)" },
        { "value": "done", "label": "It's finished (the result)" },
        { "value": "count", "label": "How many / how much" }
      ] }
    ],
    "results": {
      "paint|long": { "en": "I**'ve been painting** the bedroom since nine o'clock.", "note": "How long → have been + -ing", "id": "Aku sudah mengecat kamar sejak jam sembilan (masih berlangsung)." },
      "paint|done": { "en": "I**'ve painted** the bedroom. It's blue now.", "note": "Finished result → have + past participle", "id": "Kamarnya sudah selesai aku cat. Sekarang warnanya biru." },
      "paint|count": { "en": "I**'ve painted** two walls so far.", "note": "A number → simple", "id": "Sejauh ini aku sudah mengecat dua dinding." },
      "email|long": { "en": "I**'ve been writing** emails all morning.", "note": "How long → have been + -ing", "id": "Sepanjang pagi aku menulis email." },
      "email|done": { "en": "I**'ve written** the email to the client. You can check it.", "note": "Finished → have + past participle", "id": "Email ke klien sudah selesai aku tulis. Kamu bisa cek." },
      "email|count": { "en": "I**'ve written** twelve emails today.", "note": "How many → simple", "id": "Hari ini aku sudah menulis dua belas email." },
      "book|long": { "en": "I**'ve been reading** this novel for two weeks.", "note": "How long → have been + -ing (not finished)", "id": "Aku sudah membaca novel ini selama dua minggu (belum selesai)." },
      "book|done": { "en": "I**'ve read** this novel. You can borrow it.", "note": "Finished → have + past participle", "id": "Novel ini sudah selesai aku baca. Kamu boleh pinjam." },
      "book|count": { "en": "I**'ve read** 150 pages so far.", "note": "How much → simple", "id": "Sejauh ini aku sudah membaca 150 halaman." }
    }
  },
  "mistakes": [
    { "wrong": "How many pages have you been reading?", "right": "How many pages **have you read**?", "why": "*How many* asks for a number of finished things → **simple**.", "why_id": "*How many* menanyakan jumlah → pakai simple (have + V3)." },
    { "wrong": "I've been painting the room. It's yellow now.", "right": "I**'ve painted** the room. It's yellow now.", "why": "The job is complete and you talk about the result → **simple**.", "why_id": "Kamarnya sudah kuning = pekerjaan selesai → pakai have + V3." },
    { "wrong": "I've been knowing Rina for ten years.", "right": "I**'ve known** Rina for ten years.", "why": "*know* is a state verb. It does not take -ing.", "why_id": "*know* adalah state verb, tidak bisa pakai -ing walaupun ada *for*." },
    { "wrong": "How long have you learned to swim?", "right": "How long **have you been learning** to swim?", "why": "*How long* + an activity still going on → **continuous**.", "why_id": "*How long* untuk kegiatan yang masih berjalan → continuous." },
    { "wrong": "I've been fixing my laptop. It works again now.", "right": "I**'ve fixed** my laptop. It works again now.", "why": "*It works again* = the job is done → **simple**.", "why_id": "Laptopnya sudah bisa dipakai = sudah beres → have fixed." }
  ],
  "vocab": [
    { "word": "so far", "meaning": "sejauh ini", "example": "We've sold 30 tickets so far." },
    { "word": "repair / fix", "meaning": "memperbaiki", "example": "I've fixed the door." },
    { "word": "finish", "meaning": "menyelesaikan", "example": "Have you finished your homework?" },
    { "word": "sore", "meaning": "pegal, sakit", "example": "My back is sore. I've been gardening." },
    { "word": "wipe", "meaning": "mengelap", "example": "I've wiped the table." },
    { "word": "mean to (do)", "meaning": "berniat, mau (tapi belum sempat)", "example": "I've been meaning to visit you." },
    { "word": "invite", "meaning": "mengundang", "example": "We've invited fifty guests." },
    { "word": "pile", "meaning": "tumpukan", "example": "I've washed a whole pile of dishes." }
  ],
  "listening": [
    { "task": "type", "say": "I've been cleaning the kitchen all morning." },
    { "task": "type", "say": "She's sent twenty messages today." },
    { "task": "mcq", "say": "I've been reading your book. It's really good so far.", "q": "Has the speaker finished the book?", "options": ["Yes, she has finished it.", "No, she is still reading it.", "She hasn't started it."], "answer": 1, "explain": "*I've been reading* + *so far* = not finished." },
    { "task": "mcq", "say": "We've painted the fence. Come and look!", "q": "What is true?", "options": ["The fence is finished.", "They are still painting.", "They will paint it tomorrow."], "answer": 0, "explain": "*We've painted* = the job is done." },
    { "task": "mcq", "say": "How many cakes have you made?", "q": "What do you hear?", "options": ["How many cakes have you been making?", "How many cakes have you made?", "How many cakes did you make?"], "answer": 1 }
  ],
  "practice": [
    { "type": "mcq", "q": "My hands are dirty because I ___ in the garden.", "options": ["have been working", "have working", "work", "am worked"], "answer": 0, "explain": "Explaining a situation now (dirty hands) → **have been working**.", "explain_id": "Menjelaskan kenapa tangan kotor → continuous." },
    { "type": "mcq", "q": "I ___ the dishes. They're all clean now.", "options": ["have been washing", "have washed", "wash", "washing"], "answer": 1, "explain": "Finished result (all clean) → **have washed**.", "explain_id": "Sudah bersih semua = selesai → have + V3." },
    { "type": "mcq", "q": "How many times ___ to Bali?", "options": ["have you been going", "have you been", "are you going", "you have been"], "answer": 1, "explain": "*How many times* → simple: **have you been**.", "explain_id": "Berapa kali → simple." },
    { "type": "gap", "q": "She ___ (drink) four glasses of water this morning.", "answer": ["has drunk", "'s drunk", "She has drunk", "She's drunk"], "explain": "A number (four glasses) → simple **has drunk**.", "explain_id": "Ada jumlah → has + V3. drink → drunk." },
    { "type": "gap", "q": "Dani is tired. He ___ (study) for six hours.", "answer": ["has been studying", "'s been studying", "He has been studying", "He's been studying", "has studied", "'s studied", "He has studied", "He's studied"], "explain": "How long + explains why he is tired → **has been studying**.", "explain_id": "Lamanya + menjelaskan kenapa capek → continuous." },
    { "type": "gap", "q": "I ___ (lose) my keys. Can you help me look for them?", "answer": ["'ve lost", "have lost", "I've lost", "I have lost", "lost", "I lost"], "explain": "A finished action with a result now (no keys) → **have lost**. (American English also says *I lost*.)", "explain_id": "Hasilnya sekarang kunci tidak ada → have lost." },
    { "type": "gap", "q": "How long ___ (you / wait)? — About ten minutes.", "answer": ["have you been waiting"], "explain": "How long + activity → **have you been waiting**.", "explain_id": "How long → have you been + -ing." },
    { "type": "order", "words": ["have", "you", "how", "many", "photos", "taken"], "answer": ["How many photos have you taken?"], "explain": "How many + **have** + subject + past participle.", "explain_id": "How many → have + V3." },
    { "type": "order", "words": ["I've", "been", "trying", "to", "call", "you", "all", "day"], "answer": ["I've been trying to call you all day."], "explain": "*all day* = how long → continuous.", "explain_id": "*all day* → have been + -ing." },
    { "type": "fix", "q": "How many emails have you been writing today?", "answer": ["How many emails have you written today?"], "explain": "A count → **have you written**.", "explain_id": "Jumlah → simple." },
    { "type": "fix", "q": "We've been knowing each other since primary school.", "answer": ["We've known each other since primary school.", "We have known each other since primary school."], "explain": "*know* is a state verb → **have known**.", "explain_id": "*know* tidak pakai -ing." },
    { "type": "mcq", "q": "Which sentence says the job is **finished**?", "options": ["Bayu has been repairing the car.", "Bayu has repaired the car.", "Bayu is repairing the car.", "Bayu repairs cars."], "answer": 1, "explain": "**has repaired** = complete.", "explain_id": "has repaired = sudah selesai diperbaiki." }
  ],
  "test": [
    { "type": "mcq", "q": "Your face is red. ___ in the sun?", "options": ["Have you sat", "Have you been sitting", "Do you sit", "Are you sit"], "answer": 1, "explain": "Explaining a situation now → **Have you been sitting**." },
    { "type": "mcq", "q": "Lina ___ 30 kilometres on her bike today.", "options": ["has been cycling", "has cycled", "is cycling", "cycles"], "answer": 1, "explain": "A distance (a number) → **has cycled**." },
    { "type": "mcq", "q": "I ___ this book for a month, and I'm still on chapter two.", "options": ["have read", "have been reading", "read", "am reading since"], "answer": 1, "explain": "Not finished + how long → **have been reading**." },
    { "type": "gap", "q": "They ___ (build) the new bridge for two years. It isn't finished.", "answer": ["have been building", "'ve been building", "They have been building", "They've been building"], "explain": "How long + not finished → **have been building**." },
    { "type": "gap", "q": "Good news! I ___ (find) my wallet.", "answer": ["'ve found", "have found", "I've found", "I have found", "found", "I found"], "explain": "Finished result → **have found**. (American English also says *I found*.)" },
    { "type": "gap", "q": "How much money ___ (you / spend) this week?", "answer": ["have you spent"], "explain": "*How much* → simple: **have you spent**." },
    { "type": "order", "words": ["has", "been", "she", "teaching", "for", "years", "twenty"], "answer": ["She has been teaching for twenty years.", "Has she been teaching for twenty years?", "For twenty years she has been teaching."], "explain": "How long → **has been teaching**." },
    { "type": "fix", "q": "I've been writing three songs this year.", "answer": ["I've written three songs this year.", "I have written three songs this year."], "explain": "A number of finished songs → **have written**." },
    { "type": "listen", "task": "mcq", "say": "I've been decorating the living room, so the house is a mess.", "q": "Why is the house a mess?", "options": ["The decorating is finished.", "The decorating activity is going on.", "Nobody has decorated."], "answer": 1, "explain": "*I've been decorating* = the activity, not finished, with a result now (a mess)." },
    { "type": "listen", "task": "type", "say": "How long have you been living here?", "explain": "How long → continuous." }
  ],
  "summary": {
    "en": [
      "**have been + -ing** = the activity (finished or not). **have + past participle** = the finished result.",
      "**How long** (for, since, all day) → continuous: *I've been waiting for an hour.*",
      "**How many / how much / … times** → simple: *I've sent ten emails.*",
      "Explaining what you see now → continuous: *I'm wet. I've been swimming.*",
      "State verbs (know, like, have = own) → simple only: *I've known her for years.*"
    ],
    "id": [
      "**have been + -ing** = kegiatannya. **have + V3** = hasilnya sudah tuntas.",
      "**Berapa lama** → continuous. **Berapa banyak / berapa kali** → simple.",
      "*Sudah beres* → have + V3: *I've painted the room.*",
      "*Habis ngapain?* (hasilnya terlihat) → continuous: *I've been swimming.*",
      "*know, like, have* (punya) tidak pakai -ing."
    ]
  }
});
