registerUnit({
  "id": "s06",
  "hook": "At the doctor's you say: *I **have** a headache.* The doctor asks: *Do you **have** a fever?* Later you tell a friend: *My sister **has** two kids.* We use **have / has** for things we own, for family and for illness.",
  "hook_id": "Di dokter kamu bilang: *I have a headache* (aku sakit kepala). Dokter tanya: *Do you have a fever?* (kamu demam?). Lalu kamu cerita ke teman: *My sister has two kids.* **have / has** dipakai untuk barang milik, keluarga, dan sakit.",
  "explain": [
    {
      "heading": "have or has?",
      "en": "Use **have** with I, you, we, they. Use **has** with he, she, it (one person or thing that is not you or me).",
      "form": "I / you / we / they **have**  —  he / she / it **has**",
      "visual": {
        "type": "table",
        "headers": ["Subject", "Verb", "Example"],
        "rows": [
          ["I / you", "have", "I have a motorbike."],
          ["we / they", "have", "They have a big house."],
          ["he / she / it", "has", "Rina has a new phone."],
          ["my brother, the shop", "has", "The shop has free Wi-Fi."]
        ]
      },
      "examples": [
        { "en": "I have two brothers." },
        { "en": "Bayu has a car.", "note": "Bayu = he → has" },
        { "en": "Our flat has three rooms.", "note": "the flat = it → has" }
      ],
      "id": "**have** = punya / memiliki. Pakai **have** untuk I, you, we, they. Pakai **has** untuk he, she, it (satu orang atau satu benda selain *aku* dan *kamu*). *Rina punya HP baru* = **Rina has a new phone**, bukan *Rina have*."
    },
    {
      "heading": "Things, family, body, illness",
      "en": "We use **have** for things we own, for people in our family, for how someone looks (hair, eyes), and for illnesses and pain.",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "🏍️", "en": "I have a motorbike.", "id": "Aku punya motor." },
          { "emoji": "👨‍👩‍👧‍👦", "en": "She has three children.", "id": "Dia punya tiga anak." },
          { "emoji": "👩‍🦱", "en": "Maya has curly hair.", "id": "Rambut Maya keriting." },
          { "emoji": "🤕", "en": "I have a headache.", "id": "Aku sakit kepala." },
          { "emoji": "🤒", "en": "He has a fever.", "id": "Dia demam." },
          { "emoji": "🤧", "en": "We have a cold.", "id": "Kami pilek." }
        ]
      },
      "examples": [
        { "en": "Do you have any brothers or sisters?" },
        { "en": "Dani has short black hair and brown eyes." },
        { "en": "I have a sore throat. I can't talk much.", "note": "sore throat = sakit tenggorokan" }
      ],
      "id": "Bahasa Indonesia bilang *aku sakit kepala* atau *dia demam*. Bahasa Inggris memakai **have**: *I have a headache*, *He has a fever*. Untuk penampilan juga: *Rambut Maya keriting* = **Maya has curly hair**. Tapi ingat: umur **tidak** pakai have. *I'm 20*, bukan *I have 20 years* (unit s01)."
    },
    {
      "heading": "Negative: don't have / doesn't have",
      "en": "For a negative, use **don't have** (I, you, we, they) or **doesn't have** (he, she, it). After *doesn't*, use **have**, not has.",
      "form": "I / you / we / they **don't have**  —  he / she / it **doesn't have**",
      "examples": [
        { "en": "I don't have a car. I take the bus." },
        { "en": "She doesn't have a job at the moment.", "note": "not: doesn't has" },
        { "en": "We don't have time. Let's go!" }
      ],
      "id": "Negatif: **don't have** atau **doesn't have**. Hati-hati: setelah *doesn't*, kata kerjanya kembali jadi **have**. *She doesn't has* salah, yang benar **She doesn't have**. Kata *-s* sudah ada di *does*, jadi tidak perlu dua kali."
    },
    {
      "heading": "Questions: Do you have…? Does she have…?",
      "en": "For a question, start with **Do** or **Does**. Then the subject, then **have**. Short answers: **Yes, I do. / No, she doesn't.**",
      "form": "**Do** I / you / we / they **have** …? — **Does** he / she / it **have** …?",
      "visual": {
        "type": "table",
        "headers": ["Question", "Yes", "No"],
        "rows": [
          ["Do you have a pen?", "Yes, I do.", "No, I don't."],
          ["Does Bayu have a car?", "Yes, he does.", "No, he doesn't."],
          ["Do they have kids?", "Yes, they do.", "No, they don't."]
        ]
      },
      "examples": [
        { "en": "Do you have a charger? — Yes, I do. Here you are." },
        { "en": "Does your house have a garden? — No, it doesn't." },
        { "en": "How many cousins do you have?" }
      ],
      "id": "Untuk bertanya, mulai dengan **Do** atau **Does**: *Do you have a pen?* = Kamu punya pulpen? *Does she have a car?* = Dia punya mobil? Lagi-lagi, setelah *does* pakai **have**, bukan has. Jawab pendek dengan *do / does*, bukan dengan *have*: *Yes, I do* (bukan *Yes, I have*)."
    }
  ],
  "when": {
    "uses": [
      { "en": "Things you **own**.", "example": "I have a laptop.", "id": "Barang yang kamu **miliki**." },
      { "en": "People in your **family** and friends.", "example": "She has two sisters.", "id": "**Keluarga** dan teman." },
      { "en": "How someone **looks**: hair, eyes.", "example": "He has a beard.", "id": "**Penampilan**: rambut, mata, jenggot." },
      { "en": "**Illness** and pain.", "example": "I have a toothache.", "id": "**Sakit**: sakit kepala, demam, pilek." }
    ],
    "pairs": [
      { "a": "I have a car.", "b": "There's a car outside.", "diff": "Left: I **own** it → have. Right: it **exists** in a place → there is (unit s05).", "diff_id": "Kiri: milikku → have. Kanan: ada di suatu tempat → there is." },
      { "a": "She has a cold.", "b": "She is cold.", "diff": "**has a cold** = she is sick (pilek). **is cold** = she feels cold (kedinginan).", "diff_id": "*has a cold* = pilek. *is cold* = kedinginan." },
      { "a": "He has a brother.", "b": "He doesn't have a brother.", "diff": "Positive: **has**. Negative: **doesn't have** (not doesn't has).", "diff_id": "Positif: has. Negatif: doesn't **have**." },
      { "a": "I'm 25.", "b": "I have 25 books.", "diff": "Age → **be**. Owning things → **have**.", "diff_id": "Umur → be. Punya barang → have." }
    ]
  },
  "sim": {
    "title": "Simulation: have, has, don't, doesn't?",
    "intro": "Pick a person and a sentence type. Watch the verb change.",
    "controls": [
      { "name": "who", "label": "Who?", "options": [ { "value": "i", "label": "I" }, { "value": "rina", "label": "Rina" }, { "value": "they", "label": "My parents" }, { "value": "dani", "label": "Dani" } ] },
      { "name": "type", "label": "Sentence type", "options": [ { "value": "pos", "label": "Positive" }, { "value": "neg", "label": "Negative" }, { "value": "q", "label": "Question" } ] }
    ],
    "results": {
      "i|pos": { "en": "I **have** a cat.", "note": "I → have", "id": "Aku punya kucing." },
      "i|neg": { "en": "I **don't have** a cat.", "note": "I → don't have", "id": "Aku tidak punya kucing." },
      "i|q": { "en": "**Do** I **have** a meeting today?", "note": "I → Do … have?", "id": "Apakah aku ada rapat hari ini?" },
      "rina|pos": { "en": "Rina **has** a headache.", "note": "She → has", "id": "Rina sakit kepala." },
      "rina|neg": { "en": "Rina **doesn't have** a headache.", "note": "She → doesn't have (not has)", "id": "Rina tidak sakit kepala." },
      "rina|q": { "en": "**Does** Rina **have** a headache?", "note": "She → Does … have?", "id": "Apakah Rina sakit kepala?" },
      "they|pos": { "en": "My parents **have** a small shop.", "note": "They → have", "id": "Orang tuaku punya toko kecil." },
      "they|neg": { "en": "My parents **don't have** a shop.", "note": "They → don't have", "id": "Orang tuaku tidak punya toko." },
      "they|q": { "en": "**Do** your parents **have** a shop?", "note": "They → Do … have?", "id": "Orang tuamu punya toko?" },
      "dani|pos": { "en": "Dani **has** two sisters.", "note": "He → has", "id": "Dani punya dua saudara perempuan." },
      "dani|neg": { "en": "Dani **doesn't have** any sisters.", "note": "He → doesn't have", "id": "Dani tidak punya saudara perempuan." },
      "dani|q": { "en": "**Does** Dani **have** any sisters?", "note": "He → Does … have?", "id": "Dani punya saudara perempuan?" }
    }
  },
  "mistakes": [
    { "wrong": "My brother have a new bike.", "right": "My brother **has** a new bike.", "why": "He / she / it → **has**.", "why_id": "*My brother* = he → **has**." },
    { "wrong": "She doesn't has a car.", "right": "She doesn't **have** a car.", "why": "After *doesn't*, use **have**.", "why_id": "Setelah *doesn't* pakai **have**, bukan has." },
    { "wrong": "Have you a pen?", "right": "**Do you have** a pen?", "why": "Make questions with **Do / Does … have?**", "why_id": "Pertanyaan pakai **Do / Does**. *Have you a pen?* sudah sangat kuno." },
    { "wrong": "I have 18 years old.", "right": "I**'m** 18 (years old).", "why": "Age uses **be**, not have.", "why_id": "Umur pakai **be**: *I'm 18*." },
    { "wrong": "Do you have a pen? — Yes, I have.", "right": "Yes, I **do**.", "why": "Answer *Do…?* with **do / don't**.", "why_id": "Pertanyaan *Do…?* dijawab dengan *Yes, I do / No, I don't*." }
  ],
  "vocab": [
    { "word": "headache", "meaning": "sakit kepala", "example": "I have a headache." },
    { "word": "fever", "meaning": "demam", "example": "The baby has a fever." },
    { "word": "a cold", "meaning": "pilek, flu ringan", "example": "She has a cold." },
    { "word": "sore throat", "meaning": "sakit tenggorokan", "example": "I have a sore throat." },
    { "word": "cousin", "meaning": "sepupu", "example": "I have ten cousins." },
    { "word": "curly / straight hair", "meaning": "rambut keriting / lurus", "example": "Maya has curly hair." },
    { "word": "motorbike", "meaning": "sepeda motor", "example": "Bayu has a motorbike." },
    { "word": "charger", "meaning": "pengisi daya (charger)", "example": "Do you have a phone charger?" }
  ],
  "listening": [
    { "task": "type", "say": "I have a sore throat." },
    { "task": "type", "say": "She doesn't have a car." },
    { "task": "mcq", "say": "Does your brother have a job? No, he doesn't.", "q": "Does the brother have a job?", "options": ["Yes, he does.", "No, he doesn't.", "We don't know."], "answer": 1 },
    { "task": "mcq", "say": "My grandmother has twelve grandchildren.", "q": "What do you hear?", "options": ["My grandmother has twelve grandchildren.", "My grandmother have twelve grandchildren.", "My grandmother has twenty grandchildren."], "answer": 0 },
    { "task": "mcq", "say": "I can't come to class today. I have a fever.", "q": "Why can't the speaker come?", "options": ["The speaker is busy.", "The speaker is sick.", "The speaker has no class."], "answer": 1, "explain": "*I have a fever* = I'm sick." }
  ],
  "practice": [
    { "type": "mcq", "q": "I ___ a cat and a dog.", "options": ["have", "has", "am"], "answer": 0, "explain": "I → **have**.", "explain_id": "I → **have**." },
    { "type": "mcq", "q": "My mother ___ long hair.", "options": ["have", "has", "is"], "answer": 1, "explain": "My mother = she → **has**.", "explain_id": "*My mother* = she → **has**." },
    { "type": "mcq", "q": "___ you have a brother?", "options": ["Do", "Does", "Are"], "answer": 0, "explain": "You → **Do** … have?", "explain_id": "*you* → **Do**." },
    { "type": "mcq", "q": "Does Bayu have a girlfriend? — Yes, he ___.", "options": ["has", "does", "have"], "answer": 1, "explain": "Answer *Does…?* with **does**.", "explain_id": "Pertanyaan *Does…?* dijawab *Yes, he does*." },
    { "type": "gap", "q": "Our school ___ (have) a big library.", "answer": ["has", "Our school has", "has got", "Our school has got"], "explain": "The school = it → **has**.", "explain_id": "*Our school* = it → **has**." },
    { "type": "gap", "q": "We ___ (not / have) any bread.", "answer": ["don't have", "do not have", "We don't have", "We do not have", "haven't got", "have not got", "We haven't got", "We have not got"], "explain": "We → **don't have**.", "explain_id": "We → **don't have**." },
    { "type": "gap", "q": "Rina ___ (not / have) a laptop.", "answer": ["doesn't have", "does not have", "Rina doesn't have", "Rina does not have", "hasn't got", "has not got", "Rina hasn't got", "Rina has not got"], "explain": "She → **doesn't have**.", "explain_id": "She → **doesn't have**, bukan doesn't has." },
    { "type": "gap", "q": "___ your flat have a balcony?", "answer": ["Does"], "explain": "Your flat = it → **Does**.", "explain_id": "*your flat* = it → **Does**." },
    { "type": "gap", "q": "Dani can't come. He ___ (have) a cold.", "answer": ["has", "He has", "has got", "He has got"], "explain": "He → **has** a cold.", "explain_id": "He → **has**." },
    { "type": "order", "words": ["do", "how", "you", "have", "many", "cousins"], "answer": ["How many cousins do you have?"], "explain": "**How many** + noun + **do you have**?", "explain_id": "How many + benda + do you have?" },
    { "type": "order", "words": ["doesn't", "a", "she", "car", "have"], "answer": ["She doesn't have a car."], "explain": "She + **doesn't have**.", "explain_id": "She + doesn't have." },
    { "type": "fix", "q": "He have a headache.", "answer": ["He has a headache.", "He's got a headache.", "He has got a headache."], "explain": "He → **has**.", "explain_id": "He → **has**." },
    { "type": "fix", "q": "Does she has any children?", "answer": ["Does she have any children?", "Has she got any children?"], "explain": "After *Does*, use **have**.", "explain_id": "Setelah *Does* pakai **have**." }
  ],
  "test": [
    { "type": "mcq", "q": "They ___ three children.", "options": ["has", "have", "are", "is"], "answer": 1, "explain": "They → **have**." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["My dad doesn't has a car.", "My dad don't have a car.", "My dad doesn't have a car.", "My dad not have a car."], "answer": 2, "explain": "He → **doesn't have**." },
    { "type": "mcq", "q": "'Aku sakit kepala' in English is:", "options": ["I am headache.", "I have a headache.", "I has a headache.", "My head is sick."], "answer": 1, "explain": "Pain → **have a headache**." },
    { "type": "gap", "q": "The hotel ___ (have) a swimming pool.", "answer": ["has", "The hotel has", "has got", "The hotel has got"], "explain": "The hotel = it → **has**." },
    { "type": "gap", "q": "I ___ (not / have) any money today.", "answer": ["don't have", "do not have", "I don't have", "I do not have", "haven't got", "have not got", "I haven't got", "I have not got"], "explain": "I → **don't have**." },
    { "type": "gap", "q": "Do you have a pen? — No, I ___.", "answer": ["don't", "do not"], "explain": "Short answer: **No, I don't.**" },
    { "type": "order", "words": ["your", "does", "have", "sister", "a", "job"], "answer": ["Does your sister have a job?"], "explain": "**Does** + your sister + **have** + a job?" },
    { "type": "fix", "q": "Maya have brown eyes.", "answer": ["Maya has brown eyes.", "Maya has got brown eyes.", "Maya's got brown eyes."], "explain": "Maya = she → **has**." },
    { "type": "fix", "q": "Have you a car?", "answer": ["Do you have a car?", "Have you got a car?"], "explain": "Modern question: **Do you have** a car?" },
    { "type": "listen", "task": "type", "say": "Does he have any brothers?", "explain": "*Does* + he + *have*." }
  ],
  "summary": {
    "en": [
      "I / you / we / they **have**. He / she / it **has**.",
      "Use it for things, family, looks and illness: I **have** a cold.",
      "Negative: **don't have** / **doesn't have** (not doesn't has).",
      "Question: **Do** you **have** …? **Does** she **have** …? — Yes, I **do**. / No, she **doesn't**.",
      "Age is **be**, not have: I'm 20."
    ],
    "id": [
      "have = punya. I/you/we/they **have**; he/she/it **has**.",
      "Sakit pakai have: *I have a headache* (sakit kepala), *He has a fever* (demam).",
      "Negatif: don't have / doesn't **have**.",
      "Tanya: *Do you have…? Does she have…?* Jawab *Yes, I do*, bukan *Yes, I have*.",
      "Umur bukan have: *I'm 20*."
    ]
  }
});
