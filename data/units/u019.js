registerUnit({
  "id": "u019",
  "hook": "Your friend asks: *Are you free on Saturday?* You check your phone calendar. *Sorry, I**'m meeting** my cousins. Our train **leaves** at seven.* Both sentences are about the future, but both use **present** tenses.",
  "hook_id": "Teman bertanya: *Sabtu kamu kosong?* Kamu lihat kalender di HP: *Sorry, I'm meeting my cousins. Our train leaves at seven.* Dua-duanya tentang masa depan, tapi memakai bentuk **present**.",
  "explain": [
    {
      "heading": "Present continuous for arrangements",
      "en": "Use the **present continuous** (am/is/are + -ing) for **arrangements**: things you have already **planned and organised** for the future. Usually other people know about it, or you have booked something. Use a future time word: *tonight, on Friday, next week*.",
      "form": "subject + **am / is / are + -ing** + future time",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": -1.2, "label": "I booked the table (past)" },
          { "kind": "point", "at": 1.5, "label": "I'm having dinner with Rina (Friday)" }
        ],
        "caption": "The plan was made before now. It happens in the future.",
        "caption_id": "Rencananya sudah dibuat sebelum sekarang, kejadiannya nanti."
      },
      "examples": [
        { "en": "I'm seeing the dentist on Thursday afternoon." },
        { "en": "My sister is getting married in June." },
        { "en": "What are you doing this weekend?", "note": "asking about plans" },
        { "en": "We aren't going away this year. We're staying at home." }
      ],
      "id": "Bahasa Indonesia sering pakai bentuk biasa untuk rencana: *Jumat aku makan malam dengan Rina*. Bahasa Inggris memakai **am/is/are + -ing** untuk rencana yang **sudah diatur** (sudah janjian, sudah pesan): *I'm having dinner with Rina on Friday*. Selalu sebutkan waktunya supaya jelas ini masa depan."
    },
    {
      "heading": "Present simple for timetables",
      "en": "Use the **present simple** for **timetables** and **programmes**: trains, flights, films, classes, shops, official events. These times are fixed by a timetable, not by you. You can also use it for your own plans when they are fixed like a timetable (*I start my new job on Monday*).",
      "form": "the train / film / class + **present simple** + time",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "🚆", "en": "The train leaves at 6:15.", "id": "Keretanya berangkat jam 6.15." },
          { "emoji": "✈️", "en": "The flight arrives at noon.", "id": "Pesawatnya tiba jam 12 siang." },
          { "emoji": "🎬", "en": "The film starts at 7:30.", "id": "Filmnya mulai jam 7.30." },
          { "emoji": "🏫", "en": "Term begins on 15 July.", "id": "Semester mulai tanggal 15 Juli." }
        ],
        "caption": "Fixed by a timetable → present simple."
      },
      "examples": [
        { "en": "What time does the concert finish?" },
        { "en": "Tomorrow is a public holiday, so the bank doesn't open." },
        { "en": "I start my new job next Monday.", "note": "a personal plan fixed like a timetable" }
      ],
      "id": "Untuk **jadwal resmi** (kereta, pesawat, film, kelas, jam buka toko) pakai **present simple**: *The train leaves at 6.15*. Ini seperti membaca jadwal. Untuk rencana **pribadi** dengan orang lain, lebih baik pakai present continuous."
    },
    {
      "heading": "Arrangement or timetable?",
      "en": "Compare: **people's** arrangements → present continuous. **Timetables** → present simple. Often one sentence has both.",
      "visual": {
        "type": "compare",
        "left": { "title": "present continuous: my arrangement", "items": ["I'm flying to Medan tomorrow.", "What time are you meeting Dani?", "We're going to the cinema tonight."] },
        "right": { "title": "present simple: the timetable", "items": ["My flight leaves at 8:40.", "What time does the café close?", "The film starts at nine."] }
      },
      "examples": [
        { "en": "I'm going to Surabaya on Friday. My train leaves at five." },
        { "en": "What are you doing tomorrow? / What time does your class start?" }
      ],
      "id": "Rencana **orang** → -ing (*I'm flying*). **Jadwal** → present simple (*The flight leaves*). Jangan pakai present simple untuk janji pribadi: *What do you do on Saturday?* terdengar seperti menanyakan kebiasaan, bukan rencana."
    },
    {
      "heading": "I'm going now: just before you move",
      "en": "Use the present continuous to say what you are going to do **right now**, the moment **before** you do it. This is common with verbs of movement: **go, come, leave**.",
      "form": "I**'m going / coming / leaving** (now)",
      "examples": [
        { "en": "It's late. I'm going home now. Bye!" },
        { "en": "Wait for me! I'm coming!", "note": "not: I come" },
        { "en": "Are you leaving already?" }
      ],
      "id": "Sesaat sebelum bergerak, kita bilang *I'm going now* (aku pergi dulu ya), *I'm coming!* (aku datang/segera ke sana!). Jangan bilang *I go now* atau *I will go to bed now*."
    }
  ],
  "when": {
    "uses": [
      { "en": "**Arrangements**: personal plans you have organised (with a time).", "example": "I'm playing badminton with Bayu tomorrow.", "id": "Rencana pribadi yang sudah diatur." },
      { "en": "**Timetables**: transport, films, classes, opening hours.", "example": "The museum opens at nine.", "id": "Jadwal resmi." },
      { "en": "Fixed personal plans that work like a timetable.", "example": "Our school year starts in July.", "id": "Rencana tetap seperti jadwal." },
      { "en": "Announcing that you are **about to move**: going, coming, leaving.", "example": "I'm leaving now. See you tomorrow.", "id": "Mau pergi sekarang juga." }
    ],
    "signals": ["tonight", "tomorrow", "on Saturday", "next week", "at 7:30 (timetable)", "What time does … leave/start?", "What are you doing …?"],
    "pairs": [
      { "a": "What are you doing on Saturday?", "b": "What do you do on Saturdays?", "diff": "Left: your **plan** for this Saturday. Right: your **habit** every Saturday.", "diff_id": "Kiri: rencanamu Sabtu ini. Kanan: kebiasaanmu setiap Sabtu." },
      { "a": "I'm meeting Kate at six.", "b": "The bus leaves at six.", "diff": "Left: a **personal arrangement**. Right: a **timetable**.", "diff_id": "Kiri: janji pribadi. Kanan: jadwal bus." },
      { "a": "Alex is getting married next month.", "b": "Alex will get married one day.", "diff": "Left: it is **arranged** (date, place). Right: a **guess** about the future (unit 22).", "diff_id": "Kiri: sudah diatur (ada tanggalnya). Kanan: dugaan saja." }
    ]
  },
  "sim": {
    "title": "Simulation: which present for the future?",
    "intro": "Pick a topic and a type of future. See which present tense fits.",
    "controls": [
      { "name": "topic", "label": "Topic", "options": [ { "value": "trip", "label": "A trip to Yogya" }, { "value": "film", "label": "A night at the cinema" } ] },
      { "name": "kind", "label": "Type of future", "options": [ { "value": "arr", "label": "My arrangement" }, { "value": "tt", "label": "The timetable" }, { "value": "move", "label": "I'm about to go" } ] }
    ],
    "results": {
      "trip|arr": { "en": "We**'re going** to Yogya next weekend. We**'re staying** with my aunt.", "note": "arranged plan → am/is/are + -ing", "id": "Akhir pekan depan kami ke Yogya dan menginap di rumah tante." },
      "trip|tt": { "en": "Our train **leaves** Gambir at 8:00 and **arrives** at 15:30.", "note": "timetable → present simple", "id": "Kereta kami berangkat dari Gambir jam 8.00 dan tiba jam 15.30." },
      "trip|move": { "en": "The taxi is here. We**'re leaving** now!", "note": "about to move → -ing", "id": "Taksinya sudah datang. Kami berangkat sekarang!" },
      "film|arr": { "en": "I**'m watching** the new film with Rina tonight.", "note": "arranged plan → -ing", "id": "Malam ini aku nonton film baru dengan Rina." },
      "film|tt": { "en": "The film **starts** at 7:15 and **finishes** at 9:30.", "note": "cinema timetable → present simple", "id": "Filmnya mulai jam 7.15 dan selesai jam 9.30." },
      "film|move": { "en": "I**'m going** now. Rina is waiting for me.", "note": "about to move → -ing", "id": "Aku pergi dulu ya. Rina sudah menunggu." }
    }
  },
  "mistakes": [
    { "wrong": "What do you do tonight?", "right": "What **are you doing** tonight?", "why": "Asking about a plan → present continuous.", "why_id": "Menanyakan rencana → are you doing." },
    { "wrong": "I will go to bed now. Good night.", "right": "I**'m going** to bed now. Good night.", "why": "Just before you move → **I'm going**.", "why_id": "Sesaat sebelum pergi → I'm going." },
    { "wrong": "The train is leaving at 7:30 every morning.", "right": "The train **leaves** at 7:30 every morning.", "why": "A timetable → present simple.", "why_id": "Jadwal kereta → present simple." },
    { "wrong": "What time do you meet Kate tomorrow?", "right": "What time **are you meeting** Kate tomorrow?", "why": "A personal arrangement → present continuous.", "why_id": "Janji pribadi → -ing." },
    { "wrong": "I see the doctor tomorrow.", "right": "I**'m seeing** the doctor tomorrow.", "why": "An appointment you arranged → present continuous.", "why_id": "Janji temu yang sudah dibuat → I'm seeing." }
  ],
  "vocab": [
    { "word": "arrange", "meaning": "mengatur, menjadwalkan", "example": "We arranged to meet at six." },
    { "word": "an appointment", "meaning": "janji temu", "example": "I have an appointment on Monday." },
    { "word": "timetable", "meaning": "jadwal", "example": "Check the bus timetable." },
    { "word": "depart", "meaning": "berangkat (formal)", "example": "The flight departs at ten." },
    { "word": "arrive", "meaning": "tiba", "example": "The bus arrives at noon." },
    { "word": "a public holiday", "meaning": "hari libur nasional", "example": "Monday is a public holiday." },
    { "word": "move (house)", "meaning": "pindah rumah", "example": "We're moving next month." },
    { "word": "a concert", "meaning": "konser", "example": "We're going to a concert on Friday." }
  ],
  "listening": [
    { "task": "type", "say": "What are you doing tomorrow evening?" },
    { "task": "type", "say": "The shop closes at nine." },
    { "task": "mcq", "say": "I'm having lunch with my boss on Friday.", "q": "When is the lunch?", "options": ["Every Friday", "This coming Friday", "Last Friday"], "answer": 1, "explain": "*I'm having … on Friday* = an arrangement for this Friday." },
    { "task": "mcq", "say": "Hurry up! The bus leaves in five minutes.", "q": "Why should we hurry?", "options": ["The bus is late.", "The bus timetable says it goes soon.", "We are walking."], "answer": 1, "explain": "*The bus leaves* = timetable." }
  ],
  "practice": [
    { "type": "mcq", "q": "I ___ my grandparents in Solo next weekend.", "options": ["visit", "am visiting", "visited"], "answer": 1, "explain": "A personal arrangement → **am visiting**.", "explain_id": "Rencana pribadi → am visiting." },
    { "type": "mcq", "q": "What time ___ the next ferry leave?", "options": ["does", "is", "do"], "answer": 0, "explain": "A timetable question → **does** … leave.", "explain_id": "Tanya jadwal → does." },
    { "type": "mcq", "q": "Bye, everyone. I ___ now.", "options": ["leave", "'m leaving", "left"], "answer": 1, "explain": "Just before you move → **'m leaving**.", "explain_id": "Sesaat sebelum pergi → I'm leaving." },
    { "type": "gap", "q": "The film ___ (start) at 8 pm. Don't be late.", "answer": ["starts", "The film starts", "It starts"], "explain": "Cinema timetable → **starts**.", "explain_id": "Jadwal bioskop → starts." },
    { "type": "gap", "q": "We ___ (have) a party on Saturday. Can you come?", "answer": ["'re having", "are having", "We're having", "We are having"], "explain": "Arrangement → **are having**.", "explain_id": "Rencana → are having." },
    { "type": "gap", "q": "Mira ___ (not / work) tomorrow. She's taking a day off.", "answer": ["isn't working", "is not working", "'s not working", "Mira isn't working", "Mira is not working", "She isn't working", "She's not working"], "explain": "Arranged plan → **isn't working**.", "explain_id": "Rencana (sudah izin cuti) → isn't working." },
    { "type": "gap", "q": "My English class ___ (finish) at 4:30 on Wednesdays.", "answer": ["finishes", "My English class finishes", "It finishes"], "explain": "A fixed timetable → **finishes**.", "explain_id": "Jadwal tetap → finishes." },
    { "type": "order", "words": ["are", "where", "going", "you", "tonight"], "answer": ["Where are you going tonight?"], "explain": "Asking about a plan → **are** you going.", "explain_id": "Menanyakan rencana." },
    { "type": "order", "words": ["at", "the", "arrives", "flight", "midnight"], "answer": ["The flight arrives at midnight.", "At midnight the flight arrives.", "At midnight, the flight arrives."], "explain": "Timetable → **arrives**.", "explain_id": "Jadwal → arrives." },
    { "type": "fix", "q": "What do you do this evening?", "answer": ["What are you doing this evening?"], "explain": "A plan for this evening → **are you doing**.", "explain_id": "Rencana malam ini → are you doing." },
    { "type": "fix", "q": "The bank is opening at eight tomorrow.", "answer": ["The bank opens at eight tomorrow."], "explain": "Opening hours = timetable → **opens**.", "explain_id": "Jam buka bank = jadwal → opens." },
    { "type": "mcq", "q": "Which sentence is a **personal arrangement**?", "options": ["The train goes at six.", "I'm meeting Andi at six.", "The shop closes at six."], "answer": 1, "explain": "*I'm meeting Andi* = an arrangement between people.", "explain_id": "Janji dengan orang → -ing." }
  ],
  "test": [
    { "type": "mcq", "q": "Rudi ___ to Singapore on Monday. He booked the ticket last week.", "options": ["flies", "is flying", "fly", "flying"], "answer": 1, "explain": "Booked, personal arrangement → **is flying**." },
    { "type": "mcq", "q": "The last train ___ at 11:45.", "options": ["depart", "departs", "departing", "is depart"], "answer": 1, "explain": "Timetable → **departs**." },
    { "type": "mcq", "q": "Your friend shouts from downstairs. You answer: *___!*", "options": ["I come", "I'm coming", "I came", "I will coming"], "answer": 1, "explain": "Just before you move → **I'm coming**." },
    { "type": "gap", "q": "What time ___ (the match / begin) tomorrow?", "answer": ["does the match begin"], "explain": "Timetable question → **does the match begin**." },
    { "type": "gap", "q": "We ___ (move) to a new flat next month. Everything is packed.", "answer": ["'re moving", "are moving", "We're moving", "We are moving"], "explain": "Arranged plan → **are moving**." },
    { "type": "gap", "q": "Tomorrow is a holiday, so the school ___ (not / open).", "answer": ["doesn't open", "does not open", "the school doesn't open", "the school does not open", "isn't opening", "is not opening"], "explain": "Official schedule → **doesn't open** (*isn't opening* is also possible)." },
    { "type": "order", "words": ["you", "are", "what", "doing", "weekend", "this"], "answer": ["What are you doing this weekend?"], "explain": "Asking about arrangements → **are you doing**." },
    { "type": "fix", "q": "I play tennis with Dani tomorrow at five.", "answer": ["I'm playing tennis with Dani tomorrow at five.", "I am playing tennis with Dani tomorrow at five."], "explain": "An arrangement with a friend → **I'm playing**." },
    { "type": "listen", "task": "mcq", "say": "I'm seeing the doctor at ten, and the clinic closes at twelve.", "q": "Which part is the timetable?", "options": ["I'm seeing the doctor at ten.", "The clinic closes at twelve.", "Both parts."], "answer": 1, "explain": "*The clinic closes* = present simple timetable. *I'm seeing* = arrangement." },
    { "type": "listen", "task": "type", "say": "Are you coming to the party on Friday?", "explain": "Asking about a plan → **are you coming**." }
  ],
  "summary": {
    "en": [
      "**am/is/are + -ing** + future time = a personal **arrangement** (I'm meeting Rina on Friday).",
      "**Present simple** = **timetables** (the train leaves at 6, the film starts at 8).",
      "*What are you doing tonight?* = plans. *What do you do?* = job/habit.",
      "*I'm going / coming / leaving (now)* = just before you move."
    ],
    "id": [
      "Rencana yang **sudah diatur** → am/is/are + -ing + waktu.",
      "**Jadwal** resmi → present simple.",
      "Tanya rencana: *What are you doing…?* bukan *What do you do…?*",
      "Mau pergi sekarang: *I'm going now*, bukan *I go now*."
    ]
  }
});
