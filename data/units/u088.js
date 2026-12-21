registerUnit({
  "id": "u088",
  "hook": "Your teacher asks about the class trip. You say: *Most **of** the students came, but some **of** them were late.* Then a friend says: *Most students like trips.* Why **of** in your sentence but not in your friend's? Your friend means students **in general**. You mean **one known group**.",
  "hook_id": "*Most students like trips* = kebanyakan siswa (secara umum) suka jalan-jalan. *Most **of the** students came* = kebanyakan dari siswa **itu** (kelompok tertentu) datang. Kata **of** muncul kalau kita membicarakan kelompok yang **sudah jelas**, mirip 'sebagian **dari**…' dalam bahasa Indonesia.",
  "explain": [
    {
      "heading": "all / most / some / no + noun: general meaning",
      "en": "We can put **all, most, some, any, no, much, many, (a) little, (a) few** straight before a noun. This gives a **general** meaning: people or things in general. Do not use *of* here.",
      "form": "**some / most / all / many / no** + noun (general)",
      "examples": [
        { "en": "Most Indonesians eat rice every day.", "note": "Indonesians in general → no of" },
        { "en": "Some fruit is very expensive in the rainy season.", "note": "not *some of fruit*" },
        { "en": "All babies need sleep." },
        { "en": "I have no time today.", "note": "no + noun" }
      ],
      "id": "Kata-kata seperti **all, most, some, many, no** bisa langsung diikuti kata benda untuk makna **umum**: *Most Indonesians eat rice* = kebanyakan orang Indonesia (secara umum). Di sini **tidak pakai of**. *Some of people* salah."
    },
    {
      "heading": "… of + the / my / these …: a specific group",
      "en": "When you mean a **specific, known group**, use **of** + the / this / that / these / those / my / your… You cannot say *some of people* or *most of time*. You need *the* (or *my*, *these*…) after *of*. After **all** and **half**, *of* is optional.",
      "form": "**some / most / none / any / many of** + the / my / these … + noun",
      "visual": {
        "type": "compare",
        "left": { "title": "general (no of)", "items": ["**Most** shops close at 9.", "**Some** people hate durian.", "**All** flowers need water."] },
        "right": { "title": "specific group (of the / my…)", "items": ["**Most of the** shops in my street close at 9.", "**Some of the** people at the party hated durian.", "**All (of) these** flowers need water."] },
        "caption": "No *of* for things in general. *of the / my / these* for a known group."
      },
      "examples": [
        { "en": "None of my friends live in Surabaya.", "note": "a specific group: my friends" },
        { "en": "I spent most of the weekend at home.", "note": "not *most of weekend*" },
        { "en": "Half (of) this cake is for you.", "note": "of is optional after all / half" }
      ],
      "id": "Kalau kelompoknya **tertentu/sudah jelas**, pakai **of + the/my/these…**: *Some of the people at the party* = sebagian dari orang-orang di pesta itu. Setelah *of* harus ada *the, my, these* dll. Jadi *most of the time*, bukan *most of time*. Setelah **all** dan **half**, *of* boleh dipakai atau dibuang."
    },
    {
      "heading": "… of + it / us / you / them",
      "en": "Before the pronouns **it, us, you, them**, you **must** use *of*, even after all and half.",
      "form": "**all / some / most / none / half of** + it / us / you / them",
      "visual": {
        "type": "table",
        "headers": ["", "+ it", "+ us / you / them"],
        "rows": [
          ["all", "all of it", "all of us"],
          ["most", "most of it", "most of them"],
          ["some", "some of it", "some of you"],
          ["none", "none of it", "none of them"],
          ["half", "half of it", "half of us"]
        ],
        "caption": "Never *all us* or *half it*."
      },
      "examples": [
        { "en": "\"Did you eat the rendang?\" \"Some of it. Not all of it.\"" },
        { "en": "All of us were tired after the hike.", "note": "not *all us*" },
        { "en": "I bought ten mangoes, but half of them were bad.", "note": "not *half them*" }
      ],
      "id": "Sebelum **it, us, you, them**, *of* **wajib**: *all of us* (kami semua), *half of it* (setengahnya). *All us* atau *half it* salah."
    },
    {
      "heading": "Using some / most / none alone",
      "en": "You can also use **some, most, none, half, all** etc. **alone**, without a noun, when the noun is clear. Say *half* (not *the half*).",
      "examples": [
        { "en": "Some students take the bus, and some walk.", "note": "some = some students" },
        { "en": "A few cafés were open, but most were closed.", "note": "most = most of them" },
        { "en": "I need some money. Can you lend me half?", "note": "not *the half*" },
        { "en": "\"How many tickets are left?\" \"None.\"" }
      ],
      "id": "Kata-kata ini bisa berdiri **sendiri** tanpa kata benda kalau maksudnya sudah jelas: *A few cafés were open, but most were closed* (sebagian besar tutup). Bilang *half*, bukan *the half*."
    }
  ],
  "when": {
    "uses": [
      { "en": "You talk about people or things **in general** → word + noun, no *of*.", "example": "Many people work on Saturdays.", "id": "Membicarakan orang/benda **secara umum** → tanpa *of*." },
      { "en": "You talk about part of a **specific, known group** → word + **of the / my / these**.", "example": "Many of the people in my office work on Saturdays.", "id": "Sebagian dari kelompok **tertentu** → *of the / my / these*." },
      { "en": "The group is a **pronoun** (it, us, you, them) → you must use *of*.", "example": "Some of us want to go home.", "id": "Kelompoknya berupa **kata ganti** → *of* wajib." },
      { "en": "The noun is already clear → use the word **alone**.", "example": "Most of the guests left early, but some stayed.", "id": "Kata bendanya sudah jelas → pakai kata itu **saja**." }
    ],
    "signals": ["in general", "the / this / my / these after of", "it / us / you / them", "half", "none"],
    "pairs": [
      { "a": "Some people like durian.", "b": "Some of the people at the party liked durian.", "diff": "Left: people **in general**. Right: a **specific group** → of the.", "diff_id": "Kiri: orang secara umum. Kanan: orang-orang di pesta itu → *of the*." },
      { "a": "Most of the time I work from home.", "b": "Most of time I work from home.", "diff": "Right is **wrong**. After *of* you need *the*: **most of the time**.", "diff_id": "Kanan salah. Setelah *of* butuh *the*." },
      { "a": "All my friends came.", "b": "All of us came.", "diff": "Before *my* → *of* optional. Before **us / them / it** → *of* is a must.", "diff_id": "Sebelum *my*, *of* boleh dibuang. Sebelum *us/them/it*, *of* wajib." }
    ]
  },
  "sim": {
    "title": "Simulation: of or no of?",
    "intro": "Pick a word and the kind of group. See when of appears.",
    "controls": [
      { "name": "word", "label": "Word", "options": [
        { "value": "some", "label": "some" },
        { "value": "most", "label": "most" },
        { "value": "none", "label": "no / none" },
        { "value": "all", "label": "all" }
      ] },
      { "name": "group", "label": "Group", "options": [
        { "value": "general", "label": "people in general" },
        { "value": "specific", "label": "the people in my class" },
        { "value": "pronoun", "label": "them" }
      ] }
    ],
    "results": {
      "some|general": { "en": "**Some people** learn languages quickly.", "note": "General → no of", "id": "Sebagian orang cepat belajar bahasa." },
      "some|specific": { "en": "**Some of the people** in my class speak Japanese.", "note": "Specific group → some of the", "id": "Sebagian orang di kelasku bisa bahasa Jepang." },
      "some|pronoun": { "en": "**Some of them** speak Japanese.", "note": "Pronoun → of", "id": "Sebagian dari mereka bisa bahasa Jepang." },
      "most|general": { "en": "**Most people** have a phone.", "note": "General → no of", "id": "Kebanyakan orang punya ponsel." },
      "most|specific": { "en": "**Most of the people** in my class have a laptop.", "note": "Specific group → most of the", "id": "Kebanyakan orang di kelasku punya laptop." },
      "most|pronoun": { "en": "**Most of them** have a laptop.", "note": "Pronoun → of", "id": "Kebanyakan dari mereka punya laptop." },
      "none|general": { "en": "**No** student wants homework in the holidays.", "note": "General → no + noun (not *none students*)", "id": "Tidak ada siswa yang mau PR saat liburan." },
      "none|specific": { "en": "**None of the people** in my class smoke.", "note": "Specific group → none of the", "id": "Tidak ada satu pun orang di kelasku yang merokok." },
      "none|pronoun": { "en": "**None of them** smoke.", "note": "Pronoun → none of", "id": "Tidak ada satu pun dari mereka yang merokok." },
      "all|general": { "en": "**All people** need friends.", "note": "General → no of", "id": "Semua orang butuh teman." },
      "all|specific": { "en": "**All (of) the people** in my class passed the test.", "note": "After all, of is optional before the", "id": "Semua orang di kelasku lulus ujian." },
      "all|pronoun": { "en": "**All of them** passed the test.", "note": "Before them, of is a must (not *all them*)", "id": "Mereka semua lulus ujian." }
    }
  },
  "mistakes": [
    { "wrong": "Some of people don't like spicy food.", "right": "**Some people** don't like spicy food.", "why": "General meaning → no *of*. *of* needs *the / my / these* after it.", "why_id": "Makna umum → tanpa *of*. Kalau pakai *of*, harus ada *the/my/these* setelahnya." },
    { "wrong": "I was sick, so I stayed in bed most of day.", "right": "…most of **the** day.", "why": "After *of*, use **the** (or my, this…).", "why_id": "Setelah *of* harus ada *the*: *most of the day*." },
    { "wrong": "All us went to the beach.", "right": "All **of** us went to the beach.", "why": "Before us / you / them / it, you must use *of*.", "why_id": "Sebelum *us/them/it*, *of* wajib." },
    { "wrong": "I ate the half of the pizza.", "right": "I ate **half** (of) the pizza.", "why": "Say **half**, not *the half*.", "why_id": "Bilang *half*, bukan *the half*." },
    { "wrong": "None people came to the meeting.", "right": "**No** people came. / **None of the** people came. / **Nobody** came.", "why": "Use **no** + noun, or **none of** + the…", "why_id": "Pakai *no* + kata benda, atau *none of the* + kata benda." }
  ],
  "vocab": [
    { "word": "most", "meaning": "kebanyakan, sebagian besar", "example": "Most shops open at ten." },
    { "word": "some of", "meaning": "sebagian dari", "example": "Some of my friends are teachers." },
    { "word": "none of", "meaning": "tidak satu pun dari", "example": "None of the buses were on time." },
    { "word": "half", "meaning": "setengah, separuh", "example": "Half of the class was absent." },
    { "word": "the rest", "meaning": "sisanya", "example": "I ate half and gave you the rest." },
    { "word": "packet", "meaning": "bungkus", "example": "He ate a whole packet of crackers." },
    { "word": "in general", "meaning": "secara umum", "example": "In general, people like holidays." },
    { "word": "guest", "meaning": "tamu", "example": "Most of the guests arrived late." }
  ],
  "listening": [
    { "task": "type", "say": "Most of my friends live in Jakarta." },
    { "task": "type", "say": "None of us were ready." },
    { "task": "mcq", "say": "Some of the shops in our street are closed today.", "q": "What is closed?", "options": ["All shops everywhere", "Some shops in general", "Part of a specific group of shops"], "answer": 2, "explain": "*Some of the shops in our street* = part of a known group." },
    { "task": "mcq", "say": "I've only read half of it.", "q": "What do you hear?", "options": ["I've only read half it.", "I've only read half of it.", "I've only read the half of it."], "answer": 1 },
    { "task": "mcq", "say": "A few students passed, but most failed.", "q": "How many students failed?", "options": ["A few", "Most of them", "None of them"], "answer": 1, "explain": "*most* alone = most of the students." }
  ],
  "practice": [
    { "type": "mcq", "q": "___ children love ice cream.", "options": ["Most of", "Most", "The most of"], "answer": 1, "explain": "Children in general → **Most** (no of).", "explain_id": "Anak-anak secara umum → *Most*, tanpa *of*." },
    { "type": "mcq", "q": "___ the children in my street go to the same school.", "options": ["Most", "Most of", "Most the"], "answer": 1, "explain": "A specific group (*the children in my street*) → **Most of** the.", "explain_id": "Kelompok tertentu → *Most of the*." },
    { "type": "mcq", "q": "\"Do you like these songs?\" \"___ them. Not all.\"", "options": ["Some", "Some of", "Some the"], "answer": 1, "explain": "Before *them* → **Some of**.", "explain_id": "Sebelum *them* → *Some of*." },
    { "type": "mcq", "q": "Which is correct?", "options": ["Half this money is mine.", "The half this money is mine.", "Half it is mine."], "answer": 0, "explain": "**Half (of) this** money. Not *the half*; before *it* you need *of*.", "explain_id": "*Half (of) this money*. Bukan *the half*, dan *half of it*." },
    { "type": "gap", "q": "I spent ___ my holiday at my grandmother's house. (most)", "answer": ["most of"], "explain": "Specific (*my holiday*) → **most of** my holiday.", "explain_id": "Liburanku (tertentu) → *most of*." },
    { "type": "gap", "q": "___ us want to watch the match. (all)", "answer": ["All of"], "explain": "Before *us* → **All of**.", "explain_id": "Sebelum *us* → *All of*." },
    { "type": "gap", "q": "I made sambal, but ___ my friends could eat it. It was too hot! (none)", "answer": ["none of"], "explain": "Specific group (*my friends*) → **none of**.", "explain_id": "*none of my friends* = tidak satu pun temanku." },
    { "type": "gap", "q": "Some people like coffee, and ___ like tea. (some)", "answer": ["some", "others"], "explain": "*some* alone = some people.", "explain_id": "*some* berdiri sendiri = sebagian orang." },
    { "type": "order", "words": ["of", "most", "the", "were", "closed", "shops"], "answer": ["Most of the shops were closed."], "explain": "most **of the** + noun.", "explain_id": "*most of the* + kata benda." },
    { "type": "order", "words": ["any", "of", "do", "speak", "you", "Korean"], "answer": ["Do any of you speak Korean?"], "explain": "**any of you** (said to a group).", "explain_id": "*any of you* = ada di antara kalian yang…" },
    { "type": "fix", "q": "Many of students in this school come by motorbike.", "answer": ["Many of the students in this school come by motorbike.", "Many students in this school come by motorbike."], "explain": "After *of* you need **the**: many of the students.", "explain_id": "Setelah *of* butuh *the*." },
    { "type": "fix", "q": "I bought a big bag of rambutans and ate half them.", "answer": ["I bought a big bag of rambutans and ate half of them."], "explain": "Before *them* → **half of them**.", "explain_id": "Sebelum *them* → *half of them*." }
  ],
  "test": [
    { "type": "mcq", "q": "___ birds can fly, but penguins can't.", "options": ["Most of", "Most", "The most", "Most of the all"], "answer": 1, "explain": "Birds in general → **Most** (no of)." },
    { "type": "mcq", "q": "I didn't like ___ the food at the wedding.", "options": ["any", "any of", "any the", "of any"], "answer": 1, "explain": "Specific (*the food at the wedding*) → **any of** the." },
    { "type": "mcq", "q": "\"How much of the cake is left?\" \"___. We ate it all.\"", "options": ["No", "None", "None of", "Nothing of"], "answer": 1, "explain": "Alone, without a noun → **None**." },
    { "type": "mcq", "q": "Which is correct?", "options": ["Some of them are very old.", "Some them are very old.", "Some of they are very old.", "Some the them are very old."], "answer": 0, "explain": "**some of them** (them after of)." },
    { "type": "gap", "q": "I've read ___ these books, but not all of them. (some)", "answer": ["some of"], "explain": "Specific (*these books*) → **some of**." },
    { "type": "gap", "q": "Bayu cooked dinner for ___ us. (all)", "answer": ["all of"], "explain": "Before *us* → **all of**." },
    { "type": "order", "words": ["none", "of", "my", "can", "swim", "cousins"], "answer": ["None of my cousins can swim."], "explain": "**none of my** + noun." },
    { "type": "fix", "q": "Most of time I take the train to work.", "answer": ["Most of the time I take the train to work.", "Most of the time, I take the train to work."], "explain": "**most of the time** (the after of)." },
    { "type": "fix", "q": "Some of people are afraid of flying.", "answer": ["Some people are afraid of flying."], "explain": "General → **some people** (no of)." },
    { "type": "listen", "task": "type", "say": "Half of them were late.", "explain": "*half of them* (of before them)." }
  ],
  "summary": {
    "en": [
      "**General** meaning: word + noun, no of → *most people*, *some fruit*, *all babies*, *no time*.",
      "**Specific group**: word + **of the / my / these** → *most of the people in my class*.",
      "Never *some of people* or *most of time*: after *of* put *the / my / these*.",
      "Before **it / us / you / them** you must use of → *all of us*, *half of it*.",
      "Use the word **alone** when the noun is clear → *Some came, but most didn't*. Say *half*, not *the half*."
    ],
    "id": [
      "Makna **umum** → tanpa *of*: *most people* (kebanyakan orang).",
      "Kelompok **tertentu** → *of the / my / these*: *most of the people in my class*.",
      "Setelah *of* harus ada *the/my/these*. *Most of time* salah.",
      "Sebelum *it/us/you/them*, *of* wajib: *all of us*, *half of it*.",
      "Bisa dipakai sendiri tanpa kata benda: *most were closed*. Bilang *half*, bukan *the half*."
    ]
  }
});
