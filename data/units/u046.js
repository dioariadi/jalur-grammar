registerUnit({
  "id": "u046",
  "hook": "Your friend says: *Nice hair! Did you cut it yourself?* You answer: *No, I **had it cut** at the barbershop.* You didn't cut it. You paid somebody to do it. English shows this with **have + object + past participle**.",
  "hook_id": "Temanmu bilang: *Rambutmu bagus! Potong sendiri?* Kamu jawab: *No, I had it cut* (bukan, aku potong di barbershop). Kamu tidak memotongnya sendiri, tapi menyuruh/membayar orang lain. Bahasa Indonesia cukup bilang *aku potong rambut*, tapi bahasa Inggris membedakan *I cut my hair* (potong sendiri) dan *I had my hair cut* (dipotongkan orang).",
  "explain": [
    {
      "heading": "have something done = someone does it for you",
      "en": "If you **have something done**, you **arrange** for another person to do it. You don't do the work yourself. We use it for services: repairs, haircuts, cleaning, deliveries, check-ups.",
      "form": "**have** + object + **past participle**",
      "visual": {
        "type": "compare",
        "left": { "title": "I do it myself", "items": ["Bayu **repaired** his motorbike.", "I **cleaned** the carpet.", "Rina **painted** her room."] },
        "right": { "title": "Someone else does it for me", "items": ["Bayu **had** his motorbike **repaired**.", "I **had** the carpet **cleaned**.", "Rina **had** her room **painted**."] },
        "caption": "Right: the subject arranged the work; a mechanic, cleaner or painter did it."
      },
      "examples": [
        { "en": "I had my eyes tested last week.", "note": "an optician tested them" },
        { "en": "We're having solar panels put on the roof.", "note": "a company is doing it" },
        { "en": "Did you make that dress? — No, I had it made by a tailor." }
      ],
      "id": "**have + objek + bentuk ketiga** artinya kamu **menyuruh atau membayar** orang lain melakukan sesuatu untukmu. Contoh: *I had my motorbike repaired* = motorku diperbaiki (di bengkel). Bandingkan *I repaired my motorbike* = aku memperbaiki motorku sendiri. Dalam bahasa Indonesia, *aku servis motor* bisa berarti dua-duanya, tapi bahasa Inggris harus jelas."
    },
    {
      "heading": "Word order: have + object + past participle",
      "en": "The **object** comes **before** the past participle. *have your hair cut*, not *have cut your hair*. **have** changes for tense, like a normal verb: has, had, is having, will have, should have.",
      "visual": {
        "type": "table",
        "headers": ["Subject", "have (any tense)", "Object", "Past participle"],
        "rows": [
          ["I", "**had**", "my phone screen", "**replaced**."],
          ["Where do you", "**have**", "your hair", "**cut**?"],
          ["We", "**are having**", "the kitchen", "**painted**."],
          ["You should", "**have**", "that tooth", "**checked**."],
          ["She", "**has had**", "her bag", "**repaired** twice."]
        ]
      },
      "examples": [
        { "en": "How often do you have your car washed?", "note": "question: do you have + object + pp" },
        { "en": "I'm going to have my photo taken for my passport." },
        { "en": "Rina didn't have the curtains made. She made them herself." }
      ],
      "id": "Urutannya: **have + objek + bentuk ketiga**. *I had my hair cut*, BUKAN *I had cut my hair* (itu past perfect, artinya aku sudah memotong rambutku sendiri). **have** berubah sesuai waktu: *have, had, am having, will have, has had*. Pertanyaan dan negatif pakai *do/does/did* seperti kata kerja biasa."
    },
    {
      "heading": "get something done (informal)",
      "en": "**get** something done means the same as **have** something done. It is more informal and very common in conversation.",
      "form": "**get** + object + **past participle**",
      "examples": [
        { "en": "I need to get my laptop fixed before Monday.", "note": "= have my laptop fixed" },
        { "en": "Where did you get your nails done?" },
        { "en": "We got the AC serviced last month." }
      ],
      "id": "**get + objek + bentuk ketiga** artinya sama dengan *have something done*, tapi lebih santai. *I got my laptop fixed* = laptopku sudah diperbaiki (di tempat servis). Sangat sering dipakai dalam percakapan sehari-hari."
    },
    {
      "heading": "have something done = something bad happened to you",
      "en": "**have something done** can also describe something **unpleasant** that happened to you or your things. Here you did **not** arrange it. Common: **had my bag stolen, had my phone taken, had his nose broken**.",
      "form": "Subject + **had** + object + past participle (bad event)",
      "examples": [
        { "en": "Dani had his wallet stolen on the KRL.", "note": "= somebody stole his wallet" },
        { "en": "She had her car window smashed last night." },
        { "en": "The players had their match cancelled because of the flood." }
      ],
      "id": "Pola yang sama juga dipakai untuk **hal buruk** yang menimpa seseorang, yang tentu tidak direncanakan. *Dani had his wallet stolen* = dompet Dani dicuri. Artinya sama dengan *Dani's wallet was stolen*, tapi kalimatnya berfokus pada orangnya."
    }
  ],
  "when": {
    "uses": [
      { "en": "You **pay or arrange** for someone to do a job for you (a service).", "example": "I'm having my teeth cleaned tomorrow.", "id": "Kamu **membayar atau menyuruh** orang lain mengerjakan sesuatu (jasa): servis, potong rambut, cuci, cetak." },
      { "en": "You want to make clear you **didn't do it yourself**.", "example": "No, I didn't paint it. I had it painted.", "id": "Menegaskan bahwa kamu **tidak** mengerjakannya sendiri." },
      { "en": "You talk **informally** with friends about a service → use **get**.", "example": "I got my phone screen fixed at the mall.", "id": "Percakapan **santai** → pakai **get**." },
      { "en": "Something **bad happened** to you or your things.", "example": "He had his bike stolen.", "id": "Sesuatu yang **buruk** menimpa kamu atau barangmu (dicuri, rusak, patah)." }
    ],
    "signals": ["at the hairdresser / barber / garage / tailor", "repaired, cut, cleaned, serviced, fixed, delivered, checked, tested", "stolen, broken, smashed (bad events)"],
    "pairs": [
      { "a": "I cut my hair.", "b": "I had my hair cut.", "diff": "Left: **I** cut it myself. Right: a **barber** cut it for me.", "diff_id": "Kiri: aku potong sendiri. Kanan: dipotong tukang cukur." },
      { "a": "I had my bike repaired.", "b": "I had repaired my bike.", "diff": "Left: a **mechanic** did it (have + object + pp). Right: past perfect, **I** did it before another past time.", "diff_id": "Kiri: diperbaiki montir. Kanan: past perfect, aku sendiri yang sudah memperbaikinya sebelumnya." },
      { "a": "My phone was stolen.", "b": "I had my phone stolen.", "diff": "Same event. Left: focus on the **phone** (normal passive). Right: focus on **me**, the person it happened to.", "diff_id": "Kejadiannya sama. Kiri: fokus ke HP. Kanan: fokus ke orangnya." }
    ]
  },
  "sim": {
    "title": "Simulation: who fixes Bayu's motorbike?",
    "intro": "Pick who does the work and when. Watch the sentence change.",
    "controls": [
      { "name": "who", "label": "Who does the work?", "options": [ { "value": "self", "label": "Bayu himself" }, { "value": "have", "label": "A mechanic (have)" }, { "value": "get", "label": "A mechanic (get, informal)" } ] },
      { "name": "when", "label": "When?", "options": [ { "value": "past", "label": "Yesterday" }, { "value": "future", "label": "Next week (plan)" }, { "value": "habit", "label": "Every six months" } ] }
    ],
    "results": {
      "self|past": { "en": "Bayu **repaired** his motorbike yesterday.", "note": "He did it himself → normal active verb", "id": "Bayu memperbaiki motornya sendiri kemarin." },
      "self|future": { "en": "Bayu **is going to repair** his motorbike next week.", "note": "Himself → normal verb", "id": "Bayu akan memperbaiki motornya sendiri minggu depan." },
      "self|habit": { "en": "Bayu **services** his motorbike every six months.", "note": "Himself → present simple", "id": "Bayu menservis motornya sendiri setiap enam bulan." },
      "have|past": { "en": "Bayu **had** his motorbike **repaired** yesterday.", "note": "had + object + past participle", "id": "Motor Bayu diperbaiki di bengkel kemarin." },
      "have|future": { "en": "Bayu **is going to have** his motorbike **repaired** next week.", "note": "going to have + object + pp", "id": "Bayu akan memperbaikkan motornya di bengkel minggu depan." },
      "have|habit": { "en": "Bayu **has** his motorbike **serviced** every six months.", "note": "has + object + pp (habit)", "id": "Bayu menservis motornya di bengkel setiap enam bulan." },
      "get|past": { "en": "Bayu **got** his motorbike **repaired** yesterday.", "note": "got = had (informal)", "id": "Motor Bayu diperbaiki di bengkel kemarin (santai)." },
      "get|future": { "en": "Bayu **is going to get** his motorbike **repaired** next week.", "note": "get + object + pp", "id": "Bayu mau memperbaikkan motornya minggu depan (santai)." },
      "get|habit": { "en": "Bayu **gets** his motorbike **serviced** every six months.", "note": "gets + object + pp", "id": "Bayu servis motor di bengkel tiap enam bulan (santai)." }
    }
  },
  "mistakes": [
    { "wrong": "I had cut my hair at the salon.", "right": "I had my hair **cut** at the salon.", "why": "The object comes **before** the past participle. *had cut my hair* means you cut it yourself (past perfect).", "why_id": "Objek harus **sebelum** bentuk ketiga. *had cut my hair* berarti kamu memotongnya sendiri." },
    { "wrong": "I need to have my phone repair.", "right": "I need to have my phone **repaired**.", "why": "Use the **past participle**, not the base verb.", "why_id": "Pakai bentuk ketiga: **repaired**." },
    { "wrong": "I cut my hair yesterday. (at the barbershop)", "right": "I **had** my hair cut yesterday.", "why": "If someone else did it, use **have/get + object + pp**.", "why_id": "Kalau dipotong orang lain, pakai **had my hair cut**. Bahasa Indonesia *aku potong rambut* tidak membedakan ini." },
    { "wrong": "Where do you get cut your hair?", "right": "Where do you get your hair **cut**?", "why": "Object (**your hair**) before the past participle (**cut**).", "why_id": "Urutannya: get + **your hair** + **cut**." },
    { "wrong": "She had stolen her purse on the bus.", "right": "She had her purse **stolen** on the bus.", "why": "*had stolen her purse* means **she** stole it! Put the object first.", "why_id": "*She had stolen her purse* berarti dia yang mencuri! Objek harus di depan: *had her purse stolen*." }
  ],
  "vocab": [
    { "word": "repair / fix", "meaning": "memperbaiki", "example": "I need to get my watch fixed." },
    { "word": "service", "meaning": "menservis (mesin, kendaraan)", "example": "We had the AC serviced." },
    { "word": "deliver", "meaning": "mengantar (barang)", "example": "I'm having the sofa delivered on Friday." },
    { "word": "translate", "meaning": "menerjemahkan", "example": "She had her diploma translated." },
    { "word": "test / check", "meaning": "memeriksa", "example": "You should have your eyes tested." },
    { "word": "frame", "meaning": "membingkai", "example": "I had the photo framed." },
    { "word": "steal (stolen)", "meaning": "mencuri (dicuri)", "example": "He had his laptop stolen." },
    { "word": "pierce", "meaning": "menindik", "example": "She had her ears pierced." },
    { "word": "tailor", "meaning": "penjahit", "example": "I had a suit made by a tailor." }
  ],
  "listening": [
    { "task": "type", "say": "I had my hair cut yesterday." },
    { "task": "type", "say": "We're getting the house painted." },
    { "task": "mcq", "say": "I had my laptop repaired last week.", "q": "Who repaired the laptop?", "options": ["The speaker.", "Another person.", "Nobody."], "answer": 1, "explain": "*had my laptop repaired* = someone else repaired it." },
    { "task": "mcq", "say": "Sinta had her phone stolen at the concert.", "q": "What happened?", "options": ["Sinta stole a phone.", "Someone stole Sinta's phone.", "Sinta sold her phone."], "answer": 1, "explain": "A bad event: somebody stole it." },
    { "task": "mcq", "say": "No, I didn't make it. I had it made.", "q": "Who made it?", "options": ["The speaker.", "Someone else.", "The speaker and a friend."], "answer": 1, "explain": "*had it made* = someone else made it." }
  ],
  "practice": [
    { "type": "mcq", "q": "My watch stopped, so I ___ at the shop.", "options": ["repaired it", "had it repaired", "had repaired it", "have it repair"], "answer": 1, "explain": "The shop did it → **had it repaired**.", "explain_id": "Diperbaiki di toko → **had it repaired**." },
    { "type": "mcq", "q": "Which sentence means *a photographer took my picture*?", "options": ["I took my picture.", "I had taken my picture.", "I had my picture taken.", "I had my picture take."], "answer": 2, "explain": "have + object + pp: **had my picture taken**.", "explain_id": "have + objek + bentuk ketiga." },
    { "type": "gap", "q": "Rina's dress is too long. She is going to have it ___ (shorten).", "answer": ["shortened"], "explain": "Past participle: **shortened**.", "explain_id": "Bentuk ketiga: **shortened**." },
    { "type": "gap", "q": "We ___ (have / the house / paint) last year.", "answer": ["had the house painted", "We had the house painted"], "explain": "Past: **had the house painted**.", "explain_id": "Lampau: **had the house painted**." },
    { "type": "gap", "q": "How often do you ___ (have / your hair / cut)?", "answer": ["have your hair cut"], "explain": "do you **have your hair cut**.", "explain_id": "Pertanyaan: do you have + your hair + cut." },
    { "type": "gap", "q": "I need to ___ (get / my car / wash). It's so dirty.", "answer": ["get my car washed"], "explain": "get + object + pp: **get my car washed**.", "explain_id": "**get my car washed** (santai)." },
    { "type": "order", "words": ["had", "I", "eyes", "tested", "my"], "answer": ["I had my eyes tested."], "explain": "have + object + pp.", "explain_id": "have + objek + bentuk ketiga." },
    { "type": "order", "words": ["are", "we", "having", "the", "roof", "repaired"], "answer": ["We are having the roof repaired.", "Are we having the roof repaired?"], "explain": "Present continuous of have: **are having** + object + pp.", "explain_id": "*are having* + objek + bentuk ketiga." },
    { "type": "fix", "q": "I had cleaned my jacket at the laundry.", "answer": ["I had my jacket cleaned at the laundry.", "I got my jacket cleaned at the laundry."], "explain": "Object before pp: **had my jacket cleaned**.", "explain_id": "Objek sebelum bentuk ketiga." },
    { "type": "fix", "q": "Tono had broken his nose in the football match.", "answer": ["Tono had his nose broken in the football match."], "explain": "A bad event done to him → **had his nose broken**. (*had broken his nose* = he broke it himself.)", "explain_id": "Hidungnya dipatahkan (kejadian buruk) → **had his nose broken**." },
    { "type": "mcq", "q": "*Bayu had his phone stolen.* Did Bayu arrange this?", "options": ["Yes, he paid someone.", "No, it was a bad thing that happened to him.", "Yes, he stole a phone."], "answer": 1, "explain": "With bad events, *have something done* = it happened to you.", "explain_id": "Untuk kejadian buruk, artinya hal itu menimpa dia." },
    { "type": "gap", "q": "Lisa doesn't cut her own hair. She ___ (get) it cut every month.", "answer": ["gets"], "explain": "Habit, she → **gets** it cut.", "explain_id": "Kebiasaan, subjek *she* → **gets**." }
  ],
  "test": [
    { "type": "mcq", "q": "Did you paint the room yourself? — No, I ___.", "options": ["painted it", "had it painted", "had painted it", "have painted"], "answer": 1, "explain": "Someone else did it → **had it painted**." },
    { "type": "mcq", "q": "I'm going to ___ before my holiday.", "options": ["get my car serviced", "get serviced my car", "get my car service", "service get my car"], "answer": 0, "explain": "get + object + pp." },
    { "type": "gap", "q": "Mira ___ (have / her ears / pierce) when she was ten.", "answer": ["had her ears pierced", "Mira had her ears pierced"], "explain": "**had her ears pierced**." },
    { "type": "gap", "q": "You should ___ (have / that cough / check) by a doctor.", "answer": ["have that cough checked"], "explain": "**have that cough checked**." },
    { "type": "gap", "q": "Where did you ___ (get / these photos / print)?", "answer": ["get these photos printed"], "explain": "**get these photos printed**." },
    { "type": "order", "q": "Someone stole his wallet. Say it with *have something done*.", "words": ["his", "had", "he", "stolen", "wallet"], "answer": ["He had his wallet stolen."], "explain": "A bad event: had + object + pp." },
    { "type": "fix", "q": "I want to have repaired my shoes.", "answer": ["I want to have my shoes repaired.", "I want to get my shoes repaired."], "explain": "Object first: **have my shoes repaired**." },
    { "type": "fix", "q": "We're having a new kitchen build.", "answer": ["We're having a new kitchen built.", "We are having a new kitchen built."], "explain": "Past participle: **built**." },
    { "type": "listen", "task": "type", "say": "She had her bag stolen on the bus.", "explain": "*had her bag stolen* = someone stole her bag." },
    { "type": "mcq", "q": "Which sentence says the speaker did the work **alone**?", "options": ["I had the sofa cleaned.", "I got the sofa cleaned.", "I cleaned the sofa.", "I'm having the sofa cleaned."], "answer": 2, "explain": "Normal active verb → you did it yourself." }
  ],
  "summary": {
    "en": [
      "**have + object + past participle** = someone else does it for you: *I had my hair cut*.",
      "Word order matters: *had my hair cut* (a barber) ≠ *had cut my hair* (I did it).",
      "**have** changes for tense: has, had, is having, will have, should have.",
      "**get** something done = same meaning, more informal.",
      "Also for bad events: *He had his phone stolen*."
    ],
    "id": [
      "**have + objek + bentuk ketiga** = dikerjakan orang lain untukmu (jasa).",
      "Urutan penting: *had my hair cut* (dipotong orang) ≠ *had cut my hair* (aku potong sendiri).",
      "**have** berubah sesuai waktu: had, is having, will have.",
      "**get something done** = sama, lebih santai.",
      "Untuk kejadian buruk juga: *He had his phone stolen* (HP-nya dicuri)."
    ]
  }
});
