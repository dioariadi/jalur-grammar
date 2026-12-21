registerUnit({
  "id": "u086",
  "hook": "Your mother asks: *What did you buy at the mall?* You bought nothing. In Indonesian you say *Tidak beli apa-apa*: two negative ideas together. But English uses **only one** negative: *I didn't buy **anything**.* or *I bought **nothing**.* Never *I didn't buy nothing*.",
  "hook_id": "Bahasa Indonesia sering memakai dua kata negatif bersama: *tidak … apa-apa*, *tidak ada siapa-siapa*. Bahasa Inggris standar **hanya boleh satu** negatif: *not + anything* **atau** *nothing*. Unit ini membahas *no, none, nothing, nobody, nowhere* dan bedanya dengan *any*.",
  "explain": [
    {
      "heading": "no + noun, and none",
      "en": "**no + noun** means **not a** or **not any**: *There was no bus* = There wasn't a bus. You can put *no + noun* at the start of a sentence. **None** is used **without a noun**, or as **none of** + the / my / it / them. After **none of + plural**, the verb can be singular or plural.",
      "visual": {
        "type": "table",
        "headers": ["Form", "Example", "= with not … any"],
        "rows": [
          ["no + noun", "There was **no** bus.", "There wasn't a bus."],
          ["no + noun", "There were **no** shops open.", "There weren't any shops open."],
          ["no + noun (start)", "**No** reason was given.", "-"],
          ["none (alone)", "How much money do you have? **None**.", "I don't have any."],
          ["none (alone)", "All the tickets are sold. There are **none** left.", "There aren't any left."],
          ["none of …", "**None of** the students was / were late.", "Not one of the students …"]
        ]
      },
      "examples": [
        { "en": "Sorry, I have no time today.", "note": "= I don't have any time" },
        { "en": "Sari will have no problem finding a job.", "note": "= won't have any problem" },
        { "en": "How many cousins do you have? None.", "note": "none = no cousins" },
        { "en": "This money is all yours. None of it is mine.", "note": "none of it" }
      ],
      "id": "**no + kata benda** = *tidak ada*: *There was no bus* (tidak ada bus). Bisa di awal kalimat: *No reason was given* (tidak ada alasan yang diberikan). **None** dipakai **tanpa kata benda** (*None* = tidak ada / tidak satu pun), atau **none of** + *the/my/them*. *How many? None.* (Berapa? Tidak ada sama sekali.)"
    },
    {
      "heading": "nothing, nobody, no-one, nowhere",
      "en": "**nothing** (no thing), **nobody / no-one** (no person), **nowhere** (no place). You can use them at the **start** of a sentence, **alone** as short answers, or **after a verb** (especially *be* and *have*). They mean **not + anything / anybody / anywhere**. Do **not** use a negative verb with them.",
      "visual": {
        "type": "compare",
        "left": { "title": "no-word + positive verb", "items": [
          "I said nothing.",
          "Rina told nobody about her plan.",
          "They have nowhere to live.",
          "Nobody knows the answer."
        ] },
        "right": { "title": "not + any-word (same meaning)", "items": [
          "I didn't say anything.",
          "Rina didn't tell anybody about her plan.",
          "They don't have anywhere to live.",
          "(nobody at the start: no *any* version)"
        ] },
        "caption": "Choose ONE way. ✗ *I didn't say nothing.*"
      },
      "examples": [
        { "en": "What happened? Nothing.", "note": "short answer" },
        { "en": "Where are you going? Nowhere. I'm staying home.", "note": "short answer" },
        { "en": "The house is empty. There's nobody living there.", "note": "after *be*" },
        { "en": "We had nothing to eat all day.", "note": "after *have*" }
      ],
      "id": "*nothing* = tidak ada apa-apa, *nobody/no-one* = tidak ada siapa-siapa, *nowhere* = tidak ke/di mana-mana. Kata-kata ini **sudah negatif**, jadi kata kerjanya **positif**: *I said nothing* = *I didn't say anything*. Jangan dicampur: *I didn't say nothing* salah dalam bahasa Inggris standar, walaupun terjemahan langsung dari *Aku tidak bilang apa-apa*."
    },
    {
      "heading": "nobody … they / them / their",
      "en": "After **nobody / no-one** we often use **they / them / their**, because the person could be a man or a woman. The verb after *nobody* is singular.",
      "form": "nobody **is** … + **they / them / their**",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "📚", "en": "Nobody in the class did their homework.", "id": "Tidak ada murid yang mengerjakan PR-nya." },
          { "emoji": "🙂", "en": "Nobody is perfect, are they?", "id": "Tidak ada orang yang sempurna, kan?" },
          { "emoji": "📢", "en": "No-one did what I asked them to do.", "id": "Tidak ada yang melakukan yang kuminta." }
        ]
      },
      "examples": [
        { "en": "Nobody brought their passport. What a disaster!", "note": "their" },
        { "en": "No-one has phoned, have they?", "note": "singular verb *has*, then *they*" }
      ],
      "id": "Setelah *nobody/no-one* biasanya pakai **they/them/their** (netral, bisa laki-laki atau perempuan). Kata kerjanya tetap tunggal: *Nobody **is** perfect*."
    },
    {
      "heading": "no- or any-?",
      "en": "**no-** words mean **zero**: nothing, nobody. **any-** in a positive sentence means **it doesn't matter which / what / who** (see unit 85). The two meanings are very different.",
      "visual": {
        "type": "table",
        "headers": ["no- (zero)", "any- (it doesn't matter)"],
        "rows": [
          ["There was **no** bus, so we walked.", "You can take **any** bus. They all go to the centre."],
          ["What do you want to eat? **Nothing**. I'm full.", "I'm starving. I could eat **anything**."],
          ["It's a hard job. **Nobody** wants to do it.", "It's an easy job. **Anybody** can do it."],
          ["We had **nowhere** to sit.", "Sit **anywhere** you like."]
        ]
      },
      "examples": [
        { "en": "No student can use a phone in the exam.", "note": "zero students" },
        { "en": "Any student can join the club.", "note": "it doesn't matter which student" }
      ],
      "id": "**no-** = **nol / tidak ada sama sekali**. **any-** di kalimat positif = **mana/apa/siapa saja**. *Nobody can do it* (tidak ada yang bisa) vs *Anybody can do it* (siapa saja bisa). Artinya berlawanan!"
    }
  ],
  "when": {
    "uses": [
      { "en": "Zero of something, with a noun → **no + noun** (positive verb).", "example": "There's no sugar in my coffee.", "id": "Tidak ada + kata benda → *no + noun*." },
      { "en": "Zero, **without a noun** (short answer or at the end) → **none** / **none of …**.", "example": "How many emails did you get? None.", "id": "Tanpa kata benda → *none*." },
      { "en": "Zero things / people / places → **nothing / nobody / nowhere** + positive verb.", "example": "Nobody answered the phone.", "id": "Tidak ada apa/siapa/di mana → *nothing/nobody/nowhere*." },
      { "en": "With a **negative verb** (not, n't), use **any-** instead.", "example": "I didn't see anybody.", "id": "Kalau sudah ada *not*, pakai *any-*." },
      { "en": "**It doesn't matter which** → any- (not no-).", "example": "Ask anyone. They'll know.", "id": "Siapa/apa saja → *any-*." }
    ],
    "signals": ["no + noun", "None. (short answer)", "none of the / none of them", "nothing / nobody / no-one / nowhere", "one negative only"],
    "pairs": [
      { "a": "I have no money.", "b": "How much money do you have? None.", "diff": "*no* + noun. *none* = without a noun.", "diff_id": "*no* diikuti kata benda. *none* berdiri sendiri." },
      { "a": "I said nothing.", "b": "I didn't say anything.", "diff": "Same meaning. One negative each: *nothing* OR *not … anything*.", "diff_id": "Artinya sama. Masing-masing hanya satu negatif." },
      { "a": "Nobody can fix it.", "b": "Anybody can fix it.", "diff": "*Nobody* = zero people. *Anybody* = it doesn't matter who.", "diff_id": "*Nobody* = tidak ada yang bisa. *Anybody* = siapa saja bisa." }
    ]
  },
  "sim": {
    "title": "Simulation: nothing, none, or not … any?",
    "intro": "Pick the kind of answer and what is missing.",
    "controls": [
      { "name": "how", "label": "How do you say it?", "options": [
        { "value": "short", "label": "Short answer" },
        { "value": "no", "label": "Sentence with a no-word" },
        { "value": "notany", "label": "Sentence with not + any-" }
      ] },
      { "name": "what", "label": "What is zero?", "options": [
        { "value": "thing", "label": "things" },
        { "value": "person", "label": "people" },
        { "value": "place", "label": "places" },
        { "value": "ticket", "label": "tickets (a noun)" }
      ] }
    ],
    "results": {
      "short|thing": { "en": "What did you buy? **Nothing.**", "note": "Short answer → nothing.", "id": "Beli apa? Tidak beli apa-apa." },
      "short|person": { "en": "Who called? **Nobody.**", "note": "Short answer → nobody / no-one.", "id": "Siapa yang menelepon? Tidak ada." },
      "short|place": { "en": "Where are you going? **Nowhere.**", "note": "Short answer → nowhere.", "id": "Mau ke mana? Tidak ke mana-mana." },
      "short|ticket": { "en": "How many tickets are left? **None.**", "note": "No noun after it → none.", "id": "Tiketnya sisa berapa? Tidak ada." },
      "no|thing": { "en": "I bought **nothing**.", "note": "no-word + positive verb.", "id": "Aku tidak membeli apa-apa." },
      "no|person": { "en": "**Nobody** called this morning.", "note": "no-word at the start + positive verb.", "id": "Tadi pagi tidak ada yang menelepon." },
      "no|place": { "en": "We have **nowhere** to stay tonight.", "note": "have + nowhere.", "id": "Malam ini kami tidak punya tempat menginap." },
      "no|ticket": { "en": "There are **no** tickets left.", "note": "no + noun.", "id": "Tiketnya sudah habis." },
      "notany|thing": { "en": "I didn't buy **anything**.", "note": "not + anything (one negative).", "id": "Aku tidak membeli apa-apa." },
      "notany|person": { "en": "I didn't get a call from **anybody**.", "note": "not + anybody.", "id": "Aku tidak ditelepon siapa pun." },
      "notany|place": { "en": "We don't have **anywhere** to stay tonight.", "note": "not + anywhere.", "id": "Kami tidak punya tempat menginap." },
      "notany|ticket": { "en": "There aren't **any** tickets left.", "note": "not + any + noun.", "id": "Tidak ada tiket tersisa." }
    }
  },
  "mistakes": [
    { "wrong": "I didn't see nobody.", "right": "I didn't see **anybody**. / I saw **nobody**.", "why": "Only one negative in standard English.", "why_id": "Hanya satu negatif. Terjemahan langsung *tidak lihat siapa-siapa* jangan jadi dua negatif." },
    { "wrong": "I don't have no money.", "right": "I don't have **any** money. / I have **no** money.", "why": "*don't* + *no* = two negatives.", "why_id": "*don't* sudah negatif, jadi pakai *any*." },
    { "wrong": "How many brothers do you have? No.", "right": "How many brothers do you have? **None**.", "why": "Without a noun, use *none*.", "why_id": "Tanpa kata benda, jawabannya *none*." },
    { "wrong": "There was none bus, so we walked.", "right": "There was **no** bus, so we walked.", "why": "Before a noun, use *no*.", "why_id": "Sebelum kata benda pakai *no*, bukan *none*." },
    { "wrong": "Nobody didn't come to the meeting.", "right": "**Nobody** came to the meeting.", "why": "*Nobody* is already negative → positive verb.", "why_id": "*Nobody* sudah negatif, kata kerjanya positif." }
  ],
  "vocab": [
    { "word": "nothing", "meaning": "tidak ada apa-apa", "example": "There's nothing in the box." },
    { "word": "nobody / no-one", "meaning": "tidak ada seorang pun", "example": "Nobody was home." },
    { "word": "nowhere", "meaning": "tidak di/ke mana pun", "example": "There's nowhere to park." },
    { "word": "none", "meaning": "tidak ada / tidak satu pun", "example": "None of my friends smoke." },
    { "word": "empty", "meaning": "kosong", "example": "The fridge is empty. There's nothing in it." },
    { "word": "silence", "meaning": "keheningan", "example": "Nobody said anything. There was silence." },
    { "word": "option", "meaning": "pilihan", "example": "We had no option. We had to wait." },
    { "word": "trouble", "meaning": "kesulitan", "example": "She had no trouble finding the hotel." }
  ],
  "listening": [
    { "task": "type", "say": "There's nobody in the office." },
    { "task": "type", "say": "None of my friends came." },
    { "task": "mcq", "say": "We had nowhere to sit, so we stood.", "q": "Why did they stand?", "options": ["They liked standing.", "There were no seats.", "The seats were dirty."], "answer": 1 },
    { "task": "mcq", "say": "How much rice is left? None.", "q": "How much rice is left?", "options": ["a little", "a lot", "zero"], "answer": 2 },
    { "task": "mcq", "say": "It's very easy. Anybody can do it.", "q": "What does the speaker mean?", "options": ["Nobody can do it.", "It doesn't matter who: everyone can do it.", "Only one person can do it."], "answer": 1 }
  ],
  "practice": [
    { "type": "mcq", "q": "There were ___ taxis at the airport, so we took the train.", "options": ["no", "none", "any"], "answer": 0, "explain": "Before a noun → **no** taxis.", "explain_id": "Sebelum kata benda → *no*." },
    { "type": "mcq", "q": "How many photos did you take? ___.", "options": ["No", "None", "Nothing"], "answer": 1, "explain": "No noun after it, about photos → **None**.", "explain_id": "Tanpa kata benda → *None*." },
    { "type": "mcq", "q": "I knocked on the door, but ___ answered.", "options": ["anybody", "nobody", "somebody didn't"], "answer": 1, "explain": "Positive verb *answered* → **nobody**.", "explain_id": "Kata kerja positif → *nobody*." },
    { "type": "mcq", "q": "I didn't do ___ special at the weekend.", "options": ["nothing", "anything", "none"], "answer": 1, "explain": "*didn't* is negative → **anything**.", "explain_id": "Sudah ada *didn't* → *anything*." },
    { "type": "gap", "q": "Where did you go last night? ___. I stayed at home. (no- + where)", "answer": ["Nowhere"], "explain": "Short answer about place → **Nowhere**.", "explain_id": "Jawaban singkat tempat → *Nowhere*." },
    { "type": "gap", "q": "All the cakes are gone. There are ___ left. (no / none)", "answer": ["none"], "explain": "No noun after it → **none** left.", "explain_id": "Tanpa kata benda → *none*." },
    { "type": "gap", "q": "Nobody in my family remembered ___ umbrella. (his / their)", "answer": ["their"], "explain": "After *nobody* → **their**.", "explain_id": "Setelah *nobody* → *their*." },
    { "type": "gap", "q": "The test was so easy that ___ could pass it. (nobody / anybody)", "answer": ["anybody", "anyone"], "explain": "It doesn't matter who → **anybody**.", "explain_id": "Siapa saja → *anybody*." },
    { "type": "fix", "q": "She didn't tell nobody about the party.", "answer": ["She didn't tell anybody about the party.", "She didn't tell anyone about the party.", "She told nobody about the party.", "She told no-one about the party.", "She told no one about the party."], "explain": "One negative only: **didn't … anybody** or **told nobody**.", "explain_id": "Hanya satu negatif." },
    { "type": "fix", "q": "There's none milk in the fridge.", "answer": ["There's no milk in the fridge.", "There is no milk in the fridge.", "There isn't any milk in the fridge."], "explain": "Before a noun → **no**.", "explain_id": "Sebelum kata benda → *no*." },
    { "type": "fix", "q": "Nothing didn't happen.", "answer": ["Nothing happened."], "explain": "*Nothing* is negative → positive verb.", "explain_id": "*Nothing* sudah negatif → kata kerja positif." },
    { "type": "order", "words": ["of", "none", "students", "the", "late", "were"], "answer": ["None of the students were late."], "explain": "**none of** + the + plural.", "explain_id": "*none of the students*." }
  ],
  "test": [
    { "type": "mcq", "q": "I'm not hungry. I want ___ to eat.", "options": ["anything", "nothing", "none", "no"], "answer": 1, "explain": "Positive verb *want* + zero → **nothing**." },
    { "type": "mcq", "q": "How much luggage do you have? ___.", "options": ["No", "None", "Nothing luggage", "Any"], "answer": 1, "explain": "No noun → **None**." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["I can't find my keys nowhere.", "I don't can find my keys anywhere.", "I can't find my keys anywhere.", "I can't find nowhere my keys."], "answer": 2, "explain": "*can't* + **anywhere** (one negative)." },
    { "type": "gap", "q": "There were ___ seats on the train, so I stood. (no / none)", "answer": ["no"], "explain": "Before a noun → **no** seats." },
    { "type": "gap", "q": "Who knows the password? ___ knows it. It's a secret. (no- + body)", "answer": ["Nobody", "No one", "No-one"], "explain": "Zero people → **Nobody**." },
    { "type": "gap", "q": "You can call me ___ time. I'm always awake. (no / any)", "answer": ["any"], "explain": "It doesn't matter when → **any** time." },
    { "type": "fix", "q": "We didn't have nothing to drink.", "answer": ["We didn't have anything to drink.", "We had nothing to drink."], "explain": "One negative only." },
    { "type": "fix", "q": "None people came to the meeting.", "answer": ["No people came to the meeting.", "Nobody came to the meeting.", "No-one came to the meeting.", "No one came to the meeting.", "Nobody came to the meeting."], "explain": "Before a noun use **no**; or say **Nobody**." },
    { "type": "order", "words": ["nowhere", "they", "to", "live", "have"], "answer": ["They have nowhere to live."], "explain": "have + **nowhere** to + verb." },
    { "type": "listen", "task": "type", "say": "I said nothing to anybody.", "explain": "One negative (*nothing*) + *anybody*." }
  ],
  "summary": {
    "en": [
      "**no + noun** = not a / not any: *There was no bus.*",
      "**none** = without a noun (*None.*), or **none of** the / my / them.",
      "**nothing, nobody / no-one, nowhere** + a **positive** verb: *I said nothing.*",
      "= **not + anything / anybody / anywhere**. Only ONE negative: not *I didn't say nothing*.",
      "After *nobody* use **they / their**. **no-** = zero; **any-** = it doesn't matter which."
    ],
    "id": [
      "*no + kata benda* = tidak ada: *There was no bus.*",
      "*none* tanpa kata benda: *How many? None.*",
      "*nothing / nobody / nowhere* + kata kerja positif.",
      "Hanya satu negatif: *I didn't say anything* atau *I said nothing*.",
      "*Nobody can do it* (tidak ada yang bisa) vs *Anybody can do it* (siapa saja bisa)."
    ]
  }
});
