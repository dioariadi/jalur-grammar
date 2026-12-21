registerUnit({
  "id": "u048",
  "hook": "This morning Dewi told you: *Pak Rudi is on holiday.* Ten minutes later you see Pak Rudi at his desk. You say: *Oh! Dewi said you **were** on holiday.* You must use the past, because what Dewi said is clearly not true now.",
  "hook_id": "Tadi pagi Dewi bilang: *Pak Rudi sedang cuti.* Sepuluh menit kemudian kamu lihat Pak Rudi di mejanya. Kamu bilang: *Dewi said you were on holiday* (Dewi bilang Bapak sedang cuti). Kamu harus pakai bentuk lampau karena ucapan Dewi jelas tidak benar sekarang.",
  "explain": [
    {
      "heading": "Still true? You can keep the present",
      "en": "We don't always move the verb back. If the situation is **still the same now**, you can keep the **present**, or you can use the past. Both are fine. But if the situation has **changed or finished**, you must use the **past**.",
      "visual": {
        "type": "table",
        "headers": ["Direct", "Still true now?", "Reported"],
        "rows": [
          ["Bayu: 'My new job is boring.'", "Yes, his job is still boring.", "Bayu said his job **is** boring. / … **was** boring."],
          ["Sari: 'I want to visit Korea next year.'", "Yes, she still wants to.", "Sari told me she **wants** to visit Korea. / … **wanted** …"],
          ["Bayu left suddenly: 'I have to go.'", "No, that moment is over.", "Bayu said he **had to** go. (not *has to*)"],
          ["Sari, at 10 am: 'I'm hungry.'", "No, she ate lunch.", "Sari said she **was** hungry."]
        ]
      },
      "examples": [
        { "en": "Tono says his English teacher is very strict.", "note": "reporting verb in the present → no change" },
        { "en": "My doctor said that coffee is bad for my sleep.", "note": "still true → present is fine" },
        { "en": "She said she had to leave early, so she left at four.", "note": "finished → past" }
      ],
      "id": "Tidak selalu harus mundur. Kalau keadaannya **masih sama sampai sekarang**, kamu boleh tetap pakai **present** (atau past, dua-duanya benar). Tapi kalau keadaannya **sudah berubah atau selesai**, wajib pakai **past**. Kalau kata kerja pelapornya present (*says*), tidak perlu mundur sama sekali."
    },
    {
      "heading": "Not true now? You must use the past",
      "en": "If what the person said is **different from what is really true**, use the past. The present would sound like you believe it is true.",
      "form": "'Joko **is** in Bali.' → (Joko is standing in front of you) *Lia said you **were** in Bali.*",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": -1.5, "label": "Lia: 'The shop is open till ten.'" },
          { "kind": "point", "at": 0, "label": "now, 9 pm: the shop is closed" }
        ],
        "caption": "Lia said the shop was open till ten (but it isn't). The past shows it didn't match reality.",
        "caption_id": "Lia bilang tokonya buka sampai jam sepuluh (ternyata tidak). Bentuk lampau menunjukkan ucapannya tidak sesuai kenyataan."
      },
      "examples": [
        { "en": "You're here! Lia said you were in Bali.", "note": "not *you are in Bali*" },
        { "en": "The map said the hotel was near the beach, but it's two kilometres away." },
        { "en": "He said he didn't eat meat, but I saw him eating sate!" }
      ],
      "id": "Kalau ucapan orang itu **berbeda dengan kenyataan sekarang**, pakai **past**. *Lia said you were in Bali* (padahal kamu di sini). Kalau kamu bilang *you are in Bali*, kedengarannya kamu masih percaya dia di Bali, padahal jelas tidak."
    },
    {
      "heading": "say and tell",
      "en": "Use **tell** when you name the **listener**: tell **me**, tell **the police**. Use **say** when you don't: say that …, say something. If you want to add the listener after say, use **say something to somebody**.",
      "visual": {
        "type": "table",
        "headers": ["", "Correct", "Wrong"],
        "rows": [
          ["tell + person", "Rina **told me** that she was tired.", "Rina said me …"],
          ["say (no person)", "Rina **said** that she was tired.", "Rina told that …"],
          ["say + something + to + person", "Rina **said goodbye to** us.", "Rina said us goodbye."],
          ["question", "What did you **tell** the police? / What did you **say to** the police?", "What did you say the police?"]
        ]
      },
      "examples": [
        { "en": "He told us the bus was full." },
        { "en": "He said the bus was full." },
        { "en": "What did she say to you?" }
      ],
      "id": "**tell** selalu diikuti **orang** (memberi tahu seseorang): *told me, told the police*. **say** tidak langsung diikuti orang: *said that…*. Kalau mau sebut orangnya setelah *say*, pakai **to**: *said goodbye to me*. Kesalahan paling umum orang Indonesia: *He said me* (harusnya *He told me*)."
    },
    {
      "heading": "Reporting instructions: tell / ask somebody (not) to do",
      "en": "To report **orders, requests and advice**, use **tell / ask / advise + person + to + verb**. For a negative, put **not** before **to**. You can also use **say (not) to + verb** with no person.",
      "form": "told **me to** rest  |  asked **us not to** shout  |  said **not to** worry",
      "visual": {
        "type": "table",
        "headers": ["Direct", "Reported"],
        "rows": [
          ["The doctor: 'Drink more water.'", "The doctor **told me to drink** more water."],
          ["Mum: 'Don't come home late.'", "Mum **told me not to come** home late."],
          ["Rina: 'Can you help me, please?'", "Rina **asked me to help** her."],
          ["The guide: 'You should bring a jacket.'", "The guide **advised us to bring** a jacket."],
          ["Pak Hadi: 'Don't worry about it.'", "Pak Hadi **said not to worry** about it."]
        ]
      },
      "examples": [
        { "en": "The teacher told the students to open their books." },
        { "en": "My manager asked me not to use my phone in the meeting." },
        { "en": "He said to call him after six.", "note": "say + to, no person" }
      ],
      "id": "Untuk melaporkan **perintah, permintaan, atau saran**: **tell / ask / advise + orang + to + kata kerja**. Negatif: **not to**. *Mum told me not to come home late* = Ibu menyuruhku jangan pulang malam. Bisa juga **said (not) to** tanpa orang: *He said to call him*. Tapi jangan *said me to*."
    }
  ],
  "when": {
    "uses": [
      { "en": "The situation is **still true** now → you can keep the present (or use the past).", "example": "Rina said she works in a bank.", "id": "Keadaannya **masih benar** sekarang → boleh tetap present." },
      { "en": "The situation **has changed or finished** → use the past.", "example": "He said he had to go, and he left.", "id": "Keadaannya **sudah berubah atau selesai** → wajib past." },
      { "en": "What was said is **not true** → use the past.", "example": "You said the film started at eight, but it started at seven!", "id": "Ucapannya **tidak sesuai kenyataan** → pakai past." },
      { "en": "You name the **listener** → use **tell** (told me, told her).", "example": "She told me the answer.", "id": "Menyebut **orang yang diajak bicara** → pakai **tell**." },
      { "en": "You report an **order, request or advice** → tell / ask / advise + person + (not) to.", "example": "The nurse told me to stay in bed.", "id": "Melaporkan **perintah, permintaan, saran** → tell/ask/advise + orang + (not) to." }
    ],
    "signals": ["still true / still the same", "but it isn't / but it wasn't", "told me / told him", "asked me to", "told me not to", "said goodbye to"],
    "pairs": [
      { "a": "Ali said his flat is small.", "b": "Ali said his flat was small.", "diff": "Both correct if his flat is still small. **is** stresses that it's still true now.", "diff_id": "Dua-duanya benar kalau flatnya masih kecil. *is* menekankan masih benar sekarang." },
      { "a": "She said, 'Wait here.'", "b": "She told me to wait there.", "diff": "Left: direct order. Right: reported with **told + me + to**. Note *here → there*.", "diff_id": "Kiri: perintah langsung. Kanan: dilaporkan dengan *told me to*. *here* jadi *there*." },
      { "a": "He told me the news.", "b": "He said the news to me.", "diff": "Left is the natural choice. After **say**, a person needs **to**; with **tell** the person comes straight after.", "diff_id": "Kiri lebih alami. Setelah *say* orangnya butuh **to**; setelah *tell* orangnya langsung." },
      { "a": "Mum told me not to go out.", "b": "Mum didn't tell me to go out.", "diff": "Left: Mum said *Don't go out* (**not to**). Right: Mum gave no order to go out.", "diff_id": "Kiri: Ibu melarang keluar. Kanan: Ibu tidak menyuruh keluar (beda arti)." }
    ]
  },
  "sim": {
    "title": "Simulation: what did Bayu say?",
    "intro": "Pick what Bayu said this morning and the reporting verb. See how to report it now, in the afternoon.",
    "controls": [
      { "name": "said", "label": "Bayu said …", "options": [ { "value": "true", "label": "'My job is boring.' (still true)" }, { "value": "false", "label": "'The canteen is closed today.' (but it's open)" }, { "value": "over", "label": "'I have to go.' (he left)" }, { "value": "order", "label": "'Close the window.'" }, { "value": "neg", "label": "'Don't be late.'" }, { "value": "advice", "label": "'You should see a doctor.'" } ] },
      { "name": "verb", "label": "Report with", "options": [ { "value": "say", "label": "said" }, { "value": "tell", "label": "told me" } ] }
    ],
    "results": {
      "true|say": { "en": "Bayu said his job **is** boring. / … **was** boring.", "note": "Still true → present or past, both fine", "id": "Bayu bilang pekerjaannya membosankan." },
      "true|tell": { "en": "Bayu told me his job **is** boring. / … **was** boring.", "note": "told + person; still true → either tense", "id": "Bayu bilang ke aku pekerjaannya membosankan." },
      "false|say": { "en": "Bayu said the canteen **was** closed today.", "note": "Not true → past only", "id": "Bayu bilang kantinnya tutup hari ini (padahal buka)." },
      "false|tell": { "en": "Bayu told me the canteen **was** closed today.", "note": "Not true → past only", "id": "Bayu bilang ke aku kantinnya tutup (padahal buka)." },
      "over|say": { "en": "Bayu said he **had to** go.", "note": "Finished → past (not *has to*)", "id": "Bayu bilang dia harus pergi." },
      "over|tell": { "en": "Bayu told me he **had to** go.", "note": "Finished → past", "id": "Bayu bilang ke aku dia harus pergi." },
      "order|say": { "en": "Bayu said **to close** the window.", "note": "say + to + verb (no person)", "id": "Bayu menyuruh tutup jendela." },
      "order|tell": { "en": "Bayu told me **to close** the window.", "note": "tell + person + to + verb", "id": "Bayu menyuruhku menutup jendela." },
      "neg|say": { "en": "Bayu said **not to be** late.", "note": "say + not to + verb", "id": "Bayu bilang jangan terlambat." },
      "neg|tell": { "en": "Bayu told me **not to be** late.", "note": "tell + person + not to", "id": "Bayu menyuruhku jangan terlambat." },
      "advice|say": { "en": "Bayu said (that) I **should** see a doctor.", "note": "should stays should", "id": "Bayu bilang aku sebaiknya ke dokter." },
      "advice|tell": { "en": "Bayu told me **to see** a doctor. / Bayu advised me **to see** a doctor.", "note": "Advice → tell/advise + person + to", "id": "Bayu menyarankanku pergi ke dokter." }
    }
  },
  "mistakes": [
    { "wrong": "Paul said me to be quiet.", "right": "Paul **told** me to be quiet.", "why": "With a person, use **tell**: told me to …", "why_id": "Kalau ada orangnya, pakai **told me to**, bukan *said me*." },
    { "wrong": "Rachel told that you were ill.", "right": "Rachel **said** that you were ill. / Rachel **told me** that you were ill.", "why": "**tell** needs a person after it. No person → **say**.", "why_id": "**tell** harus diikuti orang. Kalau tidak ada orang, pakai **said**." },
    { "wrong": "The teacher told us don't talk.", "right": "The teacher told us **not to** talk.", "why": "Negative instruction → **not to + verb**.", "why_id": "Larangan dilaporkan dengan **not to + kata kerja**, bukan *don't*." },
    { "wrong": "You're here! Lia said you are in Bandung.", "right": "You're here! Lia said you **were** in Bandung.", "why": "It's clearly not true now → use the **past**.", "why_id": "Jelas tidak benar sekarang → pakai **were**." },
    { "wrong": "She said us goodbye.", "right": "She said goodbye **to** us.", "why": "say + something + **to** + person.", "why_id": "say + sesuatu + **to** + orang." }
  ],
  "vocab": [
    { "word": "advise", "meaning": "menyarankan", "example": "She advised me to rest." },
    { "word": "ask somebody to", "meaning": "meminta seseorang untuk", "example": "He asked me to wait." },
    { "word": "rest", "meaning": "beristirahat", "example": "The doctor told me to rest." },
    { "word": "hurry", "meaning": "bergegas", "example": "Mum told us to hurry." },
    { "word": "worry", "meaning": "khawatir", "example": "He said not to worry." },
    { "word": "delay", "meaning": "menunda; keterlambatan", "example": "They said the flight was delayed." },
    { "word": "bored / boring", "meaning": "bosan / membosankan", "example": "She said the film was boring." },
    { "word": "say goodbye to", "meaning": "berpamitan dengan", "example": "He said goodbye to everyone." }
  ],
  "listening": [
    { "task": "type", "say": "She told me not to worry." },
    { "task": "type", "say": "He asked us to wait outside." },
    { "task": "mcq", "say": "The doctor told me to stay in bed.", "q": "What did the doctor say?", "options": ["Stay in bed.", "Don't stay in bed.", "I'm staying in bed."], "answer": 0, "explain": "*told me to stay* = an instruction: *Stay in bed.*" },
    { "task": "mcq", "say": "You're here! Tari said you were sick.", "q": "Is the person sick now?", "options": ["Yes.", "No, it seems not.", "We don't know anything."], "answer": 1, "explain": "The past *were* shows Tari's words don't match what the speaker sees now." },
    { "task": "mcq", "say": "My boss asked me not to tell anyone.", "q": "What did the boss say?", "options": ["Please tell everyone.", "Please don't tell anyone.", "I didn't tell anyone."], "answer": 1, "explain": "*asked me not to* = Please don't." }
  ],
  "practice": [
    { "type": "mcq", "q": "Rina ___ me that the exam was cancelled.", "options": ["said", "told", "says", "spoke"], "answer": 1, "explain": "A person (me) follows → **told**.", "explain_id": "Ada *me* → pakai **told**." },
    { "type": "mcq", "q": "What did Andi ___ about the party?", "options": ["tell", "say", "tell me that", "said"], "answer": 1, "explain": "No person after the verb → **say**.", "explain_id": "Tidak ada orang setelahnya → **say**." },
    { "type": "gap", "q": "'Please sit down,' the nurse said to me. → The nurse asked me ___ down.", "answer": ["to sit"], "explain": "ask + person + **to + verb**.", "explain_id": "asked me **to sit**." },
    { "type": "gap", "q": "'Don't touch the cake,' Mum said to Dimas. → Mum told Dimas ___ the cake.", "answer": ["not to touch"], "explain": "Negative → **not to touch**.", "explain_id": "Larangan → **not to touch**." },
    { "type": "gap", "q": "'You should take the train,' my friend said. → My friend advised me ___ the train.", "answer": ["to take"], "explain": "advise + person + **to**.", "explain_id": "advised me **to take**." },
    { "type": "gap", "q": "I'm surprised to see you! Mira ___ (say) you were in Medan.", "answer": ["said"], "explain": "No person after it → **said**.", "explain_id": "Tidak ada orang → **said**." },
    { "type": "gap", "q": "You're here! Lia told me you ___ (be) at the dentist.", "answer": ["were"], "explain": "Not true now → past: **were**.", "explain_id": "Tidak benar sekarang → **were**." },
    { "type": "order", "words": ["told", "us", "she", "to", "hurry"], "answer": ["She told us to hurry."], "explain": "tell + person + to + verb.", "explain_id": "tell + orang + to + kata kerja." },
    { "type": "order", "words": ["asked", "me", "not", "he", "to", "be", "late"], "answer": ["He asked me not to be late."], "explain": "ask + person + **not to**.", "explain_id": "ask + orang + **not to**." },
    { "type": "fix", "q": "The guide said us to stay together.", "answer": ["The guide told us to stay together."], "explain": "With a person → **told us to**.", "explain_id": "Ada orang → **told us to**." },
    { "type": "fix", "q": "He told me don't open the door.", "answer": ["He told me not to open the door."], "explain": "Negative instruction → **not to open**.", "explain_id": "Larangan → **not to open**." },
    { "type": "mcq", "q": "This morning Dani said: 'I live in Depok.' He still lives there. Which report is NOT correct?", "options": ["Dani said he lives in Depok.", "Dani said he lived in Depok.", "Dani told me he lives in Depok.", "Dani told he lives in Depok."], "answer": 3, "explain": "Still true → present or past is fine. But **told** needs a person: *told me*.", "explain_id": "Masih benar → present atau past boleh. Tapi *told* harus diikuti orang." },
    { "type": "fix", "q": "She said goodbye us and got on the bus.", "answer": ["She said goodbye to us and got on the bus."], "explain": "say goodbye **to** somebody.", "explain_id": "say goodbye **to** + orang." }
  ],
  "test": [
    { "type": "mcq", "q": "My teacher ___ me to read more English books.", "options": ["said", "told", "say", "said to"], "answer": 1, "explain": "person + to + verb → **told**." },
    { "type": "mcq", "q": "Bayu said goodbye ___ and left.", "options": ["us", "to us", "for us", "us to"], "answer": 1, "explain": "say goodbye **to** somebody." },
    { "type": "gap", "q": "'Don't park here,' the guard said to us. → The guard told us ___ there.", "answer": ["not to park"], "explain": "**not to park**." },
    { "type": "gap", "q": "'Could you call me back?' Sinta said to me. → Sinta asked me ___ her back.", "answer": ["to call"], "explain": "ask + person + **to call**." },
    { "type": "gap", "q": "What did the police officer ___ (say / tell) you?", "answer": ["tell"], "explain": "A person (you) follows → **tell**." },
    { "type": "gap", "q": "The ad said the phone ___ (be) waterproof, but it stopped working in the rain.", "answer": ["was", "is"], "explain": "Not true → past: **was**." },
    { "type": "order", "words": ["said", "he", "not", "to", "worry"], "answer": ["He said not to worry."], "explain": "say + **not to** + verb (no person)." },
    { "type": "fix", "q": "Lisa told that she was moving to Bali.", "answer": ["Lisa said that she was moving to Bali.", "Lisa said she was moving to Bali.", "Lisa told me that she was moving to Bali.", "Lisa told me she was moving to Bali.", "Lisa told us that she was moving to Bali.", "Lisa told us she was moving to Bali."], "explain": "No person → **said** (or add a person: *told me*)." },
    { "type": "fix", "q": "Our coach said us to run faster.", "answer": ["Our coach told us to run faster."], "explain": "**told us to**." },
    { "type": "listen", "task": "type", "say": "The manager told us not to leave early.", "explain": "*told us not to leave* = a negative instruction." }
  ],
  "summary": {
    "en": [
      "Still true now → you can keep the present: *She said she **works** in a bank*.",
      "Changed, finished or not true → use the past: *Lia said you **were** in Bali*.",
      "**tell + person** (told me); **say** without a person (said that …); **say something to** somebody.",
      "Orders and requests: **tell / ask / advise + person + (not) to + verb**.",
      "Also possible: **said (not) to + verb**, with no person."
    ],
    "id": [
      "Masih benar sekarang → boleh tetap present.",
      "Sudah berubah, selesai, atau tidak benar → wajib past.",
      "**tell** + orang (*told me*); **say** tanpa orang (*said that*). Bukan *said me*.",
      "Perintah/permintaan/saran: **told / asked / advised + orang + (not) to + kata kerja**.",
      "*He said not to worry* = dia bilang jangan khawatir."
    ]
  }
});
