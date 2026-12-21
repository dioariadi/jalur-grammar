registerUnit({
  "id": "u033",
  "hook": "Your friend Bayu has a bad cough. He still wants to play futsal tonight. You say: *You **should** stay at home and rest.* It's advice, not an order. Bayu goes anyway. The next day he feels worse: *I **shouldn't have played**.*",
  "hook_id": "Temanmu Bayu batuk parah tapi tetap mau main futsal. Kamu bilang: *You should stay at home* (sebaiknya kamu di rumah saja). Itu saran, bukan perintah. Besoknya dia makin sakit: *I shouldn't have played* (harusnya aku tidak main kemarin).",
  "explain": [
    {
      "heading": "should: advice and opinion",
      "en": "**should** + base verb = it is a **good** thing or the **right** thing to do. Use it to give **advice** or your **opinion**. **shouldn't** = it is not a good thing to do. We often say **I think … should**, **I don't think … should**, **Do you think … should?**",
      "form": "**should / shouldn't** + base verb · I (don't) think you **should** …",
      "visual": {
        "type": "compare",
        "left": { "title": "should = good idea", "items": ["You should apologise.", "= it's a good thing to do", "You can still choose."] },
        "right": { "title": "must / have to = no choice", "items": ["You must apologise.", "= there is no other way", "Stronger."] },
        "caption": "should is softer than must or have to."
      },
      "examples": [
        { "en": "You look tired. You should go to bed early." },
        { "en": "You shouldn't believe everything on social media." },
        { "en": "I don't think you should buy that phone. It's too expensive.", "note": "more natural than I think you shouldn't" },
        { "en": "'Should I call her?' 'Yes, I think you should.'" }
      ],
      "id": "**should** = sebaiknya / seharusnya. Dipakai untuk **saran** atau **pendapat**. **shouldn't** = sebaiknya jangan. Lebih lembut daripada **must** atau **have to**: *You should apologise* = sebaiknya kamu minta maaf, tapi masih ada pilihan. Untuk saran negatif, orang Inggris biasa bilang *I don't think you should…*."
    },
    {
      "heading": "should: what we expect, what is normal",
      "en": "We also use **should** when something is **not right** or not what we expect. And we use it to say we **expect** something to happen.",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "⏰", "en": "Where's Tari? She should be here by now.", "id": "Tari ke mana? Seharusnya dia sudah sampai (tapi belum)." },
          { "emoji": "🏷️", "en": "This price is wrong. It should be 20,000, not 25,000.", "id": "Harganya salah. Seharusnya 20.000, bukan 25.000." },
          { "emoji": "📚", "en": "Sari studied hard. She should pass easily.", "id": "Sari belajar keras. Dia seharusnya lulus dengan mudah (perkiraanku)." },
          { "emoji": "🏨", "en": "There are lots of hotels. It shouldn't be hard to find a room.", "id": "Banyak hotel. Seharusnya tidak sulit cari kamar." }
        ]
      },
      "examples": [
        { "en": "The bus should be here in five minutes.", "note": "I expect it" },
        { "en": "The water should be hot. Why is it cold?", "note": "not what we expect" },
        { "en": "Dani knows the way, so he shouldn't get lost." }
      ],
      "id": "**should** juga berarti **seharusnya / mestinya**: sesuatu yang kita harapkan atau yang normal. *She should be here by now* = mestinya dia sudah di sini (tapi belum datang). *She should pass* = perkiraanku dia akan lulus."
    },
    {
      "heading": "should have done / shouldn't have done",
      "en": "Look back at the past. **should have + past participle** = you **didn't** do it, but it was a good idea. **shouldn't have + past participle** = you **did** it, but it was a mistake. We use them for **regret** and **criticism**.",
      "form": "**should have** + past participle · **shouldn't have** + past participle",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": -1.8, "label": "went to bed at 2 a.m." },
          { "kind": "point", "at": 0, "label": "I'm so tired. I should have gone to bed earlier." }
        ],
        "caption": "Past action (or no action) → regret now.",
        "caption_id": "Kejadian lalu → menyesal sekarang."
      },
      "examples": [
        { "en": "The party was great. You should have come!", "note": "you didn't come" },
        { "en": "I feel sick. I shouldn't have eaten so much durian.", "note": "I ate too much" },
        { "en": "Compare: You should go to bed now. / You should have gone to bed earlier." }
      ],
      "id": "**should have + bentuk ketiga** = seharusnya dulu melakukannya (tapi tidak). **shouldn't have + bentuk ketiga** = seharusnya dulu tidak melakukannya (tapi sudah). Dipakai untuk **menyesal** atau **mengkritik**. *I shouldn't have eaten so much* = harusnya tadi aku tidak makan sebanyak itu."
    },
    {
      "heading": "ought to = should",
      "en": "You can use **ought to** instead of should in all these sentences. Remember the **to**. The negative is **ought not to**. It is a little more formal.",
      "visual": {
        "type": "table",
        "headers": ["should", "ought to"],
        "rows": [
          ["You should rest.", "You ought to rest."],
          ["You shouldn't drive so fast.", "You ought not to drive so fast."],
          ["Do you think I should go?", "Do you think I ought to go?"],
          ["You should have told me.", "You ought to have told me."]
        ]
      },
      "examples": [
        { "en": "We ought to leave now. It's getting dark." },
        { "en": "He ought not to spend so much money on games." },
        { "en": "You ought to have asked me first." }
      ],
      "id": "**ought to** = **should**, artinya sama. Bedanya ada **to**: *ought to go* (bukan *ought go*). Negatifnya **ought not to**. Terdengar sedikit lebih formal."
    }
  ],
  "when": {
    "uses": [
      { "en": "You give **advice** or your **opinion** about the right thing to do.", "example": "You should drink more water.", "id": "Memberi **saran** atau pendapat." },
      { "en": "Something is **not right** or not what we expect.", "example": "The train should be here by now. Why is it late?", "id": "Ada yang **tidak sesuai harapan**." },
      { "en": "You **expect** something to happen.", "example": "The package should arrive tomorrow.", "id": "**Memperkirakan** sesuatu akan terjadi." },
      { "en": "You **regret** or **criticise** a past action, or something that didn't happen.", "example": "You should have told me you were sick.", "id": "**Menyesal** atau mengkritik kejadian lalu → should have / shouldn't have." }
    ],
    "signals": ["I think / I don't think", "Do you think … ?", "by now", "It's wrong / It's not normal", "regret", "Why didn't you …?"],
    "pairs": [
      { "a": "You should see a doctor.", "b": "You must see a doctor.", "diff": "Left: a **good idea**. Right: **no choice**; it's very necessary.", "diff_id": "Kiri: saran (sebaiknya). Kanan: wajib, tidak ada pilihan lain." },
      { "a": "You should leave earlier.", "b": "You should have left earlier.", "diff": "Left: advice for **now / the future**. Right: about the **past**; you didn't leave early.", "diff_id": "Kiri: saran untuk sekarang/nanti. Kanan: tentang kemarin; kamu tidak berangkat lebih awal." },
      { "a": "I should have bought it.", "b": "I shouldn't have bought it.", "diff": "Left: I **didn't** buy it (regret). Right: I **did** buy it (mistake).", "diff_id": "Kiri: aku tidak beli, menyesal. Kanan: aku sudah beli, menyesal." }
    ]
  },
  "sim": {
    "title": "Simulation: give the right advice",
    "intro": "Pick the situation and the word. See the sentence.",
    "controls": [
      { "name": "situation", "label": "Situation", "options": [ { "value": "do", "label": "Advice: do it" }, { "value": "dont", "label": "Advice: don't do it" }, { "value": "expect", "label": "What I expect" }, { "value": "didnt", "label": "Past: you didn't, but it was a good idea" }, { "value": "did", "label": "Past: you did, but it was a mistake" } ] },
      { "name": "word", "label": "Word", "options": [ { "value": "should", "label": "should" }, { "value": "ought", "label": "ought to" } ] }
    ],
    "results": {
      "do|should": { "en": "You look tired. You **should** go to bed.", "note": "Advice → should + base verb", "id": "Kamu kelihatan capek. Sebaiknya kamu tidur." },
      "do|ought": { "en": "You look tired. You **ought to** go to bed.", "note": "ought to = should (with to)", "id": "Kamu kelihatan capek. Sebaiknya kamu tidur." },
      "dont|should": { "en": "You **shouldn't** drink so much coffee.", "note": "Not a good idea → shouldn't", "id": "Sebaiknya jangan minum kopi sebanyak itu." },
      "dont|ought": { "en": "You **ought not to** drink so much coffee.", "note": "Negative → ought not to", "id": "Sebaiknya jangan minum kopi sebanyak itu." },
      "expect|should": { "en": "Tari left an hour ago. She **should** be here soon.", "note": "Expectation → should", "id": "Tari berangkat sejam lalu. Mestinya sebentar lagi sampai." },
      "expect|ought": { "en": "Tari left an hour ago. She **ought to** be here soon.", "note": "ought to also works for expectation", "id": "Tari berangkat sejam lalu. Mestinya sebentar lagi sampai." },
      "didnt|should": { "en": "The concert was amazing. You **should have come**!", "note": "You didn't come → should have + past participle", "id": "Konsernya keren. Harusnya kamu datang!" },
      "didnt|ought": { "en": "The concert was amazing. You **ought to have come**!", "note": "ought to have + past participle", "id": "Konsernya keren. Harusnya kamu datang!" },
      "did|should": { "en": "I feel sick. I **shouldn't have eaten** so much.", "note": "I did it; mistake → shouldn't have + past participle", "id": "Aku mual. Harusnya aku tidak makan sebanyak itu." },
      "did|ought": { "en": "I feel sick. I **ought not to have eaten** so much.", "note": "ought not to have + past participle", "id": "Aku mual. Harusnya aku tidak makan sebanyak itu." }
    }
  },
  "mistakes": [
    { "wrong": "You should to rest.", "right": "You should **rest**.", "why": "After **should**, use the base verb with no *to*.", "why_id": "Setelah should langsung kata kerja dasar, tanpa to." },
    { "wrong": "You ought go home.", "right": "You ought **to** go home.", "why": "**ought** always needs **to**.", "why_id": "ought selalu diikuti **to**." },
    { "wrong": "I should have eat breakfast.", "right": "I should have **eaten** breakfast.", "why": "After **should have**, use the past participle.", "why_id": "Setelah should have, pakai bentuk ketiga: eaten." },
    { "wrong": "Yesterday you should come to the meeting.", "right": "Yesterday you should **have come** to the meeting.", "why": "For the past, use **should have** + past participle.", "why_id": "Untuk masa lalu pakai **should have + bentuk ketiga**." },
    { "wrong": "She shoulds study more.", "right": "She **should** study more.", "why": "**should** never takes -s.", "why_id": "should tidak pernah pakai -s." }
  ],
  "vocab": [
    { "word": "advice", "meaning": "saran, nasihat", "example": "Can I give you some advice?" },
    { "word": "apologise", "meaning": "minta maaf", "example": "You should apologise to her." },
    { "word": "expect", "meaning": "mengharapkan, memperkirakan", "example": "I expect the bus soon. It should come at ten." },
    { "word": "regret", "meaning": "menyesal", "example": "I regret it. I shouldn't have said that." },
    { "word": "by now", "meaning": "seharusnya sudah (saat ini)", "example": "He should be home by now." },
    { "word": "recommend", "meaning": "menyarankan", "example": "I recommend this place. You should try it." },
    { "word": "speed limit", "meaning": "batas kecepatan", "example": "You shouldn't drive over the speed limit." },
    { "word": "rest", "meaning": "istirahat", "example": "You should rest this weekend." },
    { "word": "ought to", "meaning": "sebaiknya, seharusnya", "example": "We ought to leave now." }
  ],
  "listening": [
    { "task": "type", "say": "You should drink more water." },
    { "task": "type", "say": "I shouldn't have said that." },
    { "task": "mcq", "say": "Dani finished work at six. It's eight o'clock now, so he should be home by now.", "q": "What does the speaker expect?", "options": ["Dani is probably home already.", "Dani is probably still at work.", "Dani must go home."], "answer": 0, "explain": "*should be … by now* = I expect it to be true." },
    { "task": "mcq", "say": "You should have taken a jacket. It's freezing.", "q": "Did the person take a jacket?", "options": ["Yes", "No", "We don't know"], "answer": 1, "explain": "*should have taken* = you didn't take it, but it was a good idea." }
  ],
  "practice": [
    { "type": "mcq", "q": "You have a fever. You ___ see a doctor.", "options": ["should", "should to", "ought"], "answer": 0, "explain": "Advice → **should** + base verb.", "explain_id": "Saran → should + kata kerja dasar." },
    { "type": "mcq", "q": "You ___ play games all night. You have school tomorrow.", "options": ["shouldn't", "should", "ought"], "answer": 0, "explain": "Not a good idea → **shouldn't**.", "explain_id": "Bukan ide bagus → shouldn't." },
    { "type": "gap", "q": "It's a great film. You ___ (see) it. (should)", "answer": ["should see", "You should see"], "explain": "Advice → **should see**.", "explain_id": "Saran → should see." },
    { "type": "gap", "q": "Rina left at five. She ___ (be) here by now. (should)", "answer": ["should be", "She should be"], "explain": "Expectation → **should be**.", "explain_id": "Seharusnya sudah sampai → should be." },
    { "type": "mcq", "q": "The price on this jacket says 500,000, but it's on sale. It ___ be 300,000.", "options": ["should", "should have", "must to"], "answer": 0, "explain": "It's wrong; the correct price → **should be**.", "explain_id": "Harganya salah. Seharusnya 300.000 → should be." },
    { "type": "gap", "q": "I missed the bus. I ___ (leave) home earlier. (should)", "answer": ["should have left", "should've left", "I should have left", "I should've left"], "explain": "Past regret → **should have left**.", "explain_id": "Menyesal (kemarin/tadi) → should have left." },
    { "type": "gap", "q": "My stomach hurts. I ___ (not / eat) that spicy food. (should)", "answer": ["shouldn't have eaten", "should not have eaten", "I shouldn't have eaten", "I should not have eaten"], "explain": "I ate it; mistake → **shouldn't have eaten**.", "explain_id": "Sudah makan, menyesal → shouldn't have eaten." },
    { "type": "mcq", "q": "Which sentence means the same as *You should call her*?", "options": ["You ought call her.", "You ought to call her.", "You ought to have called her."], "answer": 1, "explain": "**ought to** = should.", "explain_id": "ought to = should, pakai to." },
    { "type": "order", "words": ["think", "should", "I", "you", "don't", "go"], "answer": ["I don't think you should go."], "explain": "**I don't think you should** = negative advice.", "explain_id": "Saran negatif yang natural: I don't think you should…" },
    { "type": "order", "words": ["have", "you", "told", "should", "me"], "answer": ["You should have told me."], "explain": "**should have** + past participle.", "explain_id": "should have + bentuk ketiga." },
    { "type": "fix", "q": "You should to wear a helmet.", "answer": ["You should wear a helmet.", "You ought to wear a helmet."], "explain": "**should** + base verb, no to.", "explain_id": "should tanpa to." },
    { "type": "fix", "q": "We should have buy the tickets online.", "answer": ["We should have bought the tickets online."], "explain": "buy → **bought** after should have.", "explain_id": "Setelah should have pakai bentuk ketiga: bought." }
  ],
  "test": [
    { "type": "mcq", "q": "You look stressed. I think you ___ take a holiday.", "options": ["should", "should to", "shoulds", "ought"], "answer": 0, "explain": "Advice → **should**." },
    { "type": "mcq", "q": "Sari studied very hard, so she ___ pass the exam.", "options": ["should", "should have", "shouldn't", "ought"], "answer": 0, "explain": "Expectation → **should pass**." },
    { "type": "mcq", "q": "'I forgot Mum's birthday.' 'Oh no! You ___ written it in your calendar.'", "options": ["should", "should have", "shouldn't have", "ought"], "answer": 1, "explain": "You didn't write it; good idea → **should have** written." },
    { "type": "gap", "q": "I'm so tired today. I ___ (not / stay) up so late. (should)", "answer": ["shouldn't have stayed", "should not have stayed", "I shouldn't have stayed", "I should not have stayed"], "explain": "I did it; mistake → **shouldn't have stayed**." },
    { "type": "gap", "q": "The shop opens at nine. It ___ (be) open now. (ought)", "answer": ["ought to be", "It ought to be"], "explain": "Expectation → **ought to be**." },
    { "type": "gap", "q": "You ___ (not / drive) so fast here. There are children. (should)", "answer": ["shouldn't drive", "should not drive", "You shouldn't drive", "You should not drive"], "explain": "Negative advice → **shouldn't drive**." },
    { "type": "order", "words": ["I", "do", "think", "should", "you", "apply"], "answer": ["Do you think I should apply?"], "explain": "Asking for advice: **Do you think I should…?**" },
    { "type": "fix", "q": "Last week you should come to my party.", "answer": ["Last week you should have come to my party.", "You should have come to my party last week."], "explain": "Past → **should have come**." },
    { "type": "listen", "task": "type", "say": "We ought to leave now.", "explain": "*ought to* = should." },
    { "type": "listen", "task": "mcq", "say": "I shouldn't have bought these shoes. They hurt my feet.", "q": "What is true?", "options": ["She didn't buy the shoes.", "She bought the shoes and regrets it.", "She wants to buy the shoes."], "answer": 1, "explain": "*shouldn't have bought* = she bought them, and it was a mistake." }
  ],
  "summary": {
    "en": [
      "**should + base verb** = advice or opinion: a good idea. Softer than must.",
      "**should** also = what we expect or what is normal (She should be here by now).",
      "**should have + past participle** = you didn't do it, but it was a good idea.",
      "**shouldn't have + past participle** = you did it, but it was a mistake.",
      "**ought to** = should. Negative: **ought not to**."
    ],
    "id": [
      "**should** = sebaiknya (saran). Lebih lembut dari must.",
      "**should** juga = mestinya (harapan, keadaan normal).",
      "**should have done** = harusnya dulu dilakukan (tapi tidak).",
      "**shouldn't have done** = harusnya dulu tidak dilakukan (tapi sudah).",
      "**ought to** = should; jangan lupa *to*."
    ]
  }
});
