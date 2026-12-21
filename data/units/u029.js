registerUnit({
  "id": "u029",
  "hook": "Your colleague asks: *Where's Pak Budi?* You have no idea, but you want to help: *He **might be** at lunch. He **may be** in the meeting room.* You are guessing. You are not sure.",
  "hook_id": "Rekanmu bertanya: *Pak Budi di mana?* Kamu tidak tahu pasti, tapi kamu menebak: *He might be at lunch* (mungkin dia sedang makan siang). Kamu tidak yakin.",
  "explain": [
    {
      "heading": "may / might = perhaps (now)",
      "en": "Use **may** or **might** to say that something is **possible**, but you are not sure. For this meaning, may and might are almost the same. The negative is **may not** / **might not**.",
      "form": "may / might (not) + **be** / **be -ing** / **verb** (might be true, may be working, might know)",
      "visual": {
        "type": "table",
        "headers": ["", "Positive", "Negative"],
        "rows": [
          ["be", "It may be true.", "It may not be true."],
          ["be -ing", "She might be sleeping.", "She might not be sleeping."],
          ["verb", "Ask Tono. He might know.", "He might not know."]
        ],
        "caption": "may and might never change: no -s, no to, no -ed."
      },
      "examples": [
        { "en": "Ask Dewi. She might know the password.", "note": "= perhaps she knows" },
        { "en": "Don't call him now. He may be driving.", "note": "may be + -ing = perhaps he is driving now" },
        { "en": "That story might not be true.", "note": "= perhaps it isn't true" }
      ],
      "id": "**may / might** = **mungkin**. Kamu menebak, tapi tidak yakin. Untuk arti ini may dan might hampir sama. Negatifnya **may not / might not** (mungkin tidak). Setelah may/might langsung kata kerja dasar: *She might know*, bukan *She might knows*."
    },
    {
      "heading": "may be (two words) vs maybe (one word)",
      "en": "**may be** is a modal + verb. It needs a subject: *It may be true.* **maybe** is one word. It means 'perhaps' and usually goes at the start of the sentence.",
      "visual": {
        "type": "compare",
        "left": { "title": "may be (verb)", "items": ["He may be late.", "This may be the wrong bus."] },
        "right": { "title": "maybe (= perhaps)", "items": ["Maybe he's late.", "'Is it true?' 'Maybe.'"] },
        "caption": "Same meaning, different grammar."
      },
      "examples": [
        { "en": "The office may be closed today.", "note": "subject + may be" },
        { "en": "Maybe the office is closed today.", "note": "Maybe + normal sentence" }
      ],
      "id": "**may be** (dua kata) = modal + kata kerja: *It may be true.* **maybe** (satu kata) = 'mungkin/barangkali', biasanya di awal kalimat dan diikuti kalimat biasa: *Maybe it's true.* Orang Indonesia sering menulis *Maybe it true*. Jangan lupa kata kerjanya: Maybe it **is** true."
    },
    {
      "heading": "About the past: may have / might have + past participle",
      "en": "To guess about the past, use **may have** or **might have** + past participle (the third form). The negative is **may not have** / **might not have**.",
      "form": "may / might (not) + **have** + **been** / **been -ing** / past participle",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": -1.5, "label": "what happened? (you don't know)" },
          { "kind": "point", "at": 0, "label": "you guess now" }
        ],
        "caption": "You talk now about a past event, but you are not sure what happened.",
        "caption_id": "Kamu bicara sekarang tentang kejadian lampau, tapi tidak yakin apa yang terjadi."
      },
      "examples": [
        { "en": "Why didn't Rudi answer? He may have been asleep.", "note": "= perhaps he was asleep" },
        { "en": "I can't find my ticket. I might have thrown it away.", "note": "= perhaps I threw it away" },
        { "en": "Lia wasn't at the party. She might not have known about it.", "note": "= perhaps she didn't know" },
        { "en": "He was very quiet yesterday. He may not have been feeling well." }
      ],
      "id": "Untuk menebak kejadian **masa lalu**: **may/might have + V3**. *Mungkin dia tadi ketiduran* = **He may have been asleep.** *Mungkin dia tidak tahu* (dulu) = **She might not have known.** Bahasa Indonesia cukup memakai 'mungkin' + 'tadi/kemarin', tapi bahasa Inggris harus memakai **have + V3**."
    },
    {
      "heading": "could = possible, but couldn't = impossible",
      "en": "**could** can mean the same as may / might: *It could be true.* But the negative **couldn't** is different. **couldn't have** means 'it's impossible'. **might not have** means 'perhaps not, I'm not sure'.",
      "visual": {
        "type": "table",
        "headers": ["Sentence", "Meaning"],
        "rows": [
          ["It could be true. / It could have been a mistake.", "possible (= may / might)"],
          ["She might not have got my message.", "perhaps she didn't, perhaps she did"],
          ["She couldn't have got my message.", "impossible: I'm sure she didn't"]
        ]
      },
      "examples": [
        { "en": "It's a strange idea, but it could work.", "note": "could = might" },
        { "en": "You could have left your bag in the taxi.", "note": "= it's possible that you left it there" },
        { "en": "Rini couldn't have read my email. Her laptop was broken all week.", "note": "impossible" },
        { "en": "Rini hasn't replied. She might not have read my email yet.", "note": "only a guess" }
      ],
      "id": "**could** bisa berarti 'mungkin', sama seperti may/might. Tapi **couldn't have** berbeda: artinya **tidak mungkin** (yakin tidak terjadi). Bandingkan: *She might not have read it* = mungkin dia belum baca (tidak yakin). *She couldn't have read it* = tidak mungkin dia sudah baca (yakin)."
    }
  ],
  "when": {
    "uses": [
      { "en": "You **guess** about the present and you are not sure.", "example": "Pak Joko may be in the canteen.", "id": "Menebak keadaan **sekarang** tanpa kepastian: **may / might**." },
      { "en": "You guess that something is **not** true, but you are not sure.", "example": "The shop might not be open yet.", "id": "Menebak sesuatu **tidak** benar, tapi belum yakin: **may not / might not**." },
      { "en": "You guess about the **past**: what happened? why?", "example": "She might have missed the train.", "id": "Menebak kejadian **lampau**: **may / might have + V3**." },
      { "en": "You say a past event was **impossible** (you are sure).", "example": "He couldn't have stolen it. He was with me all day.", "id": "Yakin sesuatu **tidak mungkin** terjadi di masa lalu: **couldn't have + V3**." }
    ],
    "signals": ["perhaps", "I'm not sure", "I wonder why …", "I don't know", "I suppose", "probably not"],
    "pairs": [
      { "a": "She might be at home.", "b": "She must be at home.", "diff": "Left: **possible**, I'm not sure. Right: **almost certain** (unit 28).", "diff_id": "Kiri: mungkin. Kanan: pasti (ada bukti)." },
      { "a": "He might not have seen it.", "b": "He couldn't have seen it.", "diff": "Left: **perhaps** he didn't. Right: it was **impossible**.", "diff_id": "Kiri: mungkin dia tidak lihat. Kanan: tidak mungkin dia lihat." },
      { "a": "It may be true.", "b": "Maybe it's true.", "diff": "Same meaning. Left: **may be** = modal + verb. Right: **maybe** = 'perhaps', then a normal sentence.", "diff_id": "Artinya sama. Kiri: may be (kata kerja). Kanan: maybe (kata keterangan) + kalimat lengkap." },
      { "a": "She may be ill.", "b": "She may have been ill.", "diff": "Left: a guess about **now**. Right: a guess about the **past**.", "diff_id": "Kiri: menebak sekarang. Kanan: menebak masa lalu." }
    ]
  },
  "sim": {
    "title": "Simulation: is Sari ill?",
    "intro": "Sari isn't in class. Choose how sure you are, and whether you talk about today or yesterday.",
    "controls": [
      { "name": "sure", "label": "How sure are you?", "options": [ { "value": "maybe", "label": "Maybe yes" }, { "value": "maybenot", "label": "Maybe not" }, { "value": "no", "label": "Impossible" } ] },
      { "name": "time", "label": "When?", "options": [ { "value": "now", "label": "Today (now)" }, { "value": "past", "label": "Yesterday (past)" } ] }
    ],
    "results": {
      "maybe|now": { "en": "She **may be** ill. She had a cough last week.", "note": "Possible now → may / might + be", "id": "Mungkin dia sakit. Minggu lalu dia batuk." },
      "maybenot|now": { "en": "She **might not be** ill. Maybe she's just late.", "note": "Perhaps not → might not + be", "id": "Mungkin dia tidak sakit. Barangkali cuma terlambat." },
      "no|now": { "en": "She **can't be** ill. I saw her at the gym an hour ago.", "note": "Impossible now → can't (unit 28)", "id": "Tidak mungkin dia sakit. Satu jam lalu aku lihat dia di gym." },
      "maybe|past": { "en": "She **might have been** ill yesterday.", "note": "Possible in the past → might / may have + V3", "id": "Mungkin kemarin dia sakit." },
      "maybenot|past": { "en": "She **might not have been** ill. She may have forgotten about the class.", "note": "Perhaps not, in the past → might not have + V3", "id": "Mungkin kemarin dia tidak sakit. Mungkin dia lupa ada kelas." },
      "no|past": { "en": "She **couldn't have been** ill. She posted beach photos all day.", "note": "Impossible in the past → couldn't have / can't have + V3", "id": "Tidak mungkin kemarin dia sakit. Seharian dia unggah foto di pantai." }
    }
  },
  "mistakes": [
    { "wrong": "She may has gone home.", "right": "She may **have** gone home.", "why": "After may / might, always use the base form: **have**, never *has*.", "why_id": "Setelah may/might selalu bentuk dasar: **have**, bukan *has*." },
    { "wrong": "Maybe it true.", "right": "Maybe it **is** true. / It **may be** true.", "why": "*Maybe* is not a verb. The sentence still needs a verb.", "why_id": "*Maybe* bukan kata kerja. Kalimatnya tetap butuh kata kerja: Maybe it **is** true." },
    { "wrong": "He might knows the answer.", "right": "He might **know** the answer.", "why": "No -s after a modal verb.", "why_id": "Setelah might tidak ada -s." },
    { "wrong": "I'm not sure, but she couldn't have got my message.", "right": "I'm not sure, but she **might not have** got my message.", "why": "*couldn't have* = impossible (you are sure). For a guess, use **might not have**.", "why_id": "*couldn't have* berarti tidak mungkin (yakin). Kalau hanya menebak, pakai **might not have**." },
    { "wrong": "He might missed the bus.", "right": "He might **have missed** the bus.", "why": "Past guess = might + **have** + past participle.", "why_id": "Tebakan masa lalu: might + **have** + V3." }
  ],
  "vocab": [
    { "word": "perhaps", "meaning": "mungkin, barangkali", "example": "Perhaps he's still at work." },
    { "word": "possible", "meaning": "mungkin (bisa terjadi)", "example": "It's possible that she forgot." },
    { "word": "wonder", "meaning": "bertanya-tanya", "example": "I wonder why he left early." },
    { "word": "suppose", "meaning": "kira, duga", "example": "I suppose he missed the train." },
    { "word": "guess", "meaning": "menebak", "example": "I don't know. I'm just guessing." },
    { "word": "reply", "meaning": "membalas", "example": "She hasn't replied to my message." },
    { "word": "on purpose", "meaning": "dengan sengaja", "example": "He might have done it on purpose." },
    { "word": "be in a bad mood", "meaning": "sedang bad mood, suasana hati jelek", "example": "He was in a bad mood yesterday." }
  ],
  "listening": [
    { "task": "type", "say": "She might be at the gym." },
    { "task": "type", "say": "He may have missed the bus." },
    { "task": "mcq", "say": "They might not have heard the news.", "q": "What does the speaker mean?", "options": ["They didn't hear the news. I'm sure.", "Perhaps they didn't hear the news.", "They must hear the news."], "answer": 1, "explain": "*might not have heard* = perhaps they didn't hear." },
    { "task": "mcq", "say": "He couldn't have done it. He was in Bali.", "q": "What does the speaker think?", "options": ["Perhaps he did it.", "It's impossible that he did it.", "He was able to do it."], "answer": 1, "explain": "*couldn't have done* = impossible." },
    { "task": "type", "say": "Maybe the shop is closed today." }
  ],
  "practice": [
    { "type": "mcq", "q": "'Where's my phone?' 'I don't know. It ___ in the car.'", "options": ["might be", "must be", "might"], "answer": 0, "explain": "You don't know → a guess → **might be**.", "explain_id": "Tidak tahu → menebak → might be." },
    { "type": "mcq", "q": "'Is the new café open?' '___. I haven't been there.'", "options": ["May be", "Maybe", "Might"], "answer": 1, "explain": "A one-word answer meaning 'perhaps' → **Maybe**.", "explain_id": "Jawaban satu kata 'mungkin' → Maybe." },
    { "type": "gap", "q": "Don't call Wati now. She ___ (might / sleep).", "answer": ["might be sleeping", "She might be sleeping", "may be sleeping", "She may be sleeping"], "explain": "A guess about something in progress now → **might be + -ing**.", "explain_id": "Menebak kegiatan yang sedang berlangsung → might be + -ing." },
    { "type": "gap", "q": "I'm not sure this answer is right. It ___ (may / not / be) correct.", "answer": ["may not be", "It may not be", "might not be", "mightn't be", "It might not be"], "explain": "Negative guess → **may not be**.", "explain_id": "Tebakan negatif → may not be." },
    { "type": "gap", "q": "Why is Andi late? He ___ (might / miss) the bus.", "answer": ["might have missed", "might've missed", "He might have missed", "He might've missed", "may have missed", "could have missed", "He may have missed", "He could have missed"], "explain": "Guess about the past → **might have missed**.", "explain_id": "Menebak kejadian tadi → might have + V3." },
    { "type": "gap", "q": "Lina didn't come to the meeting. She ___ (may / not / know) about it.", "answer": ["may not have known", "She may not have known", "might not have known", "mightn't have known", "She might not have known"], "explain": "Past negative guess → **may not have known**.", "explain_id": "Mungkin dulu dia tidak tahu → may not have known." },
    { "type": "mcq", "q": "I'm sure he didn't write this. His English isn't that good. He ___ it.", "options": ["might not have written", "couldn't have written", "may have written"], "answer": 1, "explain": "You are **sure** → impossible → **couldn't have written**.", "explain_id": "Kamu yakin → tidak mungkin → couldn't have written." },
    { "type": "mcq", "q": "Rina hasn't replied yet. I'm not sure why. She ___ my message.", "options": ["couldn't have seen", "might not have seen", "can't see"], "answer": 1, "explain": "You don't know → only a guess → **might not have seen**.", "explain_id": "Tidak tahu alasannya → hanya menebak → might not have seen." },
    { "type": "order", "words": ["have", "may", "she", "been", "busy"], "answer": ["She may have been busy.", "May she have been busy?"], "explain": "may + have + been.", "explain_id": "Pola: may + have + been." },
    { "type": "order", "words": ["could", "a", "it", "have", "been", "mistake"], "answer": ["It could have been a mistake.", "Could it have been a mistake?"], "explain": "could have been = it's possible that it was.", "explain_id": "could have been = mungkin saja (dulu)." },
    { "type": "fix", "q": "He may has left already.", "answer": ["He may have left already."], "explain": "may + **have** (never *has*).", "explain_id": "Setelah may selalu have." },
    { "type": "fix", "q": "Maybe she know the answer.", "answer": ["Maybe she knows the answer.", "She may know the answer.", "She might know the answer."], "explain": "After *maybe* use a normal sentence: she **knows**. Or use *may know*.", "explain_id": "Setelah *maybe* pakai kalimat biasa: she knows. Atau pakai *may know*." }
  ],
  "test": [
    { "type": "mcq", "q": "I'm not sure where Tono is. He ___ in the library.", "options": ["may be", "maybe", "must", "can't"], "answer": 0, "explain": "Not sure + subject before the gap → **may be**." },
    { "type": "mcq", "q": "'Why was the road closed?' 'There ___ an accident.'", "options": ["might be", "might have been", "might has been", "might been"], "answer": 1, "explain": "Past guess → **might have been**." },
    { "type": "mcq", "q": "She ___ the money. She was in hospital that week. It's impossible.", "options": ["might not have taken", "couldn't have taken", "may have taken", "might take"], "answer": 1, "explain": "Impossible → **couldn't have taken**." },
    { "type": "gap", "q": "Take a jacket. It ___ (might / be) cold in the mountains.", "answer": ["might be", "It might be", "may be", "could be", "It may be", "It could be"], "explain": "Possibility → **might be**." },
    { "type": "gap", "q": "I can't find my glasses. I ___ (may / leave) them at work.", "answer": ["may have left", "may've left", "I may have left", "I may've left", "might have left", "could have left", "I might have left", "I could have left"], "explain": "Past guess → **may have left**." },
    { "type": "gap", "q": "He looks worried. He ___ (might / not / sleep) well last night.", "answer": ["might not have slept", "mightn't have slept", "He might not have slept", "may not have slept", "He may not have slept"], "explain": "Past negative guess → **might not have slept**." },
    { "type": "order", "words": ["might", "be", "working", "they", "late"], "answer": ["They might be working late.", "Might they be working late?"], "explain": "might + be + -ing." },
    { "type": "fix", "q": "Maybe he forget his wallet.", "answer": ["Maybe he forgot his wallet.", "He may have forgotten his wallet.", "He might have forgotten his wallet."], "explain": "After *maybe*, use a normal past verb (forgot). Or use **may / might have forgotten**." },
    { "type": "listen", "task": "type", "say": "It could have been a mistake.", "explain": "*could have been* = it's possible that it was." },
    { "type": "mcq", "q": "Which sentence means 'perhaps it isn't true'?", "options": ["It can't be true.", "It might not be true.", "It must be true.", "It couldn't be true."], "answer": 1, "explain": "**might not** = perhaps not. *can't / couldn't* = impossible." }
  ],
  "summary": {
    "en": [
      "**may / might** + verb = perhaps (now or soon): He might be busy. She may know.",
      "Negative: **may not / might not** = perhaps not.",
      "Past guess: **may / might (not) have + past participle**: She might have missed the bus.",
      "**could** = possible (like might). But **couldn't have** = impossible.",
      "**may be** (modal + verb) ≠ **maybe** (= perhaps): It may be true. / Maybe it's true."
    ],
    "id": [
      "**may / might** = mungkin (tidak yakin).",
      "**may not / might not** = mungkin tidak.",
      "Tebakan masa lalu: **may/might have + V3**.",
      "**couldn't have** = tidak mungkin (yakin), beda dengan **might not have** (mungkin tidak).",
      "*may be* (dua kata, kata kerja) beda dengan *maybe* (satu kata, 'barangkali')."
    ]
  }
});
