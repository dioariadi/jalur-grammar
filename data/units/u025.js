registerUnit({
  "id": "u025",
  "hook": "You are leaving for the airport. Your mum says: *Text me when you arrive.* You reply: *OK, I'll text you **when I arrive**.* It is about the future, but after **when** you say *arrive*, not *will arrive*. Indonesian is easy here (*nanti kalau sudah sampai*), but English has a special rule.",
  "hook_id": "Kamu mau berangkat ke bandara. Ibumu bilang: *Kabari ya kalau sudah sampai.* Kamu jawab: *OK, I'll text you when I arrive.* Ini tentang masa depan, tapi setelah **when** kita bilang *arrive*, bukan *will arrive*. Inilah aturan khususnya.",
  "explain": [
    {
      "heading": "Future meaning, present form",
      "en": "After **when, while, before, after, as soon as, until** and **if**, use a **present** tense for the future. Do not use *will* in that part of the sentence. The other part (the main clause) can have *will*.",
      "form": "**will** + verb … **when / as soon as / until / before / after / if** + **present simple**",
      "visual": {
        "type": "table",
        "headers": ["Main part (future)", "Time part (present form!)"],
        "rows": [
          ["I'll text you", "when I **arrive**."],
          ["We'll leave", "as soon as the rain **stops**."],
          ["Please wait here", "until I **come** back."],
          ["I'll make tea", "while you **are** having a shower."],
          ["Brush your teeth", "before you **go** to bed."]
        ],
        "caption": "Never: *when I will arrive*, *until I will come*."
      },
      "examples": [
        { "en": "I'll call you when I get to the hotel.", "note": "not: when I will get" },
        { "en": "Dani will look after the house while we're in Bali.", "note": "present continuous also works" },
        { "en": "Don't leave until the teacher tells you." },
        { "en": "When will you be ready? — I'll be ready when you come back.", "note": "*When will …?* is a question, so will is fine there" }
      ],
      "id": "Bahasa Indonesia cukup pakai *nanti kalau / setelah / sebelum*. Bahasa Inggris punya aturan tegas: setelah **when, as soon as, until, before, after, while, if**, pakai **present** walaupun artinya masa depan. *I'll text you when I will arrive* itu salah. Yang benar: **when I arrive**. Catatan: dalam pertanyaan *When will you arrive?* kata *will* tetap boleh, karena itu pertanyaan, bukan bagian waktu."
    },
    {
      "heading": "when I've done: finish one thing first",
      "en": "You can also use the **present perfect** after **when, after, until, as soon as**. It shows the first action will be **completed before** the second one starts. Often the present simple is also fine.",
      "form": "**when / after / as soon as / until** + **have / has** + past participle, + will …",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": 0, "label": "now" },
          { "kind": "span", "from": 0.3, "to": 1.4, "label": "finish the report" },
          { "kind": "point", "at": 2, "label": "then: I'll go home" }
        ],
        "caption": "*When I've finished the report, I'll go home.* First finish, then go.",
        "caption_id": "*When I've finished the report, I'll go home* = setelah laporannya selesai, baru aku pulang."
      },
      "examples": [
        { "en": "Can I borrow the book when you've read it?", "note": "after you finish it" },
        { "en": "You'll feel better after you've had some sleep." },
        { "en": "When I call Rina, I'll ask her about the party.", "note": "same time → present simple, not *when I've called*" }
      ],
      "id": "Kalau kamu ingin menekankan kegiatan pertama **sudah selesai dulu**, pakai **present perfect**: *when you've read it* (kalau sudah selesai kamu baca). Tapi kalau dua kegiatan terjadi **bersamaan**, pakai present simple: *When I call Rina, I'll ask her* (saat menelepon, sekalian bertanya)."
    },
    {
      "heading": "if or when?",
      "en": "Use **when** for something you are **sure** will happen. Use **if** for something that **may or may not** happen. The choice changes the meaning.",
      "visual": {
        "type": "compare",
        "left": { "title": "when = sure", "items": ["When I get home, I'll call you.", "(I will get home.)", "When the film ends, let's eat."] },
        "right": { "title": "if = maybe", "items": ["If I see Dani, I'll tell him.", "(I may not see him.)", "If it rains, we'll stay inside."] },
        "caption": "Both take the present tense for the future."
      },
      "examples": [
        { "en": "If I'm late, start without me.", "note": "maybe I'll be late" },
        { "en": "When I'm older, I want to travel.", "note": "sure: I will get older" },
        { "en": "If you don't hurry, you'll miss the bus." }
      ],
      "id": "Bahasa Indonesia memakai *kalau* untuk dua-duanya, jadi ini sering tertukar. **when** = pasti terjadi (*nanti saat*). **if** = belum tentu terjadi (*jika, seandainya*). *When I get home* (aku pasti pulang). *If I see Dani* (belum tentu ketemu). Dua-duanya tetap pakai present untuk masa depan."
    }
  ],
  "when": {
    "uses": [
      { "en": "Linking two future events with **when, as soon as, until, before, after, while** → present in the time part.", "example": "We'll start the meeting as soon as everyone arrives.", "id": "Menghubungkan dua kejadian masa depan dengan *when, as soon as, until, before, after, while* → bagian waktunya pakai present." },
      { "en": "The first action must be **finished** before the second → present perfect.", "example": "I'll lend you my notes when I've copied them.", "id": "Kegiatan pertama harus **selesai dulu** → present perfect." },
      { "en": "Something **sure** to happen → **when**.", "example": "When the rainy season starts, the roads get busy.", "id": "Pasti terjadi → **when**." },
      { "en": "Something that **might** happen → **if**.", "example": "If the flight is cancelled, we'll take the train.", "id": "Mungkin terjadi → **if**." }
    ],
    "signals": ["when", "as soon as", "until", "before", "after", "while", "if", "once"],
    "pairs": [
      { "a": "I'll call you when I get home.", "b": "I'll call you if I get home early.", "diff": "Left: I **will** get home (sure). Right: maybe I'll be early, maybe not.", "diff_id": "Kiri: pasti pulang. Kanan: belum tentu pulang cepat." },
      { "a": "When I've finished my work, I'll go out.", "b": "When I finish my work, I'll go out.", "diff": "Almost the same. Left: stresses that work is **completed first**.", "diff_id": "Hampir sama. Kiri lebih menekankan pekerjaannya **selesai dulu**." },
      { "a": "When will you be home?", "b": "I'll tell you when I'm home.", "diff": "Left: a **question** with when → will is fine. Right: a **time part** → present.", "diff_id": "Kiri: pertanyaan → boleh will. Kanan: bagian waktu → present." }
    ]
  },
  "sim": {
    "title": "Simulation: homework first, then TV",
    "intro": "Pick a linking word and choose the time part: simple, or present perfect (finished first).",
    "controls": [
      { "name": "link", "label": "Linking word", "options": [
        { "value": "when", "label": "when" },
        { "value": "asap", "label": "as soon as" },
        { "value": "until", "label": "until" },
        { "value": "if", "label": "if" }
      ] },
      { "name": "form", "label": "Time part", "options": [
        { "value": "simple", "label": "Present simple" },
        { "value": "perfect", "label": "Present perfect (done first)" }
      ] }
    ],
    "results": {
      "when|simple": { "en": "When I **finish** my homework, I'll watch TV.", "note": "Sure + future → present simple after when", "id": "Nanti setelah PR-ku selesai, aku akan nonton TV." },
      "when|perfect": { "en": "When I**'ve finished** my homework, I'll watch TV.", "note": "Stresses: homework complete first", "id": "Kalau PR-ku sudah selesai, baru aku nonton TV." },
      "asap|simple": { "en": "As soon as I **finish** my homework, I'll call you.", "note": "as soon as + present simple", "id": "Begitu PR-ku selesai, aku akan meneleponmu." },
      "asap|perfect": { "en": "As soon as I**'ve finished** my homework, I'll call you.", "note": "as soon as + present perfect: finished first", "id": "Begitu PR-ku sudah beres, aku langsung meneleponmu." },
      "until|simple": { "en": "I won't watch TV until I **finish** my homework.", "note": "until + present simple", "id": "Aku tidak akan nonton TV sampai PR-ku selesai." },
      "until|perfect": { "en": "I won't watch TV until I**'ve finished** my homework.", "note": "until + present perfect: complete first", "id": "Aku tidak akan nonton TV sebelum PR-ku benar-benar selesai." },
      "if|simple": { "en": "If I **finish** my homework early, I'll watch a film.", "note": "if = maybe → present simple", "id": "Kalau PR-ku selesai lebih cepat, aku akan nonton film." },
      "if|perfect": { "en": "If I**'ve finished** my homework by eight, I'll come out with you.", "note": "if + present perfect: maybe finished by then", "id": "Kalau jam delapan PR-ku sudah selesai, aku ikut keluar denganmu." }
    }
  },
  "mistakes": [
    { "wrong": "I'll call you when I will arrive.", "right": "I'll call you when I **arrive**.", "why": "After **when** (future meaning), use the present, not will.", "why_id": "Setelah *when* untuk masa depan, pakai present: *when I arrive*." },
    { "wrong": "If we will be late, we'll call you.", "right": "If we**'re** late, we'll call you.", "why": "After **if**, use the present for the future.", "why_id": "Setelah *if* pakai present, bukan *will be*." },
    { "wrong": "Wait here until I will come back.", "right": "Wait here until I **come** back.", "why": "After **until** → present simple.", "why_id": "Setelah *until* → present simple." },
    { "wrong": "When I've phoned Bayu, I'll ask him about the trip.", "right": "When I **phone** Bayu, I'll ask him about the trip.", "why": "You ask **during** the call (same time) → present simple.", "why_id": "Bertanya **saat** menelepon (bersamaan) → present simple, bukan present perfect." },
    { "wrong": "When it rains tomorrow, we'll stay at home.", "right": "**If** it rains tomorrow, we'll stay at home.", "why": "You are not sure it will rain → **if**.", "why_id": "Belum tentu hujan → pakai **if**, bukan *when*." }
  ],
  "vocab": [
    { "word": "as soon as", "meaning": "begitu, segera setelah", "example": "Call me as soon as you land." },
    { "word": "until", "meaning": "sampai", "example": "Stay here until I come back." },
    { "word": "while", "meaning": "selagi, sementara", "example": "I'll cook while you shower." },
    { "word": "lock", "meaning": "mengunci", "example": "Lock the door before you go out." },
    { "word": "let (someone) know", "meaning": "memberi kabar", "example": "Let me know when you arrive." },
    { "word": "recognise", "meaning": "mengenali", "example": "I'm sure you'll recognise him when you see him." },
    { "word": "once", "meaning": "setelah, begitu", "example": "Once you've paid, you can go in." },
    { "word": "land", "meaning": "mendarat", "example": "Text me when the plane lands." }
  ],
  "listening": [
    { "task": "type", "say": "Call me as soon as you get there." },
    { "task": "type", "say": "Wait here until I come back." },
    { "task": "mcq", "say": "I'll lend you the book when I've finished it.", "q": "When can you borrow the book?", "options": ["Now", "After the speaker finishes it", "Never"], "answer": 1, "explain": "*when I've finished it* = after it is complete." },
    { "task": "mcq", "say": "If I see Rina, I'll tell her.", "q": "Is the speaker sure to see Rina?", "options": ["Yes, sure", "No, maybe", "The speaker saw her yesterday"], "answer": 1, "explain": "*if* = maybe." },
    { "task": "mcq", "say": "We'll start when everyone's here.", "q": "What do you hear?", "options": ["We'll start when everyone will be here.", "We'll start when everyone's here.", "We start when everyone was here."], "answer": 1 }
  ],
  "practice": [
    { "type": "mcq", "q": "I'll tell you everything when I ___ you tomorrow.", "options": ["will see", "see", "saw", "am going to see"], "answer": 1, "explain": "After **when** (future) → present simple **see**.", "explain_id": "Setelah *when* → present: see." },
    { "type": "mcq", "q": "___ I win the lottery (it's very unlikely), I'll buy a house for my parents.", "options": ["When", "If", "Until", "While"], "answer": 1, "explain": "Winning is not sure → **If**.", "explain_id": "Belum tentu menang → If." },
    { "type": "mcq", "q": "___ I'm 18, I'll get my driving licence.", "options": ["If", "When", "Until", "Unless"], "answer": 1, "explain": "You will surely turn 18 → **When**.", "explain_id": "Pasti akan berumur 18 → When." },
    { "type": "gap", "q": "Please don't go out until it ___ (stop) raining.", "answer": ["stops"], "explain": "After **until** → present simple **stops**.", "explain_id": "Setelah until → stops." },
    { "type": "gap", "q": "We'll have dinner as soon as Dad ___ (get) home.", "answer": ["gets", "has got", "'s got", "has gotten"], "explain": "After **as soon as** → **gets** (or has got).", "explain_id": "Setelah as soon as → present: gets." },
    { "type": "gap", "q": "If you ___ (need) help, call me.", "answer": ["need"], "explain": "After **if** → present simple.", "explain_id": "Setelah if → present." },
    { "type": "gap", "q": "Can I use your laptop when you ___ (finish) with it?", "answer": ["'ve finished", "have finished", "finish"], "explain": "Finished first → **have finished** (finish is also OK).", "explain_id": "Setelah kamu selesai pakai → have finished." },
    { "type": "gap", "q": "I ___ (wait) here while you buy the tickets.", "answer": ["'ll wait", "will wait", "I'll wait", "I will wait", "'m going to wait", "am going to wait", "I'm going to wait", "I am going to wait", "'ll be waiting", "will be waiting", "I'll be waiting", "I will be waiting", "'m waiting", "am waiting", "I'm waiting", "I am waiting"], "explain": "The main part can have **will**: **I'll wait**.", "explain_id": "Bagian utama boleh pakai will." },
    { "type": "order", "words": ["text", "me", "when", "you", "arrive"], "answer": ["Text me when you arrive.", "When you arrive text me."], "explain": "when + present simple.", "explain_id": "when + present simple." },
    { "type": "order", "words": ["I'll", "call", "you", "before", "I", "leave"], "answer": ["I'll call you before I leave.", "Before I leave I'll call you."], "explain": "before + present simple.", "explain_id": "before + present simple." },
    { "type": "fix", "q": "As soon as I will get my salary, I'll pay you back.", "answer": ["As soon as I get my salary, I'll pay you back.", "As soon as I get my salary, I will pay you back."], "explain": "After **as soon as** → present: **get**.", "explain_id": "Setelah as soon as → get." },
    { "type": "fix", "q": "When it is raining later, I'll take a taxi.", "answer": ["If it is raining later, I'll take a taxi.", "If it's raining later, I'll take a taxi.", "If it rains later, I'll take a taxi.", "If it is raining later, I will take a taxi.", "If it's raining later, I will take a taxi.", "If it rains later, I will take a taxi."], "explain": "Rain later is not sure → **If**.", "explain_id": "Hujan nanti belum tentu → If." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["I'll wait until you will be ready.", "I wait until you will be ready.", "I'll wait until you're ready.", "I'll wait until you were ready."], "answer": 2, "explain": "will in the main part, present after **until**.", "explain_id": "will di bagian utama, present setelah until." }
  ],
  "test": [
    { "type": "mcq", "q": "I'll send you the photos when I ___ home.", "options": ["will get", "get", "got", "will have got"], "answer": 1, "explain": "After **when** → **get**." },
    { "type": "mcq", "q": "Bayu might come to the party, but he isn't sure. ___ you see him, can you give him this?", "options": ["When", "If", "Until", "As soon as"], "answer": 1, "explain": "Maybe you will see him, maybe not → **If**." },
    { "type": "mcq", "q": "Don't open the oven until the cake ___ for 40 minutes.", "options": ["will bake", "has baked", "baked", "will have baked"], "answer": 1, "explain": "until + complete first → **has baked**." },
    { "type": "gap", "q": "Lina will be very happy when she ___ (hear) the news.", "answer": ["hears", "has heard", "'s heard", "she has heard"], "explain": "when + present simple: **hears**." },
    { "type": "gap", "q": "Turn off the lights before you ___ (go) out.", "answer": ["go"], "explain": "before + present simple." },
    { "type": "gap", "q": "If the bus ___ (not / come) soon, we'll take an ojek.", "answer": ["doesn't come", "does not come"], "explain": "if + present: **doesn't come**." },
    { "type": "order", "words": ["as", "soon", "as", "it", "stops", "we'll", "go"], "answer": ["As soon as it stops, we'll go.", "We'll go as soon as it stops."], "explain": "as soon as + present, will in the main part." },
    { "type": "fix", "q": "I'll phone you after I will finish work.", "answer": ["I'll phone you after I finish work.", "I'll phone you after I've finished work.", "I will phone you after I finish work."], "explain": "after + present: **finish** (or *I've finished*)." },
    { "type": "listen", "task": "mcq", "say": "When I get my results, I'll let you know.", "q": "Is the speaker sure to get the results?", "options": ["Yes", "No"], "answer": 0, "explain": "*when* = sure to happen." },
    { "type": "listen", "task": "type", "say": "If you're hungry, there's rice in the kitchen.", "explain": "if + present." }
  ],
  "summary": {
    "en": [
      "After **when, as soon as, until, before, after, while, if** → **present** for the future. No *will*.",
      "*I'll call you when I **arrive*** (not *when I will arrive*).",
      "**Present perfect** after when / after / until / as soon as = the first action is **finished first**.",
      "**when** = sure to happen. **if** = may or may not happen.",
      "Questions like *When will you arrive?* still use will."
    ],
    "id": [
      "Setelah **when, as soon as, until, before, after, while, if** → pakai **present** walaupun artinya masa depan.",
      "*when I will arrive* salah → **when I arrive**.",
      "*when I've finished* = setelah selesai dulu, baru …",
      "**when** = pasti terjadi. **if** = belum tentu terjadi.",
      "Pertanyaan *When will you …?* tetap boleh pakai will."
    ]
  }
});
