registerUnit({
  "id": "u011",
  "hook": "Your new neighbours are Pak Budi and Bu Sri. They are married. You want to know about the time **from their wedding until now**. You can't say *How long are you married?* You ask: *How long **have you been married**?*",
  "hook_id": "Tetangga barumu Pak Budi dan Bu Sri. Mereka sudah menikah. Kamu ingin tahu sudah berapa lama, **dari hari pernikahan sampai sekarang**. Jangan bilang *How long are you married?* Yang benar: *How long have you been married?* (Sudah berapa lama Bapak dan Ibu menikah?)",
  "explain": [
    {
      "heading": "Present or present perfect?",
      "en": "The present (*is, are, know*) describes a situation **now**. When you add **how long**, **for** or **since**, you talk about a period that **began in the past and continues now**. Then you must use the present perfect.",
      "form": "How long **have / has** + subject + **been** / past participle …? · have / has been … **for / since** …",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": -2.5, "label": "wedding, 2004" },
          { "kind": "span", "from": -2.5, "to": 0, "open": true, "label": "have been married" }
        ],
        "caption": "*They are married* (now). *They have been married since 2004* (from 2004 until now).",
        "caption_id": "*They are married* = mereka menikah (sekarang). *They have been married since 2004* = mereka sudah menikah sejak 2004 sampai sekarang."
      },
      "examples": [
        { "en": "Pak Budi is in hospital. He's been in hospital since Monday.", "note": "not: He is in hospital since Monday" },
        { "en": "We know each other well. We've known each other for ten years.", "note": "not: We know each other for ten years" },
        { "en": "Do they have a car? How long have they had it?" },
        { "en": "She's waiting for the bus. She's been waiting for twenty minutes." }
      ],
      "id": "Di bahasa Indonesia kita cukup bilang *Mereka sudah menikah 20 tahun* tanpa mengubah kata kerja. Di bahasa Inggris, begitu ada **for / since / how long** (dari dulu sampai sekarang), kata kerjanya wajib present perfect: **have been married**, **have known**, **has been in hospital**. *He is in hospital since Monday* itu salah."
    },
    {
      "heading": "State verbs: use the simple form",
      "en": "Some verbs describe a **state**, not an action: *know, be, have* (own), *like, believe*. With these, use **have + past participle**, not the continuous. With action verbs (*learn, work, wait, drive*), the continuous **have been + -ing** is usual.",
      "visual": {
        "type": "compare",
        "left": { "title": "State verbs → simple", "items": ["How long have you known Rina?", "I've had this phone for two years.", "She's been ill since Friday."] },
        "right": { "title": "Action verbs → usually continuous", "items": ["How long have you been learning Korean?", "He's been driving since 7 a.m.", "We've been waiting for ages."] },
        "caption": "know, have (own), be, like → simple. learn, wait, drive, work → been + -ing."
      },
      "examples": [
        { "en": "How long have you had this motorbike?", "note": "not: have you been having" },
        { "en": "I've known Dani since we were at school." },
        { "en": "My uncle has been driving taxis for fifteen years.", "note": "action verb → continuous" }
      ],
      "id": "Kata kerja **keadaan** (state verbs) seperti *know, have* (punya), *be, like* tidak memakai -ing. Jadi *Sudah berapa lama kamu punya motor ini?* = **How long have you had this motorbike?**, bukan *have you been having*. Untuk kegiatan (*learn, drive, wait*), biasanya pakai **have been + -ing**."
    },
    {
      "heading": "live and work, and always",
      "en": "With **live** and **work**, both forms are fine and mean almost the same. But with **always**, use the simple form.",
      "form": "have lived = have been living · **always** + have lived (not always been living)",
      "examples": [
        { "en": "Rina has lived in Bandung for six years. / Rina has been living in Bandung for six years.", "note": "same meaning" },
        { "en": "How long have you worked here? / How long have you been working here?" },
        { "en": "My grandmother has always lived in this village.", "note": "always → simple" }
      ],
      "id": "Untuk **live** dan **work**, dua-duanya benar: *have lived* = *have been living*. Tapi kalau ada **always** (selalu, sejak dulu), pakai simple: *She has always lived here* (dari dulu dia tinggal di sini)."
    },
    {
      "heading": "I haven't done it since / for …",
      "en": "**haven't + past participle + since / for** tells us how long ago something **last happened**. The 'not doing' started then and continues now.",
      "form": "subject + **haven't / hasn't** + past participle + **since** (a start) / **for** (a length)",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": -2, "label": "last saw Tom (May)" },
          { "kind": "span", "from": -2, "to": 0, "open": true, "label": "haven't seen him" }
        ],
        "caption": "*I haven't seen Tom since May.* The last time was in May. From May until now: no Tom.",
        "caption_id": "*I haven't seen Tom since May* = terakhir aku ketemu Tom bulan Mei. Dari Mei sampai sekarang belum ketemu lagi."
      },
      "examples": [
        { "en": "I haven't eaten since breakfast.", "note": "I last ate at breakfast" },
        { "en": "Bayu hasn't called me for two weeks." },
        { "en": "It hasn't rained here for a month." }
      ],
      "id": "*Aku belum makan sejak sarapan* = **I haven't eaten since breakfast**. Artinya: terakhir makan waktu sarapan, dan dari situ sampai sekarang belum makan lagi. Pola ini juga present perfect: **haven't + V3 + since / for**."
    }
  ],
  "when": {
    "uses": [
      { "en": "A situation **began in the past and is still true** now, with how long / for / since.", "example": "How long have you lived in Jakarta?", "id": "Keadaan yang **mulai di masa lalu dan masih benar sekarang** (sudah berapa lama)." },
      { "en": "State verbs (know, have, be, like) with how long → **have + past participle**.", "example": "I've had this bag since 2020.", "id": "State verbs + berapa lama → **have + V3**." },
      { "en": "Action verbs with how long → usually **have been + -ing**.", "example": "She's been teaching English for eight years.", "id": "Kata kerja kegiatan + berapa lama → biasanya **have been + -ing**." },
      { "en": "Saying when something **last happened**: haven't … since / for.", "example": "We haven't been to the beach for ages.", "id": "Mengatakan kapan **terakhir** sesuatu terjadi: *belum … sejak / selama*." }
    ],
    "signals": ["how long", "for", "since", "always", "for ages", "a long time", "since + a past moment"],
    "pairs": [
      { "a": "Rina is ill.", "b": "Rina has been ill since Friday.", "diff": "Left: a fact **now**. Right: from Friday **until now** (since) → present perfect.", "diff_id": "Kiri: keadaan sekarang. Kanan: dari Jumat sampai sekarang → present perfect." },
      { "a": "I know Bayu.", "b": "I've known Bayu for years.", "diff": "Left: now. Right: a period up to now. Never *I know Bayu for years*.", "diff_id": "Kiri: sekarang. Kanan: sudah bertahun-tahun sampai sekarang. *I know him for years* salah." },
      { "a": "How long have you been learning guitar?", "b": "How long have you had this guitar?", "diff": "Left: action verb → continuous. Right: *have* = own, a state verb → simple.", "diff_id": "Kiri: kegiatan → continuous. Kanan: *have* = punya (keadaan) → simple." }
    ]
  },
  "sim": {
    "title": "Simulation: now, or how long?",
    "intro": "Pick a situation. Then choose: describe it now, or say how long it has lasted.",
    "controls": [
      { "name": "sit", "label": "Situation", "options": [
        { "value": "married", "label": "Budi & Sri / be married" },
        { "value": "know", "label": "I / know Dani" },
        { "value": "learn", "label": "Rina / learn Korean" },
        { "value": "hospital", "label": "Grandpa / be in hospital" }
      ] },
      { "name": "view", "label": "What do you say?", "options": [
        { "value": "now", "label": "The situation now" },
        { "value": "long", "label": "How long (start → now)" }
      ] }
    ],
    "results": {
      "married|now": { "en": "Budi and Sri **are** married.", "note": "Now → present simple", "id": "Budi dan Sri sudah menikah." },
      "married|long": { "en": "Budi and Sri **have been** married for twenty years.", "note": "for + up to now → have been (state: be)", "id": "Budi dan Sri sudah menikah selama dua puluh tahun." },
      "know|now": { "en": "I **know** Dani very well.", "note": "Now → present simple", "id": "Aku kenal Dani dengan baik." },
      "know|long": { "en": "I**'ve known** Dani since primary school.", "note": "State verb → have known (not have been knowing)", "id": "Aku sudah kenal Dani sejak SD." },
      "learn|now": { "en": "Rina **is learning** Korean.", "note": "Now, in progress → present continuous", "id": "Rina sedang belajar bahasa Korea." },
      "learn|long": { "en": "Rina **has been learning** Korean for two years.", "note": "Action verb + how long → has been + -ing", "id": "Rina sudah belajar bahasa Korea selama dua tahun." },
      "hospital|now": { "en": "Grandpa **is** in hospital.", "note": "Now → present simple", "id": "Kakek sedang dirawat di rumah sakit." },
      "hospital|long": { "en": "Grandpa **has been** in hospital since Monday.", "note": "since + up to now → has been", "id": "Kakek sudah dirawat di rumah sakit sejak Senin." }
    }
  },
  "mistakes": [
    { "wrong": "How long are you married?", "right": "How long **have you been** married?", "why": "*How long* = from the start until now → present perfect.", "why_id": "*Sudah berapa lama* → have been, bukan *are*." },
    { "wrong": "My father is in hospital since Monday.", "right": "My father **has been** in hospital since Monday.", "why": "*since Monday* = from Monday until now → **has been**.", "why_id": "Ada *since* → present perfect." },
    { "wrong": "I've been having this car for five years.", "right": "I**'ve had** this car for five years.", "why": "*have* (own) is a state verb → simple **have had**.", "why_id": "*have* = punya adalah state verb → have had." },
    { "wrong": "I know her for a long time.", "right": "I**'ve known** her for a long time.", "why": "*for a long time* up to now → **have known**.", "why_id": "*for a long time* sampai sekarang → have known." },
    { "wrong": "She has always been living in Solo.", "right": "She has always **lived** in Solo.", "why": "With **always**, use the simple form.", "why_id": "Dengan **always**, pakai simple: has always lived." }
  ],
  "vocab": [
    { "word": "married", "meaning": "menikah, sudah berkeluarga", "example": "They've been married for ten years." },
    { "word": "in hospital", "meaning": "dirawat di rumah sakit", "example": "She's been in hospital since Sunday." },
    { "word": "for ages", "meaning": "lama sekali", "example": "I haven't seen you for ages!" },
    { "word": "a long time", "meaning": "waktu yang lama", "example": "We've known each other a long time." },
    { "word": "ill", "meaning": "sakit", "example": "He's been ill all week." },
    { "word": "teach", "meaning": "mengajar", "example": "She's been teaching for ten years." },
    { "word": "always", "meaning": "selalu, dari dulu", "example": "I've always liked spicy food." },
    { "word": "own", "meaning": "memiliki", "example": "How long have you owned this shop?" }
  ],
  "listening": [
    { "task": "type", "say": "How long have you been married?" },
    { "task": "type", "say": "I haven't eaten since breakfast." },
    { "task": "mcq", "say": "We've known each other since we were kids.", "q": "What do you hear?", "options": ["We know each other since we were kids.", "We've known each other since we were kids.", "We've been knowing each other since we were kids."], "answer": 1 },
    { "task": "mcq", "say": "My brother has been in Japan since March.", "q": "Where is the brother now?", "options": ["In Japan", "Back home", "On the way to Japan"], "answer": 0, "explain": "*has been in Japan since March* = from March until now, so he is still there." },
    { "task": "mcq", "say": "I haven't played tennis for three years.", "q": "When did the speaker last play tennis?", "options": ["Three years ago", "Last week", "Never"], "answer": 0, "explain": "*haven't … for three years* = the last time was three years ago." }
  ],
  "practice": [
    { "type": "mcq", "q": "My sister ___ in Bali since 2021.", "options": ["lives", "is living", "has lived", "live"], "answer": 2, "explain": "*since 2021* until now → **has lived** (or has been living).", "explain_id": "Sejak 2021 sampai sekarang → has lived." },
    { "type": "mcq", "q": "How long ___ this laptop?", "options": ["do you have", "have you had", "have you been having", "are you having"], "answer": 1, "explain": "*have* = own (state verb) → **have you had**.", "explain_id": "*have* = punya → have you had." },
    { "type": "mcq", "q": "Bayu ___ Dani since college.", "options": ["knows", "has known", "has been knowing", "is knowing"], "answer": 1, "explain": "State verb + since → **has known**.", "explain_id": "*know* + since → has known." },
    { "type": "gap", "q": "Pak Joko is a teacher. He ___ (teach) for 25 years.", "answer": ["has been teaching", "'s been teaching", "has taught", "He has been teaching", "He's been teaching", "He has taught", "He's taught", "'s taught"], "explain": "Action verb + how long → **has been teaching** (has taught is also possible).", "explain_id": "Kegiatan + lamanya → has been teaching." },
    { "type": "gap", "q": "Lina ___ (be) ill since Tuesday.", "answer": ["has been", "'s been", "Lina has been", "Lina's been"], "explain": "*since Tuesday* → **has been**.", "explain_id": "*since* → has been." },
    { "type": "gap", "q": "I ___ (not / see) my old friends for ages.", "answer": ["haven't seen", "have not seen", "I haven't seen", "I have not seen"], "explain": "The last time was ages ago → **haven't seen**.", "explain_id": "Terakhir ketemu sudah lama sekali → haven't seen." },
    { "type": "gap", "q": "We ___ (always / live) near the sea.", "answer": ["'ve always lived", "have always lived", "We've always lived", "We have always lived", "'ve always been living", "have always been living", "We've always been living", "We have always been living"], "explain": "always → simple: **have always lived**.", "explain_id": "always → have always lived." },
    { "type": "order", "words": ["how", "long", "you", "have", "been", "waiting"], "answer": ["How long have you been waiting?"], "explain": "How long + have + subject + been + -ing?", "explain_id": "How long + have + subjek + been + -ing?" },
    { "type": "order", "words": ["she", "hasn't", "called", "me", "since", "Friday"], "answer": ["She hasn't called me since Friday.", "Since Friday she hasn't called me.", "Hasn't she called me since Friday?"], "explain": "hasn't + past participle + since.", "explain_id": "hasn't + V3 + since." },
    { "type": "fix", "q": "How long do you know Rina?", "answer": ["How long have you known Rina?"], "explain": "How long up to now → **have you known**.", "explain_id": "Sudah berapa lama → have you known." },
    { "type": "fix", "q": "They are here since nine o'clock.", "answer": ["They have been here since nine o'clock.", "They've been here since nine o'clock."], "explain": "since + up to now → **have been**.", "explain_id": "since → have been." },
    { "type": "mcq", "q": "*I haven't had a holiday for two years.* What does this mean?", "options": ["My last holiday was two years ago.", "I will have a holiday in two years.", "My holiday lasted two years."], "answer": 0, "explain": "haven't … for two years = the last time was two years ago.", "explain_id": "Terakhir liburan dua tahun yang lalu." }
  ],
  "test": [
    { "type": "mcq", "q": "How long ___ a vegetarian?", "options": ["are you", "have you been", "do you be", "you have been"], "answer": 1, "explain": "How long up to now → **have you been**." },
    { "type": "mcq", "q": "Dani ___ for this company since 2019.", "options": ["works", "is working", "has been working", "work"], "answer": 2, "explain": "since 2019 → **has been working** (has worked is also correct)." },
    { "type": "mcq", "q": "Which is correct?", "options": ["I've been liking K-pop since I was ten.", "I like K-pop since I was ten.", "I've liked K-pop since I was ten.", "I'm liking K-pop since I was ten."], "answer": 2, "explain": "*like* is a state verb → **have liked**." },
    { "type": "gap", "q": "My grandparents ___ (have) this house for fifty years.", "answer": ["have had", "'ve had", "My grandparents have had"], "explain": "have = own → **have had**." },
    { "type": "gap", "q": "Bayu ___ (not / drink) coffee since last month.", "answer": ["hasn't drunk", "has not drunk", "Bayu hasn't drunk", "Bayu has not drunk", "hasn't been drinking", "has not been drinking", "Bayu hasn't been drinking"], "explain": "The last time was last month → **hasn't drunk**." },
    { "type": "gap", "q": "How long ___ (you / live) in Medan?", "answer": ["have you lived", "have you been living"], "explain": "live → both forms are fine." },
    { "type": "order", "words": ["has", "always", "my", "mother", "worked", "hard"], "answer": ["My mother has always worked hard.", "Has my mother always worked hard?"], "explain": "always + simple: **has always worked**." },
    { "type": "fix", "q": "I am a nurse for twelve years.", "answer": ["I have been a nurse for twelve years.", "I've been a nurse for twelve years."], "explain": "for + up to now → **have been**." },
    { "type": "listen", "task": "mcq", "say": "How long have you had your cat?", "q": "What is the question about?", "options": ["How old the cat is", "How long the cat has been yours", "Where the cat lives"], "answer": 1, "explain": "*have had* = owned from the start until now." },
    { "type": "listen", "task": "type", "say": "It hasn't rained for six weeks.", "explain": "hasn't + past participle + for." }
  ],
  "summary": {
    "en": [
      "With **how long / for / since**, use the present perfect, not the present: *How long have you been married?*",
      "State verbs (know, have = own, be, like) → **have + past participle**: *I've known her for years.*",
      "Action verbs → usually **have been + -ing**: *She's been learning Korean since May.*",
      "**live / work**: both forms OK. With **always** → simple: *I've always lived here.*",
      "**haven't + past participle + since / for** = the last time it happened: *I haven't eaten since breakfast.*"
    ],
    "id": [
      "Ada **berapa lama / for / since** → present perfect. *How long are you married?* salah.",
      "*know, have* (punya), *be, like* → have + V3, tidak pakai -ing.",
      "Kegiatan (*learn, work, drive*) → biasanya have been + -ing.",
      "*always* → simple: *She has always lived here.*",
      "*Belum … sejak / selama* → haven't + V3 + since / for."
    ]
  }
});
