registerUnit({
  "id": "u071",
  "hook": "A new friend asks about your family. You say: *My mother is **a** teacher and my sisters are nurses.* One person → **a** teacher. Two people → nurses, with no *a* and no *some*.",
  "hook_id": "Dalam bahasa Indonesia cukup *Ibuku guru*. Dalam bahasa Inggris wajib ada **a**: *My mother is **a** teacher*. Tapi untuk jamak tidak pakai apa-apa: *My sisters are nurses*.",
  "explain": [
    {
      "heading": "Singular countable nouns need a word in front",
      "en": "A countable noun can be singular (a dog) or plural (dogs). Before a **singular** countable noun you can use **a/an**. You cannot use a singular countable noun **alone**. It needs *a*, *the*, *my*, *this*, *your*, etc. Choose **a** or **an** by the **sound**, not the letter: *an hour*, *a university*.",
      "visual": {
        "type": "table",
        "headers": ["Singular", "Plural"],
        "rows": [
          ["a dog", "dogs"],
          ["a child", "some children"],
          ["the evening", "the evenings"],
          ["this party", "these parties"],
          ["an umbrella", "two umbrellas"],
          ["an hour (h is silent)", "three hours"],
          ["a university (sounds like *you*)", "universities"]
        ],
        "caption": "Singular countable → never alone. Plural → can be alone."
      },
      "examples": [
        { "en": "Have a nice weekend!", "note": "not *Have nice weekend*" },
        { "en": "My brother never wears a helmet. It's dangerous.", "note": "not *wears helmet*" },
        { "en": "Be careful of the dog.", "note": "*the* is fine too" },
        { "en": "What a hot day!", "note": "What + a + adjective + singular noun" }
      ],
      "id": "Kata benda tunggal yang bisa dihitung **tidak boleh sendirian**. Harus ada *a/an, the, my, this*, dll. Bahasa Indonesia tidak punya aturan ini (*Dia tidak pakai helm* sudah benar), jadi orang Indonesia sering lupa: *He never wears helmet* salah, yang benar *wears **a** helmet*. Pilih *a* atau *an* berdasarkan **bunyi**: *an hour* (h tidak dibaca), *a university* (bunyinya *yu*)."
    },
    {
      "heading": "a/an to say what kind of thing or person",
      "en": "Use **a/an + noun** to say **what kind** of thing something is, or what kind of person someone is. In the **plural**, use the noun **alone**. Do not use *some* here.",
      "visual": {
        "type": "compare",
        "left": { "title": "Singular: a/an", "items": [
          "A cat is an animal.",
          "I'm an optimist.",
          "That's a nice table.",
          "Rina is a really kind person.",
          "What a lovely dress!"
        ] },
        "right": { "title": "Plural: noun alone", "items": [
          "Cats are animals.",
          "We're optimists.",
          "Those are nice chairs. (not *some nice chairs*)",
          "Rina and Sari are really kind people.",
          "What lovely shoes!"
        ] },
        "caption": "To say what something IS, use a/an (singular) or nothing (plural)."
      },
      "examples": [
        { "en": "Komodo dragons are lizards.", "note": "plural, no *some*" },
        { "en": "It's a very old house.", "note": "what kind of house" },
        { "en": "What awful weather!", "note": "uncountable → no *a*" }
      ],
      "id": "Untuk menjelaskan **jenis** sesuatu atau **sifat** seseorang, pakai *a/an* untuk tunggal: *That's **a** nice table* (itu meja yang bagus). Untuk jamak, kata bendanya saja, **tanpa some**: *Those are nice chairs*, bukan *Those are some nice chairs*. Sama juga untuk seruan: *What **a** lovely dress!* (tunggal), *What lovely shoes!* (jamak)."
    },
    {
      "heading": "Jobs and how people look",
      "en": "Use **a/an** to say what somebody's **job** is. For two or more people, use the plural alone. To describe someone's body, say *she has **a** long nose / **a** round face / blue eyes*. Do not use *the* here.",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "👩‍⚕️", "en": "She's a nurse.", "id": "Dia perawat." },
          { "emoji": "👨‍🍳", "en": "He's a chef.", "id": "Dia koki." },
          { "emoji": "👷", "en": "They're engineers.", "id": "Mereka insinyur." },
          { "emoji": "✈️", "en": "My cousin is a pilot.", "id": "Sepupuku pilot." },
          { "emoji": "🙂", "en": "Bayu has a round face and short hair.", "id": "Bayu berwajah bulat dan berambut pendek." },
          { "emoji": "👀", "en": "Lisa has big brown eyes.", "id": "Lisa bermata cokelat besar." }
        ]
      },
      "examples": [
        { "en": "My father is an engineer.", "note": "not *My father is engineer*" },
        { "en": "Would you like to be a doctor?" },
        { "en": "My parents are both teachers.", "note": "plural → no *a*" },
        { "en": "He has a long nose and dark eyes.", "note": "not *the long nose*" }
      ],
      "id": "Ini kesalahan paling umum orang Indonesia: *She is nurse*. Dalam bahasa Inggris pekerjaan **wajib** pakai *a/an*: *She is **a** nurse*. Kalau jamak, tanpa *a*: *They are nurses*. Untuk menggambarkan wajah atau tubuh, pakai *a* (bukan *the*): *He has **a** long nose* (hidungnya mancung)."
    },
    {
      "heading": "some + plural: two meanings",
      "en": "You can use **some** with plural countable nouns. (1) **some = a number of / a few / a pair of**: *I need some new sunglasses.* Often you can use *some* or leave it out. (2) **some = some but not all**: *Some students passed easily.* But do **not** use *some* for things **in general**.",
      "visual": {
        "type": "table",
        "headers": ["Meaning", "Example", "Note"],
        "rows": [
          ["a number of / a few", "I've watched some good films this month.", "not just *good films* here"],
          ["a pair of", "I need some new sunglasses.", "= a new pair"],
          ["optional", "I need (some) new clothes.", "with or without *some*"],
          ["some but not all", "Some shops close on Sunday.", "but most shops are open"],
          ["general ✗ some", "I love mangoes.", "not *I love some mangoes*"]
        ]
      },
      "examples": [
        { "en": "Some friends of mine are coming to stay.", "note": "a number of friends" },
        { "en": "Some children learn to swim very fast.", "note": "but not all children" },
        { "en": "My uncle is a writer. He writes books.", "note": "general → not *some books*" },
        { "en": "There will be rain in some places tomorrow.", "note": "not all places" }
      ],
      "id": "*Some* + jamak punya dua arti. (1) **beberapa** (jumlahnya tidak disebut): *I've watched some good films* (aku sudah nonton beberapa film bagus). (2) **sebagian, tidak semua**: *Some shops close on Sunday* (sebagian toko tutup hari Minggu). Tapi untuk hal **secara umum**, jangan pakai *some*: *I love mangoes* (aku suka mangga), bukan *I love some mangoes*."
    }
  ],
  "when": {
    "uses": [
      { "en": "Say **what kind** of thing or person: **a/an** + singular, or plural alone.", "example": "It's a quiet beach. These are quiet beaches.", "id": "Menyebut jenis/sifat: *a/an* + tunggal, atau jamak saja." },
      { "en": "Say somebody's **job**: always **a/an** in the singular.", "example": "My neighbour is a plumber.", "id": "Menyebut pekerjaan: tunggal selalu pakai *a/an*." },
      { "en": "Talk about **a number of** things (not all, not in general): **some** + plural.", "example": "I bought some postcards in Bali.", "id": "Menyebut beberapa benda (jumlah tidak disebut): *some* + jamak." },
      { "en": "Say **not all** of a group: **some** + plural.", "example": "Some people don't like durian.", "id": "Menyebut sebagian (tidak semua): *some* + jamak." },
      { "en": "Talk about things **in general**: plural **alone**, no *some*.", "example": "Mosquitoes carry diseases.", "id": "Membicarakan secara umum: jamak saja, tanpa *some*." }
    ],
    "signals": ["What a …!", "He's a / She's an + job", "has a + face / nose", "some = a few / not all", "in general → no some"],
    "pairs": [
      { "a": "She's a nurse.", "b": "They're nurses.", "diff": "Singular job → **a**. Plural → noun alone.", "diff_id": "Tunggal pakai *a*, jamak tanpa apa-apa." },
      { "a": "I bought some flowers for my mother.", "b": "I love flowers.", "diff": "Left: a number of flowers. Right: flowers **in general**, so no *some*.", "diff_id": "Kiri: beberapa bunga. Kanan: bunga secara umum, jadi tanpa *some*." },
      { "a": "Some birds can't fly.", "b": "Birds have feathers.", "diff": "Left: **not all** birds. Right: **all** birds, in general.", "diff_id": "Kiri: sebagian burung. Kanan: semua burung, secara umum." }
    ]
  },
  "sim": {
    "title": "Simulation: a/an or plural alone?",
    "intro": "Choose one or more people, and what you want to say.",
    "controls": [
      { "name": "num", "label": "How many?", "options": [
        { "value": "one", "label": "One" },
        { "value": "more", "label": "Two or more" }
      ] },
      { "name": "say", "label": "What do you say?", "options": [
        { "value": "job", "label": "Their job" },
        { "value": "kind", "label": "What kind of person" },
        { "value": "wow", "label": "An exclamation" }
      ] }
    ],
    "results": {
      "one|job": { "en": "My aunt is **a dentist**.", "note": "Singular job → a/an.", "id": "Tanteku dokter gigi." },
      "more|job": { "en": "My aunts are **dentists**.", "note": "Plural → noun alone. Not *some dentists*.", "id": "Tante-tanteku dokter gigi." },
      "one|kind": { "en": "Dani is **a very funny person**.", "note": "What kind of person → a + adjective + noun.", "id": "Dani orangnya lucu sekali." },
      "more|kind": { "en": "Dani and Sari are **very funny people**.", "note": "Plural → no a, no some. *person* → *people*.", "id": "Dani dan Sari orangnya lucu sekali." },
      "one|wow": { "en": "What **a beautiful dress**!", "note": "What + a + adjective + singular noun.", "id": "Bagus sekali gaunnya!" },
      "more|wow": { "en": "What **beautiful shoes**!", "note": "What + adjective + plural. No *a*.", "id": "Bagus sekali sepatunya!" }
    }
  },
  "mistakes": [
    { "wrong": "My mother is teacher.", "right": "My mother is **a** teacher.", "why": "Jobs need *a/an* in the singular.", "why_id": "Dalam bahasa Indonesia *Ibuku guru* sudah lengkap. Dalam bahasa Inggris wajib *a teacher*." },
    { "wrong": "I love some cats.", "right": "I love cats.", "why": "For things in general, use the plural alone. *Some* means only a number of them.", "why_id": "Untuk hal secara umum, jangan pakai *some*. *I love cats* = aku suka kucing." },
    { "wrong": "She has the long hair and the blue eyes.", "right": "She has long hair and blue eyes.", "why": "Use no article (or *a* for singular: *a long nose*) to describe someone's body. Not *the*.", "why_id": "Untuk menggambarkan fisik jangan pakai *the*. Tunggal pakai *a* (*a long nose*), jamak/uncountable tanpa apa-apa." },
    { "wrong": "Those are some nice chairs.", "right": "Those are nice chairs.", "why": "When you say what kind of thing something is, the plural stands alone.", "why_id": "Untuk menjelaskan jenis/sifat benda jamak, tidak pakai *some*." },
    { "wrong": "He's a engineer.", "right": "He's **an** engineer.", "why": "*Engineer* starts with a vowel sound → *an*.", "why_id": "*Engineer* dimulai bunyi vokal → *an*." }
  ],
  "vocab": [
    { "word": "plumber", "meaning": "tukang ledeng", "example": "We called a plumber to fix the pipe." },
    { "word": "surgeon", "meaning": "dokter bedah", "example": "Her father is a heart surgeon." },
    { "word": "journalist", "meaning": "wartawan", "example": "He's a journalist for a Jakarta newspaper." },
    { "word": "interpreter", "meaning": "penerjemah lisan", "example": "The minister needed an interpreter." },
    { "word": "optimist", "meaning": "orang yang optimis", "example": "I'm an optimist. Everything will be fine." },
    { "word": "mosquito", "meaning": "nyamuk", "example": "There's a mosquito in my room." },
    { "word": "hammer", "meaning": "palu", "example": "Can I borrow a hammer?" },
    { "word": "pigeon", "meaning": "burung merpati", "example": "Some pigeons live on our roof." }
  ],
  "listening": [
    { "task": "type", "say": "My brother is an engineer." },
    { "task": "type", "say": "Some shops close on Sunday." },
    { "task": "mcq", "say": "Rina and Bayu are doctors.", "q": "What do you hear?", "options": ["Rina and Bayu are doctors.", "Rina and Bayu are a doctors.", "Rina and Bayu are some doctors."], "answer": 0 },
    { "task": "mcq", "say": "Some of my friends don't eat meat, but most do.", "q": "Do all the speaker's friends eat meat?", "options": ["Yes, all of them.", "No, not all of them.", "No, none of them."], "answer": 1, "explain": "*Some … don't* = not all." },
    { "task": "mcq", "say": "What an amazing view!", "q": "What do you hear?", "options": ["What amazing view!", "What an amazing view!", "What a amazing view!"], "answer": 1 }
  ],
  "practice": [
    { "type": "mcq", "q": "My uncle is ___ pilot.", "options": ["a", "an", "-", "some"], "answer": 0, "explain": "Singular job → **a** pilot.", "explain_id": "Pekerjaan tunggal → *a pilot*." },
    { "type": "mcq", "q": "Sinta and Ayu are ___.", "options": ["a nurses", "some nurses", "nurses", "nurse"], "answer": 2, "explain": "Plural job → noun alone: **nurses**.", "explain_id": "Jamak → *nurses* saja." },
    { "type": "mcq", "q": "It takes ___ hour to get to the airport.", "options": ["a", "an", "-"], "answer": 1, "explain": "The *h* in *hour* is silent → vowel sound → **an**.", "explain_id": "Huruf h di *hour* tidak dibaca → *an hour*." },
    { "type": "mcq", "q": "I don't like snakes. ___ snakes are dangerous.", "options": ["Some", "A", "The all"], "answer": 0, "explain": "Not all snakes are dangerous → **Some** snakes.", "explain_id": "Sebagian ular (tidak semua) berbahaya → *Some*." },
    { "type": "gap", "q": "What ___ lovely garden! Did you plant all these flowers?", "answer": ["a"], "explain": "What + **a** + adjective + singular noun.", "explain_id": "Seruan dengan kata benda tunggal → *What a …!*" },
    { "type": "gap", "q": "Is your sister ___ architect?", "answer": ["an"], "explain": "Job, vowel sound → **an** architect.", "explain_id": "*Architect* dimulai bunyi vokal → *an*." },
    { "type": "gap", "q": "Mr Hadi has ___ (a / the) big moustache.", "answer": ["a"], "explain": "Describing a person's face → **a**, not *the*.", "explain_id": "Menggambarkan fisik → *a*, bukan *the*." },
    { "type": "gap", "q": "Komodo dragons ___ (be) lizards.", "answer": ["are"], "explain": "Plural subject, what kind of animal: **are** lizards.", "explain_id": "Subjek jamak → *are lizards*." },
    { "type": "fix", "q": "She is very nice person.", "answer": ["She is a very nice person.", "She's a very nice person."], "explain": "Singular countable *person* needs **a**.", "explain_id": "*Person* tunggal → wajib *a*." },
    { "type": "fix", "q": "My aunt is a writer. She writes some books.", "answer": ["My aunt is a writer. She writes books."], "explain": "In general (what she does) → **books**, not *some books*.", "explain_id": "Secara umum (pekerjaannya) → *books*, tanpa *some*." },
    { "type": "fix", "q": "He went out without umbrella.", "answer": ["He went out without an umbrella.", "He went out without his umbrella."], "explain": "Singular countable noun cannot stand alone → **an umbrella**.", "explain_id": "Kata benda tunggal tidak boleh sendirian → *an umbrella*." },
    { "type": "order", "words": ["friends", "some", "mine", "of", "visiting", "are", "me"], "answer": ["Some friends of mine are visiting me.", "Are some friends of mine visiting me?"], "explain": "**some** friends = a number of friends.", "explain_id": "*some friends* = beberapa teman." }
  ],
  "test": [
    { "type": "mcq", "q": "Choose the correct sentence.", "options": ["My father is engineer.", "My father is a engineer.", "My father is an engineer.", "My father is the engineer."], "answer": 2, "explain": "Job, vowel sound → **an engineer**." },
    { "type": "mcq", "q": "What ___!", "options": ["a awful shoes", "awful shoes", "an awful shoes", "the awful shoes"], "answer": 1, "explain": "Plural → no *a*: **What awful shoes!**" },
    { "type": "mcq", "q": "Which sentence talks about **not all**?", "options": ["Children like sweets.", "Some children are afraid of the dark.", "A child needs love."], "answer": 1, "explain": "**Some** children = but not all children." },
    { "type": "gap", "q": "My grandfather was ___ (a / an) farmer all his life.", "answer": ["a"], "explain": "Job, consonant sound → **a** farmer." },
    { "type": "gap", "q": "I'm going to buy ___ (some / a) new sunglasses. My old ones are broken.", "answer": ["some"], "explain": "*Sunglasses* is plural → **some** new sunglasses (= a new pair)." },
    { "type": "gap", "q": "Dian has ___ (a / the) beautiful smile.", "answer": ["a"], "explain": "Describing a person → **a** beautiful smile." },
    { "type": "fix", "q": "Cows and goats are an animals.", "answer": ["Cows and goats are animals."], "explain": "Plural → no *a/an*: **are animals**." },
    { "type": "fix", "q": "Would you like to be journalist?", "answer": ["Would you like to be a journalist?"], "explain": "Job → **a** journalist." },
    { "type": "order", "words": ["really", "people", "they", "kind", "are"], "answer": ["They are really kind people.", "Are they really kind people?", "They really are kind people."], "explain": "Plural → *people* alone, no *a*." },
    { "type": "listen", "task": "type", "say": "She's a very good cook.", "explain": "*a very good cook*: what kind of person she is." }
  ],
  "summary": {
    "en": [
      "A singular countable noun needs **a/an, the, my, this**… It never stands alone.",
      "Choose **a** or **an** by sound: *an hour*, *a university*.",
      "To say what kind of thing/person: **a/an** + singular, or **plural alone** (no *some*).",
      "Jobs: **She's a nurse.** / **They're nurses.** Body: **He has a long nose.**",
      "**some** + plural = a number of / a few, or not all. Not for things in general: *I love cats*."
    ],
    "id": [
      "Kata benda tunggal yang bisa dihitung wajib pakai *a/an, the, my*…",
      "*a* atau *an* tergantung bunyi: *an hour*, *a university*.",
      "Jenis/sifat: *a/an* + tunggal, atau jamak saja tanpa *some*.",
      "Pekerjaan wajib *a/an*: *She's a nurse*, bukan *She's nurse*.",
      "*some* = beberapa / sebagian. Untuk hal umum tanpa *some*: *I love cats*."
    ]
  }
});
