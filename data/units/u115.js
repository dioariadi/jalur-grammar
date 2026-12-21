registerUnit({
  "id": "u115",
  "hook": "A sign at a gym in Surabaya says: *Members only.* So you **can't** go in **unless** you are a member. Later your friend says: *You can use my card **as long as** you don't tell anyone.* One word gives the **only exception**. The other gives a **condition** you must keep.",
  "hook_id": "Papan di gym bilang: *Members only.* Jadi kamu tidak bisa masuk **unless** you are a member (**kecuali kalau** kamu anggota). Lalu temanmu bilang: *You can use my card as long as you don't tell anyone* (boleh pakai kartuku **asalkan** kamu tidak bilang siapa-siapa). Yang satu memberi **satu-satunya pengecualian**, yang lain memberi **syarat** yang harus dipenuhi.",
  "explain": [
    {
      "heading": "unless = except if",
      "en": "**unless** means **except if**. It gives the **only situation** that changes the result. Often you can say **if ... not** instead. *Not unless ...* is a short answer: only if ....",
      "form": "... **unless** + subject + verb · **Unless** + subject + verb, ... (= if ... not)",
      "visual": {
        "type": "table",
        "headers": ["unless", "= if ... not"],
        "rows": [
          ["You can't go in **unless** you're a member.", "You can't go in **if** you're **not** a member."],
          ["**Unless** we leave now, we'll be late.", "**If** we **don't** leave now, we'll be late."],
          ["I'll see you tomorrow **unless** I have to work late.", "= except if I have to work late"]
        ],
        "caption": "unless already contains the 'not'."
      },
      "examples": [
        { "en": "There are no buses to the waterfall. Unless you have a motorbike, it's hard to get there." },
        { "en": "Pak Hadi never complains unless something is really wrong." },
        { "en": "We can take an ojek, unless you'd prefer to walk." },
        { "en": "'Should I tell Bayu?' 'Not unless he asks you.'", "note": "= tell him only if he asks" }
      ],
      "id": "**unless** = **kecuali kalau**. Artinya sudah mengandung *tidak*: *Unless we leave now* = *If we don't leave now* (kalau kita tidak berangkat sekarang). Jangan tambah *not* lagi: *unless you don't study* itu salah. *Not unless he asks* = jangan, kecuali dia bertanya."
    },
    {
      "heading": "as long as / so long as / provided / providing",
      "en": "**as long as**, **so long as**, **provided (that)** and **providing (that)** all mean **if, on condition that**. They give a condition that **must** be true. *that* is optional. **provided / providing** are a bit more formal.",
      "form": "... **as long as / so long as / provided (that) / providing (that)** + subject + verb",
      "visual": {
        "type": "compare",
        "left": { "title": "unless = except if", "items": ["You can't borrow it unless you promise to be careful.", "(the only exception)"] },
        "right": { "title": "as long as = on condition that", "items": ["You can borrow it as long as you promise to be careful.", "(the condition you must keep)"] },
        "caption": "Same idea, opposite direction: can't ... unless / can ... as long as."
      },
      "examples": [
        { "en": "You can borrow my motorbike as long as you bring it back by six." },
        { "en": "Working from home is great, provided (that) you have good internet." },
        { "en": "Providing the room is clean, I don't mind which hotel we choose." },
        { "en": "So long as you're honest, I won't be angry." }
      ],
      "id": "**as long as / so long as / provided (that) / providing (that)** = **asalkan / dengan syarat**. Syaratnya harus dipenuhi: *You can borrow my motorbike as long as you bring it back by six* (boleh pinjam motorku asalkan dikembalikan jam enam). *provided/providing* sedikit lebih formal."
    },
    {
      "heading": "Future meaning: present tense, not will",
      "en": "When you talk about the **future**, use a **present** tense after **unless, as long as, so long as, provided, providing**. Don't use **will** after them (the same rule as *if*, *when* and *in case*).",
      "form": "unless / as long as / provided + **present** verb (future meaning)",
      "examples": [
        { "en": "I'm not going out unless it stops raining.", "note": "not *unless it will stop*" },
        { "en": "Providing the weather is good, we'll have a picnic tomorrow.", "note": "not *will be good*" },
        { "en": "You'll pass as long as you study every day." }
      ],
      "id": "Untuk masa depan, setelah *unless, as long as, provided* pakai **present**, bukan *will*. *unless it stops raining*, bukan *unless it will stop raining*. Aturannya sama seperti *if* dan *in case*."
    }
  ],
  "when": {
    "uses": [
      { "en": "You give the **only exception**: the result is true **except if** something happens.", "example": "I'll be there at eight unless my train is late.", "id": "Memberi **satu-satunya pengecualian** → *unless* (kecuali kalau)." },
      { "en": "You give a **warning**: something bad happens if you don't act.", "example": "Unless you charge your phone, it'll die.", "id": "Memberi **peringatan** → *unless* = kalau tidak ...." },
      { "en": "You give **permission with a condition**.", "example": "You can watch TV as long as you finish your homework first.", "id": "Memberi **izin dengan syarat** → *as long as / provided*." },
      { "en": "You make an **agreement or rule** (more formal).", "example": "Tickets are refundable provided you cancel 24 hours before.", "id": "Membuat **perjanjian / aturan** (lebih formal) → *provided / providing*." }
    ],
    "signals": ["unless", "not unless", "as long as", "so long as", "provided (that)", "providing (that)", "except if", "on condition that", "only if"],
    "pairs": [
      { "a": "We'll go unless it rains.", "b": "We'll go as long as it doesn't rain.", "diff": "Same result. **unless** = except if it rains. **as long as** = on condition that it doesn't rain.", "diff_id": "Hasilnya sama. *unless* = kecuali kalau hujan. *as long as* = asalkan tidak hujan." },
      { "a": "Unless you study, you'll fail.", "b": "If you don't study, you'll fail.", "diff": "Same meaning. **unless** = **if ... not**. Don't add another *not*.", "diff_id": "Artinya sama. *unless* sudah berarti *if ... not*." },
      { "a": "Take an umbrella in case it rains.", "b": "We won't go unless it stops raining.", "diff": "**in case** = act now, to be ready (unit 114). **unless** = the only exception to the result.", "diff_id": "*in case* = jaga-jaga (unit 114). *unless* = kecuali kalau." }
    ]
  },
  "sim": {
    "title": "Simulation: which linking word?",
    "intro": "Pick a situation and the kind of link. Compare although (unit 113), in case (unit 114), unless and as long as.",
    "controls": [
      { "name": "situation", "label": "Situation", "options": [ { "value": "beach", "label": "A trip to the beach" }, { "value": "bike", "label": "Lending your motorbike" } ] },
      { "name": "link", "label": "What kind of link?", "options": [ { "value": "contrast", "label": "Contrast (surprising)" }, { "value": "precaution", "label": "Precaution (to be ready)" }, { "value": "exception", "label": "The only exception" }, { "value": "condition", "label": "A condition you must keep" } ] }
    ],
    "results": {
      "beach|contrast": { "en": "We're going to the beach **although** the sky is grey.", "note": "although = contrast", "id": "Kami tetap ke pantai walaupun langitnya mendung." },
      "beach|precaution": { "en": "Take a raincoat **in case** it rains.", "note": "in case = act now, to be ready", "id": "Bawa jas hujan, jaga-jaga kalau hujan." },
      "beach|exception": { "en": "We'll go to the beach **unless** it rains.", "note": "unless = except if", "id": "Kami ke pantai kecuali kalau hujan." },
      "beach|condition": { "en": "We'll go to the beach **as long as** the sea is calm.", "note": "as long as = on condition that", "id": "Kami ke pantai asalkan lautnya tenang." },
      "bike|contrast": { "en": "Dani lent me his motorbike **although** he needed it himself.", "note": "although = contrast", "id": "Dani meminjamkan motornya walaupun ia sendiri butuh." },
      "bike|precaution": { "en": "Take my spare helmet too, **in case** you give someone a lift.", "note": "in case = to be ready", "id": "Bawa helm cadanganku juga, siapa tahu kamu membonceng orang." },
      "bike|exception": { "en": "You can't ride it **unless** you have a licence.", "note": "unless = except if", "id": "Kamu tidak boleh mengendarainya kecuali kalau punya SIM." },
      "bike|condition": { "en": "You can borrow it **provided** you fill up the tank.", "note": "provided = on condition that", "id": "Boleh pinjam asalkan bensinnya diisi penuh." }
    }
  },
  "mistakes": [
    { "wrong": "I won't go out unless it will stop raining.", "right": "I won't go out unless it **stops** raining.", "why": "No **will** after unless. Use the present.", "why_id": "Setelah *unless* pakai present, bukan *will*." },
    { "wrong": "Unless you don't hurry, you'll miss the bus.", "right": "**Unless** you hurry, you'll miss the bus. / **If** you **don't** hurry, ...", "why": "**unless** already means *if not*. No extra *not*.", "why_id": "*unless* sudah berarti *kalau tidak*. Jangan tambah *don't*." },
    { "wrong": "Providing the weather will be good, we'll go.", "right": "Providing the weather **is** good, we'll go.", "why": "Present after providing / provided.", "why_id": "Present setelah *providing*." },
    { "wrong": "You can come unless you are quiet.", "right": "You can come **as long as** you are quiet.", "why": "Being quiet is the **condition** to keep → **as long as**. *unless* would mean *except if you are quiet*.", "why_id": "Diam adalah **syarat** → *as long as*. *unless* malah berarti *kecuali kalau kamu diam*." }
  ],
  "vocab": [
    { "word": "unless", "meaning": "kecuali kalau", "example": "I'll walk unless it rains." },
    { "word": "as long as", "meaning": "asalkan, selama", "example": "You can stay as long as you help." },
    { "word": "so long as", "meaning": "asalkan", "example": "So long as you're happy, I'm happy." },
    { "word": "provided (that)", "meaning": "dengan syarat", "example": "You can go provided that you call me." },
    { "word": "providing (that)", "meaning": "dengan syarat", "example": "Providing it's sunny, we'll go." },
    { "word": "except if", "meaning": "kecuali jika", "example": "Unless = except if." },
    { "word": "on condition that", "meaning": "dengan syarat bahwa", "example": "He agreed on condition that we paid first." },
    { "word": "member", "meaning": "anggota", "example": "Only members can use the pool." }
  ],
  "listening": [
    { "task": "type", "say": "You can't go in unless you have a ticket." },
    { "task": "type", "say": "You can stay as long as you keep quiet." },
    { "task": "mcq", "say": "You can use my phone as long as you don't call abroad.", "q": "What is the condition?", "options": ["Don't call abroad.", "Call abroad.", "Don't use the phone."], "answer": 0, "explain": "*as long as* + the condition you must keep." },
    { "task": "mcq", "say": "I'll come to the party unless I have to work.", "q": "When won't the speaker come?", "options": ["If they have to work", "If they don't have to work", "Never"], "answer": 0, "explain": "*unless* = except if they have to work." }
  ],
  "practice": [
    { "type": "mcq", "q": "You can't go in ___ you are a member.", "options": ["unless", "if", "as long as"], "answer": 0, "explain": "The only exception → **unless** (= except if).", "explain_id": "Satu-satunya pengecualian → *unless*." },
    { "type": "mcq", "q": "You can borrow my laptop ___ you're careful with it.", "options": ["as long as", "unless", "in case"], "answer": 0, "explain": "A condition you must keep → **as long as**.", "explain_id": "Syarat → *as long as*." },
    { "type": "gap", "q": "I'll see you tomorrow ___ I have to work late. (= except if)", "answer": ["unless"], "explain": "except if → **unless**.", "explain_id": "*kecuali kalau* → *unless*." },
    { "type": "gap", "q": "We'll be late ___ we leave now. (= if we don't leave now)", "answer": ["unless"], "explain": "**unless** = if ... not.", "explain_id": "*unless* = kalau tidak." },
    { "type": "gap", "q": "*If you don't hurry, you'll miss the bus.* → ___ you hurry, you'll miss the bus.", "answer": ["unless"], "explain": "if ... not → **unless**.", "explain_id": "*if ... not* → *unless*." },
    { "type": "gap", "q": "I'm not going out unless it ___ (stop) raining.", "answer": ["stops"], "explain": "Present after unless, **not will**.", "explain_id": "Present, bukan *will*." },
    { "type": "gap", "q": "Providing the weather ___ (be) good, we'll have a picnic tomorrow.", "answer": ["is"], "explain": "Present after providing.", "explain_id": "Present setelah *providing*." },
    { "type": "gap", "q": "Travelling by car is easy, ___ that you have somewhere to park.", "answer": ["provided", "providing", "assuming"], "explain": "**provided / providing (that)** = on condition that.", "explain_id": "*provided that* = dengan syarat." },
    { "type": "order", "words": ["you", "can", "stay", "as", "long", "as", "you", "keep", "quiet"], "answer": ["You can stay as long as you keep quiet."], "explain": "permission + **as long as** + condition.", "explain_id": "Izin + *as long as* + syarat." },
    { "type": "order", "words": ["don't", "call", "me", "unless", "it's", "urgent"], "answer": ["Don't call me unless it's urgent."], "explain": "**unless** = except if.", "explain_id": "Jangan telepon kecuali kalau penting." },
    { "type": "fix", "q": "I won't go unless it will stop raining.", "answer": ["I won't go unless it stops raining."], "explain": "No **will** after unless.", "explain_id": "Tanpa *will*." },
    { "type": "fix", "q": "You can use my car as long as you will drive carefully.", "answer": ["You can use my car as long as you drive carefully."], "explain": "Present after as long as.", "explain_id": "Present setelah *as long as*." },
    { "type": "fix", "q": "Unless you don't study, you'll fail.", "answer": ["Unless you study, you'll fail.", "If you don't study, you'll fail.", "Unless you study, you will fail.", "If you do not study, you will fail."], "explain": "**unless** = if ... not. No extra *not*.", "explain_id": "*unless* sudah mengandung *tidak*." },
    { "type": "mcq", "q": "'Should I tell Bayu what happened?' 'Not ___ he asks you.'", "options": ["unless", "as long as", "in case"], "answer": 0, "explain": "**Not unless** = only if he asks.", "explain_id": "*Not unless* = jangan, kecuali dia bertanya." }
  ],
  "test": [
    { "type": "mcq", "q": "___ you have a car, it's hard to get to the beach.", "options": ["Unless", "As long as", "In case"], "answer": 0, "explain": "except if you have a car → **unless**.", "explain_id": "Kecuali kalau punya mobil → *unless*." },
    { "type": "mcq", "q": "I don't mind which hotel we choose, ___ it's clean.", "options": ["provided", "unless", "although"], "answer": 0, "explain": "A condition → **provided**.", "explain_id": "Syarat → *provided*." },
    { "type": "gap", "q": "He wouldn't complain ___ the food was really bad.", "answer": ["unless"], "explain": "except if → **unless**.", "explain_id": "Kecuali kalau → *unless*." },
    { "type": "gap", "q": "You can borrow it ___ long as you give it back tomorrow.", "answer": ["as", "so"], "explain": "**as long as / so long as**.", "explain_id": "*as long as* atau *so long as*." },
    { "type": "gap", "q": "We'll go swimming providing the water ___ (be) warm.", "answer": ["is"], "explain": "Present after providing.", "explain_id": "Present setelah *providing*." },
    { "type": "order", "words": ["we'll", "go", "to", "the", "park", "unless", "it", "rains"], "answer": ["We'll go to the park unless it rains."], "explain": "**unless** + present.", "explain_id": "*unless* + present." },
    { "type": "fix", "q": "Providing the weather will be good, we'll go hiking.", "answer": ["Providing the weather is good, we'll go hiking.", "Providing the weather is good, we will go hiking."], "explain": "Present after providing.", "explain_id": "Present, bukan *will*." },
    { "type": "mcq", "q": "Choose the right link: *Take an umbrella ___ it rains.*", "options": ["in case", "unless", "although"], "answer": 0, "explain": "Precaution, act now → **in case** (unit 114).", "explain_id": "Jaga-jaga → *in case*." },
    { "type": "listen", "task": "type", "say": "I won't call you unless there's a problem.", "explain": "*unless* = except if." },
    { "type": "listen", "task": "mcq", "say": "You can leave early provided you finish your work.", "q": "What must the listener do?", "options": ["Finish the work", "Stay late", "Leave now"], "answer": 0, "explain": "*provided* = on condition that." }
  ],
  "summary": {
    "en": [
      "**unless** = except if / if ... not: You can't go in unless you're a member.",
      "Don't add another *not* after unless.",
      "**as long as / so long as / provided (that) / providing (that)** = on condition that.",
      "Future meaning: **present** after these words, never will.",
      "Compare: although = contrast · in case = precaution · unless = exception · as long as = condition."
    ],
    "id": [
      "*unless* = kecuali kalau (sudah mengandung *tidak*).",
      "*as long as / provided* = asalkan, dengan syarat.",
      "Tidak pakai *will* setelah kata-kata ini.",
      "*Not unless he asks* = jangan, kecuali dia bertanya.",
      "*although* (pertentangan), *in case* (jaga-jaga), *unless* (pengecualian), *as long as* (syarat)."
    ]
  }
});
