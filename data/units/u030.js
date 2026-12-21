registerUnit({
  "id": "u030",
  "hook": "A friend asks about your holiday. You haven't decided yet: *I **might** go to Lombok. I **may** stay home.* Then the last ferry is cancelled and you shrug: *Well, we **might as well** stay at the hotel.*",
  "hook_id": "Temanmu bertanya soal liburanmu. Kamu belum memutuskan: *I might go to Lombok* (mungkin aku ke Lombok). Lalu kapal terakhir batal, dan kamu bilang: *We might as well stay at the hotel* (ya sudah, kita di hotel saja).",
  "explain": [
    {
      "heading": "may / might for the future: perhaps it will happen",
      "en": "Use **may** or **might** for something that is **possible** in the future, but not sure or not decided. The negative is **may not** / **might not** (short form: *mightn't*). If you are sure, use *will* or *going to* instead.",
      "form": "may / might (not) + verb (I might go, it may rain, we might not have time)",
      "visual": {
        "type": "table",
        "headers": ["Sentence", "How sure?"],
        "rows": [
          ["I'm going to buy a motorbike.", "decided, sure"],
          ["I may buy a motorbike. / I might buy a motorbike.", "possible, not decided"],
          ["I might not buy a motorbike.", "perhaps I won't"]
        ]
      },
      "examples": [
        { "en": "Bring an umbrella. It might rain this afternoon.", "note": "= perhaps it will rain" },
        { "en": "The train is often late. We may have to wait a bit.", "note": "may have to = perhaps we will have to" },
        { "en": "Tika has a fever. She may not come to school tomorrow." },
        { "en": "There might not be enough chairs for everyone." }
      ],
      "id": "**may / might** juga dipakai untuk **masa depan** yang **mungkin** terjadi, tapi belum pasti atau belum diputuskan. Kalau sudah pasti, pakai *will* atau *going to*. Bahasa Indonesia: *mungkin besok hujan* = **It might rain tomorrow.** Kata kerjanya tetap bentuk dasar: might **rain**, bukan *might rains* atau *might raining*."
    },
    {
      "heading": "might (not may) for imaginary situations",
      "en": "Usually you can choose may or might. But when the situation is **not real** (imagined), use **might**, not may. This is common after *if* + past (unit 38).",
      "form": "If + past, … **might** + verb (If I had more time, I might learn to cook.)",
      "examples": [
        { "en": "If my boss paid me more, I might stay longer.", "note": "not real: the boss doesn't pay more → might (not may)" },
        { "en": "If the bus were cheaper, more people might use it." },
        { "en": "If we lived closer, we might visit you every weekend." }
      ],
      "id": "Biasanya *may* dan *might* bisa ditukar. Tapi untuk situasi **khayalan** (tidak nyata), pakai **might**, bukan *may*. Contoh: *Kalau gajiku lebih besar, mungkin aku bertahan* = **If they paid me more, I might stay** (kenyataannya gajinya tidak naik)."
    },
    {
      "heading": "may / might be -ing: possible action at a future time, possible plans",
      "en": "**will be -ing** says you will be in the middle of something at a future time (unit 24). **might be -ing** says it is only possible. You can also use **may / might be -ing** for a plan that is possible but not sure.",
      "form": "may / might + **be** + verb-ing",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": 0, "label": "now" },
          { "kind": "span", "from": 1.2, "to": 2, "label": "8–10 pm: I might be watching the match" }
        ],
        "caption": "At 8 pm tonight, perhaps I will be in the middle of watching the match.",
        "caption_id": "Jam 8 malam nanti, mungkin aku sedang menonton pertandingan."
      },
      "examples": [
        { "en": "Don't call at eight. I'll be watching the match.", "note": "sure" },
        { "en": "Don't call at eight. I might be watching the match.", "note": "perhaps" },
        { "en": "I'm moving to Surabaya next year.", "note": "a fixed plan" },
        { "en": "I might be moving to Surabaya next year.", "note": "a possible plan" }
      ],
      "id": "**might be + -ing** = mungkin **sedang** melakukan sesuatu pada waktu tertentu nanti, atau rencana yang **belum pasti**. Bandingkan: *I'll be watching* (pasti sedang nonton) dan *I might be watching* (mungkin sedang nonton). *I'm moving* (rencana pasti) dan *I might be moving* (mungkin pindah)."
    },
    {
      "heading": "might as well / may as well = there's no better option",
      "en": "**might as well** (or **may as well**) + verb means: let's do it, because there is **no better choice** and no reason not to. It often sounds a little unexcited.",
      "form": "might / may as well + verb (we might as well walk)",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "🚌", "en": "The next bus is in an hour.", "id": "Bus berikutnya satu jam lagi." },
          { "emoji": "🚶", "en": "It's only 2 km. We might as well walk.", "id": "Cuma 2 km. Ya sudah, kita jalan kaki saja." }
        ],
        "caption": "Waiting is not better than walking, so walking is the sensible choice."
      },
      "examples": [
        { "en": "The film has already started. We might as well go for dinner instead." },
        { "en": "I'm ready, so I may as well leave now." },
        { "en": "Ojek costs the same as the bus here. You might as well take an ojek." }
      ],
      "id": "**might as well / may as well** = **ya sudah, sekalian saja** / **mending ... saja**. Dipakai kalau tidak ada pilihan yang lebih baik, jadi lakukan saja. Contoh: *Busnya masih sejam lagi, mending jalan kaki saja* = **We might as well walk.** Setelah *as well* langsung kata kerja dasar, tanpa *to*."
    }
  ],
  "when": {
    "uses": [
      { "en": "A future event is **possible** but not sure.", "example": "It might snow in the mountains tonight.", "id": "Kejadian **masa depan** yang mungkin terjadi: **may / might**." },
      { "en": "You **haven't decided** your plan yet.", "example": "I may take a week off in July.", "id": "Rencana yang **belum diputuskan**: **may / might**." },
      { "en": "The result depends on an **imaginary** situation.", "example": "If I won the lottery, I might buy a farm.", "id": "Hasil dari situasi **khayalan** (if + past): pakai **might**, bukan may." },
      { "en": "Perhaps you will be **in the middle of** something at a future time.", "example": "At midnight I might still be working.", "id": "Mungkin **sedang** melakukan sesuatu di waktu tertentu nanti: **might be + -ing**." },
      { "en": "There's **no better option**, so you do it.", "example": "The shop is closed. We might as well go home.", "id": "Tidak ada pilihan lebih baik: **might as well**." }
    ],
    "signals": ["perhaps", "I haven't decided", "I'm not sure yet", "if …", "there's no point waiting", "anyway"],
    "pairs": [
      { "a": "I'm going to visit Medan.", "b": "I might visit Medan.", "diff": "Left: **decided**. Right: **possible**, not decided.", "diff_id": "Kiri: sudah diputuskan. Kanan: mungkin, belum pasti." },
      { "a": "I'll be working at nine.", "b": "I might be working at nine.", "diff": "Left: **sure** I'll be in the middle of work. Right: **perhaps**.", "diff_id": "Kiri: pasti sedang bekerja. Kanan: mungkin sedang bekerja." },
      { "a": "If they offer me the job, I may take it.", "b": "If they offered me the job, I might take it.", "diff": "Left: a **real** possibility (may or might). Right: **imaginary**, I don't expect it → only **might**.", "diff_id": "Kiri: kemungkinan nyata. Kanan: khayalan, harus might." },
      { "a": "We might walk.", "b": "We might as well walk.", "diff": "Left: perhaps we will walk. Right: walking is the **sensible** choice, nothing is better.", "diff_id": "Kiri: mungkin kita jalan kaki. Kanan: mending jalan kaki saja." }
    ]
  },
  "sim": {
    "title": "Simulation: Dani's weekend",
    "intro": "Choose the situation. Watch which form Dani uses.",
    "controls": [
      { "name": "situation", "label": "What is the situation?", "options": [
        { "value": "sure", "label": "Decided plan" },
        { "value": "possible", "label": "Possible, not decided" },
        { "value": "progress", "label": "Maybe busy at a future time" },
        { "value": "unreal", "label": "Imaginary (if …)" },
        { "value": "nobetter", "label": "No better option" }
      ] }
    ],
    "results": {
      "sure": { "en": "I**'m going to** visit my grandmother in Bogor on Saturday.", "note": "Decided → going to / present continuous, not might", "id": "Aku akan mengunjungi nenek di Bogor hari Sabtu (sudah pasti)." },
      "possible": { "en": "I **might** visit my grandmother on Saturday. I'm not sure yet.", "note": "Possible future → may / might + verb", "id": "Mungkin aku mengunjungi nenek hari Sabtu. Belum pasti." },
      "progress": { "en": "Don't call me at ten on Saturday. I **might be driving**.", "note": "Perhaps in the middle of something → might be + -ing", "id": "Jangan telepon jam sepuluh hari Sabtu. Mungkin aku sedang menyetir." },
      "unreal": { "en": "If I had a car, I **might** visit her every weekend.", "note": "Imaginary (he has no car) → might, not may", "id": "Kalau aku punya mobil, mungkin aku mengunjunginya tiap akhir pekan (kenyataannya tidak punya)." },
      "nobetter": { "en": "It's raining and all my friends are busy. I **might as well** stay home and study.", "note": "No better option → might as well + verb", "id": "Hujan dan teman-teman sibuk. Ya sudah, mending aku di rumah dan belajar." }
    }
  },
  "mistakes": [
    { "wrong": "If they paid me better, I may work harder.", "right": "If they paid me better, I **might** work harder.", "why": "The situation is imaginary, so use **might**, not may.", "why_id": "Situasinya khayalan (kenyataannya gaji tidak naik), jadi pakai **might**." },
    { "wrong": "Maybe I go to Bali next month.", "right": "I **might go** to Bali next month. / Maybe I**'ll go** to Bali next month.", "why": "*Maybe* doesn't make a future verb. Use **might + verb**, or *maybe* + *will*.", "why_id": "*Maybe* tidak membuat kalimat jadi masa depan. Pakai **might go**, atau *Maybe I'll go*." },
    { "wrong": "You might as well to take a taxi.", "right": "You might as well **take** a taxi.", "why": "No **to** after *might as well*.", "why_id": "Setelah *might as well* langsung kata kerja dasar, tanpa *to*." },
    { "wrong": "It might raining later.", "right": "It might **rain** later. / It might **be raining** later.", "why": "might + base verb, or might + **be** + -ing.", "why_id": "might + kata kerja dasar, atau might + **be** + -ing." },
    { "wrong": "I've booked my ticket. I might fly to Makassar on Friday.", "right": "I've booked my ticket. I**'m flying** to Makassar on Friday.", "why": "The plan is fixed, so *might* is wrong. Use a sure future form.", "why_id": "Tiketnya sudah dipesan, berarti pasti. Jangan pakai *might*." }
  ],
  "vocab": [
    { "word": "decide", "meaning": "memutuskan", "example": "I haven't decided yet." },
    { "word": "possible", "meaning": "mungkin terjadi", "example": "Rain is possible this evening." },
    { "word": "option", "meaning": "pilihan", "example": "There's no other option." },
    { "word": "alternative", "meaning": "alternatif, pilihan lain", "example": "Is there a cheaper alternative?" },
    { "word": "sensible", "meaning": "masuk akal, bijak", "example": "Walking is the sensible choice." },
    { "word": "fed up", "meaning": "bosan, kesal", "example": "I'm fed up with waiting." },
    { "word": "take a day off", "meaning": "cuti sehari", "example": "I might take a day off on Monday." },
    { "word": "cancel", "meaning": "membatalkan", "example": "The flight might be cancelled." }
  ],
  "listening": [
    { "task": "type", "say": "It might rain this afternoon." },
    { "task": "type", "say": "We might as well walk home." },
    { "task": "mcq", "say": "I might be moving to Bali next year.", "q": "Is the plan certain?", "options": ["Yes, it is decided.", "No, it is only possible.", "He moved last year."], "answer": 1, "explain": "*might be moving* = a possible plan, not certain." },
    { "task": "mcq", "say": "The next train is in two hours. We might as well get a taxi.", "q": "Why will they get a taxi?", "options": ["Taxis are their favourite.", "There is no better option.", "The train is cancelled forever."], "answer": 1, "explain": "*might as well* = no better choice." }
  ],
  "practice": [
    { "type": "mcq", "q": "I haven't decided about the party. I ___ go.", "options": ["might", "am going to", "will"], "answer": 0, "explain": "Not decided → **might**.", "explain_id": "Belum diputuskan → might." },
    { "type": "mcq", "q": "If I spoke Japanese, I ___ apply for a job in Tokyo.", "options": ["may", "might", "will"], "answer": 1, "explain": "Imaginary situation (if + past) → **might**, not may.", "explain_id": "Situasi khayalan → might." },
    { "type": "gap", "q": "Take some snacks. We ___ (may / have) to wait a long time.", "answer": ["may have", "We may have", "might have", "We might have", "may have to", "might have to", "We may have to", "We might have to"], "explain": "Possible future → **may have to**.", "explain_id": "Mungkin nanti harus menunggu → may have to." },
    { "type": "gap", "q": "Joni is ill, so he ___ (might / not / come) to the match on Sunday.", "answer": ["might not come", "mightn't come", "he might not come", "may not come", "mightn't come", "he may not come"], "explain": "Perhaps he won't → **might not come**.", "explain_id": "Mungkin tidak datang → might not come." },
    { "type": "gap", "q": "Don't phone at seven tomorrow. I ___ (might / have) dinner with my boss.", "answer": ["might be having", "I might be having", "may be having", "I may be having"], "explain": "Perhaps in the middle of dinner at that time → **might be having**.", "explain_id": "Mungkin sedang makan malam saat itu → might be having." },
    { "type": "gap", "q": "The museum is closed today. We ___ (might as well / go) to the beach.", "answer": ["might as well go", "We might as well go", "may as well go", "We may as well go"], "explain": "No better option → **might as well go**.", "explain_id": "Tidak ada pilihan lebih baik → might as well go." },
    { "type": "mcq", "q": "Which sentence describes a **fixed** plan?", "options": ["I might be going to Korea in May.", "I'm going to Korea in May. I've got my visa.", "I may go to Korea in May."], "answer": 1, "explain": "*I've got my visa* shows it's decided → **I'm going**.", "explain_id": "Visa sudah ada → rencana pasti." },
    { "type": "mcq", "q": "'The hotel pool is closed.' 'Oh well, we ___ go to the beach then.'", "options": ["might as well", "might well as", "may as good"], "answer": 0, "explain": "The fixed phrase is **might as well**.", "explain_id": "Ungkapan tetapnya: might as well." },
    { "type": "order", "words": ["might", "not", "there", "be", "enough", "food"], "answer": ["There might not be enough food.", "Might there not be enough food?"], "explain": "There + might not + be.", "explain_id": "Pola: There + might not + be." },
    { "type": "order", "words": ["may", "as", "I", "well", "start", "now"], "answer": ["I may as well start now."], "explain": "may as well + verb.", "explain_id": "may as well + kata kerja dasar." },
    { "type": "fix", "q": "It might snows tomorrow.", "answer": ["It might snow tomorrow."], "explain": "No -s after might.", "explain_id": "Setelah might tidak ada -s." },
    { "type": "fix", "q": "If I had more money, I may buy a new laptop.", "answer": ["If I had more money, I might buy a new laptop.", "If I had more money, I would buy a new laptop.", "If I had more money, I could buy a new laptop."], "explain": "Imaginary → **might** (or would / could), not may.", "explain_id": "Situasi khayalan → might (atau would/could), bukan may." }
  ],
  "test": [
    { "type": "mcq", "q": "Look at those clouds. It ___ later.", "options": ["might rain", "might raining", "might rains", "might to rain"], "answer": 0, "explain": "might + base verb → **might rain**." },
    { "type": "mcq", "q": "If the tickets were cheaper, more people ___ come.", "options": ["may", "might", "are going to", "must"], "answer": 1, "explain": "Imaginary → **might**." },
    { "type": "mcq", "q": "'Shall we wait for Rudi?' 'He's an hour late. We ___ start without him.'", "options": ["might as well", "might be", "may not", "must have"], "answer": 0, "explain": "No reason to wait → **might as well**." },
    { "type": "gap", "q": "I'm not sure, but I ___ (may / change) jobs next year.", "answer": ["may change", "I may change", "might change", "I might change"], "explain": "Possible future → **may change**." },
    { "type": "gap", "q": "This time next week we ___ (might / lie) on a beach in Bali.", "answer": ["might be lying", "We might be lying", "may be lying", "We may be lying"], "explain": "Perhaps in the middle of an action then → **might be lying**." },
    { "type": "gap", "q": "The meeting is very long. There ___ (may / not / be) time for questions.", "answer": ["may not be", "There may not be", "might not be", "There might not be"], "explain": "Perhaps not → **may not be**." },
    { "type": "order", "words": ["as", "well", "you", "might", "ask", "her"], "answer": ["You might as well ask her."], "explain": "might as well + verb." },
    { "type": "fix", "q": "Maybe she come with us tomorrow.", "answer": ["She might come with us tomorrow.", "She may come with us tomorrow.", "Maybe she'll come with us tomorrow.", "Maybe she will come with us tomorrow."], "explain": "Use **might / may come**, or *maybe* + *will come*." },
    { "type": "listen", "task": "type", "say": "She may not come tomorrow.", "explain": "*may not come* = perhaps she won't come." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["If I lived by the sea, I may go surfing every day.", "If I lived by the sea, I might go surfing every day.", "If I lived by the sea, I might going surfing.", "If I live by the sea, I might went surfing."], "answer": 1, "explain": "Imaginary: if + past, **might** + base verb." }
  ],
  "summary": {
    "en": [
      "**may / might + verb** = perhaps in the future: It might rain. I may go.",
      "Negative: **may not / might not (mightn't)**.",
      "Imaginary situations (if + past): use **might**, not may.",
      "**might be -ing** = perhaps in the middle of something at a future time, or a possible plan.",
      "**might as well / may as well + verb** = no better option, so do it."
    ],
    "id": [
      "**may / might** = mungkin (masa depan, belum pasti).",
      "Sudah pasti? Pakai *will* / *going to*, bukan might.",
      "Situasi khayalan (if + past): pakai **might**, bukan may.",
      "**might be + -ing** = mungkin sedang ... nanti / rencana belum pasti.",
      "**might as well** = ya sudah, mending ... saja (tanpa *to*)."
    ]
  }
});
