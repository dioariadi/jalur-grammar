registerUnit({
  "id": "u114",
  "hook": "Rina is going to Bogor. The sky looks fine, but she puts an umbrella in her bag **in case** it rains. She acts **now**, to be ready for something that **might** happen later. That is what *in case* means.",
  "hook_id": "Rina mau ke Bogor. Langitnya cerah, tapi ia memasukkan payung ke tas **in case** it rains (**untuk jaga-jaga kalau** hujan). Ia bertindak **sekarang** supaya siap untuk sesuatu yang **mungkin** terjadi nanti.",
  "explain": [
    {
      "heading": "in case = because it is possible",
      "en": "**in case something happens** = because it is **possible** that it will happen. You do something **now** to be ready. Use a **present** tense after in case for the future, **not will**. **just in case** = for a smaller possibility.",
      "form": "action now + **in case** + subject + present verb (not will)",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": 0, "label": "take an umbrella (now)" },
          { "kind": "point", "at": 2, "label": "it might rain (later?)" }
        ],
        "caption": "The action comes first, before you know what will happen.",
        "caption_id": "Tindakannya dilakukan duluan, sebelum tahu apa yang akan terjadi."
      },
      "examples": [
        { "en": "I'll save the file twice in case the laptop crashes.", "note": "not *in case it will crash*" },
        { "en": "Shall I send you the location in case you get lost?" },
        { "en": "I'll remind Bayu about the meeting in case he's forgotten." },
        { "en": "I don't think it'll rain, but I'll take an umbrella just in case." }
      ],
      "id": "**in case** = **untuk jaga-jaga kalau / siapa tahu**. Kamu bertindak **sekarang** karena sesuatu **mungkin** terjadi. Setelah *in case*, pakai bentuk **present** walaupun artinya masa depan: *in case it rains*, bukan *in case it will rain*. **just in case** = buat jaga-jaga saja (kemungkinannya kecil)."
    },
    {
      "heading": "in case is not the same as if",
      "en": "With **in case**, you do the action **now**, whether the thing happens or not. With **if**, you do the action **only if** the thing happens.",
      "visual": {
        "type": "compare",
        "left": { "title": "in case = do it now, to be ready", "items": ["We'll buy more food in case Tom comes.", "(We buy it now. Maybe he comes, maybe not.)", "Insure your bike in case it's stolen."] },
        "right": { "title": "if = do it only if it happens", "items": ["We'll buy more food if Tom comes.", "(If he doesn't come, we don't buy any.)", "Tell the police if your bike is stolen."] },
        "caption": "Ask: does the action happen BEFORE or AFTER we know?"
      },
      "examples": [
        { "en": "Here's my number, in case you need help.", "note": "I give it now" },
        { "en": "Call me if you need help.", "note": "you call only when you need help" },
        { "en": "Keep a spare key at your neighbour's in case you lose yours." }
      ],
      "id": "**in case** ≠ **if**. *in case* = lakukan **sekarang**, jaga-jaga (*We'll buy food in case Tom comes* = kita beli sekarang, siapa tahu Tom datang). *if* = lakukan **hanya kalau** terjadi (*We'll buy food if Tom comes* = kita beli kalau Tom datang saja). Bahasa Indonesia *kalau* bisa untuk dua-duanya, jadi hati-hati."
    },
    {
      "heading": "in case + past: why somebody did something",
      "en": "Use **in case + past** to explain **why somebody did something** in the past.",
      "form": "past action + **in case** + subject + past verb",
      "examples": [
        { "en": "I gave Maya my address in case she needed to send something." },
        { "en": "Dani charged his phone in case the power went off." },
        { "en": "We knocked again in case they hadn't heard us." }
      ],
      "id": "Untuk menjelaskan **mengapa** seseorang melakukan sesuatu di masa lalu, pakai **in case + past**: *Dani charged his phone in case the power went off* (Dani mengisi baterai ponselnya, jaga-jaga kalau listrik mati)."
    },
    {
      "heading": "in case of + noun (on signs)",
      "en": "**in case of** + noun = **if there is** .... It is common on notices and in instructions.",
      "form": "**In case of** + noun, + instruction",
      "examples": [
        { "en": "In case of fire, use the stairs, not the lift.", "note": "= if there is a fire" },
        { "en": "In case of emergency, call 112." },
        { "en": "In case of rain, the wedding will be held indoors." }
      ],
      "id": "**in case of** + kata benda = **jika terjadi** .... Sering dipakai di papan pengumuman: *In case of fire* = jika terjadi kebakaran. Setelah *in case of* harus **kata benda**, bukan kalimat."
    }
  ],
  "when": {
    "uses": [
      { "en": "You do something **now** to be **ready** for a possible problem.", "example": "Bring some cash in case the shop doesn't take cards.", "id": "Bertindak **sekarang** untuk jaga-jaga." },
      { "en": "The possibility is **small**, but you prepare anyway: **just in case**.", "example": "I'll take a jacket, just in case.", "id": "Kemungkinannya **kecil**, tapi tetap jaga-jaga → *just in case*." },
      { "en": "You explain **why** somebody did something in the past.", "example": "I left early in case there was a traffic jam.", "id": "Menjelaskan **alasan** tindakan di masa lalu." },
      { "en": "You write a **sign or instruction** for an emergency.", "example": "In case of an earthquake, stay away from windows.", "id": "Menulis **petunjuk / pengumuman** darurat → *in case of*." }
    ],
    "signals": ["in case", "just in case", "in case of", "spare", "back-up", "to be safe"],
    "pairs": [
      { "a": "I'll take an umbrella in case it rains.", "b": "I'll take a taxi if it rains.", "diff": "Left: I take the umbrella **anyway**, now. Right: I take a taxi **only if** it rains.", "diff_id": "Kiri: payung dibawa sekarang (jaga-jaga). Kanan: naik taksi hanya kalau hujan." },
      { "a": "in case I forget", "b": "in case I will forget", "diff": "Left is correct. **No will** after in case.", "diff_id": "Kiri benar. Tidak ada *will* setelah *in case*." },
      { "a": "In case of fire, leave the building.", "b": "In case there is a fire, leave the building.", "diff": "**in case of** + noun / **in case** + clause. Same meaning on a sign.", "diff_id": "*in case of* + kata benda, *in case* + kalimat." }
    ]
  },
  "sim": {
    "title": "Simulation: in case or if?",
    "intro": "Pick a situation. Then choose: do you act now to be ready, or only if it happens?",
    "controls": [
      { "name": "situation", "label": "Situation", "options": [ { "value": "rain", "label": "It might rain" }, { "value": "guest", "label": "Tom might come" }, { "value": "password", "label": "You might forget your password" } ] },
      { "name": "timing", "label": "When do you act?", "options": [ { "value": "now", "label": "Now, to be ready" }, { "value": "only", "label": "Only if it happens" } ] }
    ],
    "results": {
      "rain|now": { "en": "I'll take an umbrella **in case** it rains.", "note": "act now → in case", "id": "Aku bawa payung, jaga-jaga kalau hujan." },
      "rain|only": { "en": "I'll take a taxi **if** it rains.", "note": "only if it happens → if", "id": "Aku naik taksi kalau hujan." },
      "guest|now": { "en": "We'll buy more food **in case** Tom comes.", "note": "buy it now, whether he comes or not", "id": "Kita beli makanan lagi, siapa tahu Tom datang." },
      "guest|only": { "en": "We'll buy more food **if** Tom comes.", "note": "buy it only if he comes", "id": "Kita beli makanan lagi kalau Tom datang." },
      "password|now": { "en": "I'll write down my password **in case** I forget it.", "note": "act now → in case (no will)", "id": "Aku catat kata sandiku, jaga-jaga kalau lupa." },
      "password|only": { "en": "I'll reset my password **if** I forget it.", "note": "only if it happens → if", "id": "Aku akan atur ulang kata sandi kalau lupa." }
    }
  },
  "mistakes": [
    { "wrong": "I'll write it down in case I will forget it.", "right": "I'll write it down in case I **forget** it.", "why": "No **will** after in case. Use the present.", "why_id": "Setelah *in case* pakai present, bukan *will*." },
    { "wrong": "Call me in case you need help. (meaning: only when you need it)", "right": "Call me **if** you need help.", "why": "The action happens **only if** the need comes → **if**.", "why_id": "Tindakannya hanya terjadi kalau dibutuhkan → *if*." },
    { "wrong": "In case of it rains, we'll stay inside.", "right": "**If** it rains, we'll stay inside. / **In case of rain**, ...", "why": "**in case of** + noun only. Before a clause, use if.", "why_id": "*in case of* hanya + kata benda." },
    { "wrong": "I took a jacket in case it is cold.", "right": "I took a jacket in case it **was** cold.", "why": "For a past action, use **in case + past**.", "why_id": "Tindakan masa lalu → *in case* + past." }
  ],
  "vocab": [
    { "word": "in case", "meaning": "untuk jaga-jaga kalau, siapa tahu", "example": "Take some water in case you get thirsty." },
    { "word": "just in case", "meaning": "buat jaga-jaga saja", "example": "I'll bring a charger, just in case." },
    { "word": "in case of", "meaning": "jika terjadi", "example": "In case of fire, use the stairs." },
    { "word": "emergency", "meaning": "keadaan darurat", "example": "In case of emergency, call this number." },
    { "word": "write down", "meaning": "mencatat", "example": "Write down the address in case you forget it." },
    { "word": "insure", "meaning": "mengasuransikan", "example": "Insure your car in case it's damaged." },
    { "word": "spare", "meaning": "cadangan", "example": "Keep a spare tyre in case you get a flat." },
    { "word": "remind", "meaning": "mengingatkan", "example": "I'll remind her in case she's forgotten." }
  ],
  "listening": [
    { "task": "type", "say": "Bring an umbrella just in case." },
    { "task": "type", "say": "In case of emergency, call this number." },
    { "task": "mcq", "say": "I'll cook extra rice in case your friends come.", "q": "When will the speaker cook extra rice?", "options": ["Only if the friends come", "Now, whether they come or not", "Tomorrow"], "answer": 1, "explain": "*in case* = do it now, to be ready." },
    { "task": "mcq", "say": "I'll cook extra rice if your friends come.", "q": "When will the speaker cook extra rice?", "options": ["Only if the friends come", "Now, whether they come or not", "Never"], "answer": 0, "explain": "*if* = only if they come." }
  ],
  "practice": [
    { "type": "mcq", "q": "Take a jacket with you now ___ it gets cold later.", "options": ["in case", "unless", "although"], "answer": 0, "explain": "Act now to be ready → **in case**.", "explain_id": "Jaga-jaga → *in case*." },
    { "type": "mcq", "q": "I'll write down your number in case I ___ it.", "options": ["forget", "will forget", "forgot"], "answer": 0, "explain": "Present after in case, **no will**.", "explain_id": "Present setelah *in case*." },
    { "type": "gap", "q": "I don't think it will rain, but I'll take an umbrella just ___.", "answer": ["in case"], "explain": "**just in case** = for a small possibility.", "explain_id": "*just in case* = buat jaga-jaga." },
    { "type": "gap", "q": "I gave Rina my address in case she ___ (need) to send something.", "answer": ["needed", "needs"], "explain": "Past action → **in case + past**.", "explain_id": "Masa lalu → *in case* + past." },
    { "type": "gap", "q": "___ case of fire, use the stairs.", "answer": ["in"], "explain": "**In case of** + noun.", "explain_id": "*In case of* + kata benda." },
    { "type": "mcq", "q": "*We'll buy more food in case Bayu comes.* When do they buy the food?", "options": ["Now, before they know", "Only after Bayu comes", "Never"], "answer": 0, "explain": "**in case** = act now.", "explain_id": "*in case* = sekarang, jaga-jaga." },
    { "type": "mcq", "q": "*We'll buy more food if Bayu comes.* When do they buy the food?", "options": ["Now, before they know", "Only if Bayu comes", "Never"], "answer": 1, "explain": "**if** = only if it happens.", "explain_id": "*if* = hanya kalau terjadi." },
    { "type": "gap", "q": "You can call me on this number ___ you have a problem. (in case / if)", "answer": ["if"], "explain": "You call **only if** there is a problem → **if**.", "explain_id": "Menelepon hanya kalau ada masalah → *if*." },
    { "type": "gap", "q": "Here's my number, ___ you have a problem tonight. (in case / if)", "answer": ["in case"], "explain": "I give it **now**, to be ready → **in case**.", "explain_id": "Diberikan sekarang, jaga-jaga → *in case*." },
    { "type": "order", "words": ["I", "took", "some", "cash", "in", "case", "the", "machine", "was", "broken"], "answer": ["I took some cash in case the machine was broken."], "explain": "past action + **in case** + past.", "explain_id": "Masa lalu + *in case* + past." },
    { "type": "order", "words": ["he", "charged", "his", "phone", "in", "case", "the", "power", "went", "off"], "answer": ["He charged his phone in case the power went off."], "explain": "**in case** + past for a past reason.", "explain_id": "Alasan di masa lalu." },
    { "type": "fix", "q": "Take your charger in case your battery will die.", "answer": ["Take your charger in case your battery dies."], "explain": "No **will** after in case.", "explain_id": "Tanpa *will*." },
    { "type": "fix", "q": "In case of you need help, call me.", "answer": ["If you need help, call me.", "In case you need help, call me."], "explain": "**in case of** needs a noun. Before a clause use **if** (or in case).", "explain_id": "*in case of* + kata benda saja." }
  ],
  "test": [
    { "type": "mcq", "q": "You should insure your motorbike ___ it is stolen.", "options": ["in case", "if", "unless"], "answer": 0, "explain": "You insure it **now**, to be ready → **in case**.", "explain_id": "Diasuransikan sekarang → *in case*." },
    { "type": "mcq", "q": "You should tell the police ___ your motorbike is stolen.", "options": ["if", "in case", "unless"], "answer": 0, "explain": "You tell them **only if** it happens → **if**.", "explain_id": "Lapor hanya kalau dicuri → *if*." },
    { "type": "gap", "q": "I'll remind him about the meeting in case he ___ (forget).", "answer": ["forgets", "has forgotten", "'s forgotten"], "explain": "Present (or present perfect), **not will**.", "explain_id": "Present, bukan *will*." },
    { "type": "gap", "q": "We rang the bell again in case they ___ (not / hear) it the first time.", "answer": ["hadn't heard", "had not heard", "didn't hear", "did not hear"], "explain": "Past action → **in case + past**.", "explain_id": "Masa lalu → *in case* + past." },
    { "type": "gap", "q": "In ___ of emergency, break the glass.", "answer": ["case"], "explain": "**In case of** + noun.", "explain_id": "*In case of* + kata benda." },
    { "type": "order", "words": ["I'll", "take", "a", "map", "in", "case", "we", "get", "lost"], "answer": ["I'll take a map in case we get lost."], "explain": "**in case** + present.", "explain_id": "*in case* + present." },
    { "type": "fix", "q": "I'll take some snacks in case I will get hungry.", "answer": ["I'll take some snacks in case I get hungry."], "explain": "No **will** after in case.", "explain_id": "Tanpa *will*." },
    { "type": "fix", "q": "In case of it rains, the event will move indoors.", "answer": ["If it rains, the event will move indoors.", "In case of rain, the event will move indoors."], "explain": "**in case of** + noun (rain). Or **if** + clause.", "explain_id": "*in case of rain*, atau *if it rains*." },
    { "type": "listen", "task": "type", "say": "I saved a copy in case the file got lost.", "explain": "*in case* + past." },
    { "type": "listen", "task": "mcq", "say": "I'll leave early in case the roads are busy.", "q": "Why will the speaker leave early?", "options": ["Because the roads are busy now", "Because the roads might be busy", "Because the roads are empty"], "answer": 1, "explain": "*in case* = because it is possible." }
  ],
  "summary": {
    "en": [
      "**in case** + present = because it might happen. Act **now** to be ready. No will.",
      "**just in case** = for a small possibility.",
      "**in case** ≠ **if**: in case = do it now anyway; if = do it only if it happens.",
      "**in case + past** = why somebody did something.",
      "**in case of** + noun = if there is (signs): In case of fire, ..."
    ],
    "id": [
      "*in case* = jaga-jaga kalau / siapa tahu.",
      "Setelah *in case* tidak pakai *will*.",
      "*in case* = lakukan sekarang. *if* = lakukan hanya kalau terjadi.",
      "Masa lalu: *I took cash in case the ATM was broken*.",
      "*In case of fire* = jika terjadi kebakaran."
    ]
  }
});
