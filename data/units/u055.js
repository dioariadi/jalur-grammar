registerUnit({
  "id": "u055",
  "hook": "You are going to the market. Your mum says: *Can you buy some eggs?* Later you tell a friend: *My mum **wants me to buy** eggs.* Not *My mum wants that I buy eggs*. In English, the person comes right after **want**, then **to + verb**.",
  "hook_id": "Kamu mau ke pasar. Ibumu bilang: *Tolong beli telur ya.* Kamu cerita ke teman: *My mum wants me to buy eggs* (ibuku mau aku beli telur). Bukan *wants that I buy*. Dalam bahasa Indonesia kita bilang *ingin agar aku…*, tapi bahasa Inggris memakai pola **want + orang + to + kata kerja**.",
  "explain": [
    {
      "heading": "want, ask, expect, help, would like: with or without a person",
      "en": "These verbs can take **to + verb** directly, or a **person (object) + to + verb**. Use the object when **someone else** does the action. Don't use *want that*.",
      "visual": {
        "type": "table",
        "headers": ["Verb", "verb + to (I do it)", "verb + person + to (someone else does it)"],
        "rows": [
          ["want", "I **want to go**.", "I **want you to go**."],
          ["expect", "We **expected to be** late.", "We **expected Dani to be** late."],
          ["ask", "She **asked to see** the manager.", "She **asked me to wait**."],
          ["would like", "**Would you like to sit** here?", "**Would you like me to sit** here?"],
          ["help", "Can you **help (to) clean** up?", "Can you **help me (to) clean** up?"]
        ],
        "caption": "help works with or without to: *help me carry* = *help me to carry*."
      },
      "examples": [
        { "en": "Do you want me to come with you?", "note": "not *want that I come*" },
        { "en": "I'd like you to meet my sister, Ayu." },
        { "en": "They don't want anybody to know." }
      ],
      "id": "**want, ask, expect, would like, help** bisa langsung + **to** (kalau kamu sendiri yang melakukan), atau **orang + to** (kalau orang lain yang melakukan). *I want to go* = aku mau pergi. *I want you to go* = aku mau **kamu** pergi. Jangan pakai *want that…*, itu terjemahan langsung dari *ingin agar* dan salah. *help* boleh pakai atau tanpa *to*."
    },
    {
      "heading": "tell, advise, remind, warn, allow … + person + to",
      "en": "These verbs need a **person** and then **to + verb**. Many of them report instructions, advice and permission. They are often used in the **passive** too: *I was told to …*, *We're not allowed to …*",
      "form": "verb + **person** + **to** + verb  |  passive: person + **was told / allowed** + **to** + verb",
      "visual": {
        "type": "table",
        "headers": ["Meaning", "Verbs", "Example"],
        "rows": [
          ["give an instruction", "**tell, ask, order**", "The guard **told us to wait** outside."],
          ["give advice", "**advise, encourage**", "My teacher **encouraged me to apply**."],
          ["help someone remember", "**remind**", "**Remind me to call** Grandma."],
          ["say there is danger", "**warn** (often + not to)", "He **warned me not to swim** there."],
          ["persuade, cause", "**persuade, get, force**", "I **got my brother to help** me."],
          ["permit, make possible", "**allow, enable, teach, invite**", "They don't **allow people to smoke** here."]
        ]
      },
      "examples": [
        { "en": "Who taught you to play the guitar?" },
        { "en": "We were warned not to touch the wires.", "note": "passive" },
        { "en": "Are we allowed to take photos here?", "note": "passive" }
      ],
      "id": "Kata kerja ini selalu butuh **orang + to + kata kerja**: *told us to wait* (menyuruh kami menunggu), *reminded me to call* (mengingatkanku menelepon), *warned me not to swim* (memperingatkanku jangan berenang). Sering juga dipakai dalam pasif: *I was told to…* (aku disuruh…), *We're not allowed to…* (kami tidak boleh…)."
    },
    {
      "heading": "suggest: no person + to",
      "en": "**suggest** does NOT use *person + to*. Use **suggest that + clause** or **suggest + -ing** (unit 53).",
      "form": "suggested **that I ask** …  |  suggested **asking** …  (NOT suggested me to ask)",
      "examples": [
        { "en": "Rina suggested that I talk to the manager." },
        { "en": "Rina suggested talking to the manager." },
        { "en": "My doctor advised me to walk more.", "note": "advise CAN take person + to" }
      ],
      "id": "**suggest** tidak bisa *orang + to*. *She suggested me to ask* itu salah. Pakai *She suggested that I ask* atau *She suggested asking*. Kalau mau pola orang + to, pakai **advise**: *She advised me to ask*."
    },
    {
      "heading": "make and let + person + verb (no to)",
      "en": "**make** (force or cause) and **let** (allow) take a person and then the **base verb without to**. But in the **passive**, *make* needs **to**: *be made to do*. *let* has no passive; use **be allowed to**.",
      "visual": {
        "type": "compare",
        "left": { "title": "Active: no to", "items": ["The teacher **made us rewrite** the essay.", "Spicy food **makes me sweat**.", "My parents **let me stay** out late."] },
        "right": { "title": "Passive: to comes back", "items": ["We **were made to rewrite** the essay.", "(no passive for this one)", "I **was allowed to stay** out late. (not *was let*)"] },
        "caption": "make / let + person + verb. be made to / be allowed to."
      },
      "examples": [
        { "en": "Let me carry that bag for you.", "note": "not *let me to carry*" },
        { "en": "The sad film made her cry.", "note": "= caused her to cry" },
        { "en": "The passengers were made to wait for three hours." }
      ],
      "id": "**make** (memaksa / membuat) dan **let** (membiarkan / mengizinkan) diikuti **orang + kata kerja tanpa to**: *made us wait*, *let me go*. Tapi dalam pasif, *make* butuh *to*: *We were made to wait* (kami dipaksa menunggu). *let* tidak punya pasif, jadi pakai *was allowed to*."
    }
  ],
  "when": {
    "uses": [
      { "en": "You want or expect **someone else** to do something.", "example": "I want you to be honest with me.", "id": "Kamu ingin atau berharap **orang lain** melakukan sesuatu." },
      { "en": "You report an **instruction, request or warning**.", "example": "The pilot told everyone to fasten their seat belts.", "id": "Melaporkan **perintah, permintaan, atau peringatan**." },
      { "en": "You talk about **permission**: allow, let, be allowed to.", "example": "Students aren't allowed to use phones in class.", "id": "Membicarakan **izin**: allow, let, be allowed to." },
      { "en": "Someone **forces** or **causes** another person to do something: make, force, get.", "example": "The rain made us cancel the picnic.", "id": "Seseorang **memaksa** atau sesuatu **menyebabkan** orang melakukan sesuatu." },
      { "en": "You **offer** help politely: *Do you want me to …? / Would you like me to …?*", "example": "Would you like me to drive?", "id": "Menawarkan bantuan dengan sopan: *Mau aku …?*" }
    ],
    "signals": ["want / would like + person + to", "tell / ask / advise / remind / warn + person + to", "allow / let", "make + person + verb", "be made to / be allowed to", "Do you want me to …?"],
    "pairs": [
      { "a": "I want to leave.", "b": "I want you to leave.", "diff": "Left: **I** leave. Right: **you** leave.", "diff_id": "Kiri: aku yang pergi. Kanan: kamu yang pergi." },
      { "a": "They let us go home early.", "b": "They allowed us to go home early.", "diff": "Same meaning. **let + person + verb** (no to). **allow + person + to**.", "diff_id": "Artinya sama. *let* tanpa to, *allow* pakai to." },
      { "a": "The boss made me work late.", "b": "I was made to work late.", "diff": "Active **make** → no to. Passive **be made** → **to**.", "diff_id": "Aktif *made me work* (tanpa to). Pasif *was made to work* (pakai to)." }
    ]
  },
  "sim": {
    "title": "Simulation: who told whom?",
    "intro": "Pick a verb and active or passive. Watch when **to** appears.",
    "controls": [
      { "name": "verb", "label": "Verb", "options": [ { "value": "tell", "label": "tell" }, { "value": "ask", "label": "ask" }, { "value": "advise", "label": "advise" }, { "value": "allow", "label": "allow" }, { "value": "let", "label": "let" }, { "value": "make", "label": "make" } ] },
      { "name": "voice", "label": "Active or passive?", "options": [ { "value": "act", "label": "Active (the boss …)" }, { "value": "pas", "label": "Passive (I was …)" } ] }
    ],
    "results": {
      "tell|act": { "en": "The boss **told me to finish** the report.", "note": "tell + person + to", "id": "Bos menyuruhku menyelesaikan laporan." },
      "tell|pas": { "en": "I **was told to finish** the report.", "note": "be told + to", "id": "Aku disuruh menyelesaikan laporan." },
      "ask|act": { "en": "The boss **asked me to stay** late.", "note": "ask + person + to", "id": "Bos memintaku lembur." },
      "ask|pas": { "en": "I **was asked to stay** late.", "note": "be asked + to", "id": "Aku diminta lembur." },
      "advise|act": { "en": "The boss **advised me to take** a break.", "note": "advise + person + to", "id": "Bos menyarankanku istirahat." },
      "advise|pas": { "en": "I **was advised to take** a break.", "note": "be advised + to", "id": "Aku disarankan istirahat." },
      "allow|act": { "en": "The boss **allowed me to leave** early.", "note": "allow + person + to", "id": "Bos mengizinkanku pulang cepat." },
      "allow|pas": { "en": "I **was allowed to leave** early.", "note": "be allowed + to", "id": "Aku diizinkan pulang cepat." },
      "let|act": { "en": "The boss **let me leave** early.", "note": "let + person + verb, **no to**", "id": "Bos membiarkanku pulang cepat." },
      "let|pas": { "en": "I **was allowed to leave** early.", "note": "let has no passive → use be allowed to", "id": "Aku diizinkan pulang cepat (let tidak punya bentuk pasif)." },
      "make|act": { "en": "The boss **made me redo** the slides.", "note": "make + person + verb, **no to**", "id": "Bos menyuruhku (memaksa) membuat ulang slide." },
      "make|pas": { "en": "I **was made to redo** the slides.", "note": "Passive make → **to** comes back", "id": "Aku dipaksa membuat ulang slide." }
    }
  },
  "mistakes": [
    { "wrong": "I want that you come to my party.", "right": "I want **you to come** to my party.", "why": "**want + person + to**, not *want that*.", "why_id": "Jangan terjemahkan *ingin agar* jadi *want that*. Pakai **want you to come**." },
    { "wrong": "Jane suggested me to ask you.", "right": "Jane suggested **that I ask** you.", "why": "**suggest** can't take person + to.", "why_id": "*suggest* tidak bisa *orang + to*. Pakai **that I ask**." },
    { "wrong": "The rule made me to wait.", "right": "The rule made me **wait**.", "why": "**make + person + verb**, no to.", "why_id": "Setelah *make + orang*, kata kerja **tanpa to**." },
    { "wrong": "Let me to help you.", "right": "Let me **help** you.", "why": "**let + person + verb**, no to.", "why_id": "Setelah *let + orang*, kata kerja **tanpa to**." },
    { "wrong": "My parents didn't allow me go.", "right": "My parents didn't allow me **to go**.", "why": "**allow + person + to**.", "why_id": "**allow** butuh **to** (beda dengan *let*)." }
  ],
  "vocab": [
    { "word": "allow", "meaning": "mengizinkan", "example": "We're not allowed to park here." },
    { "word": "let", "meaning": "membiarkan, mengizinkan", "example": "Let me pay this time." },
    { "word": "remind", "meaning": "mengingatkan", "example": "Remind me to buy rice." },
    { "word": "warn", "meaning": "memperingatkan", "example": "She warned me not to go alone." },
    { "word": "persuade", "meaning": "membujuk", "example": "I persuaded him to come." },
    { "word": "encourage", "meaning": "mendorong, menyemangati", "example": "My dad encouraged me to try." },
    { "word": "force", "meaning": "memaksa", "example": "The flood forced us to leave." },
    { "word": "enable", "meaning": "memungkinkan", "example": "The app enables you to pay by phone." },
    { "word": "invite", "meaning": "mengundang", "example": "They invited us to stay for dinner." }
  ],
  "listening": [
    { "task": "type", "say": "Do you want me to help you?" },
    { "task": "type", "say": "My parents let me stay up late." },
    { "task": "mcq", "say": "The teacher made us read the story again.", "q": "What happened?", "options": ["We chose to read it again.", "The teacher forced us to read it again.", "The teacher read it again."], "answer": 1, "explain": "*made us read* = forced us to read." },
    { "task": "mcq", "say": "She reminded me to bring my passport.", "q": "What did she say?", "options": ["Don't forget your passport.", "I have your passport.", "You lost your passport."], "answer": 0, "explain": "*remind someone to* = help them not forget." },
    { "task": "mcq", "say": "We weren't allowed to take photos.", "q": "What is true?", "options": ["Photos were OK.", "Photos were not permitted.", "Someone took our photos."], "answer": 1, "explain": "*not allowed to* = not permitted." }
  ],
  "practice": [
    { "type": "mcq", "q": "I'd like ___ my new colleague.", "options": ["that you meet", "you to meet", "you meet", "you meeting"], "answer": 1, "explain": "would like + person + **to**.", "explain_id": "would like + orang + **to**." },
    { "type": "mcq", "q": "My boss let me ___ home early.", "options": ["to go", "go", "going", "went"], "answer": 1, "explain": "**let + person + verb** (no to).", "explain_id": "**let** + orang + kata kerja tanpa to." },
    { "type": "gap", "q": "'Don't forget to lock the door,' I said to Dani. → I reminded Dani ___ the door.", "answer": ["to lock"], "explain": "remind + person + **to**.", "explain_id": "remind + orang + **to**." },
    { "type": "gap", "q": "'Don't swim after eating,' my grandma said to me. → My grandma warned me ___ after eating.", "answer": ["not to swim"], "explain": "warn + person + **not to**.", "explain_id": "warn + orang + **not to**." },
    { "type": "gap", "q": "Shall I wait here? → Do you want me ___ here?", "answer": ["to wait"], "explain": "want + person + **to**.", "explain_id": "want + orang + **to**." },
    { "type": "gap", "q": "The smell of coffee always makes me ___ (feel) awake.", "answer": ["feel"], "explain": "**make + person + verb** (no to).", "explain_id": "**make** + orang + kata kerja tanpa to." },
    { "type": "gap", "q": "At my old school we ___ (make) to wear a tie every day.", "answer": ["were made"], "explain": "Passive make → **were made to**.", "explain_id": "Pasif: **were made to**." },
    { "type": "order", "words": ["asked", "me", "she", "to", "her", "help"], "answer": ["She asked me to help her.", "She asked her to help me."], "explain": "ask + person + to.", "explain_id": "ask + orang + to." },
    { "type": "order", "words": ["allowed", "aren't", "we", "to", "here", "park"], "answer": ["We aren't allowed to park here.", "Aren't we allowed to park here?"], "explain": "be allowed + **to**.", "explain_id": "be allowed + **to**." },
    { "type": "fix", "q": "My friend persuaded me buy the shoes.", "answer": ["My friend persuaded me to buy the shoes."], "explain": "persuade + person + **to**.", "explain_id": "persuade + orang + **to**." },
    { "type": "fix", "q": "He suggested me to see a doctor.", "answer": ["He suggested that I see a doctor.", "He suggested that I should see a doctor.", "He advised me to see a doctor.", "He suggested seeing a doctor."], "explain": "suggest can't take person + to. Use **that I see** or **advised me to**.", "explain_id": "Pakai *suggested that I see* atau *advised me to see*." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["They made us to wait.", "They let us to wait.", "They allowed us to wait.", "They allowed us wait."], "answer": 2, "explain": "**allow + person + to**. make/let → no to.", "explain_id": "*allow* + orang + to. *make/let* tanpa to." },
    { "type": "gap", "q": "Can you help me ___ (carry) this box?", "answer": ["carry", "to carry"], "explain": "help + person + **(to)** verb: both are correct.", "explain_id": "*help me carry* dan *help me to carry* dua-duanya benar." }
  ],
  "test": [
    { "type": "mcq", "q": "Who taught you ___ ?", "options": ["swim", "swimming", "to swim", "that you swim"], "answer": 2, "explain": "teach + person + **to**." },
    { "type": "mcq", "q": "Would you like ___ the window?", "options": ["me to open", "that I open", "me open", "me opening"], "answer": 0, "explain": "would like + person + **to**." },
    { "type": "gap", "q": "The police officer told us ___ (stay) inside.", "answer": ["to stay"], "explain": "tell + person + **to**." },
    { "type": "gap", "q": "My mum didn't let me ___ (go) to the concert.", "answer": ["go"], "explain": "let + person + verb, no to." },
    { "type": "gap", "q": "Bad weather forced the plane ___ (land) in Surabaya.", "answer": ["to land"], "explain": "force + object + **to**." },
    { "type": "gap", "q": "I don't want anybody ___ (know) about this.", "answer": ["to know"], "explain": "want + person + **to**." },
    { "type": "order", "words": ["made", "the", "joke", "laugh", "everyone"], "answer": ["The joke made everyone laugh."], "explain": "make + person + verb (no to)." },
    { "type": "fix", "q": "I expected that you call me yesterday.", "answer": ["I expected you to call me yesterday.", "I expected that you would call me yesterday.", "I expected you would call me yesterday."], "explain": "expect + person + **to**." },
    { "type": "fix", "q": "We were made wait at the border.", "answer": ["We were made to wait at the border."], "explain": "Passive make → **made to**." },
    { "type": "listen", "task": "type", "say": "He warned me not to touch it.", "explain": "*warned me not to touch*." }
  ],
  "summary": {
    "en": [
      "**want / ask / expect / would like / help + (person) + to**: *I want you to come*. Never *want that*.",
      "**tell, advise, remind, warn, invite, encourage, persuade, get, force, teach, allow, enable + person + to**.",
      "Passive: *I was told to …*, *We're not allowed to …*",
      "**make / let + person + verb** (no to). Passive: **be made to**, **be allowed to**.",
      "**suggest** has no person + to: *suggested that I ask* / *suggested asking*."
    ],
    "id": [
      "Orang lain yang melakukan: **verb + orang + to** (*I want you to come*).",
      "Bukan *want that you…*.",
      "Perintah/saran/izin: told / advised / reminded / allowed + orang + to.",
      "**make / let** + orang + kata kerja **tanpa to**. Pasif: *was made to*, *was allowed to*.",
      "*suggest* tidak pakai orang + to: *suggested that I…*."
    ]
  }
});
