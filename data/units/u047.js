registerUnit({
  "id": "u047",
  "hook": "Yesterday Anna told you: *I'm moving to Surabaya.* Today your friend asks what Anna said. You don't repeat her exact words. You say: *Anna said she **was** moving to Surabaya.* Her *am* became *was*, because you are telling it later.",
  "hook_id": "Kemarin Anna bilang: *I'm moving to Surabaya* (aku mau pindah ke Surabaya). Hari ini temanmu bertanya Anna bilang apa. Kamu menjawab: *Anna said she was moving to Surabaya*. Kata *am* berubah jadi *was*. Bahasa Indonesia tidak mengubah apa-apa (*Anna bilang dia mau pindah*), tapi bahasa Inggris biasanya **memundurkan** tense.",
  "explain": [
    {
      "heading": "Direct speech and reported speech",
      "en": "**Direct speech** repeats the exact words, inside quotation marks. **Reported speech** gives the message in your own sentence, without quotation marks. The reporting verb (**said, told**) is usually past, so the verb after it usually moves **one step back** into the past. You can leave out **that**.",
      "form": "Direct: Dani said, *'I **am** hungry.'*  →  Reported: Dani said (that) he **was** hungry.",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": -1.5, "label": "Dani: 'I am hungry.'" },
          { "kind": "point", "at": 0, "label": "now: Dani said he was hungry." }
        ],
        "caption": "You report the words later, so the verb moves back: am → was.",
        "caption_id": "Kamu menyampaikan ucapannya belakangan, jadi kata kerjanya mundur: am → was."
      },
      "examples": [
        { "en": "Dani said (that) he was hungry.", "note": "that is optional" },
        { "en": "Mila told me (that) she didn't have any cash.", "note": "direct: 'I don't have any cash.'" },
        { "en": "My boss said the meeting was cancelled." }
      ],
      "id": "**Direct speech** = mengutip kata-kata persis, pakai tanda petik. **Reported speech** = menyampaikan isi ucapan dengan kalimat sendiri. Karena *said* atau *told* sudah bentuk lampau, kata kerja setelahnya biasanya **mundur satu langkah**: *am → was*. Kata **that** boleh dihilangkan. Jangan lupa ubah juga kata gantinya: *I* jadi *he/she*, *my* jadi *his/her*."
    },
    {
      "heading": "The back-shift table",
      "en": "Each present form moves back to its past form. **will** becomes **would**, **can** becomes **could**. Also change the **pronouns** to match: *I → she*, *my → her*, *we → they*.",
      "visual": {
        "type": "table",
        "headers": ["Anna said (direct)", "Change", "Anna said that … (reported)"],
        "rows": [
          ["'I **am** tired.'", "am / is → **was**", "she **was** tired."],
          ["'My parents **are** fine.'", "are → **were**", "her parents **were** fine."],
          ["'I **want** a new phone.'", "present simple → **past simple**", "she **wanted** a new phone."],
          ["'I **don't** eat meat.'", "do / does → **did**", "she **didn't** eat meat."],
          ["'I**'m working** late.'", "am -ing → **was -ing**", "she **was working** late."],
          ["'I**'ve lost** my keys.'", "have / has done → **had done**", "she **had lost** her keys."],
          ["'I**'ll** call you.'", "will → **would**", "she **would** call me."],
          ["'I **can't** swim.'", "can → **could**", "she **couldn't** swim."],
          ["'I**'m going to** sell my car.'", "am going to → **was going to**", "she **was going to** sell her car."]
        ],
        "caption": "Pronouns change too: I → she, my → her, you → me."
      },
      "examples": [
        { "en": "Bayu said he would bring the snacks.", "note": "direct: 'I'll bring the snacks.'" },
        { "en": "She said she couldn't find a parking space.", "note": "direct: 'I can't find a parking space.'" },
        { "en": "They said they had already eaten.", "note": "direct: 'We've already eaten.'" }
      ],
      "id": "Tabel ini kuncinya. Setiap bentuk present mundur ke bentuk past: *am/is → was*, *are → were*, *do → did*, *have done → had done*, *will → would*, *can → could*. Ubah juga kata ganti sesuai siapa yang bicara sekarang: *'I'll call you'* → *she said she would call **me***. Bahasa Indonesia tidak punya perubahan seperti ini, jadi ini harus dilatih."
    },
    {
      "heading": "Past simple: keep it or change to past perfect",
      "en": "If the speaker used the **past simple** (went, saw, missed), you can **keep** the past simple or change it to the **past perfect** (had gone, had seen). Both are correct. The past perfect makes it clear that it happened earlier.",
      "form": "'I **missed** the bus.' → she said she **missed** the bus  OR  she said she **had missed** the bus",
      "visual": {
        "type": "compare",
        "left": { "title": "Keep the past simple", "items": ["He said he **woke up** late.", "She said she **lost** her ticket.", "They said the film **started** at eight."] },
        "right": { "title": "Change to past perfect", "items": ["He said he **had woken up** late.", "She said she **had lost** her ticket.", "They said the film **had started** at eight."] },
        "caption": "Both columns are correct."
      },
      "examples": [
        { "en": "Rina said she went to Bali last year.", "note": "past simple kept" },
        { "en": "Rina said she had gone to Bali the year before.", "note": "changed to past perfect" },
        { "en": "Tono said he didn't sleep well, so he stayed home." }
      ],
      "id": "Kalau ucapan aslinya sudah **past simple** (*I missed the bus*), kamu boleh **tetap** pakai past simple atau ubah ke **past perfect**: *she said she missed / had missed the bus*. Dua-duanya benar. Past perfect menegaskan bahwa kejadiannya lebih dulu."
    }
  ],
  "when": {
    "uses": [
      { "en": "You tell someone **what another person said** earlier, and you report it with **said / told** (past).", "example": "Pak Andi said the office was closed on Monday.", "id": "Menyampaikan **apa yang dikatakan orang lain** sebelumnya, dengan *said/told*." },
      { "en": "You don't need the **exact words**, only the **message**.", "example": "She told me she was too busy to come.", "id": "Yang penting **isinya**, bukan kata-kata persisnya." },
      { "en": "You report a **promise or plan** someone made: will → would, going to → was going to.", "example": "He said he would pay me back on Friday.", "id": "Menyampaikan **janji atau rencana**: *will → would*, *am going to → was going to*." },
      { "en": "You report what someone said about the **past**: keep the past simple or use the past perfect.", "example": "She said she had lost her wallet.", "id": "Menyampaikan cerita tentang masa lalu: tetap past simple atau ubah ke past perfect." }
    ],
    "signals": ["said (that)", "told me (that)", "he / she said", "she told us", "according to her"],
    "pairs": [
      { "a": "He said, 'I'm busy.'", "b": "He said he was busy.", "diff": "Left: **direct** speech, exact words in quotes. Right: **reported** speech, the verb moves back (am → was).", "diff_id": "Kiri: kutipan langsung. Kanan: kalimat tidak langsung, *am* mundur jadi *was*." },
      { "a": "She said she will come.", "b": "She said she would come.", "diff": "After a past reporting verb, **would** is the normal choice. *will* is only possible if the plan is still in the future and still true (see unit 48).", "diff_id": "Setelah *said*, biasanya pakai **would**. *will* hanya kalau rencananya masih berlaku (lihat unit 48)." },
      { "a": "He said me he was tired.", "b": "He told me he was tired.", "diff": "**told** takes a person (told **me**). **said** does not (said he was tired). More in unit 48.", "diff_id": "**told** diikuti orang (*told me*). **said** tidak (*said he was tired*)." }
    ]
  },
  "sim": {
    "title": "Simulation: what did Anna say?",
    "intro": "Pick one thing Anna said yesterday, and the reporting verb. See the reported sentence.",
    "controls": [
      { "name": "said", "label": "Anna said …", "options": [ { "value": "am", "label": "'I'm tired.'" }, { "value": "cont", "label": "'I'm working from home.'" }, { "value": "perf", "label": "'I've lost my keys.'" }, { "value": "will", "label": "'I'll call you later.'" }, { "value": "can", "label": "'I can't come on Friday.'" }, { "value": "past", "label": "'I missed the bus.'" } ] },
      { "name": "verb", "label": "Report with", "options": [ { "value": "said", "label": "said" }, { "value": "told", "label": "told me" } ] }
    ],
    "results": {
      "am|said": { "en": "Anna said (that) she **was** tired.", "note": "am → was; I → she", "id": "Anna bilang dia capek." },
      "am|told": { "en": "Anna told me (that) she **was** tired.", "note": "told + person; am → was", "id": "Anna bilang ke aku bahwa dia capek." },
      "cont|said": { "en": "Anna said she **was working** from home.", "note": "am working → was working", "id": "Anna bilang dia sedang kerja dari rumah." },
      "cont|told": { "en": "Anna told me she **was working** from home.", "note": "am working → was working", "id": "Anna bilang ke aku dia sedang kerja dari rumah." },
      "perf|said": { "en": "Anna said she **had lost** her keys.", "note": "have lost → had lost; my → her", "id": "Anna bilang kuncinya hilang." },
      "perf|told": { "en": "Anna told me she **had lost** her keys.", "note": "have lost → had lost", "id": "Anna bilang ke aku kuncinya hilang." },
      "will|said": { "en": "Anna said she **would** call me later.", "note": "will → would; you → me", "id": "Anna bilang dia akan meneleponku nanti." },
      "will|told": { "en": "Anna told me she **would** call me later.", "note": "will → would", "id": "Anna bilang ke aku dia akan meneleponku nanti." },
      "can|said": { "en": "Anna said she **couldn't** come on Friday.", "note": "can't → couldn't", "id": "Anna bilang dia tidak bisa datang hari Jumat." },
      "can|told": { "en": "Anna told me she **couldn't** come on Friday.", "note": "can't → couldn't", "id": "Anna bilang ke aku dia tidak bisa datang hari Jumat." },
      "past|said": { "en": "Anna said she **missed** / **had missed** the bus.", "note": "Past simple: keep it, or change to past perfect", "id": "Anna bilang dia ketinggalan bus." },
      "past|told": { "en": "Anna told me she **missed** / **had missed** the bus.", "note": "Both forms are correct", "id": "Anna bilang ke aku dia ketinggalan bus." }
    }
  },
  "mistakes": [
    { "wrong": "She said that she is coming. (she said it last week, and the plan has changed)", "right": "She said that she **was** coming.", "why": "After a past reporting verb, the present usually moves back: **is → was**.", "why_id": "Setelah *said*, bentuk present biasanya mundur: **is → was**." },
    { "wrong": "He said he will help me.", "right": "He said he **would** help me.", "why": "**will → would** in reported speech.", "why_id": "Dalam reported speech, **will** jadi **would**." },
    { "wrong": "Rina said me she was sick.", "right": "Rina **told** me she was sick.", "why": "Use **tell** when you name the listener. *say* has no person after it.", "why_id": "Kalau ada orang yang diajak bicara, pakai **told me**. *said* tidak langsung diikuti orang." },
    { "wrong": "Dani said I was tired. (Dani was talking about himself)", "right": "Dani said **he** was tired.", "why": "Change the pronoun: Dani's *I* becomes **he**.", "why_id": "Ubah kata gantinya: *I* milik Dani jadi **he**. Ini sering terlupa." },
    { "wrong": "She said she has finished the report.", "right": "She said she **had** finished the report.", "why": "**has done → had done**.", "why_id": "**has finished → had finished**." }
  ],
  "vocab": [
    { "word": "say (said)", "meaning": "berkata", "example": "He said he was sorry." },
    { "word": "tell (told)", "meaning": "memberi tahu (seseorang)", "example": "She told me the news." },
    { "word": "explain", "meaning": "menjelaskan", "example": "He explained that the shop was closed." },
    { "word": "promise", "meaning": "berjanji", "example": "She promised she would come." },
    { "word": "admit", "meaning": "mengaku", "example": "He admitted that he was wrong." },
    { "word": "reply", "meaning": "menjawab, membalas", "example": "She replied that she was busy." },
    { "word": "warn", "meaning": "memperingatkan", "example": "They warned us that the road was dangerous." },
    { "word": "remind", "meaning": "mengingatkan", "example": "He reminded me that the bill was due." }
  ],
  "listening": [
    { "task": "type", "say": "She said she was very tired." },
    { "task": "type", "say": "He told me he would call later." },
    { "task": "mcq", "say": "Tono said he couldn't come to the party.", "q": "What were Tono's exact words?", "options": ["I can't come to the party.", "I haven't been to the party.", "I won't go to the party."], "answer": 0, "explain": "*couldn't* in reported speech comes from *can't*." },
    { "task": "mcq", "say": "Mila said she had lost her phone.", "q": "What did Mila say?", "options": ["I'm losing my phone.", "I've lost my phone.", "I'll lose my phone."], "answer": 1, "explain": "*had lost* comes from *have lost*." },
    { "task": "mcq", "say": "They said they were going to sell the house.", "q": "What were their words?", "options": ["We sold the house.", "We're going to sell the house.", "We were selling the house."], "answer": 1, "explain": "*were going to* comes from *are going to*." }
  ],
  "practice": [
    { "type": "mcq", "q": "Last night Bayu said: 'I'm hungry.' → Bayu said he ___ hungry.", "options": ["is", "was", "were", "has been"], "answer": 1, "explain": "**am → was**.", "explain_id": "**am → was**." },
    { "type": "mcq", "q": "'I'll send it tomorrow,' she said. → She said she ___ send it the next day.", "options": ["will", "would", "can", "is"], "answer": 1, "explain": "**will → would**.", "explain_id": "**will → would**." },
    { "type": "gap", "q": "Yesterday Sinta said: 'I don't feel well.' → Sinta said she ___ (not / feel) well.", "answer": ["didn't feel", "did not feel"], "explain": "**don't → didn't**.", "explain_id": "**don't feel → didn't feel**." },
    { "type": "gap", "q": "'We can't find the hotel.' → They said they ___ (not / can) find the hotel.", "answer": ["couldn't", "could not"], "explain": "**can't → couldn't**.", "explain_id": "**can't → couldn't**." },
    { "type": "gap", "q": "'I've finished my homework.' → Adi said he ___ (finish) his homework.", "answer": ["had finished", "'d finished"], "explain": "**have finished → had finished**.", "explain_id": "**have finished → had finished**." },
    { "type": "gap", "q": "Last week Lina said: 'I'm studying for a test.' → Lina told me she ___ (study) for a test.", "answer": ["was studying"], "explain": "**is studying → was studying**.", "explain_id": "**is studying → was studying**." },
    { "type": "gap", "q": "Last year Pak Budi said: 'I'm going to buy a car.' → Pak Budi said he ___ (go) to buy a car.", "answer": ["was going"], "explain": "**am going to → was going to**.", "explain_id": "**am going to → was going to**." },
    { "type": "order", "words": ["said", "she", "was", "she", "busy"], "answer": ["She said she was busy."], "explain": "Reported: said + (that) + subject + past verb.", "explain_id": "said + subjek + kata kerja lampau." },
    { "type": "order", "words": ["told", "he", "me", "would", "he", "help"], "answer": ["He told me he would help."], "explain": "told + person + clause; will → would.", "explain_id": "told + orang + kalimat; will → would." },
    { "type": "fix", "q": "He said that he can't hear me, so I spoke louder.", "answer": ["He said that he couldn't hear me, so I spoke louder.", "He said he couldn't hear me, so I spoke louder.", "He said that he could not hear me, so I spoke louder.", "He said he could not hear me, so I spoke louder."], "explain": "**can't → couldn't**.", "explain_id": "**can't → couldn't**." },
    { "type": "fix", "q": "Mira said me that she was late.", "answer": ["Mira told me that she was late.", "Mira told me she was late.", "Mira said that she was late.", "Mira said she was late."], "explain": "**told me** or **said** (no person after said).", "explain_id": "Pakai **told me**, atau **said** tanpa *me*." },
    { "type": "mcq", "q": "'I left my bag in the taxi,' said Joko. Which report is correct?", "options": ["Joko said he leaves his bag in the taxi.", "Joko said he had left his bag in the taxi.", "Joko said he has left his bag in the taxi.", "Joko said I left my bag in the taxi."], "answer": 1, "explain": "Past simple → past perfect (or keep past simple: *he left*). Pronouns change: I → he.", "explain_id": "Past simple boleh jadi past perfect. Ubah *I* jadi *he*." }
  ],
  "test": [
    { "type": "mcq", "q": "Yesterday Ani said: 'I have a headache.' → Ani said she ___ a headache.", "options": ["has", "had", "have", "is having"], "answer": 1, "explain": "**have → had**." },
    { "type": "mcq", "q": "'You're late!' said the teacher. → The teacher said I ___ late.", "options": ["am", "was", "were", "is"], "answer": 1, "explain": "*You're* (to me) becomes **I was**." },
    { "type": "gap", "q": "On the phone, Dewi said: 'I can't hear you.' → Dewi said she ___ hear me.", "answer": ["couldn't", "could not"], "explain": "**can't → couldn't**." },
    { "type": "gap", "q": "Last night Rudi said: 'I'll be at home.' → Rudi told me he ___ be at home.", "answer": ["would", "'d"], "explain": "**will → would**." },
    { "type": "gap", "q": "'We're waiting outside.' → They said they ___ (wait) outside.", "answer": ["were waiting"], "explain": "**are waiting → were waiting**." },
    { "type": "gap", "q": "Before she tried it, Sari said: 'I've never eaten durian.' → Sari said she ___ (never / eat) durian.", "answer": ["had never eaten", "'d never eaten"], "explain": "**have never eaten → had never eaten**. It is no longer true, so the past is needed." },
    { "type": "order", "words": ["said", "the", "was", "he", "shop", "closed"], "answer": ["He said the shop was closed."], "explain": "said + clause in the past." },
    { "type": "fix", "q": "Andi said he will come back soon.", "answer": ["Andi said he would come back soon.", "Andi said that he would come back soon.", "Andi said he'd come back soon.", "Andi said that he'd come back soon."], "explain": "**will → would**." },
    { "type": "fix", "q": "She told that she didn't want to go.", "answer": ["She said that she didn't want to go.", "She said she didn't want to go.", "She told me that she didn't want to go.", "She told me she didn't want to go.", "She said she did not want to go.", "She said that she did not want to go.", "She told me she did not want to go.", "She told me that she did not want to go.", "She told us that she didn't want to go.", "She told us she didn't want to go."], "explain": "**told** needs a person (told me); otherwise use **said**." },
    { "type": "listen", "task": "mcq", "say": "My brother said he was working in Bali.", "q": "What were the brother's words?", "options": ["I worked in Bali.", "I'm working in Bali.", "I'll work in Bali."], "answer": 1, "explain": "*was working* comes from *am working*." }
  ],
  "summary": {
    "en": [
      "Reported speech gives the message, not the exact words: *She said (that) she was tired.*",
      "After **said / told**, move the verb back: am/is → was, are → were, do → did, have done → had done.",
      "**will → would**, **can → could**, **am going to → was going to**.",
      "Past simple can stay the same or become past perfect: *missed / had missed*.",
      "Change the pronouns: *I → he/she*, *my → his/her*. **that** is optional."
    ],
    "id": [
      "Reported speech = menyampaikan isi ucapan orang, bukan kutipan persis.",
      "Setelah *said/told*, tense mundur satu langkah: am → was, do → did, have done → had done.",
      "**will → would**, **can → could**, **am going to → was going to**.",
      "Past simple boleh tetap atau jadi past perfect.",
      "Ubah kata ganti (I → she). Kata **that** boleh dihilangkan."
    ]
  }
});
