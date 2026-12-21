registerUnit({
  "id": "u057",
  "hook": "The Wi-Fi stops working. Your friend says: ***Try restarting** the router.* That's an experiment: do it and see if it helps. Earlier you said: *I **tried to fix** it, but I couldn't.* That was an effort that failed. **try + -ing** and **try + to** are not the same.",
  "hook_id": "Wi-Fi mati. Temanmu bilang: *Try restarting the router* (coba restart router-nya). Itu percobaan: lakukan lalu lihat hasilnya. Sebelumnya kamu bilang: *I tried to fix it, but I couldn't* (aku sudah berusaha memperbaikinya, tapi gagal). Dalam bahasa Indonesia dua-duanya *mencoba*, tapi bahasa Inggris membedakan **try + -ing** dan **try + to**.",
  "explain": [
    {
      "heading": "try to do vs try doing",
      "en": "**try to do** = make an **effort**. The action is difficult, and maybe you don't succeed. **try doing** = do it as an **experiment** or test, to see what happens or if it solves a problem. You can also **try** + a noun: *try the soup* (taste it to see if you like it).",
      "visual": {
        "type": "compare",
        "left": { "title": "try to + verb (effort)", "items": ["I **tried to lift** the box, but it was too heavy.", "Please **try to be** on time.", "She **tried to stay** awake, but she fell asleep."] },
        "right": { "title": "try + -ing (experiment)", "items": ["If the app freezes, **try closing** it.", "I couldn't sleep, so I **tried drinking** warm milk.", "**Try adding** more salt. Maybe it'll taste better."] },
        "caption": "to = can I do it? -ing = I can do it; will it help?",
        "caption_id": "to = bisakah aku melakukannya? -ing = aku bisa melakukannya, tapi apakah membantu?"
      },
      "examples": [
        { "en": "I tried to open the jar, but the lid was stuck.", "note": "effort, failed" },
        { "en": "Try pressing the red button.", "note": "a test: maybe it works" },
        { "en": "Have you tried the new seblak place?", "note": "try + noun = taste it, test it" }
      ],
      "id": "**try to + kata kerja** = **berusaha** melakukan sesuatu yang sulit, belum tentu berhasil: *I tried to lift the box* (aku berusaha mengangkat kotak itu, tapi terlalu berat). **try + -ing** = **mencoba sebagai percobaan**, untuk melihat apakah itu menyelesaikan masalah: *Try closing the app* (coba tutup aplikasinya). Kamu jelas bisa menutup aplikasi; pertanyaannya apakah itu membantu."
    },
    {
      "heading": "need to do vs need doing",
      "en": "**need to do** = it is **necessary for a person** to do something. **need doing** = something **needs to be done** (a passive meaning). We don't say who will do it.",
      "visual": {
        "type": "table",
        "headers": ["Pattern", "Subject", "Example", "Meaning"],
        "rows": [
          ["need + to + verb", "a person", "I **need to charge** my phone.", "I must charge it."],
          ["need + -ing", "a thing", "My phone **needs charging**.", "= needs to be charged"],
          ["need + to be + pp", "a thing", "My phone **needs to be charged**.", "same as needs charging"],
          ["need + -ing", "a thing", "This shirt **needs ironing**.", "= needs to be ironed"]
        ]
      },
      "examples": [
        { "en": "You need to drink more water.", "note": "a person must do it" },
        { "en": "The windows need cleaning.", "note": "= need to be cleaned" },
        { "en": "This problem needs thinking about carefully." }
      ],
      "id": "**need to + kata kerja** = **orang** perlu melakukan sesuatu: *I need to charge my phone* (aku perlu nge-charge HP). **need + -ing** = **benda** perlu di-…, artinya pasif: *My phone needs charging* (HP-ku perlu dicas). Mirip bahasa Indonesia *perlu dicuci*, *perlu disetrika*: *This shirt needs ironing*."
    },
    {
      "heading": "help and can't help",
      "en": "**help** can take the verb **with or without to**: *help (to) clean*, *help me (to) carry*. But **can't help doing** means something different: you **can't stop yourself**. Also: *I can't help it* = I can't control it.",
      "form": "help (somebody) (**to**) + verb  |  **can't help + -ing**",
      "visual": {
        "type": "compare",
        "left": { "title": "help = give assistance", "items": ["Everyone **helped (to) clean** the hall.", "Can you **help me (to) carry** these bags?", "This app **helps you (to) learn** words."] },
        "right": { "title": "can't help + -ing = can't stop yourself", "items": ["I **can't help laughing** at his jokes.", "She **couldn't help crying** at the end of the film.", "I'm sorry, I **can't help it**."] }
      },
      "examples": [
        { "en": "Bayu helped me move to my new flat.", "note": "= helped me to move" },
        { "en": "I know it's not healthy, but I can't help eating gorengan.", "note": "I can't stop myself" },
        { "en": "He couldn't help feeling nervous before the interview." }
      ],
      "id": "**help** boleh dengan atau tanpa *to*: *help me carry* = *help me to carry*. Tapi **can't help + -ing** artinya lain: **tidak bisa menahan diri**. *I can't help laughing* = aku tidak bisa menahan tawa. *I can't help eating gorengan* = aku tidak tahan untuk tidak makan gorengan. Jangan bilang *can't help to laugh*."
    }
  ],
  "when": {
    "uses": [
      { "en": "Something is **hard** and you make an **effort** → **try to**.", "example": "I'm trying to save money this month.", "id": "Sesuatu **sulit** dan kamu **berusaha** → *try to*." },
      { "en": "You **suggest a solution** or **test** something → **try + -ing**.", "example": "Try turning it off and on again.", "id": "**Menyarankan solusi** atau **mencoba-coba** → *try + -ing*." },
      { "en": "A **person** must do something → **need to**.", "example": "We need to leave by six.", "id": "**Orang** harus/perlu melakukan sesuatu → *need to*." },
      { "en": "A **thing** must be fixed, cleaned or done → **need + -ing**.", "example": "The car needs washing.", "id": "**Benda** perlu diperbaiki/dicuci/dikerjakan → *need + -ing*." },
      { "en": "You **can't stop yourself** from a feeling or reaction → **can't help + -ing**.", "example": "I can't help worrying about my exam.", "id": "**Tidak bisa menahan** perasaan atau reaksi → *can't help + -ing*." }
    ],
    "signals": ["try to (effort)", "try + -ing (experiment, solution)", "If … doesn't work, try …", "need to (person)", "needs + -ing (thing)", "help (to)", "can't help + -ing", "I can't help it"],
    "pairs": [
      { "a": "I tried to call him, but his line was busy.", "b": "He didn't answer my message, so I tried calling him.", "diff": "Left: an **effort** that failed (I couldn't reach him). Right: a **different method** to see if it works.", "diff_id": "Kiri: berusaha menelepon tapi gagal tersambung. Kanan: mencoba cara lain (menelepon) untuk melihat apakah berhasil." },
      { "a": "I need to cut my hair.", "b": "My hair needs cutting.", "diff": "Left: subject = **person** → need to. Right: subject = **thing** → needs + -ing (passive meaning).", "diff_id": "Kiri: subjek orang → *need to*. Kanan: subjek benda → *needs cutting* (perlu dipotong)." },
      { "a": "She helped me pack.", "b": "She couldn't help smiling.", "diff": "Left: **gave assistance**. Right: **couldn't stop** herself.", "diff_id": "Kiri: membantu. Kanan: tidak bisa menahan senyum." }
    ]
  },
  "sim": {
    "title": "Simulation: try, need, help — which pattern?",
    "intro": "Pick the meaning you want. See the right pattern.",
    "controls": [
      { "name": "meaning", "label": "What do you want to say?", "options": [
        { "value": "tryeffort", "label": "try: it's hard, I make an effort" },
        { "value": "trytest", "label": "try: an experiment to solve a problem" },
        { "value": "trynoun", "label": "try: taste or test a thing" },
        { "value": "needperson", "label": "need: a person must do it" },
        { "value": "needthing", "label": "need: a thing must be done" },
        { "value": "help", "label": "help: give assistance" },
        { "value": "canthelp", "label": "can't help: can't stop myself" }
      ] }
    ],
    "results": {
      "tryeffort": { "en": "I **tried to push** the car, but it didn't move.", "note": "try + **to** = effort (maybe it fails)", "id": "Aku berusaha mendorong mobilnya, tapi tidak bergerak." },
      "trytest": { "en": "The car won't start. **Try pushing** it down the hill.", "note": "try + **-ing** = experiment: will it help?", "id": "Mobilnya tidak mau nyala. Coba didorong ke turunan." },
      "trynoun": { "en": "You should **try** the es cendol here.", "note": "try + noun = taste it and see", "id": "Kamu harus coba es cendol di sini." },
      "needperson": { "en": "I **need to wash** my motorbike.", "note": "person + need + **to**", "id": "Aku perlu mencuci motorku." },
      "needthing": { "en": "My motorbike **needs washing**.", "note": "thing + need + **-ing** (= needs to be washed)", "id": "Motorku perlu dicuci." },
      "help": { "en": "Can you **help me (to) wash** the motorbike?", "note": "help + person + (to) + verb", "id": "Bisa bantu aku mencuci motor?" },
      "canthelp": { "en": "I **can't help laughing** when I see that video.", "note": "can't help + **-ing**", "id": "Aku tidak bisa menahan tawa kalau lihat video itu." }
    }
  },
  "mistakes": [
    { "wrong": "I can't help to laugh.", "right": "I can't help **laughing**.", "why": "**can't help + -ing**.", "why_id": "**can't help** selalu + **-ing**." },
    { "wrong": "My shoes need to clean.", "right": "My shoes **need cleaning**. / My shoes **need to be cleaned**.", "why": "Shoes can't clean! For a thing, use **need + -ing** or **need to be + pp**.", "why_id": "Sepatu tidak bisa mencuci! Untuk benda: **need cleaning** atau **need to be cleaned**." },
    { "wrong": "The printer isn't working. Try to turn it off and on.", "right": "The printer isn't working. Try **turning** it off and on.", "why": "Suggesting a **solution to test** → **try + -ing**.", "why_id": "Menyarankan solusi untuk dicoba → **try turning**." },
    { "wrong": "I tried lifting the sofa, but I wasn't strong enough.", "right": "I tried **to lift** the sofa, but I wasn't strong enough.", "why": "An **effort** that failed → **try to**.", "why_id": "Berusaha tapi gagal → **tried to lift**." },
    { "wrong": "I need cutting my hair.", "right": "I **need to cut** my hair. / My hair **needs cutting**.", "why": "Person + **need to**; thing + **need -ing**.", "why_id": "Orang + **need to**; benda + **needs -ing**." }
  ],
  "vocab": [
    { "word": "try", "meaning": "mencoba, berusaha", "example": "Try this sambal." },
    { "word": "restart", "meaning": "menyalakan ulang", "example": "Try restarting your phone." },
    { "word": "charge", "meaning": "mengisi daya", "example": "My laptop needs charging." },
    { "word": "iron", "meaning": "menyetrika", "example": "This shirt needs ironing." },
    { "word": "tighten", "meaning": "mengencangkan", "example": "The screw needs tightening." },
    { "word": "concentrate", "meaning": "berkonsentrasi", "example": "I tried to concentrate, but it was too noisy." },
    { "word": "can't help", "meaning": "tidak bisa menahan diri", "example": "I can't help smiling." },
    { "word": "reach", "meaning": "menjangkau, meraih", "example": "I tried to reach the top shelf." }
  ],
  "listening": [
    { "task": "type", "say": "Try restarting your laptop." },
    { "task": "type", "say": "This room needs cleaning." },
    { "task": "mcq", "say": "I tried to open the window, but it was stuck.", "q": "Did the window open?", "options": ["Yes.", "No.", "It opened later."], "answer": 1, "explain": "*tried to + but …* = an effort that failed." },
    { "task": "mcq", "say": "She couldn't help crying.", "q": "What does this mean?", "options": ["Nobody helped her cry.", "She couldn't stop herself crying.", "She didn't want to help."], "answer": 1, "explain": "*can't help + -ing* = can't stop yourself." },
    { "task": "mcq", "say": "The grass needs cutting.", "q": "What is true?", "options": ["The grass must be cut.", "The grass is cutting something.", "Someone cut the grass."], "answer": 0, "explain": "*needs + -ing* = needs to be done." }
  ],
  "practice": [
    { "type": "mcq", "q": "I was so tired. I tried ___ my eyes open, but I fell asleep.", "options": ["keeping", "to keep", "keep", "kept"], "answer": 1, "explain": "An effort that failed → **try to**.", "explain_id": "Berusaha tapi gagal → **try to**." },
    { "type": "mcq", "q": "Your bread is too dry. Try ___ a little butter.", "options": ["to add", "adding", "add", "added"], "answer": 1, "explain": "A suggestion to test → **try + -ing**.", "explain_id": "Saran untuk dicoba → **try adding**." },
    { "type": "gap", "q": "If you can't sleep, try ___ (read) a boring book.", "answer": ["reading"], "explain": "An experiment → **try reading**.", "explain_id": "Percobaan → **reading**." },
    { "type": "gap", "q": "Please try ___ (not / make) any noise. The baby is asleep.", "answer": ["not to make"], "explain": "An effort → **try not to**.", "explain_id": "Usaha → **try not to make**." },
    { "type": "gap", "q": "The car is very dirty. It needs ___ (wash).", "answer": ["washing", "to be washed"], "explain": "Thing → **needs washing** (= needs to be washed).", "explain_id": "Benda → **needs washing**." },
    { "type": "gap", "q": "I ___ (need / finish) this report before lunch.", "answer": ["need to finish", "I need to finish"], "explain": "Person → **need to**.", "explain_id": "Orang → **need to**." },
    { "type": "gap", "q": "He's so funny. I can't help ___ (laugh).", "answer": ["laughing"], "explain": "**can't help + -ing**.", "explain_id": "**can't help laughing**." },
    { "type": "order", "words": ["needs", "this", "fixing", "chair"], "answer": ["This chair needs fixing."], "explain": "Thing + **needs + -ing**.", "explain_id": "Benda + **needs + -ing**." },
    { "type": "order", "words": ["helped", "us", "she", "cook", "dinner"], "answer": ["She helped us cook dinner."], "explain": "help + person + verb (to is optional).", "explain_id": "help + orang + kata kerja (to boleh tidak dipakai)." },
    { "type": "fix", "q": "The fridge needs to clean.", "answer": ["The fridge needs cleaning.", "The fridge needs to be cleaned."], "explain": "Thing → **needs cleaning** / **needs to be cleaned**.", "explain_id": "Benda → **needs cleaning**." },
    { "type": "fix", "q": "I couldn't help to feel sorry for him.", "answer": ["I couldn't help feeling sorry for him.", "I could not help feeling sorry for him."], "explain": "**can't help + -ing**.", "explain_id": "**couldn't help feeling**." },
    { "type": "mcq", "q": "*The phone has no signal.* — Which advice is best?", "options": ["Try to move near the window.", "Try moving near the window.", "Try move near the window.", "Try moved near the window."], "answer": 1, "explain": "Moving is easy; the question is whether it helps → **try moving**.", "explain_id": "Pindah ke jendela itu mudah; yang dicoba apakah sinyalnya membaik → **try moving**." }
  ],
  "test": [
    { "type": "mcq", "q": "I tried ___ the top shelf, but I'm too short.", "options": ["reaching", "to reach", "reach", "reached"], "answer": 1, "explain": "An effort that failed → **try to reach**." },
    { "type": "mcq", "q": "My jacket needs ___.", "options": ["to clean", "cleaning", "clean", "cleaned"], "answer": 1, "explain": "Thing → **needs cleaning**." },
    { "type": "gap", "q": "The soup isn't hot enough. Try ___ (heat) it in the microwave.", "answer": ["heating"], "explain": "A solution to test → **try heating**." },
    { "type": "gap", "q": "You ___ (need / see) a doctor about that cough.", "answer": ["need to see", "You need to see"], "explain": "Person → **need to**." },
    { "type": "gap", "q": "When I see cats, I can't help ___ (smile).", "answer": ["smiling"], "explain": "**can't help smiling**." },
    { "type": "gap", "q": "The plants are dry. They need ___ (water).", "answer": ["watering", "to be watered"], "explain": "Thing → **need watering**." },
    { "type": "order", "words": ["tried", "I", "to", "but", "it", "fix", "couldn't", "I"], "answer": ["I tried to fix it but I couldn't.", "I couldn't fix it but I tried to."], "explain": "An effort that failed → **tried to**." },
    { "type": "fix", "q": "The printer doesn't work. Try to check the cable.", "answer": ["The printer doesn't work. Try checking the cable.", "Try checking the cable."], "explain": "A solution to test → **try checking**." },
    { "type": "fix", "q": "My bike needs repair.", "answer": ["My bike needs repairing.", "My bike needs to be repaired.", "My bike needs a repair."], "explain": "**needs repairing** / **needs to be repaired**." },
    { "type": "listen", "task": "type", "say": "Can you help me carry this?", "explain": "*help me carry* (to is optional)." }
  ],
  "summary": {
    "en": [
      "**try to do** = make an effort (it's hard, maybe you fail).",
      "**try doing** = an experiment: do it and see if it helps. *Try restarting it.*",
      "**need to do** = a person must do it. **need doing** = a thing needs to be done: *My phone needs charging*.",
      "**help (somebody) (to) do**: to is optional.",
      "**can't help doing** = can't stop yourself: *I can't help laughing*."
    ],
    "id": [
      "**try to** = berusaha (sulit, bisa gagal).",
      "**try + -ing** = coba-coba sebagai solusi: *Try restarting it*.",
      "**need to** = orang perlu. **needs + -ing** = benda perlu di-… (*needs charging* = perlu dicas).",
      "**help me (to) carry**: to boleh ada boleh tidak.",
      "**can't help + -ing** = tidak bisa menahan diri."
    ]
  }
});
