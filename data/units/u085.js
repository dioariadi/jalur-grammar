registerUnit({
  "id": "u085",
  "hook": "A guest comes to your house. You say: *Would you like **some** tea?* Later you check the fridge: *Oh no, there isn't **any** milk!* Both mean *sedikit / beberapa / ada*, but English chooses **some** or **any** depending on the kind of sentence.",
  "hook_id": "Dalam bahasa Indonesia kita bilang *Mau teh?* dan *Tidak ada susu*. Bahasa Inggris memakai **some** di kalimat positif dan tawaran, **any** di kalimat negatif dan kebanyakan pertanyaan. Ini juga berlaku untuk *somebody/anybody, something/anything, somewhere/anywhere*.",
  "explain": [
    {
      "heading": "some in positive sentences, any in negative sentences",
      "en": "In general, use **some** (and somebody, someone, something, somewhere) in **positive** sentences. Use **any** (and anybody, anyone, anything, anywhere) in **negative** sentences. Also use *any* after words with a **negative meaning**: *without, refuse, hardly, never*.",
      "visual": {
        "type": "table",
        "headers": ["", "some- (positive)", "any- (negative)"],
        "rows": [
          ["noun", "We bought **some** fruit.", "We didn't buy **any** fruit."],
          ["person", "There's **somebody** at the door.", "There isn't **anybody** at the door."],
          ["thing", "I want **something** to eat.", "I don't want **anything** to eat."],
          ["place", "Let's go **somewhere** nice.", "I'm not going **anywhere** today."],
          ["negative meaning", "-", "She left **without any** money. · He **refused** to eat **anything**. · **Hardly anybody** came."]
        ]
      },
      "examples": [
        { "en": "Dani is busy. He has some work to finish.", "note": "positive → some" },
        { "en": "Dani is lazy. He never does any work.", "note": "*never* = negative → any" },
        { "en": "It's an easy test. Hardly anybody fails.", "note": "*hardly* = almost no → any" }
      ],
      "id": "Aturan dasar: **some** untuk kalimat **positif**, **any** untuk kalimat **negatif**. Sama untuk *somebody/anybody* (seseorang/siapa pun), *something/anything* (sesuatu/apa pun), *somewhere/anywhere* (suatu tempat/mana pun). Kata yang artinya negatif juga pakai *any*: *without* (tanpa), *never* (tidak pernah), *refuse* (menolak), *hardly* (hampir tidak)."
    },
    {
      "heading": "Questions: some or any?",
      "en": "In **most questions**, use **any**: we **don't know** if the thing or person exists. Use **some** in questions when we **think it exists**, and when we **offer** or **ask for** something.",
      "visual": {
        "type": "compare",
        "left": { "title": "some? (offer, request, I think yes)", "items": [
          "Would you like some coffee? (offer)",
          "Can I have some water, please? (request)",
          "Are you waiting for somebody? (I think you are)",
          "Would you like something to eat?"
        ] },
        "right": { "title": "any? (I don't know)", "items": [
          "Do you have any luggage?",
          "Is there anybody in the office?",
          "Did you buy anything at the market?",
          "Have you been anywhere interesting?"
        ] }
      },
      "examples": [
        { "en": "Can I borrow some money? I'll pay you back tomorrow.", "note": "request → some" },
        { "en": "Do you have any brothers or sisters?", "note": "real question → any" },
        { "en": "Did somebody call me? My phone shows a missed call.", "note": "I think somebody did" }
      ],
      "id": "Dalam **pertanyaan biasa**, pakai **any** (kita belum tahu jawabannya): *Do you have any luggage?* Tapi pakai **some** untuk **menawarkan** (*Would you like some tea?*), **meminta** (*Can I have some water?*), atau kalau kita **menduga jawabannya ya** (*Are you waiting for somebody?*)."
    },
    {
      "heading": "if + any, and *any* = it doesn't matter which",
      "en": "Use **any** after **if**: *Let me know if you need anything.* Some sentences have the idea of *if*: *I'm sorry for any trouble* (= if I caused any trouble). **Any** can also mean **it doesn't matter which / who / what / where**. In this meaning it is used in **positive** sentences.",
      "visual": {
        "type": "table",
        "headers": ["Use", "Example", "Meaning"],
        "rows": [
          ["if + any", "Call me if **anyone** asks for me.", "kalau ada yang …"],
          ["idea of if", "I'm sorry for **any** trouble I caused.", "kalau ada masalah …"],
          ["idea of if", "The police want to talk to **anyone** who saw the accident.", "siapa saja yang …"],
          ["doesn't matter which", "You can take **any** bus. They all go to Blok M.", "bus mana saja"],
          ["doesn't matter when", "Come and visit **any** time.", "kapan saja"],
          ["doesn't matter what", "I'm so hungry I could eat **anything**.", "apa saja"]
        ]
      },
      "examples": [
        { "en": "If you have any questions, please ask.", "note": "if + any" },
        { "en": "Sit anywhere you like.", "note": "it doesn't matter where" },
        { "en": "What do you want to eat? I don't mind. Anything.", "note": "any food is OK" },
        { "en": "Let's go out somewhere. Where? Anywhere!", "note": "some- = a place I'm thinking of; any- = it doesn't matter" }
      ],
      "id": "Setelah **if** pakai **any**: *If you need anything, call me* (kalau butuh apa-apa, telepon aku). *Any* juga berarti **mana saja / siapa saja / apa saja / kapan saja**, dan untuk arti ini *any* dipakai di kalimat **positif**: *You can take any bus* (naik bus mana saja boleh). *Anybody can do it* (siapa saja bisa)."
    },
    {
      "heading": "someone, anybody + they / them / their",
      "en": "**Somebody, someone, anybody, anyone** are **singular**: use a singular verb (*someone **is***). But after them we usually use **they / them / their**, because we don't know if the person is a man or a woman.",
      "form": "someone **is** … + **they / them / their**",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "☂️", "en": "Someone has left their umbrella.", "id": "Ada yang meninggalkan payungnya." },
          { "emoji": "🚪", "en": "If anybody wants to leave early, they can.", "id": "Kalau ada yang mau pulang cepat, boleh." },
          { "emoji": "📱", "en": "Somebody is calling. Tell them I'm busy.", "id": "Ada yang menelepon. Bilang aku sibuk." }
        ]
      },
      "examples": [
        { "en": "Someone is waiting for you downstairs.", "note": "singular verb: is" },
        { "en": "Someone forgot their keys in the meeting room.", "note": "their, not *his*" },
        { "en": "If anyone calls, ask them to call back later.", "note": "them" }
      ],
      "id": "*Someone, somebody, anyone, anybody* itu **tunggal**: *someone **is***. Tapi kata ganti setelahnya biasanya **they/them/their**, karena kita tidak tahu laki-laki atau perempuan. Ini mirip bahasa Indonesia *-nya* yang netral: *Ada yang meninggalkan payung**nya*** → *Someone left **their** umbrella*."
    }
  ],
  "when": {
    "uses": [
      { "en": "**Positive** statement → **some / somebody / something / somewhere**.", "example": "I met someone interesting at the party.", "id": "Kalimat positif → *some-*." },
      { "en": "**Negative** statement, or *without / never / hardly / refuse* → **any-**.", "example": "There isn't anything in the box.", "id": "Kalimat negatif atau kata bermakna negatif → *any-*." },
      { "en": "**Normal question** (you don't know) → **any-**. **Offer / request / expect yes** → **some-**.", "example": "Is there any rice left? / Would you like some rice?", "id": "Pertanyaan biasa → *any*. Tawaran/permintaan → *some*." },
      { "en": "After **if** (or with the idea of *if*) → **any-**.", "example": "Tell me if anything happens.", "id": "Setelah *if* → *any-*." },
      { "en": "**It doesn't matter which / who / what / where** → **any-** (in positive sentences).", "example": "You can park anywhere.", "id": "Mana/siapa/apa saja → *any-* (di kalimat positif)." }
    ],
    "signals": ["not / never / without / hardly → any", "Would you like …? / Can I have …? → some", "if → any", "it doesn't matter which → any"],
    "pairs": [
      { "a": "Would you like some cake?", "b": "Do you have any cake?", "diff": "Left: an **offer** → *some*. Right: a real question, you don't know → *any*.", "diff_id": "Kiri: menawarkan → *some*. Kanan: bertanya, belum tahu → *any*." },
      { "a": "I want something to eat.", "b": "What do you want? Anything.", "diff": "*something* = a thing (not named). *anything* = it doesn't matter what.", "diff_id": "*something* = sesuatu. *anything* = apa saja." },
      { "a": "Someone took my pen.", "b": "Anyone can use this pen.", "diff": "*someone* = one person (we don't know who). *anyone* = it doesn't matter who.", "diff_id": "*someone* = seseorang. *anyone* = siapa saja." }
    ]
  },
  "sim": {
    "title": "Simulation: some or any?",
    "intro": "Pick the kind of sentence and what you talk about.",
    "controls": [
      { "name": "type", "label": "Kind of sentence?", "options": [
        { "value": "pos", "label": "Positive" },
        { "value": "neg", "label": "Negative" },
        { "value": "q", "label": "Normal question" },
        { "value": "offer", "label": "Offer / request" },
        { "value": "if", "label": "With if" },
        { "value": "free", "label": "It doesn't matter which / who" }
      ] },
      { "name": "what", "label": "About?", "options": [
        { "value": "thing", "label": "A thing (milk)" },
        { "value": "person", "label": "A person" }
      ] }
    ],
    "results": {
      "pos|thing": { "en": "I bought **some** milk this morning.", "note": "Positive → some.", "id": "Tadi pagi aku beli susu." },
      "pos|person": { "en": "There's **somebody** at the gate.", "note": "Positive → somebody.", "id": "Ada orang di pagar." },
      "neg|thing": { "en": "We don't have **any** milk.", "note": "Negative → any.", "id": "Kita tidak punya susu." },
      "neg|person": { "en": "I didn't see **anybody** in the street.", "note": "Negative → anybody.", "id": "Aku tidak melihat siapa pun di jalan." },
      "q|thing": { "en": "Is there **any** milk in the fridge?", "note": "Normal question → any.", "id": "Ada susu di kulkas?" },
      "q|person": { "en": "Is there **anybody** in the office?", "note": "Normal question → anybody.", "id": "Ada orang di kantor?" },
      "offer|thing": { "en": "Would you like **some** milk in your coffee?", "note": "Offer → some.", "id": "Mau pakai susu di kopimu?" },
      "offer|person": { "en": "Are you waiting for **somebody**?", "note": "I think yes → somebody.", "id": "Kamu sedang menunggu seseorang?" },
      "if|thing": { "en": "Tell me if you need **any** milk from the shop.", "note": "if → any.", "id": "Bilang ya kalau butuh susu dari toko." },
      "if|person": { "en": "If **anyone** calls, take a message.", "note": "if → anyone.", "id": "Kalau ada yang menelepon, catat pesannya." },
      "free|thing": { "en": "**Any** milk is fine. I'm not fussy.", "note": "It doesn't matter which → any (positive sentence!).", "id": "Susu apa saja boleh." },
      "free|person": { "en": "**Anybody** can join the class. It's free.", "note": "It doesn't matter who → anybody.", "id": "Siapa saja boleh ikut kelasnya." }
    }
  },
  "mistakes": [
    { "wrong": "I didn't buy some apples.", "right": "I didn't buy **any** apples.", "why": "Negative sentence → *any*.", "why_id": "Kalimat negatif → *any*." },
    { "wrong": "Do you want any tea? (offering)", "right": "Would you like **some** tea?", "why": "Offers use *some*.", "why_id": "Menawarkan → *some*." },
    { "wrong": "Someone left his umbrella. (we don't know who)", "right": "Someone left **their** umbrella.", "why": "Use *their* when we don't know if it's a man or a woman.", "why_id": "Kalau tidak tahu laki-laki atau perempuan, pakai *their*." },
    { "wrong": "She went out without some money.", "right": "She went out without **any** money.", "why": "*Without* has a negative meaning → *any*.", "why_id": "*Without* bermakna negatif → *any*." },
    { "wrong": "Someone are at the door.", "right": "Someone **is** at the door.", "why": "*Someone* is singular → *is*.", "why_id": "*Someone* tunggal → *is*." }
  ],
  "vocab": [
    { "word": "somebody / someone", "meaning": "seseorang", "example": "Somebody is knocking." },
    { "word": "anybody / anyone", "meaning": "siapa pun / siapa saja", "example": "Anyone can learn to swim." },
    { "word": "something", "meaning": "sesuatu", "example": "I have something for you." },
    { "word": "anything", "meaning": "apa pun / apa saja", "example": "I'll eat anything." },
    { "word": "somewhere", "meaning": "suatu tempat", "example": "My keys are somewhere in this bag." },
    { "word": "anywhere", "meaning": "di mana pun / ke mana saja", "example": "You can sit anywhere." },
    { "word": "hardly", "meaning": "hampir tidak", "example": "Hardly anyone came." },
    { "word": "refuse", "meaning": "menolak", "example": "He refused to say anything." },
    { "word": "complain", "meaning": "mengeluh", "example": "If anyone complains, tell me." }
  ],
  "listening": [
    { "task": "type", "say": "Would you like some water?" },
    { "task": "type", "say": "I didn't see anyone at the station." },
    { "task": "mcq", "say": "You can take any bus. They all go to the airport.", "q": "Which bus should you take?", "options": ["only one special bus", "it doesn't matter which bus", "no bus"], "answer": 1 },
    { "task": "mcq", "say": "Is there anything in the fridge?", "q": "What do you hear?", "options": ["Is there something in the fridge?", "Is there anything in the fridge?", "Is there anyone in the fridge?"], "answer": 1 },
    { "task": "mcq", "say": "Somebody has left their phone on the table.", "q": "What do we know about the owner?", "options": ["It's a man.", "It's a woman.", "We don't know who it is."], "answer": 2, "explain": "*their* is used when we don't know the person." }
  ],
  "practice": [
    { "type": "mcq", "q": "There are ___ letters for you on the table.", "options": ["some", "any"], "answer": 0, "explain": "Positive → **some**.", "explain_id": "Kalimat positif → *some*." },
    { "type": "mcq", "q": "I'm not hungry. I don't want ___ to eat.", "options": ["something", "anything", "nothing"], "answer": 1, "explain": "Negative *don't want* → **anything**.", "explain_id": "Kalimat negatif → *anything*." },
    { "type": "mcq", "q": "Can I have ___ sugar for my tea, please?", "options": ["some", "any"], "answer": 0, "explain": "Request → **some**.", "explain_id": "Meminta → *some*." },
    { "type": "mcq", "q": "I don't know ___ who speaks Japanese.", "options": ["somebody", "anybody"], "answer": 1, "explain": "Negative sentence → **anybody**.", "explain_id": "Kalimat negatif → *anybody*." },
    { "type": "gap", "q": "He refused to tell me ___. (some- / any- + thing)", "answer": ["anything"], "explain": "*refuse* = negative meaning → **anything**.", "explain_id": "*Refuse* bermakna negatif → *anything*." },
    { "type": "gap", "q": "If ___ has a question, they can ask me after class. (some- / any- + one)", "answer": ["anyone", "anybody"], "explain": "if → **anyone**.", "explain_id": "Setelah *if* → *anyone*." },
    { "type": "gap", "q": "I'm bored. Let's go ___ this weekend. (some- / any- + where)", "answer": ["somewhere"], "explain": "Positive suggestion → **somewhere**.", "explain_id": "Kalimat positif → *somewhere*." },
    { "type": "gap", "q": "Someone has forgotten ___ bag. (his / their)", "answer": ["their"], "explain": "We don't know who → **their**.", "explain_id": "Tidak tahu siapa → *their*." },
    { "type": "fix", "q": "We didn't meet somebody on the beach.", "answer": ["We didn't meet anybody on the beach.", "We didn't meet anyone on the beach."], "explain": "Negative → **anybody**.", "explain_id": "Negatif → *anybody*." },
    { "type": "fix", "q": "This exam is easy. Hardly somebody fails.", "answer": ["This exam is easy. Hardly anybody fails.", "This exam is easy. Hardly anyone fails."], "explain": "*hardly* → **anybody**.", "explain_id": "*Hardly* → *anybody*." },
    { "type": "fix", "q": "Would you like any biscuits? (offering)", "answer": ["Would you like some biscuits?"], "explain": "Offer → **some**.", "explain_id": "Menawarkan → *some*." },
    { "type": "order", "words": ["you", "anything", "me", "need", "if", "tell"], "answer": ["Tell me if you need anything.", "If you need anything, tell me."], "explain": "**if** + anything.", "explain_id": "*if* + *anything*." }
  ],
  "test": [
    { "type": "mcq", "q": "I can't find my glasses ___.", "options": ["somewhere", "anywhere", "nowhere", "everywhere"], "answer": 1, "explain": "Negative *can't* → **anywhere**." },
    { "type": "mcq", "q": "Excuse me, can you give me ___ information about the tour?", "options": ["some", "many", "a", "an"], "answer": 0, "explain": "Request → **some** information." },
    { "type": "mcq", "q": "This is a very easy song. ___ can sing it.", "options": ["Somebody", "Anybody", "Any", "Some"], "answer": 1, "explain": "It doesn't matter who → **Anybody**." },
    { "type": "gap", "q": "There's ___ at the door. Can you open it? (some- / any- + body)", "answer": ["somebody", "someone"], "explain": "Positive → **somebody**." },
    { "type": "gap", "q": "I don't know if Mum went shopping. Is there ___ to eat in the fridge? (some- / any- + thing)", "answer": ["anything"], "explain": "Normal question → **anything**." },
    { "type": "gap", "q": "I'm sorry for ___ problems I caused. (some / any)", "answer": ["any"], "explain": "Idea of *if* → **any**." },
    { "type": "fix", "q": "He left the house without some breakfast.", "answer": ["He left the house without any breakfast.", "He left the house without breakfast."], "explain": "*without* → **any**." },
    { "type": "fix", "q": "If somebody wants to leave early, he can.", "answer": ["If anybody wants to leave early, they can.", "If anyone wants to leave early, they can.", "If somebody wants to leave early, they can."], "explain": "Use **they** for an unknown person (and *anybody* after *if* is more usual)." },
    { "type": "order", "words": ["come", "any", "you", "time", "can", "like", "you"], "answer": ["You can come any time you like.", "Can you come any time you like?", "Any time you like, you can come."], "explain": "**any time** = it doesn't matter when." },
    { "type": "listen", "task": "type", "say": "Is there anybody in the room?", "explain": "Normal question → *anybody*." }
  ],
  "summary": {
    "en": [
      "**some-** (somebody, something, somewhere) in positive sentences; **any-** in negative sentences.",
      "Use **any-** after *without, never, hardly, refuse*.",
      "Questions: usually **any**; but **some** for offers, requests, and when you expect *yes*.",
      "**if + any**: *Tell me if you need anything.*",
      "**any** = it doesn't matter which/who/what: *You can take any bus.* **Someone** is singular, but use **they/their** after it."
    ],
    "id": [
      "*some-* untuk kalimat positif, *any-* untuk negatif.",
      "*without, never, hardly, refuse* → *any-*.",
      "Pertanyaan biasa → *any*. Tawaran/permintaan → *some*.",
      "Setelah *if* → *any*.",
      "*any* = mana/siapa/apa saja. *Someone left their bag* (pakai *their*)."
    ]
  }
});
