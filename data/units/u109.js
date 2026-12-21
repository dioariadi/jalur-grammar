registerUnit({
  "id": "u109",
  "hook": "Rina texts: *I met yesterday at the mall my old teacher.* Her friend understands, but it sounds strange. English likes a fixed order: *I met **my old teacher** **at the mall** **yesterday**.* Who/what first, then where, then when.",
  "hook_id": "Rina menulis: *I met yesterday at the mall my old teacher.* Temannya paham, tapi kalimatnya terdengar aneh. Bahasa Inggris punya urutan tetap: *I met my old teacher at the mall yesterday.* Objek dulu, lalu tempat, lalu waktu.",
  "explain": [
    {
      "heading": "Verb + object stay together",
      "en": "The **object** is the person or thing that receives the action (*my job*, *English*, *the race*). The verb and its object normally go **together**. Don't put other words (very much, fluently, also, on your left) between them.",
      "form": "subject + **verb + object** + other words",
      "visual": {
        "type": "table",
        "headers": ["subject", "verb", "object", "other words"],
        "rows": [
          ["I", "**like**", "**my job**", "very much."],
          ["Our guide", "**spoke**", "**English**", "fluently."],
          ["Do you", "**eat**", "**rice**", "every day?"],
          ["Dani", "**won**", "**the race**", "easily."],
          ["I", "**borrowed**", "**some money**", "from my brother."]
        ],
        "caption": "Nothing between the verb and the object."
      },
      "examples": [
        { "en": "Bayu reads the news every morning.", "note": "not *reads every morning the news*" },
        { "en": "I lost my wallet and I also lost my phone.", "note": "not *I lost also my phone*" },
        { "en": "Turn left and you'll see a pharmacy on your right.", "note": "not *see on your right a pharmacy*" },
        { "en": "Have you seen Rina recently?", "note": "not *seen recently Rina*" }
      ],
      "id": "**Objek** = orang/benda yang dikenai tindakan. Kata kerja dan objek harus **berdampingan**. Jangan sisipkan *very much, fluently, also* di antaranya. Bahasa Indonesia agak bebas (*Aku suka sekali pekerjaanku*), tapi bahasa Inggris wajib **I like my job very much**, bukan *I like very much my job*."
    },
    {
      "heading": "Place: where?",
      "en": "The verb and the **place** (where?) normally go together: *go home*, *live in Bogor*, *walk to school*. If there is an object, the order is **verb + object + place**.",
      "form": "verb + **place** · verb + **object** + **place**",
      "visual": {
        "type": "table",
        "headers": ["subject", "verb", "object", "place"],
        "rows": [
          ["We", "went", "", "**to the beach**."],
          ["We", "took", "**the kids**", "**to the beach**."],
          ["Don't put", "", "**your bag**", "**on the floor**."],
          ["Did you learn", "", "**Arabic**", "**at school**?"]
        ],
        "caption": "Object first, then place."
      },
      "examples": [
        { "en": "My parents live in a small town.", "note": "verb + place" },
        { "en": "I left my umbrella in the office.", "note": "object + place" },
        { "en": "She put the flowers on the table.", "note": "not *put on the table the flowers*" }
      ],
      "id": "Tempat (*di mana / ke mana*) biasanya langsung setelah kata kerja: *go home*, *live in Bogor*. Kalau ada objek, urutannya **kata kerja + objek + tempat**: *We took the kids to the beach*."
    },
    {
      "heading": "Time: when? how often? how long?",
      "en": "**Time** (when? how often? how long?) normally goes **after place**, at the end. You can also put the time **at the beginning** of the sentence. But some short time words (always, never, usually) go in the **middle**, with the verb. See unit 110.",
      "form": "subject + verb + (object) + **place** + **time** · or: **Time**, subject + verb + ...",
      "visual": {
        "type": "table",
        "headers": ["subject + verb", "object", "place", "time"],
        "rows": [
          ["Bayu walks", "", "to work", "**every morning**."],
          ["I'm flying", "", "to Makassar", "**on Monday**."],
          ["They've lived", "", "in the same house", "**for twenty years**."],
          ["I met", "my old teacher", "at the mall", "**yesterday**."],
          ["We have to be", "", "at the station", "**by seven**."]
        ],
        "caption": "Normal order: object → place → time. Or: On Monday I'm flying to Makassar."
      },
      "examples": [
        { "en": "Rina picked me up at the airport after midnight." },
        { "en": "After the meeting we went to a warung for lunch.", "note": "time at the beginning" },
        { "en": "You shouldn't come home so late.", "note": "place (home) then time (so late)" },
        { "en": "I always go to bed early.", "note": "always: middle position, unit 110" }
      ],
      "id": "**Waktu** (kapan, seberapa sering, berapa lama) biasanya di **akhir**, setelah tempat: *Bayu walks to work every morning*. Waktu juga boleh di **awal** kalimat: *On Monday I'm flying to Makassar*. Tapi jangan di tengah antara kata kerja dan tempat: bukan *walks every morning to work*. Kata seperti *always, never, usually* punya posisi sendiri (unit 110)."
    }
  ],
  "when": {
    "uses": [
      { "en": "Your sentence has an **object** and another phrase (how, how much). Keep verb + object together.", "example": "She speaks Korean very well.", "id": "Ada objek + keterangan lain: kata kerja dan objek tetap berdampingan." },
      { "en": "Your sentence says **where**. Put place right after the verb, or after the object.", "example": "He parked his car behind the mosque.", "id": "Ada keterangan **tempat**: setelah kata kerja, atau setelah objek." },
      { "en": "Your sentence has **both place and time**. Place first, time last.", "example": "We're meeting at the café at four.", "id": "Ada **tempat dan waktu**: tempat dulu, waktu terakhir." },
      { "en": "You want to **stress the time** or set the scene: put it at the start.", "example": "Last night a big storm hit the city.", "id": "Mau menonjolkan waktu: taruh di **awal** kalimat." }
    ],
    "signals": ["very much", "well / fluently / easily", "also", "at home / to work / on the table", "every day", "yesterday", "on Monday", "for a long time", "recently", "by 8 o'clock"],
    "pairs": [
      { "a": "I like football very much.", "b": "I like very much football.", "diff": "Left is correct. **very much** cannot go between the verb and the object.", "diff_id": "Kiri benar. *very much* tidak boleh di antara kata kerja dan objek." },
      { "a": "She goes to the gym every day.", "b": "Every day she goes to the gym.", "diff": "Both correct. Normal: time at the **end**. Possible: time at the **start**.", "diff_id": "Dua-duanya benar. Waktu di akhir (biasa) atau di awal." },
      { "a": "She goes to the gym every day.", "b": "She goes every day to the gym.", "diff": "Left is correct: **place before time**.", "diff_id": "Kiri benar: tempat sebelum waktu." }
    ]
  },
  "mistakes": [
    { "wrong": "I like very much nasi uduk.", "right": "I like **nasi uduk very much**.", "why": "Verb + object stay together. *very much* goes after the object.", "why_id": "Bahasa Indonesia bilang *suka sekali nasi uduk*, tapi bahasa Inggris: *like nasi uduk very much*." },
    { "wrong": "Dani won easily the race.", "right": "Dani won **the race easily**.", "why": "The adverb *easily* goes after the object.", "why_id": "*easily* di belakang objek." },
    { "wrong": "Have you seen recently Bayu?", "right": "Have you seen **Bayu recently**?", "why": "The object comes right after the verb. Time goes at the end.", "why_id": "Objek langsung setelah kata kerja. Waktu di akhir." },
    { "wrong": "I borrowed from my sister some money.", "right": "I borrowed **some money from my sister**.", "why": "Object first, then *from my sister*.", "why_id": "Objek dulu (*some money*), baru *from my sister*." },
    { "wrong": "He walks every morning to school.", "right": "He walks **to school every morning**.", "why": "Place before time.", "why_id": "Tempat sebelum waktu." }
  ],
  "vocab": [
    { "word": "every morning", "meaning": "setiap pagi", "example": "I drink coffee at home every morning." },
    { "word": "for a long time", "meaning": "sudah lama", "example": "They've worked there for a long time." },
    { "word": "since April", "meaning": "sejak April", "example": "She's lived in Depok since April." },
    { "word": "recently", "meaning": "baru-baru ini", "example": "Have you seen Dani recently?" },
    { "word": "on my way home", "meaning": "dalam perjalanan pulang", "example": "I bought martabak on my way home." },
    { "word": "fluently", "meaning": "dengan lancar", "example": "He speaks English fluently." },
    { "word": "give somebody a lift", "meaning": "memberi tumpangan", "example": "Can you give me a lift to the station?" },
    { "word": "quite well", "meaning": "lumayan baik", "example": "I know Jakarta quite well." }
  ],
  "listening": [
    { "task": "type", "say": "He left his phone in the taxi last night." },
    { "task": "type", "say": "I like my new job very much." },
    { "task": "mcq", "say": "I'll pick you up at the hotel at six.", "q": "Where will the speaker pick you up?", "options": ["At home", "At the hotel", "At the airport"], "answer": 1 },
    { "task": "mcq", "say": "She speaks Mandarin very well.", "q": "What do you hear?", "options": ["She speaks very well Mandarin.", "She speaks Mandarin very well.", "She very well speaks Mandarin."], "answer": 1, "explain": "Verb + object (*speaks Mandarin*) + *very well*." }
  ],
  "practice": [
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["I put on the table my keys.", "I put my keys on the table.", "I put my keys the table on."], "answer": 1, "explain": "verb + **object** + **place**.", "explain_id": "Kata kerja + objek + tempat." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["I lost also my wallet.", "I also lost my wallet.", "I lost my also wallet."], "answer": 1, "explain": "*also* doesn't go between *lost* and *my wallet*.", "explain_id": "*also* tidak di antara kata kerja dan objek." },
    { "type": "order", "words": ["I", "like", "Indonesian", "food", "very", "much"], "answer": ["I like Indonesian food very much."], "explain": "verb + object + *very much*.", "explain_id": "Kata kerja + objek + *very much*." },
    { "type": "order", "words": ["she", "speaks", "Japanese", "fluently"], "answer": ["She speaks Japanese fluently."], "explain": "verb + object + adverb.", "explain_id": "*fluently* setelah objek." },
    { "type": "order", "words": ["we", "took", "the", "kids", "to", "the", "beach"], "answer": ["We took the kids to the beach."], "explain": "verb + **object** + **place**.", "explain_id": "Objek dulu, lalu tempat." },
    { "type": "order", "words": ["Bayu", "goes", "to", "the", "gym", "every", "evening"], "answer": ["Bayu goes to the gym every evening.", "Every evening Bayu goes to the gym."], "explain": "**place** + **time**.", "explain_id": "Tempat, lalu waktu." },
    { "type": "order", "words": ["I'm", "flying", "to", "Medan", "on", "Friday"], "answer": ["I'm flying to Medan on Friday.", "On Friday I'm flying to Medan."], "explain": "place (*to Medan*) + time (*on Friday*).", "explain_id": "Tempat, lalu waktu." },
    { "type": "order", "words": ["they", "have", "lived", "in", "Surabaya", "since", "2015"], "answer": ["They have lived in Surabaya since 2015.", "Since 2015 they have lived in Surabaya.", "Have they lived in Surabaya since 2015?"], "explain": "*how long* goes after place.", "explain_id": "*since 2015* (berapa lama) setelah tempat." },
    { "type": "fix", "q": "Dani won easily the race.", "answer": ["Dani won the race easily.", "Dani easily won the race."], "explain": "Keep **won the race** together.", "explain_id": "*won the race* jangan dipisah." },
    { "type": "fix", "q": "Have you seen recently Rina?", "answer": ["Have you seen Rina recently?", "Have you recently seen Rina?"], "explain": "Object right after the verb.", "explain_id": "Objek langsung setelah kata kerja." },
    { "type": "fix", "q": "I borrowed from my brother some money.", "answer": ["I borrowed some money from my brother."], "explain": "Object before *from my brother*.", "explain_id": "Objek sebelum *from my brother*." },
    { "type": "fix", "q": "She walks every morning to school.", "answer": ["She walks to school every morning.", "Every morning she walks to school."], "explain": "Place before time, or time at the start.", "explain_id": "Tempat sebelum waktu, atau waktu di awal." },
    { "type": "mcq", "q": "*I'm going to Bali next week.* Which sentence is **also** correct?", "options": ["Next week I'm going to Bali.", "I'm going next week to Bali.", "I'm next week going to Bali."], "answer": 0, "explain": "Time can go at the **beginning**.", "explain_id": "Waktu boleh di awal kalimat." }
  ],
  "test": [
    { "type": "order", "words": ["Rina", "drives", "her", "car", "carefully"], "answer": ["Rina drives her car carefully."], "explain": "verb + object + adverb.", "explain_id": "*carefully* setelah objek." },
    { "type": "order", "words": ["I", "met", "my", "friends", "at", "the", "mall", "yesterday"], "answer": ["I met my friends at the mall yesterday.", "Yesterday I met my friends at the mall."], "explain": "object → place → time.", "explain_id": "Objek → tempat → waktu." },
    { "type": "order", "words": ["please", "don't", "come", "home", "so", "late"], "answer": ["Please don't come home so late."], "explain": "place (*home*) + time (*so late*).", "explain_id": "*home* (tempat) lalu *so late* (waktu)." },
    { "type": "order", "words": ["we", "have", "to", "be", "at", "the", "office", "by", "nine"], "answer": ["We have to be at the office by nine.", "By nine we have to be at the office."], "explain": "place + time.", "explain_id": "Tempat, lalu waktu." },
    { "type": "fix", "q": "I enjoyed very much the film.", "answer": ["I enjoyed the film very much."], "explain": "Keep **enjoyed the film** together.", "explain_id": "*enjoyed the film* jangan dipisah." },
    { "type": "fix", "q": "At the end of the road you'll see on your right a mosque.", "answer": ["At the end of the road you'll see a mosque on your right.", "At the end of the road on your right you'll see a mosque."], "explain": "verb + object (*see a mosque*) + place.", "explain_id": "*see a mosque*, lalu *on your right*." },
    { "type": "fix", "q": "He goes every day to work by bus.", "answer": ["He goes to work by bus every day.", "Every day he goes to work by bus."], "explain": "Place before time.", "explain_id": "Tempat sebelum waktu." },
    { "type": "mcq", "q": "Which order is normal?", "options": ["She walks to school every day.", "She walks every day to school.", "She every day walks to school."], "answer": 0, "explain": "place → time.", "explain_id": "Tempat → waktu." },
    { "type": "listen", "task": "type", "say": "I left my keys in the car this morning.", "explain": "object → place → time." },
    { "type": "listen", "task": "mcq", "say": "We've lived in this house for ten years.", "q": "How long have they lived in the house?", "options": ["Since last year", "For ten years", "For two years"], "answer": 1, "explain": "*for ten years* comes after the place." }
  ],
  "summary": {
    "en": [
      "Keep **verb + object** together: I like my job very much (not like very much my job).",
      "Place: verb + place (go home), or verb + **object + place** (took the kids to the zoo).",
      "Time goes **after place**: walks to work every morning.",
      "Time can also go at the **start**: On Monday I'm flying to Medan.",
      "always / never / usually go in the middle (unit 110)."
    ],
    "id": [
      "Kata kerja + objek **jangan dipisah**.",
      "Urutan: **objek → tempat → waktu**.",
      "Waktu boleh di awal kalimat, tapi jangan di tengah.",
      "*I like very much ...* salah. Yang benar *I like ... very much*.",
      "*always, never, usually* punya posisi sendiri (unit 110)."
    ]
  }
});
