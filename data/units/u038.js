registerUnit({
  "id": "u038",
  "hook": "You and Lisa are choosing how to go to Bandung. You say: *If we **take** the bus, it **will** be cheaper.* The bus is a real option. Later you choose the train. Now you tell a friend: *If we **took** the bus, it **would** be cheaper, but the train is faster.* The bus is no longer real. It's only imagined.",
  "hook_id": "Kamu dan Lisa memilih cara ke Bandung. *If we take the bus, it will be cheaper* = kalau naik bus, lebih murah (bus masih pilihan nyata). Setelah memutuskan naik kereta, kamu bilang: *If we took the bus, it would be cheaper* = seandainya naik bus, lebih murah (tapi kami tidak naik bus). Bahasa Indonesia memakai 'kalau' untuk keduanya; bahasa Inggris membedakannya lewat bentuk kata kerja.",
  "explain": [
    {
      "heading": "if I do … (real) vs if I did … (imagined)",
      "en": "**If + present … will** is for something that can really happen. **If + past … would** is for something you **imagine**: it is not going to happen, or you don't expect it. The past form here does **not** mean past time. It means 'not real'.",
      "form": "Real: If + **present**, … **will** + verb · Imagined: If + **past**, … **would** + verb",
      "visual": {
        "type": "compare",
        "left": { "title": "Real possibility", "items": ["If we take the bus, it will be cheaper.", "(we might take the bus)"] },
        "right": { "title": "Imagined (not going to happen)", "items": ["If we took the bus, it would be cheaper.", "(we are taking the train)"] },
        "caption": "Same situation. The choice of tense shows what the speaker believes."
      },
      "examples": [
        { "en": "If it rains tomorrow, we'll stay at home.", "note": "rain is possible" },
        { "en": "If it snowed in Jakarta, everyone would be shocked.", "note": "we don't expect snow in Jakarta" },
        { "en": "If I see Rudi today, I'll give him the book.", "note": "I might see him" }
      ],
      "id": "**If + present, will** = kemungkinan **nyata**. **If + past, would** = **khayalan**, tidak akan terjadi atau tidak kita harapkan. Bentuk lampau di sini **bukan** waktu lampau. Artinya 'tidak nyata'. Bahasa Indonesia cukup menambah kata *seandainya*; bahasa Inggris mengubah tense-nya."
    },
    {
      "heading": "if + past: the meaning is now or the future",
      "en": "Use **if + past** when you talk about something that **will not happen** or that you **don't expect** to happen. The time is now or the future, not the past.",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": 0, "label": "now" },
          { "kind": "span", "from": 0, "to": 2.5, "label": "imagined: If I won the lottery … (not expected)" }
        ],
        "caption": "The if-part uses a past verb, but it is about now and the future.",
        "caption_id": "Bagian if memakai kata kerja lampau, tapi waktunya sekarang dan masa depan."
      },
      "examples": [
        { "en": "What would you do if you won a billion rupiah?", "note": "I don't really expect you to win" },
        { "en": "If there was an exam tomorrow, I would fail.", "note": "there isn't an exam tomorrow" },
        { "en": "I'd be surprised if Wati didn't come. She always comes.", "note": "I expect her to come" },
        { "en": "If you find my glasses, please call me. / If you found a wallet in the street, what would you do?", "note": "real request vs imagined question" }
      ],
      "id": "**If + past** dipakai untuk hal yang **tidak akan terjadi** atau **tidak kita duga**, dan waktunya **sekarang/nanti**. *Seandainya kamu menang satu miliar, kamu mau apa?* = **What would you do if you won a billion rupiah?** Bandingkan: *If you find my glasses* (mungkin ketemu) vs *If you found a wallet* (hanya membayangkan)."
    },
    {
      "heading": "No would in the if-part. could / might are possible",
      "en": "Do **not** put *would* in the if-part. Put **would ('d) / wouldn't** in the other part. You can also use **could** (= would be able to) or **might** (= perhaps would) in the other part.",
      "form": "If + past (NOT would), … would / could / might + verb",
      "visual": {
        "type": "table",
        "headers": ["if-part", "result part", "meaning"],
        "rows": [
          ["If I had more time,", "I would learn to cook.", "sure result"],
          ["If I had more time,", "I could learn to cook.", "I would be able to"],
          ["If I had more time,", "I might learn to cook.", "perhaps I would"]
        ],
        "caption": "Wrong: If I would have more time …"
      },
      "examples": [
        { "en": "I'd be scared if a snake came into my room.", "note": "not *if a snake would come*" },
        { "en": "If we went by train, it would be faster.", "note": "not *If we would go*" },
        { "en": "If it stopped raining, we could go out.", "note": "could = we would be able to" },
        { "en": "I'm not sleepy. If I went to bed now, I wouldn't sleep." }
      ],
      "id": "Jangan memakai *would* di bagian **if**. *Would* hanya di bagian **hasil**. Di bagian hasil juga bisa **could** (= bisa) atau **might** (= mungkin). Salah: *If I would have time*. Benar: **If I had time, I would …**"
    }
  ],
  "when": {
    "uses": [
      { "en": "The situation is a **real possibility**.", "example": "If you leave now, you'll catch the train.", "id": "Situasi yang **mungkin benar-benar terjadi**: if + present, will." },
      { "en": "The situation is **imagined** or you **don't expect** it.", "example": "If I lived in Bali, I'd surf every day.", "id": "Situasi **khayalan** atau tidak diharapkan: if + past, would." },
      { "en": "You ask an **imagined** question: what would you do?", "example": "What would you do if you lost your passport abroad?", "id": "Pertanyaan **andai-andai**: What would you do if …?" },
      { "en": "You talk about an option you **already rejected**.", "example": "If we stayed at the hotel, it would cost more. That's why we rented a villa.", "id": "Pilihan yang **sudah ditolak**: if + past, would." }
    ],
    "signals": ["imagine", "suppose", "What would you do if …?", "I don't expect", "unlikely", "if I were you"],
    "pairs": [
      { "a": "If I win, I'll buy a car.", "b": "If I won, I'd buy a car.", "diff": "Left: I think winning is **possible**. Right: I **don't expect** to win.", "diff_id": "Kiri: menang mungkin terjadi. Kanan: tidak berharap menang, hanya membayangkan." },
      { "a": "If you find it, call me.", "b": "If you found a wallet, what would you do?", "diff": "Left: a **real** request. Right: an **imagined** situation.", "diff_id": "Kiri: permintaan nyata. Kanan: situasi khayalan." },
      { "a": "If we went by bus, it would be cheaper.", "b": "If we would go by bus, it would be cheaper.", "diff": "Left: **correct**. Right: **wrong**: no would in the if-part.", "diff_id": "Kiri benar. Kanan salah: tidak ada would di bagian if." }
    ]
  },
  "sim": {
    "title": "Simulation: real or imagined?",
    "intro": "Bayu applied for a job in Singapore. Choose how real it is and what kind of result. (The past option is unit 40.)",
    "controls": [
      { "name": "chance", "label": "How real is it?", "options": [ { "value": "real", "label": "Real possibility" }, { "value": "imagined", "label": "Imagined / not expected" }, { "value": "pastimagined", "label": "Imagined past (didn't happen)" } ] },
      { "name": "result", "label": "What kind of result?", "options": [ { "value": "sure", "label": "Sure result" }, { "value": "able", "label": "Ability" }, { "value": "maybe", "label": "Maybe" } ] }
    ],
    "results": {
      "real|sure": { "en": "If Bayu **gets** the job, he**'ll move** to Singapore.", "note": "Real → if + present, will", "id": "Kalau Bayu dapat pekerjaan itu, dia akan pindah ke Singapura (mungkin terjadi)." },
      "real|able": { "en": "If Bayu **gets** the job, he **can save** more money.", "note": "Real + ability → can", "id": "Kalau dia dapat, dia bisa menabung lebih banyak." },
      "real|maybe": { "en": "If Bayu **gets** the job, he **might buy** a flat there.", "note": "Real + perhaps → may / might", "id": "Kalau dia dapat, mungkin dia beli apartemen di sana." },
      "imagined|sure": { "en": "If Bayu **got** the job, he**'d move** to Singapore. But he doesn't think he'll get it.", "note": "Not expected → if + past, would", "id": "Seandainya Bayu dapat pekerjaan itu, dia akan pindah. Tapi dia tidak yakin akan dapat." },
      "imagined|able": { "en": "If Bayu **got** the job, he **could save** more money.", "note": "Imagined + ability → could", "id": "Seandainya dia dapat, dia bisa menabung lebih banyak." },
      "imagined|maybe": { "en": "If Bayu **got** the job, he **might buy** a flat there.", "note": "Imagined + perhaps → might", "id": "Seandainya dia dapat, mungkin dia beli apartemen di sana." },
      "pastimagined|sure": { "en": "If Bayu **had got** the job, he **would have moved** to Singapore. (He didn't get it.)", "note": "Past, didn't happen → if + had + V3, would have + V3 (unit 40)", "id": "Seandainya dulu Bayu dapat pekerjaan itu, dia pasti sudah pindah. (Kenyataannya tidak dapat.)" },
      "pastimagined|able": { "en": "If Bayu **had got** the job, he **could have saved** more money.", "note": "Past ability that didn't happen → could have + V3", "id": "Seandainya dulu dia dapat, dia bisa menabung lebih banyak." },
      "pastimagined|maybe": { "en": "If Bayu **had got** the job, he **might have bought** a flat there.", "note": "Past perhaps → might have + V3", "id": "Seandainya dulu dia dapat, mungkin dia sudah beli apartemen di sana." }
    }
  },
  "mistakes": [
    { "wrong": "If we would go by train, it would be faster.", "right": "If we **went** by train, it would be faster.", "why": "No *would* in the if-part. Use the **past**.", "why_id": "Jangan pakai *would* di bagian if. Pakai bentuk lampau: went." },
    { "wrong": "If I win the lottery, I'd buy a house.", "right": "If I **won** the lottery, I'd buy a house.", "why": "*I'd buy* is imagined, so the if-part needs the **past** too.", "why_id": "Bagian hasil memakai *would* (khayalan), jadi bagian if juga harus lampau: won." },
    { "wrong": "What will you do if there was a fire?", "right": "What **would** you do if there was a fire?", "why": "Past in the if-part goes with **would**, not will.", "why_id": "If + lampau berpasangan dengan **would**, bukan will." },
    { "wrong": "If I had a car, I will drive you home.", "right": "If I had a car, I **would** drive you home.", "why": "Imagined (I don't have a car) → **would**.", "why_id": "Tidak punya mobil (khayalan) → would." },
    { "wrong": "If I knew her number, I would called her.", "right": "If I knew her number, I would **call** her.", "why": "After would, use the base verb.", "why_id": "Setelah would pakai kata kerja dasar." }
  ],
  "vocab": [
    { "word": "imagine", "meaning": "membayangkan", "example": "Imagine you lived on the moon." },
    { "word": "suppose", "meaning": "andaikan", "example": "Suppose you lost your job. What would you do?" },
    { "word": "unlikely", "meaning": "kecil kemungkinannya", "example": "It's unlikely to snow here." },
    { "word": "result", "meaning": "hasil, akibat", "example": "The result would be a disaster." },
    { "word": "afford", "meaning": "mampu membayar", "example": "If I could afford it, I'd buy it." },
    { "word": "borrow", "meaning": "meminjam", "example": "If I borrowed your car, would you mind?" },
    { "word": "lift", "meaning": "lift / elevator; tumpangan", "example": "If the lift broke, we'd take the stairs." },
    { "word": "scared", "meaning": "takut", "example": "I'd be scared if I saw a ghost." }
  ],
  "listening": [
    { "task": "type", "say": "If I had more time, I would travel." },
    { "task": "type", "say": "What would you do if you won?" },
    { "task": "mcq", "say": "If it rains tomorrow, we'll stay inside.", "q": "Is rain tomorrow a real possibility for the speaker?", "options": ["Yes, it's possible.", "No, it's only imagined.", "It rained yesterday."], "answer": 0, "explain": "*If + present, will* = a real possibility." },
    { "task": "mcq", "say": "If we lived closer, we'd visit you more often.", "q": "What is true?", "options": ["They live close.", "They don't live close.", "They will move soon."], "answer": 1, "explain": "*If we lived closer* = imagined; in reality they don't live close." }
  ],
  "practice": [
    { "type": "mcq", "q": "We're taking the train. If we ___ the bus, it would be cheaper.", "options": ["take", "took", "would take"], "answer": 1, "explain": "They're not taking the bus → imagined → **took**.", "explain_id": "Mereka tidak naik bus → khayalan → took." },
    { "type": "mcq", "q": "I might see Andi later. If I ___ him, I'll tell him.", "options": ["see", "saw", "would see"], "answer": 0, "explain": "A real possibility with *will* → **see**.", "explain_id": "Kemungkinan nyata (pakai will) → see." },
    { "type": "mcq", "q": "If I were taller, I ___ play basketball.", "options": ["will", "could", "can"], "answer": 1, "explain": "Imagined ability → **could**.", "explain_id": "Kemampuan dalam khayalan → could." },
    { "type": "gap", "q": "If I ___ (have) a million dollars, I'd travel the world.", "answer": ["had", "I had"], "explain": "Imagined → past: **had**.", "explain_id": "Khayalan → lampau: had." },
    { "type": "gap", "q": "If she spoke English, she ___ (get) a better job.", "answer": ["would get", "'d get", "could get", "she would get", "she'd get", "she could get", "might get"], "explain": "Imagined result → **would get** (or could / might get).", "explain_id": "Hasil khayalan → would get (atau could/might get)." },
    { "type": "gap", "q": "I'm not hungry. If I ate now, I ___ (not / enjoy) it.", "answer": ["wouldn't enjoy", "would not enjoy", "I wouldn't enjoy", "I would not enjoy"], "explain": "Imagined → **wouldn't enjoy**.", "explain_id": "Khayalan → wouldn't enjoy." },
    { "type": "gap", "q": "What ___ (you / do) if you saw a tiger in the street?", "answer": ["would you do"], "explain": "Imagined question → **would** you **do**.", "explain_id": "Pertanyaan khayalan → would you do." },
    { "type": "order", "words": ["would", "if", "you", "it", "found", "what", "do", "you"], "answer": ["What would you do if you found it?", "If you found it what would you do?"], "explain": "What would you do + if + past.", "explain_id": "Pola: What would you do if + lampau." },
    { "type": "order", "words": ["if", "rained", "it", "we", "stay", "would", "home"], "answer": ["If it rained, we would stay home.", "We would stay home if it rained.", "Would we stay home if it rained?"], "explain": "If + past, would + verb.", "explain_id": "If + lampau, would + kata kerja." },
    { "type": "fix", "q": "If I would know the answer, I would tell you.", "answer": ["If I knew the answer, I would tell you.", "If I knew the answer, I'd tell you."], "explain": "No would in the if-part → **knew**.", "explain_id": "Tidak ada would di bagian if → knew." },
    { "type": "fix", "q": "If I was rich, I will buy a big house.", "answer": ["If I was rich, I would buy a big house.", "If I were rich, I would buy a big house.", "If I were rich, I'd buy a big house.", "If I was rich, I'd buy a big house."], "explain": "Past in the if-part → **would** in the result.", "explain_id": "Lampau di bagian if → would di bagian hasil." },
    { "type": "mcq", "q": "Which shows the speaker **doesn't expect** it to happen?", "options": ["If the price goes down, I'll buy it.", "If the price went down, I'd buy it.", "When the price goes down, I'll buy it."], "answer": 1, "explain": "**if + past, would** = not expected.", "explain_id": "If + lampau, would = tidak diharapkan terjadi." }
  ],
  "test": [
    { "type": "mcq", "q": "If I ___ you, I'd take the job.", "options": ["am", "were", "would be", "will be"], "answer": 1, "explain": "Imagined → past: **were** (was is also used)." },
    { "type": "mcq", "q": "I'd be very happy if you ___ to my wedding.", "options": ["come", "came", "would come", "will come"], "answer": 1, "explain": "No would in the if-part → **came**." },
    { "type": "mcq", "q": "If the shop opened earlier, we ___ buy bread before work.", "options": ["can", "could", "will", "are able"], "answer": 1, "explain": "Imagined ability → **could**." },
    { "type": "gap", "q": "If I ___ (live) near the office, I'd walk to work.", "answer": ["lived", "I lived"], "explain": "Imagined → past: **lived**." },
    { "type": "gap", "q": "It's possible. If you ___ (ask) her, she'll help you.", "answer": ["ask", "you ask"], "explain": "Real possibility + will → present: **ask**." },
    { "type": "gap", "q": "If somebody gave me a free ticket, I ___ (go) to the concert.", "answer": ["would go", "'d go", "I would go", "I'd go", "might go", "I might go"], "explain": "Imagined → **would go** (or might go)." },
    { "type": "order", "words": ["if", "were", "I", "you", "I", "wouldn't", "go"], "answer": ["If I were you, I wouldn't go.", "I wouldn't go if I were you."], "explain": "If I were you + wouldn't + verb." },
    { "type": "fix", "q": "What will you do if you lost your phone?", "answer": ["What would you do if you lost your phone?"], "explain": "if + past (lost) → **would**." },
    { "type": "listen", "task": "mcq", "say": "If I had a car, I could drive you.", "q": "Does the speaker have a car?", "options": ["Yes.", "No.", "He will buy one tomorrow."], "answer": 1, "explain": "*If I had* = imagined; he doesn't have a car." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["If it would stop raining, we could go out.", "If it stopped raining, we could go out.", "If it stops raining, we could went out.", "If it stopped raining, we can went out."], "answer": 1, "explain": "If + past, **could** + base verb." }
  ],
  "summary": {
    "en": [
      "Real possibility: **If + present, … will** (If we take the bus, it'll be cheaper).",
      "Imagined / not expected: **If + past, … would** (If we took the bus, it would be cheaper).",
      "The past form means **not real**, not past time.",
      "**No would in the if-part**: If I had (not *If I would have*).",
      "In the result you can use **would**, **could** (= would be able to) or **might** (= perhaps would)."
    ],
    "id": [
      "Nyata: **if + present, will**. Khayalan: **if + past, would**.",
      "Bentuk lampau di sini artinya **tidak nyata**, bukan waktu lampau.",
      "Jangan pakai *would* di bagian **if**.",
      "Di bagian hasil boleh **would / could / might**.",
      "Bahasa Indonesia: 'kalau' vs 'seandainya'. Bahasa Inggris membedakan lewat tense."
    ]
  }
});
