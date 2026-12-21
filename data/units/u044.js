registerUnit({
  "id": "u044",
  "hook": "You get a message from HR: *Congratulations! You **have been offered** the job.* You did not do the offering. The company did. But the news is about **you**, so the sentence starts with you.",
  "hook_id": "Kamu dapat pesan dari HR: *You have been offered the job* (kamu ditawari pekerjaan itu). Yang menawarkan perusahaan, tapi beritanya tentang **kamu**, jadi kalimatnya mulai dari kamu. Mirip bahasa Indonesia: *Aku ditawari kerja*.",
  "explain": [
    {
      "heading": "Verbs with two objects: I was given …",
      "en": "Some verbs have **two objects**: a person and a thing. *The company gave **Rina** **a laptop**.* Common verbs: **give, offer, show, tell, pay, ask, send, teach**. In the passive, you can start with the person or with the thing. Starting with the **person** is more common.",
      "form": "Person + **was / were given** + thing  |  Thing + **was given to** + person",
      "visual": {
        "type": "table",
        "headers": ["Active", "Passive (person first, more common)", "Passive (thing first)"],
        "rows": [
          ["They gave Rina a laptop.", "Rina **was given** a laptop.", "A laptop **was given to** Rina."],
          ["Someone showed us the new office.", "We **were shown** the new office.", "The new office **was shown to** us."],
          ["The bank offered Bayu a loan.", "Bayu **was offered** a loan.", "A loan **was offered to** Bayu."],
          ["They pay the drivers every Friday.", "The drivers **are paid** every Friday.", "(not natural here)"]
        ]
      },
      "examples": [
        { "en": "I've been offered a place at a university in Bandung.", "note": "= a university has offered me a place" },
        { "en": "We weren't told the real price.", "note": "= nobody told us the real price" },
        { "en": "You'll be sent an email with your ticket.", "note": "will be + past participle" }
      ],
      "id": "Kata kerja seperti **give, offer, show, tell, pay, ask, send** punya dua objek: orang dan benda. Dalam pasif, biasanya **orangnya** yang jadi subjek: *I was given a laptop* (aku diberi laptop). Bahasa Indonesia juga sama: *aku diberi*, *kami ditunjukkan*, *dia dibayar*. Jangan lupa bentuk ketiga: **given**, bukan *give*."
    },
    {
      "heading": "being + past participle: I don't like being told …",
      "en": "After verbs like **like, hate, enjoy, mind, remember, avoid** and after prepositions (**without, after, before**), we use **-ing**. The passive -ing form is **being + past participle**. It means *someone does this to me*.",
      "form": "active: *people telling me*  →  passive: **being told**",
      "visual": {
        "type": "compare",
        "left": { "title": "Active -ing (I do it)", "items": ["I don't like **telling** people what to do.", "She enjoys **teaching** children.", "He hates **interrupting** people."] },
        "right": { "title": "Passive -ing (it is done to me)", "items": ["I don't like **being told** what to do.", "She enjoys **being taught** by her grandmother.", "He hates **being interrupted**."] },
        "caption": "Left: the subject does the action. Right: the action happens to the subject."
      },
      "examples": [
        { "en": "Nobody likes being kept waiting." },
        { "en": "I remember being carried on my father's shoulders.", "note": "= I remember my father carrying me" },
        { "en": "They left the building without being seen.", "note": "= nobody saw them" }
      ],
      "id": "Setelah kata kerja seperti **like, hate, enjoy, mind, remember** dan setelah preposisi (**without, after**), kita pakai -ing. Kalau artinya pasif (di-), pakai **being + bentuk ketiga**: *being told* = diberi tahu/disuruh, *being interrupted* = dipotong omongannya. *I hate being interrupted* = aku benci kalau omonganku dipotong."
    },
    {
      "heading": "I was born …",
      "en": "We say **I was born** (past), not *I am born*. Your birth happened in the past, so use **was / were born**. Use **is / are born** only for general facts about births today.",
      "form": "I **was born** in + place / year  |  Where **were** you **born**?",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": -2.5, "label": "I was born (1998)" },
          { "kind": "point", "at": 0, "label": "now: I live in Jakarta" }
        ],
        "caption": "Birth is one finished event in the past, so we use was / were born.",
        "caption_id": "Kelahiran adalah kejadian yang sudah selesai di masa lalu, jadi pakai was/were born."
      },
      "examples": [
        { "en": "My mother was born in Medan.", "note": "past" },
        { "en": "Where were you born?", "note": "not *Where are you born?*" },
        { "en": "About 12,000 babies are born in Indonesia every day.", "note": "general fact → are born" }
      ],
      "id": "Untuk tempat atau tahun lahir, pakai **was/were born**: *I was born in Surabaya*. Jangan pakai *I am born*, karena lahirnya sudah terjadi di masa lalu. Bahasa Indonesia cuma bilang *aku lahir di …* tanpa penanda waktu, jadi orang Indonesia sering lupa **was**. *Are born* hanya untuk fakta umum: *Many babies are born every day*."
    },
    {
      "heading": "get + past participle (informal passive)",
      "en": "In everyday speech we can use **get** instead of **be** for the passive. Use **get** only when something **happens** (an event or a change). Common: **get hurt, get paid, get invited, get stolen, get damaged, get stung**. Do not use get for a state that does not change.",
      "form": "**get / got** + past participle  (event)  |  **be** + past participle  (event or state)",
      "examples": [
        { "en": "Two people got hurt in the accident.", "note": "= were hurt (an event)" },
        { "en": "I get paid on the 25th of every month.", "note": "= I am paid" },
        { "en": "Pak Hadi is respected by all his students.", "note": "a state → be, not *gets respected*" }
      ],
      "id": "Dalam percakapan santai, **get** bisa menggantikan **be** dalam pasif: *I got hurt* (aku terluka), *I get paid* (aku digaji). Tapi get hanya untuk **kejadian** atau perubahan. Untuk keadaan yang tetap, pakai be: *He is liked by everyone* (dia disukai semua orang), bukan *gets liked*."
    }
  ],
  "when": {
    "uses": [
      { "en": "Someone **received** something, or was told, shown, offered or paid. The person is the topic.", "example": "Dani was offered a scholarship.", "id": "Seseorang **menerima** sesuatu (diberi, ditawari, ditunjukkan, dibayar), dan orang itu yang jadi topik." },
      { "en": "You talk about **feelings** toward something that is **done to you**.", "example": "I hate being photographed.", "id": "Membicarakan **perasaan** tentang sesuatu yang **dilakukan kepadamu**: being + bentuk ketiga." },
      { "en": "You say **where or when** someone was born.", "example": "She was born in 2001.", "id": "Menyebut tempat atau tahun **lahir**: was/were born." },
      { "en": "You tell an informal story about something that **happened** to someone.", "example": "My phone got stolen at the station.", "id": "Bercerita santai tentang kejadian yang **menimpa** seseorang: get + bentuk ketiga." }
    ],
    "signals": ["give / offer / show / tell / pay / ask / send", "like / hate / enjoy / mind / remember + being", "without / after / before + being", "born", "got hurt / got paid / got invited"],
    "pairs": [
      { "a": "I was given a book.", "b": "A book was given to me.", "diff": "Both are correct. Left starts with the **person** (more common). Right starts with the **thing** and needs **to**.", "diff_id": "Dua-duanya benar. Kiri mulai dari orang (lebih umum). Kanan mulai dari benda dan butuh **to**." },
      { "a": "I don't like telling people what to do.", "b": "I don't like being told what to do.", "diff": "Left: **I** tell others (active). Right: **others** tell me (passive).", "diff_id": "Kiri: aku yang menyuruh orang. Kanan: aku yang disuruh orang." },
      { "a": "Nobody got hurt.", "b": "She is loved by everyone.", "diff": "Left: an **event** → get is fine. Right: a **state** → only be.", "diff_id": "Kiri: kejadian, boleh get. Kanan: keadaan tetap, hanya be." }
    ]
  },
  "sim": {
    "title": "Simulation: who got what?",
    "intro": "Pick the verb and how you start the sentence. Watch the passive change.",
    "controls": [
      { "name": "verb", "label": "Verb", "options": [ { "value": "give", "label": "give" }, { "value": "offer", "label": "offer" }, { "value": "show", "label": "show" }, { "value": "tell", "label": "tell" }, { "value": "pay", "label": "pay" } ] },
      { "name": "start", "label": "Start with", "options": [ { "value": "person", "label": "the person" }, { "value": "thing", "label": "the thing" } ] }
    ],
    "results": {
      "give|person": { "en": "Rina **was given** a new laptop.", "note": "Person first: was + given + thing", "id": "Rina diberi laptop baru." },
      "give|thing": { "en": "A new laptop **was given to** Rina.", "note": "Thing first: was given + **to** + person", "id": "Sebuah laptop baru diberikan kepada Rina." },
      "offer|person": { "en": "Bayu **was offered** a job in Bali.", "note": "Person first (more common)", "id": "Bayu ditawari pekerjaan di Bali." },
      "offer|thing": { "en": "A job in Bali **was offered to** Bayu.", "note": "Thing first + to", "id": "Pekerjaan di Bali ditawarkan kepada Bayu." },
      "show|person": { "en": "The guests **were shown** the garden.", "note": "Plural person → were", "id": "Para tamu ditunjukkan kebunnya." },
      "show|thing": { "en": "The garden **was shown to** the guests.", "note": "Thing first + to", "id": "Kebunnya ditunjukkan kepada para tamu." },
      "tell|person": { "en": "We **were told** the bad news.", "note": "Person first: we were told", "id": "Kami diberi tahu kabar buruk itu." },
      "tell|thing": { "en": "The bad news **was told to** us.", "note": "Possible, but it sounds heavy. Most people say *We were told the news*.", "id": "Kabar buruk itu disampaikan kepada kami (kurang umum)." },
      "pay|person": { "en": "The drivers **are paid** every Friday.", "note": "Person first is the normal choice with pay", "id": "Para sopir dibayar setiap Jumat." },
      "pay|thing": { "en": "Wages **are paid to** the drivers every Friday.", "note": "Possible, but it sounds formal. With pay, most people start with the person.", "id": "Upah dibayarkan kepada para sopir setiap Jumat (lebih formal)." }
    }
  },
  "mistakes": [
    { "wrong": "I was give a present.", "right": "I was **given** a present.", "why": "The passive needs the **past participle** (given), not the base verb.", "why_id": "Pasif butuh bentuk ketiga: **given**, bukan *give*." },
    { "wrong": "I am born in Makassar.", "right": "I **was** born in Makassar.", "why": "Your birth is in the past → **was born**.", "why_id": "Lahirnya sudah lewat, jadi pakai **was born**. Orang Indonesia sering terjemahkan langsung *aku lahir*, padahal butuh *was*." },
    { "wrong": "I don't like being tell what to do.", "right": "I don't like being **told** what to do.", "why": "After **being**, use the past participle.", "why_id": "Setelah **being**, pakai bentuk ketiga: *told*." },
    { "wrong": "Our teacher gets liked by everyone.", "right": "Our teacher **is** liked by everyone.", "why": "Being liked is a **state**, not an event. Use **be**, not get.", "why_id": "Disukai itu keadaan tetap, bukan kejadian. Pakai **is**, bukan *gets*." },
    { "wrong": "A ticket was given me.", "right": "A ticket was given **to** me.", "why": "When the thing comes first, add **to** before the person.", "why_id": "Kalau bendanya di depan, tambahkan **to** sebelum orangnya." }
  ],
  "vocab": [
    { "word": "offer", "meaning": "menawarkan", "example": "She was offered a better salary." },
    { "word": "pay", "meaning": "membayar (paid = dibayar)", "example": "We get paid at the end of the month." },
    { "word": "invite", "meaning": "mengundang", "example": "I wasn't invited to the wedding." },
    { "word": "keep someone waiting", "meaning": "membuat seseorang menunggu", "example": "I hate being kept waiting." },
    { "word": "sting", "meaning": "menyengat (stung = disengat)", "example": "He got stung by a bee." },
    { "word": "hurt", "meaning": "terluka, menyakiti", "example": "Luckily, nobody got hurt." },
    { "word": "treat", "meaning": "memperlakukan", "example": "I don't like being treated like a child." },
    { "word": "be born", "meaning": "lahir", "example": "Where were you born?" }
  ],
  "listening": [
    { "task": "type", "say": "I was born in Yogyakarta." },
    { "task": "type", "say": "Nobody likes being kept waiting." },
    { "task": "mcq", "say": "We were shown the new office yesterday.", "q": "What happened?", "options": ["We showed someone the office.", "Someone showed us the office.", "We will see the office."], "answer": 1, "explain": "*We were shown* = someone showed us." },
    { "task": "mcq", "say": "My bike got stolen last week.", "q": "What does the speaker mean?", "options": ["Someone stole the bike.", "The speaker stole a bike.", "The speaker sold the bike."], "answer": 0, "explain": "*got stolen* = was stolen (informal)." },
    { "task": "type", "say": "Were you paid for the extra work?" }
  ],
  "practice": [
    { "type": "mcq", "q": "I ___ in Palembang in 1999.", "options": ["am born", "was born", "born", "have born"], "answer": 1, "explain": "A past event → **was born**.", "explain_id": "Kejadian masa lalu → **was born**." },
    { "type": "mcq", "q": "The students ___ a tour of the factory.", "options": ["were given", "were give", "gave to", "was given"], "answer": 0, "explain": "Plural subject + **were given**.", "explain_id": "Subjek jamak → **were given**." },
    { "type": "gap", "q": "Somebody gave me this pen. → I ___ this pen.", "answer": ["was given", "I was given"], "explain": "Person first: **was given**.", "explain_id": "Mulai dari orang: **was given** (aku diberi)." },
    { "type": "gap", "q": "Somebody told us the wrong time. → We ___ the wrong time.", "answer": ["were told", "We were told"], "explain": "We → **were told**.", "explain_id": "Subjek *we* → **were told**." },
    { "type": "gap", "q": "I don't enjoy ___ (ask) about my salary.", "answer": ["being asked"], "explain": "enjoy + -ing; passive meaning → **being asked**.", "explain_id": "Setelah enjoy pakai -ing; artinya ditanya → **being asked**." },
    { "type": "gap", "q": "She left the party without ___ (notice).", "answer": ["being noticed"], "explain": "without + -ing; nobody noticed her → **being noticed**.", "explain_id": "Tidak ada yang melihatnya pergi → **being noticed** (tanpa disadari)." },
    { "type": "gap", "q": "Be careful with that knife. You might ___ (get / hurt).", "answer": ["get hurt"], "explain": "An event → **get hurt**.", "explain_id": "Kejadian (bisa terluka) → **get hurt**." },
    { "type": "order", "words": ["were", "where", "born", "you"], "answer": ["Where were you born?"], "explain": "Question: **where were you born**, not *where are you born*.", "explain_id": "Pertanyaan: *Where were you born?*" },
    { "type": "order", "words": ["hate", "I", "interrupted", "being"], "answer": ["I hate being interrupted."], "explain": "hate + **being + past participle**.", "explain_id": "hate + being + bentuk ketiga." },
    { "type": "fix", "q": "I was offer a discount at the shop.", "answer": ["I was offered a discount at the shop."], "explain": "Past participle: **offered**.", "explain_id": "Bentuk ketiga: **offered**." },
    { "type": "fix", "q": "The prize was given the youngest player.", "answer": ["The prize was given to the youngest player."], "explain": "Thing first → add **to** before the person.", "explain_id": "Benda di depan → tambahkan **to** sebelum orangnya." },
    { "type": "mcq", "q": "Which sentence is NOT natural?", "options": ["I got paid yesterday.", "Two people got injured.", "Mrs Lim gets respected by her neighbours.", "We got invited to the party."], "answer": 2, "explain": "Being respected is a **state** → *is respected*, not *gets respected*.", "explain_id": "Dihormati itu keadaan tetap → pakai *is respected*." }
  ],
  "test": [
    { "type": "mcq", "q": "My grandparents ___ in a small village near Solo.", "options": ["are born", "were born", "was born", "born"], "answer": 1, "explain": "Plural, past → **were born**." },
    { "type": "mcq", "q": "I'm tired of ___ what to wear.", "options": ["telling", "being told", "be told", "been told"], "answer": 1, "explain": "Others tell me → **being told** (after the preposition *of*)." },
    { "type": "gap", "q": "The company paid Tono a bonus. → Tono ___ a bonus.", "answer": ["was paid", "Tono was paid"], "explain": "Person first → **was paid**." },
    { "type": "gap", "q": "Somebody showed me a photo of the house. → I ___ a photo of the house.", "answer": ["was shown", "I was shown"], "explain": "**was shown**." },
    { "type": "gap", "q": "Did anyone ___ (get / hurt) in the fire?", "answer": ["get hurt"], "explain": "An event → **get hurt**." },
    { "type": "gap", "q": "My little brother hates ___ (laugh) at.", "answer": ["being laughed"], "explain": "People laugh at him → **being laughed** at." },
    { "type": "order", "words": ["offered", "been", "has", "she", "a", "promotion"], "answer": ["She has been offered a promotion.", "Has she been offered a promotion?"], "explain": "Present perfect passive: **has been offered**." },
    { "type": "fix", "q": "Where are you born?", "answer": ["Where were you born?"], "explain": "Birth is past → **were born**." },
    { "type": "listen", "task": "mcq", "say": "I don't like being photographed.", "q": "What does the speaker dislike?", "options": ["Taking photos of people.", "People taking photos of them.", "Looking at old photos."], "answer": 1, "explain": "*being photographed* = other people take photos of me." },
    { "type": "fix", "q": "We wasn't told about the change.", "answer": ["We weren't told about the change.", "We were not told about the change."], "explain": "We → **weren't told**." }
  ],
  "summary": {
    "en": [
      "Two-object verbs (give, offer, show, tell, pay): **I was given a book** (common) or **A book was given to me**.",
      "Passive -ing: **being + past participle** after like, hate, enjoy, remember, without: *I hate being interrupted*.",
      "Birth is past: **I was born in …**, *Where were you born?*",
      "Informal passive: **get + past participle** for events: got hurt, got paid, got stolen.",
      "Not get for states: *She is liked*, not *She gets liked*."
    ],
    "id": [
      "Diberi, ditawari, ditunjukkan: **I was given / offered / shown + benda**.",
      "Kalau benda di depan, pakai **to**: *A book was given to me*.",
      "Perasaan soal hal yang dilakukan kepadamu: **being + bentuk ketiga** (*being told*).",
      "Lahir: **I was born**, bukan *I am born*.",
      "**get + bentuk ketiga** untuk kejadian (santai): *I got paid*, *nobody got hurt*."
    ]
  }
});
