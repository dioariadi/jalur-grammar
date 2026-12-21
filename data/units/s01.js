registerUnit({
  "id": "s01",
  "hook": "You meet a new friend at a café in Bandung. You say: *Hi, I**'m** Bayu. I**'m** a student.* Your friend asks: *Are you from Jakarta?* Nearly every first conversation uses **am**, **is** and **are**.",
  "hook_id": "Kamu kenalan dengan teman baru di kafe di Bandung. Kamu bilang: *Hi, I'm Bayu. I'm a student.* Lalu dia tanya: *Are you from Jakarta?* Hampir semua obrolan pertama memakai **am**, **is** dan **are**.",
  "explain": [
    {
      "heading": "One verb, three forms: am, is, are",
      "en": "The verb **be** has three forms now: **am**, **is**, **are**. The form depends on the subject. The subject is the person or thing the sentence is about (I, she, the car).",
      "form": "I **am** / he, she, it **is** / we, you, they **are**",
      "visual": {
        "type": "table",
        "headers": ["Subject", "Full form", "Short form"],
        "rows": [
          ["I", "I am", "I'm"],
          ["he / she / it", "she is", "she's"],
          ["we / you / they", "they are", "they're"],
          ["Rina, my phone (one)", "Rina is", "Rina's"],
          ["my friends (more than one)", "my friends are", "—"]
        ],
        "caption": "In speaking, we usually use the short form."
      },
      "examples": [
        { "en": "I'm a student.", "note": "I'm = I am" },
        { "en": "Rina is a nurse. She's very kind.", "note": "one person → is" },
        { "en": "We're from Surabaya.", "note": "we're = we are" },
        { "en": "My shoes are new.", "note": "more than one → are" }
      ],
      "id": "Kata kerja **be** punya tiga bentuk: **am**, **is**, **are**. Pilihannya tergantung **subjek** (siapa atau apa yang dibicarakan). *I* selalu pakai **am**. Satu orang atau satu benda (he, she, it, Rina, my phone) pakai **is**. Lebih dari satu, dan juga *you*, pakai **are**. Dalam bahasa Indonesia kata ini sering tidak ada sama sekali, atau muncul sebagai *adalah*: *Saya mahasiswa* = **I am a student**."
    },
    {
      "heading": "Indonesian can drop it. English can't.",
      "en": "In Indonesian you can say *Saya lapar* with no verb. In English the sentence needs **be**. Use it before a noun, an adjective (a describing word like hungry or tired), a place, or an age.",
      "form": "subject + **am / is / are** + noun / adjective / place / age",
      "visual": {
        "type": "compare",
        "left": { "title": "Indonesian (no verb needed)", "items": ["Saya lapar.", "Dia di rumah.", "Mereka guru.", "Adikku 10 tahun."] },
        "right": { "title": "English (be is required)", "items": ["I **am** hungry.", "She **is** at home.", "They **are** teachers.", "My brother **is** 10."] },
        "caption": "Every English sentence needs a verb. Here the verb is be."
      },
      "examples": [
        { "en": "I'm hungry.", "note": "adjective" },
        { "en": "Dani is at the office.", "note": "place" },
        { "en": "My sister is twenty.", "note": "age: is twenty, not has twenty" }
      ],
      "id": "Ini kesalahan paling umum orang Indonesia. Kalimat *Saya lapar* tidak punya kata kerja, tapi bahasa Inggris **wajib** punya: **I am hungry**, bukan *I hungry*. Sama untuk tempat (*She is at home*), pekerjaan (*They are teachers*) dan umur. Umur pakai **be**, bukan *have*: *I am 25* (bukan *I have 25*)."
    },
    {
      "heading": "Negative: add not",
      "en": "To make a negative, put **not** after am, is or are. The short forms are **'m not**, **isn't**, **aren't**.",
      "form": "I**'m not** / he, she, it **isn't** / we, you, they **aren't**",
      "visual": {
        "type": "table",
        "headers": ["Subject", "Full form", "Short form"],
        "rows": [
          ["I", "I am not", "I'm not"],
          ["he / she / it", "it is not", "it isn't / it's not"],
          ["we / you / they", "you are not", "you aren't / you're not"]
        ],
        "caption": "There is no short form *amn't*. Say I'm not."
      },
      "examples": [
        { "en": "I'm not tired.", "note": "not: I amn't" },
        { "en": "She isn't at home. She's at work." },
        { "en": "We aren't late. The bus is late." }
      ],
      "id": "Untuk kalimat negatif, tambah **not** setelah am/is/are. Artinya seperti *bukan* atau *tidak*. *She isn't a doctor* = dia bukan dokter. *I'm not tired* = aku tidak capek. Ingat: tidak ada bentuk *amn't*, jadi pakai **I'm not**."
    },
    {
      "heading": "Questions and short answers",
      "en": "For a question, put **am / is / are before the subject**. Answer with a short answer: **Yes, I am.** / **No, she isn't.** In a positive short answer, don't use the short form: say *Yes, I am*, not *Yes, I'm*.",
      "form": "**Am / Is / Are** + subject + …?  →  Yes, + subject + **am/is/are**. / No, + subject + **'m not / isn't / aren't**.",
      "visual": {
        "type": "table",
        "headers": ["Question", "Yes", "No"],
        "rows": [
          ["Am I late?", "Yes, you are.", "No, you aren't."],
          ["Is he your brother?", "Yes, he is.", "No, he isn't."],
          ["Are you hungry?", "Yes, I am.", "No, I'm not."],
          ["Are they ready?", "Yes, they are.", "No, they aren't."]
        ]
      },
      "examples": [
        { "en": "Are you hungry? — Yes, I am.", "note": "not: Yes, I'm." },
        { "en": "Is your phone new? — No, it isn't." },
        { "en": "Where are my keys? — They're on the table.", "note": "question word first, then are" }
      ],
      "id": "Untuk bertanya, **tukar posisi**: am/is/are pindah ke depan subjek. *You are hungry* → **Are you hungry?** Bahasa Indonesia cukup menaikkan nada (*Kamu lapar?*), tapi bahasa Inggris harus mengubah urutan kata. Jawab dengan jawaban pendek: *Yes, I am* atau *No, I'm not*. Untuk jawaban *yes*, jangan disingkat: *Yes, I am* (bukan *Yes, I'm*)."
    }
  ],
  "when": {
    "uses": [
      { "en": "Say **who** someone is: name, job, nationality.", "example": "She's Maya. She's a doctor.", "id": "Menyebut **siapa** seseorang: nama, pekerjaan, asal negara." },
      { "en": "Describe how someone **feels** or what something is **like**.", "example": "I'm tired. The soup is hot.", "id": "Menjelaskan **perasaan** atau **keadaan**: capek, lapar, panas, bagus." },
      { "en": "Say **where** someone or something is.", "example": "Bayu is at the gym.", "id": "Menyebut **di mana** seseorang atau sesuatu berada." },
      { "en": "Say someone's **age** or where they are **from**.", "example": "I'm 19. I'm from Medan.", "id": "Menyebut **umur** atau **asal**. Umur pakai be, bukan have." }
    ],
    "signals": ["I'm …", "Are you …?", "at home / at work", "hungry, tired, happy, busy", "from …", "… years old"],
    "pairs": [
      { "a": "I'm hungry.", "b": "I have a sandwich.", "diff": "Left: a feeling → **be**. Right: owning something → **have** (unit s06).", "diff_id": "Kiri: perasaan → pakai **be**. Kanan: punya sesuatu → pakai **have**." },
      { "a": "She is a teacher.", "b": "She teaches English.", "diff": "Left: **be** + noun says what she is. Right: a normal verb says what she does. Don't mix them: *She is teach* is wrong.", "diff_id": "Kiri: be + kata benda (dia adalah guru). Kanan: kata kerja biasa (dia mengajar). Jangan digabung: *She is teach* salah." },
      { "a": "They're at home.", "b": "Are they at home?", "diff": "Left: a statement. Right: a question → **are** moves before the subject.", "diff_id": "Kiri: pernyataan. Kanan: pertanyaan, jadi **are** pindah ke depan." }
    ]
  },
  "sim": {
    "title": "Simulation: am, is or are?",
    "intro": "Pick a subject and a sentence type. Watch the form of be change.",
    "controls": [
      { "name": "who", "label": "Who?", "options": [ { "value": "i", "label": "I" }, { "value": "rina", "label": "Rina" }, { "value": "we", "label": "We" }, { "value": "you", "label": "You" } ] },
      { "name": "type", "label": "Sentence type", "options": [ { "value": "pos", "label": "Positive" }, { "value": "neg", "label": "Negative" }, { "value": "q", "label": "Question" } ] }
    ],
    "results": {
      "i|pos": { "en": "I**'m** hungry.", "note": "I → am (I'm)", "id": "Aku lapar." },
      "i|neg": { "en": "I**'m not** hungry.", "note": "I → am not (no 'amn't')", "id": "Aku tidak lapar." },
      "i|q": { "en": "**Am** I late?", "note": "Question → Am before I", "id": "Apakah aku terlambat?" },
      "rina|pos": { "en": "Rina **is** at home.", "note": "One person → is", "id": "Rina ada di rumah." },
      "rina|neg": { "en": "Rina **isn't** at home.", "note": "One person → isn't", "id": "Rina tidak ada di rumah." },
      "rina|q": { "en": "**Is** Rina at home?", "note": "Question → Is before Rina", "id": "Apakah Rina ada di rumah?" },
      "we|pos": { "en": "We**'re** students.", "note": "We → are (we're); students = more than one", "id": "Kami mahasiswa." },
      "we|neg": { "en": "We **aren't** students.", "note": "We → aren't", "id": "Kami bukan mahasiswa." },
      "we|q": { "en": "**Are** we students?", "note": "Question → Are before we", "id": "Apakah kami mahasiswa?" },
      "you|pos": { "en": "You**'re** right.", "note": "You → are, even for one person", "id": "Kamu benar." },
      "you|neg": { "en": "You **aren't** right.", "note": "You → aren't", "id": "Kamu tidak benar." },
      "you|q": { "en": "**Are** you OK?", "note": "Question → Are before you", "id": "Kamu baik-baik saja?" }
    }
  },
  "mistakes": [
    { "wrong": "I hungry.", "right": "I**'m** hungry.", "why": "English needs a verb. With adjectives, use **am / is / are**.", "why_id": "Bahasa Indonesia boleh *Saya lapar*, tapi bahasa Inggris wajib pakai **am**." },
    { "wrong": "She are my sister.", "right": "She **is** my sister.", "why": "He, she and it go with **is**.", "why_id": "*She* (satu orang) pakai **is**, bukan are." },
    { "wrong": "I have 20 years.", "right": "I**'m** 20. / I**'m** 20 years old.", "why": "For age, English uses **be**, not have.", "why_id": "Umur pakai **be**. *Saya berumur 20* = I'm 20, bukan *I have 20 years*." },
    { "wrong": "You are hungry?", "right": "**Are you** hungry?", "why": "In a question, **are** goes before the subject.", "why_id": "Untuk pertanyaan, are pindah ke depan subjek. Jangan hanya menaikkan nada seperti dalam bahasa Indonesia." },
    { "wrong": "Yes, I'm.", "right": "Yes, I **am**.", "why": "Don't use the short form at the end of a positive short answer.", "why_id": "Jawaban pendek *yes* tidak boleh disingkat: *Yes, I am*." }
  ],
  "vocab": [
    { "word": "hungry", "meaning": "lapar", "example": "Are you hungry?" },
    { "word": "tired", "meaning": "capek, lelah", "example": "I'm tired after work." },
    { "word": "busy", "meaning": "sibuk", "example": "My dad is busy today." },
    { "word": "student", "meaning": "pelajar, mahasiswa", "example": "We're students." },
    { "word": "at home", "meaning": "di rumah", "example": "She isn't at home." },
    { "word": "at work", "meaning": "di tempat kerja", "example": "Dani is at work." },
    { "word": "from", "meaning": "dari (asal)", "example": "I'm from Bali." },
    { "word": "late", "meaning": "terlambat", "example": "Sorry, I'm late." }
  ],
  "listening": [
    { "task": "type", "say": "I'm not tired." },
    { "task": "type", "say": "Are you from Jakarta?" },
    { "task": "mcq", "say": "My brother isn't at home.", "q": "What do you hear?", "options": ["My brother is at home.", "My brother isn't at home.", "My brothers aren't at home."], "answer": 1 },
    { "task": "mcq", "say": "Is Maya a teacher? No, she isn't. She's a nurse.", "q": "What is Maya's job?", "options": ["a teacher", "a nurse", "a student"], "answer": 1, "explain": "*She's a nurse* = she is a nurse." },
    { "task": "mcq", "say": "We're late! The movie starts now.", "q": "What is the problem?", "options": ["They are late.", "They are hungry.", "They aren't late."], "answer": 0, "explain": "*We're late* = we are late." }
  ],
  "practice": [
    { "type": "mcq", "q": "I ___ a student.", "options": ["am", "is", "are"], "answer": 0, "explain": "*I* always goes with **am**.", "explain_id": "*I* selalu pakai **am**." },
    { "type": "mcq", "q": "My mother ___ a teacher.", "options": ["am", "is", "are"], "answer": 1, "explain": "*My mother* = one person (she) → **is**.", "explain_id": "*My mother* = satu orang (she) → **is**." },
    { "type": "mcq", "q": "Bayu and Dani ___ at the gym.", "options": ["am", "is", "are"], "answer": 2, "explain": "Two people (they) → **are**.", "explain_id": "Dua orang (they) → **are**." },
    { "type": "gap", "q": "The coffee ___ (be) hot.", "answer": ["is", "'s", "The coffee is"], "explain": "One thing (it) → **is**.", "explain_id": "Satu benda (it) → is." },
    { "type": "gap", "q": "You ___ (be) right.", "answer": ["are", "'re", "You are", "You're"], "explain": "*You* always takes **are**, even for one person.", "explain_id": "*You* selalu pakai **are**, walaupun hanya satu orang." },
    { "type": "gap", "q": "I ___ (not / be) hungry.", "answer": ["'m not", "am not", "I'm not", "I am not"], "explain": "Negative with I → **'m not**. There is no *amn't*.", "explain_id": "Negatif untuk I → **I'm not**. Tidak ada *amn't*." },
    { "type": "gap", "q": "They ___ (not / be) at school today.", "answer": ["aren't", "are not", "'re not", "They aren't", "They're not", "They are not"], "explain": "They → **aren't**.", "explain_id": "They → aren't (are not)." },
    { "type": "gap", "q": "___ your sister at home? — Yes, she is.", "answer": ["Is"], "explain": "Question about one person → **Is** at the start.", "explain_id": "Pertanyaan tentang satu orang → **Is** di depan." },
    { "type": "mcq", "q": "Are you tired? — Yes, ___.", "options": ["I'm", "I am", "I is", "you are"], "answer": 1, "explain": "Positive short answer: **Yes, I am.** Don't shorten it.", "explain_id": "Jawaban pendek: *Yes, I am*. Jangan disingkat jadi *Yes, I'm*." },
    { "type": "order", "words": ["you", "are", "hungry"], "answer": ["Are you hungry?", "You are hungry."], "explain": "Question: **Are** + you + hungry?", "explain_id": "Pertanyaan: Are di depan, lalu subjek." },
    { "type": "order", "words": ["isn't", "office", "the", "at", "Rina"], "answer": ["Rina isn't at the office."], "explain": "Subject + **isn't** + place.", "explain_id": "Subjek + isn't + tempat." },
    { "type": "fix", "q": "My father busy today.", "answer": ["My father is busy today.", "My father's busy today."], "explain": "Add **is**: English needs a verb before an adjective.", "explain_id": "Tambahkan **is**. Kalimat bahasa Inggris wajib punya kata kerja." },
    { "type": "fix", "q": "I have 30 years old.", "answer": ["I am 30 years old.", "I'm 30 years old.", "I am 30.", "I'm 30."], "explain": "Age uses **be**: I'm 30 (years old).", "explain_id": "Umur pakai **be**, bukan have." }
  ],
  "test": [
    { "type": "mcq", "q": "It ___ cold today.", "options": ["am", "is", "are", "be"], "answer": 1, "explain": "*It* → **is**." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["We is from Bali.", "We from Bali.", "We're from Bali.", "We am from Bali."], "answer": 2, "explain": "We → **are** (we're)." },
    { "type": "mcq", "q": "Is Dani your brother? — No, ___.", "options": ["he isn't", "he not", "he aren't", "he's not brother"], "answer": 0, "explain": "Short answer: **No, he isn't.**" },
    { "type": "gap", "q": "My phone ___ (be) on the table.", "answer": ["is", "'s", "My phone is"], "explain": "One thing → **is**." },
    { "type": "gap", "q": "We ___ (not / be) late.", "answer": ["aren't", "are not", "'re not", "We aren't", "We're not", "We are not"], "explain": "We → **aren't**." },
    { "type": "gap", "q": "___ you a student? — Yes, I am.", "answer": ["Are"], "explain": "Question with you → **Are**." },
    { "type": "order", "words": ["they", "your", "are", "friends"], "answer": ["Are they your friends?", "They are your friends."], "explain": "**Are** + they + your friends?" },
    { "type": "fix", "q": "She are a good singer.", "answer": ["She is a good singer.", "She's a good singer."], "explain": "She → **is**." },
    { "type": "fix", "q": "I tired.", "answer": ["I am tired.", "I'm tired."], "explain": "Add **am**." },
    { "type": "listen", "task": "mcq", "say": "Is the shop open? No, it isn't. It's closed.", "q": "Is the shop open?", "options": ["Yes, it is.", "No, it isn't.", "We don't know."], "answer": 1, "explain": "*No, it isn't. It's closed.*" }
  ],
  "summary": {
    "en": [
      "I **am** / he, she, it **is** / we, you, they **are**.",
      "English needs be before an adjective, place, job or age: I'm hungry, She's at home, I'm 20.",
      "Negative: **'m not**, **isn't**, **aren't**.",
      "Question: **Am / Is / Are** + subject …? (Are you OK?)",
      "Short answers: Yes, I **am**. / No, I'm not. Don't say *Yes, I'm*."
    ],
    "id": [
      "I → **am**, satu orang/benda → **is**, banyak dan *you* → **are**.",
      "Bahasa Inggris wajib pakai be: *I'm hungry*, bukan *I hungry*.",
      "Umur pakai be: *I'm 20*, bukan *I have 20 years*.",
      "Negatif: tambah **not** (isn't, aren't, I'm not).",
      "Pertanyaan: am/is/are pindah ke **depan** subjek."
    ]
  }
});
