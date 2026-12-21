registerUnit({
  "id": "u101",
  "hook": "Your boss says: *Tari works **hard**.* That is praise: she puts in a lot of effort. Your boss says: *Tari **hardly** works.* That is a complaint: she does almost nothing. One small *-ly* changes everything.",
  "hook_id": "*Tari works hard* = Tari bekerja keras (pujian). *Tari hardly works* = Tari hampir tidak bekerja (keluhan). **hardly** bukan adverb dari *hard*. Artinya beda total: **hampir tidak**.",
  "explain": [
    {
      "heading": "good and well",
      "en": "**good** is an adjective. The adverb is **well**. Use **well** (not good) before past participles: **well-known, well-paid, well-dressed, well-behaved**. **well** is also an adjective that means **healthy**.",
      "form": "**good** + noun / be good · verb + **well** · **well-** + past participle",
      "visual": {
        "type": "compare",
        "left": { "title": "good (adjective)", "items": ["Your Javanese is good.", "Rudi is a good cook.", "The food was good."] },
        "right": { "title": "well (adverb)", "items": ["You speak Javanese well.", "Rudi cooks well.", "Everything went well."] },
        "caption": "Also: 'How are you?' 'I'm very well, thanks.' (well = healthy)"
      },
      "examples": [
        { "en": "Her father is a well-known singer.", "note": "well + known" },
        { "en": "It's a well-paid job, but the hours are long." },
        { "en": "'How's your grandmother?' 'She isn't very well.'", "note": "well = healthy" }
      ],
      "id": "**good** = bagus/baik (kata sifat, untuk benda/orang). **well** = dengan baik (adverb, untuk perbuatan). *You speak English well*, bukan *speak good*. Sebelum bentuk ketiga pakai **well-**: *well-known* (terkenal), *well-paid* (bergaji tinggi). *I'm well* juga bisa berarti *aku sehat*."
    },
    {
      "heading": "fast, hard, late: same word for both",
      "en": "**fast**, **hard** and **late** are both adjectives **and** adverbs. Don't add -ly. **lately** is a different word: it means **recently**.",
      "visual": {
        "type": "table",
        "headers": ["word", "adjective", "adverb"],
        "rows": [
          ["fast", "Bayu has a fast motorbike.", "Bayu rides fast."],
          ["hard", "This job is hard.", "Sari works hard."],
          ["late", "Sorry, I'm late.", "I woke up late."],
          ["lately = recently", "—", "Have you seen Dani lately?"]
        ],
        "caption": "No fastly. hardly and lately have different meanings."
      },
      "examples": [
        { "en": "Don't drive so fast. It's raining." },
        { "en": "We tried hard, but we lost the match." },
        { "en": "I've been very busy lately.", "note": "lately = recently" }
      ],
      "id": "**fast, hard, late** bentuknya sama untuk kata sifat dan adverb. Tidak ada *fastly*. Hati-hati: **lately** bukan 'terlambat', tapi **akhir-akhir ini**. *I've been busy lately* = akhir-akhir ini aku sibuk."
    },
    {
      "heading": "hardly = almost not",
      "en": "**hardly** = very little, **almost not**. It is not the adverb of hard. **hardly** usually goes **before the main verb**. **can hardly do** = it is almost impossible.",
      "form": "subject + **hardly** + verb · subject + can / could + **hardly** + verb",
      "visual": {
        "type": "compare",
        "left": { "title": "hard", "items": ["He studied hard.", "= with a lot of effort"] },
        "right": { "title": "hardly", "items": ["He hardly studied.", "= he studied very little"] },
        "caption": "hard 💪 · hardly 🤏"
      },
      "examples": [
        { "en": "Rina was quiet at dinner. She hardly ate.", "note": "she ate very little" },
        { "en": "We hardly know each other. We've only met once.", "note": "not We know each other hardly" },
        { "en": "My phone screen is broken. I can hardly read it.", "note": "almost impossible" }
      ],
      "id": "**hardly** = **hampir tidak**. *She hardly ate* = dia hampir tidak makan. Letaknya **sebelum kata kerja**: *We hardly know each other*. *I can hardly hear you* = aku hampir tidak bisa dengar kamu."
    },
    {
      "heading": "hardly any, hardly anybody, hardly ever",
      "en": "Use **hardly** with **any, anybody / anyone, anything, anywhere** = almost none. **hardly ever** = almost never. **hardly** can also mean **certainly not**: *It's hardly surprising* = it is not surprising at all.",
      "visual": {
        "type": "table",
        "headers": ["phrase", "meaning", "example"],
        "rows": [
          ["hardly any", "very little / very few", "There's hardly any rice left."],
          ["hardly anybody / anyone", "almost nobody", "Hardly anybody came to the meeting."],
          ["hardly anything", "almost nothing", "He said hardly anything. (= He hardly said anything.)"],
          ["hardly anywhere", "almost nowhere", "There's hardly anywhere to park."],
          ["hardly ever", "almost never", "I hardly ever eat breakfast."]
        ]
      },
      "examples": [
        { "en": "'How much money is left?' 'Hardly any.'" },
        { "en": "The two phones are almost the same. There's hardly any difference." },
        { "en": "You've worked twelve hours. It's hardly surprising you're tired.", "note": "= certainly not surprising" }
      ],
      "id": "**hardly any** = hampir tidak ada. **hardly anybody** = hampir tidak ada orang. **hardly anything** = hampir tidak ada apa-apa. **hardly ever** = hampir tidak pernah. Pakai *any*, bukan *no*: *hardly any money*, bukan *hardly no money*."
    }
  ],
  "when": {
    "uses": [
      { "en": "Say **how well** someone does something → well. Describe a thing or person → good.", "example": "Maya is a good dancer. She dances well.", "id": "Perbuatan → well. Benda/orang → good." },
      { "en": "Use **fast / hard / late** for both the thing and the action.", "example": "It was a hard exam, so I studied hard.", "id": "fast, hard, late: bentuk sama untuk kata sifat dan adverb." },
      { "en": "Say something happens **very little** or is **almost impossible** → hardly.", "example": "It was so noisy that I could hardly think.", "id": "**Hampir tidak** → hardly." },
      { "en": "Say there is **almost none** or something is **almost never** → hardly any / hardly ever.", "example": "We hardly ever go to the cinema now.", "id": "Hampir tidak ada / hampir tidak pernah → hardly any / hardly ever." }
    ],
    "signals": ["How? (→ well / fast / hard)", "almost not (→ hardly)", "almost none (→ hardly any)", "almost never (→ hardly ever)", "recently (→ lately)"],
    "pairs": [
      { "a": "He works hard.", "b": "He hardly works.", "diff": "Left: **a lot** of effort. Right: **almost no** work.", "diff_id": "Kiri: bekerja keras. Kanan: hampir tidak bekerja." },
      { "a": "I got home late.", "b": "I haven't been out lately.", "diff": "Left: **not on time**. Right: **recently**.", "diff_id": "Kiri: pulang terlambat. Kanan: akhir-akhir ini." },
      { "a": "The food is good.", "b": "She cooks well.", "diff": "Left: adjective (describes *food*). Right: adverb (describes *cooks*).", "diff_id": "Kiri: kata sifat. Kanan: adverb." }
    ]
  },
  "sim": {
    "title": "Simulation: which form?",
    "intro": "Pick a word and its job. See the right form and a warning about look-alike words.",
    "controls": [
      { "name": "word", "label": "Word", "options": [ { "value": "good", "label": "good / well" }, { "value": "hard", "label": "hard" }, { "value": "late", "label": "late" }, { "value": "fast", "label": "fast" } ] },
      { "name": "job", "label": "Job in the sentence", "options": [ { "value": "adj", "label": "describes a noun / after be" }, { "value": "adv", "label": "describes an action" } ] }
    ],
    "results": {
      "good|adj": { "en": "Pak Budi is a **good** teacher.", "note": "Adjective → good", "id": "Pak Budi guru yang baik." },
      "good|adv": { "en": "Pak Budi explains things **well**.", "note": "Adverb → well (not good)", "id": "Pak Budi menjelaskan dengan baik." },
      "hard|adj": { "en": "This puzzle is **hard**.", "note": "Adjective → hard", "id": "Teka-teki ini sulit." },
      "hard|adv": { "en": "Nina trains **hard** every day.", "note": "Adverb → hard too. hardly would mean almost not!", "id": "Nina berlatih keras setiap hari." },
      "late|adj": { "en": "The train is **late** again.", "note": "Adjective → late", "id": "Keretanya terlambat lagi." },
      "late|adv": { "en": "We arrived **late**.", "note": "Adverb → late too. lately means recently!", "id": "Kami tiba terlambat." },
      "fast|adj": { "en": "Andi is a **fast** runner.", "note": "Adjective → fast", "id": "Andi pelari yang cepat." },
      "fast|adv": { "en": "Andi runs **fast**.", "note": "Adverb → fast (never fastly)", "id": "Andi berlari dengan cepat." }
    }
  },
  "mistakes": [
    { "wrong": "She sings very good.", "right": "She sings very **well**.", "why": "Describes the action *sings* → adverb **well**.", "why_id": "Menjelaskan cara bernyanyi → **well**, bukan good." },
    { "wrong": "He works hardly to support his family.", "right": "He works **hard** to support his family.", "why": "*hardly* = almost not. For effort, use **hard**.", "why_id": "*hardly* = hampir tidak. Untuk 'bekerja keras' pakai **hard**." },
    { "wrong": "I can see hardly the screen.", "right": "I can **hardly see** the screen.", "why": "**hardly** goes before the main verb.", "why_id": "**hardly** diletakkan sebelum kata kerja utama." },
    { "wrong": "There's hardly no milk.", "right": "There's hardly **any** milk.", "why": "**hardly** is already negative. Use **any**, not no.", "why_id": "hardly sudah bermakna negatif. Pakai **any**, bukan no." },
    { "wrong": "She drives very fastly.", "right": "She drives very **fast**.", "why": "**fast** is already an adverb. There is no *fastly*.", "why_id": "fast sudah adverb. Tidak ada *fastly*." }
  ],
  "vocab": [
    { "word": "well-known", "meaning": "terkenal", "example": "Bali is a well-known island." },
    { "word": "well-paid", "meaning": "bergaji tinggi", "example": "Pilots have well-paid jobs." },
    { "word": "well-behaved", "meaning": "berkelakuan baik", "example": "Their kids are very well-behaved." },
    { "word": "well (healthy)", "meaning": "sehat", "example": "I don't feel well today." },
    { "word": "hard", "meaning": "keras; sulit", "example": "They worked hard all week." },
    { "word": "hardly", "meaning": "hampir tidak", "example": "I hardly slept last night." },
    { "word": "lately", "meaning": "akhir-akhir ini", "example": "Have you heard from Maya lately?" },
    { "word": "hardly ever", "meaning": "hampir tidak pernah", "example": "He hardly ever cooks." },
    { "word": "recognise", "meaning": "mengenali", "example": "You've changed! I could hardly recognise you." }
  ],
  "listening": [
    { "task": "type", "say": "You did that job very well." },
    { "task": "type", "say": "I hardly ever watch TV." },
    { "task": "mcq", "say": "Dani hardly said anything at the party.", "q": "How much did Dani talk?", "options": ["A lot", "Almost nothing", "He talked late"], "answer": 1, "explain": "*hardly … anything* = almost nothing." },
    { "task": "mcq", "say": "Have you been to the gym lately?", "q": "What does lately mean here?", "options": ["Late at night", "Recently", "After the class"], "answer": 1, "explain": "*lately* = recently." }
  ],
  "practice": [
    { "type": "mcq", "q": "Your English is very ___.", "options": ["good", "well", "goodly"], "answer": 0, "explain": "After **is** → adjective **good**.", "explain_id": "Setelah is → kata sifat good." },
    { "type": "mcq", "q": "You speak English very ___.", "options": ["good", "well", "goodly"], "answer": 1, "explain": "Describes *speak* → **well**.", "explain_id": "Menjelaskan cara bicara → well." },
    { "type": "gap", "q": "He's a ___-known writer in Indonesia. (good / well)", "answer": ["well"], "explain": "**well** + past participle: well-known.", "explain_id": "well + bentuk ketiga: well-known." },
    { "type": "mcq", "q": "Rudi is training ___ for the marathon. He runs every day.", "options": ["hard", "hardly", "hardy"], "answer": 0, "explain": "A lot of effort → **hard**.", "explain_id": "Usaha keras → hard." },
    { "type": "mcq", "q": "I'm tired. I ___ slept last night.", "options": ["hard", "hardly", "lately"], "answer": 1, "explain": "Almost not → **hardly**.", "explain_id": "Hampir tidak tidur → hardly." },
    { "type": "gap", "q": "Have you talked to Sari ___? (late / lately)", "answer": ["lately"], "explain": "Recently → **lately**.", "explain_id": "Akhir-akhir ini → lately." },
    { "type": "gap", "q": "The bus came ___, so I missed the meeting. (late / lately)", "answer": ["late"], "explain": "Not on time → **late**.", "explain_id": "Terlambat → late." },
    { "type": "gap", "q": "There's ___ any petrol in the tank. We need to stop. (hard / hardly)", "answer": ["hardly"], "explain": "Almost none → **hardly any**.", "explain_id": "Hampir tidak ada → hardly any." },
    { "type": "order", "words": ["hardly", "we", "each", "know", "other"], "answer": ["We hardly know each other."], "explain": "**hardly** before the verb *know*.", "explain_id": "hardly sebelum kata kerja." },
    { "type": "order", "words": ["ever", "she", "hardly", "eats", "meat"], "answer": ["She hardly ever eats meat."], "explain": "**hardly ever** = almost never, before the verb.", "explain_id": "hardly ever = hampir tidak pernah, sebelum kata kerja." },
    { "type": "fix", "q": "The music was so loud that I could hear hardly you.", "answer": ["The music was so loud that I could hardly hear you."], "explain": "**could hardly hear**: hardly before the main verb.", "explain_id": "hardly sebelum kata kerja utama: could hardly hear." },
    { "type": "fix", "q": "My brother drives too fastly.", "answer": ["My brother drives too fast."], "explain": "No *fastly*. Use **fast**.", "explain_id": "Tidak ada fastly." },
    { "type": "mcq", "q": "'How's your mum?' 'She's very ___ now, thanks. She was sick last week.'", "options": ["good", "well", "hardly"], "answer": 1, "explain": "**well** = healthy.", "explain_id": "well = sehat." }
  ],
  "test": [
    { "type": "mcq", "q": "The meeting went ___. Everyone was happy.", "options": ["good", "well", "hardly", "goodly"], "answer": 1, "explain": "Describes *went* → **well**." },
    { "type": "mcq", "q": "This camera is easy to use. There's ___ anything to learn.", "options": ["hard", "hardly", "hardly no", "lately"], "answer": 1, "explain": "Almost nothing → **hardly anything**." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["She works hardly every day.", "She works hard every day.", "She hard works every day.", "She works hardy every day."], "answer": 1, "explain": "Effort → **works hard**." },
    { "type": "gap", "q": "The children were very ___-behaved at the wedding. (good / well)", "answer": ["well"], "explain": "**well-behaved**." },
    { "type": "gap", "q": "I've been feeling tired ___. Maybe I need a holiday. (late / lately)", "answer": ["lately"], "explain": "Recently → **lately**." },
    { "type": "gap", "q": "It was so dark that we could ___ see the road. (hard / hardly)", "answer": ["hardly"], "explain": "Almost impossible → **could hardly see**." },
    { "type": "order", "words": ["anybody", "hardly", "the", "came", "to", "concert"], "answer": ["Hardly anybody came to the concert."], "explain": "**Hardly anybody** = almost nobody." },
    { "type": "fix", "q": "He plays the guitar very good.", "answer": ["He plays the guitar very well."], "explain": "Describes *plays* → **well**." },
    { "type": "listen", "task": "type", "say": "We hardly ever see each other.", "explain": "*hardly ever* = almost never." },
    { "type": "listen", "task": "mcq", "say": "Ayu studied hard, so she passed easily.", "q": "How much did Ayu study?", "options": ["A lot", "Very little", "Not at all"], "answer": 0, "explain": "*studied hard* = with a lot of effort." }
  ],
  "summary": {
    "en": [
      "**good** = adjective; **well** = adverb (and = healthy). **well-known, well-paid**.",
      "**fast, hard, late** are adjectives and adverbs. No *fastly*.",
      "**lately** = recently.",
      "**hardly** = almost not. It goes before the main verb: I can **hardly** hear you.",
      "**hardly any / anybody / anything / ever** = almost none / nobody / nothing / never."
    ],
    "id": [
      "**good** untuk benda/orang, **well** untuk perbuatan. *I'm well* = aku sehat.",
      "**fast, hard, late** bentuknya tetap untuk adverb.",
      "**lately** = akhir-akhir ini, bukan 'terlambat'.",
      "**hardly** = hampir tidak. *works hard* (kerja keras) ≠ *hardly works* (hampir tidak kerja).",
      "**hardly any** = hampir tidak ada; **hardly ever** = hampir tidak pernah."
    ]
  }
});
