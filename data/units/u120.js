registerUnit({
  "id": "u120",
  "hook": "Your boss says: *Send me the report **by** Friday.* Your friend says: *I'm staying in Bali **until** Friday.* Both use Friday, but the meaning is different. **By** Friday = *paling lambat* Friday (Wednesday is fine too). **Until** Friday = *sampai* Friday (the stay continues and stops on Friday).",
  "hook_id": "Bosmu bilang: *Send me the report **by** Friday* (kirim laporannya **paling lambat** Jumat; Rabu juga boleh). Temanmu bilang: *I'm staying in Bali **until** Friday* (aku di Bali **sampai** Jumat; keadaannya berlanjut lalu berhenti hari Jumat). Sama-sama Friday, artinya berbeda.",
  "explain": [
    {
      "heading": "by = not later than (a deadline)",
      "en": "**By** + a time means **not later than** that time. The action happens **at or before** it. *By Monday* = on Monday or before Monday. **By now** = now or before now, so it should already be true.",
      "form": "**by** + time / day / date  (by 5 o'clock, by Monday, by now)",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "span", "from": -1, "to": 1.2, "label": "do it any time here" },
          { "kind": "point", "at": 1.6, "label": "by Friday (deadline)" }
        ],
        "caption": "by = the action must happen at or before the deadline.",
        "caption_id": "by = harus terjadi sebelum atau tepat pada batas waktu (paling lambat)."
      },
      "examples": [
        { "en": "I posted the package today, so it should arrive by Thursday.", "note": "Thursday or earlier" },
        { "en": "Hurry up! We have to be at the airport by six.", "note": "not later than six" },
        { "en": "Where's Dani? He should be here by now.", "note": "he should already be here" },
        { "en": "This yoghurt must be eaten by 12 March." }
      ],
      "id": "**by** + waktu = **paling lambat / sebelum**. *by Thursday* = hari Kamis atau sebelumnya. *by now* = seharusnya sudah (sekarang atau sebelumnya). *He should be here by now* = seharusnya dia sudah sampai sekarang."
    },
    {
      "heading": "until (till) = a situation continues up to a time",
      "en": "Use **until** (or informal **till**) to say **how long** a situation **continues**. It goes on, then it stops at that time. After until you can put a time or a subject + verb (*until it stops raining*). Note: *I didn't get up until ten* = I got up at ten (late).",
      "form": "**until / till** + time  /  **until** + subject + verb",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "span", "from": 0, "to": 1.6, "label": "Joe is away" },
          { "kind": "point", "at": 1.6, "label": "until Monday" }
        ],
        "caption": "until = the situation continues and stops at that point.",
        "caption_id": "until = keadaannya berlanjut lalu berhenti di titik itu (sampai)."
      },
      "examples": [
        { "en": "Let's stay inside until the rain stops.", "note": "until + subject + verb" },
        { "en": "The library is open until 9 pm." },
        { "en": "I was so tired that I stayed in bed till eleven.", "note": "till = until" },
        { "en": "I didn't get up until eleven.", "note": "= I got up at eleven" }
      ],
      "id": "**until / till** = **sampai**. Keadaannya **terus berlangsung**, lalu berhenti di waktu itu. *The library is open until 9 pm* = perpustakaan buka sampai jam 9 malam. *I didn't get up until eleven* = aku baru bangun jam sebelas."
    },
    {
      "heading": "until or by?",
      "en": "Ask: does a situation **continue** up to that time (until), or does something **happen** not later than that time (by)?",
      "visual": {
        "type": "compare",
        "left": { "title": "until = continues up to then", "items": ["Joe will be away until Monday. (back on Monday)", "I'll be working until 11.30. (I stop at 11.30)", "Wait here until I come back."] },
        "right": { "title": "by = happens not later than", "items": ["Joe will be back by Monday. (Monday or before)", "I'll have finished my work by 11.30. (11.30 or earlier)", "Be back by ten, please."] },
        "caption": "until = sampai. by = paling lambat."
      },
      "examples": [
        { "en": "My cousin is staying with us until Sunday.", "note": "the stay continues" },
        { "en": "I need your answer by Sunday.", "note": "a deadline" },
        { "en": "The shop is open until 10, so get there by 9.45." }
      ],
      "id": "Tanyakan: apakah keadaannya **terus berlangsung** sampai waktu itu (**until** = sampai)? Atau sesuatu **terjadi paling lambat** waktu itu (**by** = paling lambat)? Kesalahan umum orang Indonesia: *I'll finish it until Friday*. Selesai itu kejadian, bukan keadaan yang berlanjut, jadi yang benar **by Friday**."
    },
    {
      "heading": "by the time …, by then",
      "en": "**By the time** + subject + verb means *at or before the moment that something happens*. Usually the other thing is **already finished**, so the main clause often has *will have done* (future) or *had done* (past). For the future, use the **present** after by the time. You can also say **by then** or **by that time**.",
      "form": "**By the time** + present, … will / will have done  /  **By the time** + past, … had done",
      "visual": {
        "type": "timeline",
        "marks": [
          { "kind": "point", "at": -2, "label": "most guests left" },
          { "kind": "point", "at": -0.8, "label": "by the time Karin arrived" }
        ],
        "caption": "The guests left first. When Karin arrived, it was already finished.",
        "caption_id": "Para tamu pulang dulu. Saat Karin datang, itu sudah terjadi."
      },
      "examples": [
        { "en": "It's 3.55. By the time we get to the post office, it will be closed.", "note": "future: present after by the time" },
        { "en": "Hurry! By the time we arrive, the concert will have started." },
        { "en": "By the time Karin arrived at the party, most guests had left.", "note": "past: had left" },
        { "en": "We finally found a parking space at eight, but by then the film had started.", "note": "by then = by that time" }
      ],
      "id": "**By the time** + kalimat = **saat … (sudah) …**, biasanya hal lain **sudah selesai** duluan. *By the time Karin arrived, most guests had left* = saat Karin datang, kebanyakan tamu sudah pulang. Untuk masa depan, setelah *by the time* pakai **present**: *By the time we get there…* (bukan *will get*). **by then** = pada saat itu (sudah)."
    }
  ],
  "when": {
    "uses": [
      { "en": "There is a **deadline**: it must happen not later than a time → by.", "example": "Please reply by Wednesday.", "id": "Ada **batas waktu** (paling lambat) → by." },
      { "en": "A situation **continues** and then stops at a time → until / till.", "example": "We'll stay at the beach until sunset.", "id": "Keadaan **berlanjut** lalu berhenti (sampai) → until." },
      { "en": "Something happens **late**: didn't … until.", "example": "The bus didn't come until ten.", "id": "Sesuatu baru terjadi (terlambat): *didn't … until* = baru … jam …" },
      { "en": "One thing is **already done** when another happens → by the time + clause / by then.", "example": "By the time the ambulance came, he had stopped breathing.", "id": "Satu hal **sudah terjadi** saat hal lain terjadi → by the time / by then." }
    ],
    "signals": ["by Friday / by 5 o'clock (deadline)", "by now", "until / till + time", "until it stops", "didn't … until", "by the time + subject + verb", "by then / by that time"],
    "pairs": [
      { "a": "I'll be in the office until 6.", "b": "I'll be in the office by 6.", "diff": "Left: I stay there **up to** 6 (sampai). Right: I'll arrive **not later than** 6 (paling lambat).", "diff_id": "Kiri: aku di kantor sampai jam 6. Kanan: aku sudah sampai di kantor paling lambat jam 6." },
      { "a": "Dani will be away until Monday.", "b": "Dani will be back by Monday.", "diff": "Left: the being away **continues**. Right: coming back **happens** on or before Monday.", "diff_id": "Kiri: perginya berlanjut sampai Senin. Kanan: pulangnya paling lambat Senin." },
      { "a": "When we arrived, the film started.", "b": "By the time we arrived, the film had started.", "diff": "Left: it started at that moment. Right: it was **already** running when we arrived.", "diff_id": "Kiri: film mulai tepat saat kami datang. Kanan: film sudah mulai sebelum kami datang." }
    ]
  },
  "sim": {
    "title": "Simulation: by or until?",
    "intro": "Pick a situation and the meaning you want. Watch by and until swap.",
    "controls": [
      { "name": "meaning", "label": "What do you mean?", "options": [ { "value": "until", "label": "It continues up to then (sampai)" }, { "value": "by", "label": "Not later than (paling lambat)" } ] },
      { "name": "topic", "label": "Situation", "options": [ { "value": "trip", "label": "Dani's trip" }, { "value": "work", "label": "My work tonight" }, { "value": "shop", "label": "The online shop" } ] }
    ],
    "results": {
      "until|trip": { "en": "Dani will be away **until** Monday.", "note": "Being away continues, then stops on Monday", "id": "Dani pergi sampai Senin (Senin dia pulang)." },
      "by|trip": { "en": "Dani will be back **by** Monday.", "note": "Coming back happens on or before Monday", "id": "Dani sudah pulang paling lambat hari Senin." },
      "until|work": { "en": "I'll be working **until** 11.30 tonight.", "note": "The work continues and stops at 11.30", "id": "Aku akan bekerja sampai jam 11.30 malam ini." },
      "by|work": { "en": "I'll have finished the report **by** 11.30 tonight.", "note": "Finishing happens at 11.30 or earlier", "id": "Laporannya sudah selesai paling lambat jam 11.30 malam ini." },
      "until|shop": { "en": "Our online sale runs **until** midnight.", "note": "The sale continues, then ends at midnight", "id": "Diskon online kami berlangsung sampai tengah malam." },
      "by|shop": { "en": "Order **by** 2 pm and we'll deliver today.", "note": "A deadline: 2 pm or earlier", "id": "Pesan paling lambat jam 2 siang, kami kirim hari ini." }
    }
  },
  "mistakes": [
    { "wrong": "I'll finish this work until Friday.", "right": "I'll finish this work **by** Friday.", "why": "Finishing is one event with a deadline → **by**. *Until* is for something that continues.", "why_id": "*Selesai* adalah kejadian dengan batas waktu → **by** (paling lambat). *until* = sampai, untuk keadaan yang berlanjut." },
    { "wrong": "We have to be home 11 o'clock.", "right": "We have to be home **by** 11 o'clock.", "why": "You need a preposition. A deadline → **by**.", "why_id": "Perlu kata depan. Batas waktu → **by**." },
    { "wrong": "Let's wait by the rain stops.", "right": "Let's wait **until** the rain stops.", "why": "Waiting **continues** up to that moment → **until**.", "why_id": "Menunggu itu berlanjut sampai hujan berhenti → **until**." },
    { "wrong": "By the time we will get there, the shop will be closed.", "right": "By the time we **get** there, the shop will be closed.", "why": "Future meaning, but use the **present** after *by the time*.", "why_id": "Masa depan, tapi setelah *by the time* pakai **present**." }
  ],
  "vocab": [
    { "word": "by now", "meaning": "seharusnya sudah (sekarang)", "example": "The package should be here by now." },
    { "word": "until / till", "meaning": "sampai", "example": "Wait till I call you." },
    { "word": "by the time", "meaning": "saat … (sudah)", "example": "By the time I woke up, everyone had gone." },
    { "word": "by then / by that time", "meaning": "pada saat itu (sudah)", "example": "I'll be 30 by then." },
    { "word": "deadline", "meaning": "batas waktu", "example": "The deadline is Friday." },
    { "word": "be back", "meaning": "kembali / pulang", "example": "I'll be back by ten." },
    { "word": "stay open", "meaning": "tetap buka", "example": "The café stays open until midnight." },
    { "word": "check in", "meaning": "lapor diri (bandara/hotel)", "example": "Please check in by 5 pm." }
  ],
  "listening": [
    { "task": "type", "say": "The shop stays open until midnight." },
    { "task": "type", "say": "Please be here by seven o'clock." },
    { "task": "mcq", "say": "By the time we arrived, all the food had gone.", "q": "What happened?", "options": ["The food finished before we arrived.", "The food arrived with us.", "We ate all the food."], "answer": 0, "explain": "*had gone* = it was already finished when we arrived." },
    { "task": "mcq", "say": "I'll be working until eleven tonight.", "q": "When will the speaker stop working?", "options": ["Before eleven.", "At eleven.", "Not later than eleven, maybe earlier."], "answer": 1, "explain": "*until eleven* = the work continues and stops at eleven." },
    { "task": "mcq", "say": "Can you send me the photos by Tuesday?", "q": "When should the photos arrive?", "options": ["Only on Tuesday.", "After Tuesday.", "On Tuesday or before."], "answer": 2, "explain": "*by Tuesday* = not later than Tuesday." }
  ],
  "practice": [
    { "type": "mcq", "q": "Please send me the report ___ Friday.", "options": ["by", "until", "during"], "answer": 0, "explain": "A deadline → **by** (paling lambat).", "explain_id": "Batas waktu → **by**." },
    { "type": "mcq", "q": "Let's wait ___ the rain stops.", "options": ["by", "until", "for"], "answer": 1, "explain": "Waiting continues up to that moment → **until**.", "explain_id": "Menunggu berlanjut sampai hujan berhenti → **until**." },
    { "type": "gap", "q": "I was so tired that I stayed in bed ___ eleven.", "answer": ["until", "till"], "explain": "Staying in bed continues → **until** / **till**.", "explain_id": "Tetap di tempat tidur (berlanjut) → **until**." },
    { "type": "gap", "q": "She left an hour ago. She should be home ___ now.", "answer": ["by"], "explain": "**by now** = now or before now (already).", "explain_id": "**by now** = seharusnya sudah." },
    { "type": "gap", "q": "The pharmacy is open ___ 9 pm every day.", "answer": ["until", "till"], "explain": "Being open continues and stops at 9 → **until**.", "explain_id": "Buka terus sampai jam 9 → **until**." },
    { "type": "gap", "q": "If we take a taxi, we'll be home ___ ten o'clock. (= not later than)", "answer": ["by"], "explain": "Not later than ten → **by**.", "explain_id": "Paling lambat jam sepuluh → **by**." },
    { "type": "gap", "q": "The bus was very late. It didn't come ___ half past nine.", "answer": ["until", "till"], "explain": "*didn't … until* = it came only at 9.30.", "explain_id": "*didn't … until* = baru datang jam setengah sepuluh." },
    { "type": "gap", "q": "By the time we ___ (get) to the cinema, the film will have started.", "answer": ["get", "we get"], "explain": "Future → **present** after *by the time*.", "explain_id": "Masa depan → setelah *by the time* pakai **present**." },
    { "type": "gap", "q": "By the time Rina arrived at the party, most guests ___ (leave).", "answer": ["had left", "'d left", "had gone"], "explain": "They left **before** she arrived → **had left**.", "explain_id": "Tamu pulang sebelum Rina datang → **had left**." },
    { "type": "mcq", "q": "*Pak Joko will be away until Monday.* When will he be back?", "options": ["On Monday.", "Some time before Monday.", "After next week."], "answer": 0, "explain": "until Monday = the being away stops on Monday, so he's back **on Monday**.", "explain_id": "Perginya sampai Senin → Senin dia kembali." },
    { "type": "order", "words": ["by", "the", "time", "I", "finished,", "I", "was", "very", "tired."], "answer": ["By the time I finished, I was very tired."], "explain": "**By the time** + subject + verb, then the main clause.", "explain_id": "*By the time* + kalimat, lalu kalimat utama." },
    { "type": "fix", "q": "I'll finish this work until Friday.", "answer": ["I'll finish this work by Friday.", "I will finish this work by Friday."], "explain": "Finishing = an event with a deadline → **by**.", "explain_id": "Selesai = kejadian dengan batas waktu → **by**." },
    { "type": "fix", "q": "We waited by the bus came.", "answer": ["We waited until the bus came.", "We waited till the bus came."], "explain": "Waiting continues → **until**.", "explain_id": "Menunggu berlanjut → **until**." }
  ],
  "test": [
    { "type": "mcq", "q": "The tickets must be paid for ___ 5 pm tomorrow.", "options": ["by", "until", "for", "during"], "answer": 0, "explain": "A deadline → **by**." },
    { "type": "mcq", "q": "I'll be at the office ___ 7 tonight. Then I'll go home.", "options": ["by", "until", "since", "while"], "answer": 1, "explain": "Being at the office continues up to 7 → **until**." },
    { "type": "gap", "q": "Dani is on holiday. He'll be back ___ the 20th. (= not later than)", "answer": ["by"], "explain": "Not later than → **by**." },
    { "type": "gap", "q": "Don't open the box ___ your birthday.", "answer": ["until", "till"], "explain": "Not opening continues up to your birthday → **until**." },
    { "type": "gap", "q": "It's too late to go to the bank. By the time we get there, it ___ (be) closed.", "answer": ["will be", "'ll be", "it'll be", "it will be", "will have closed", "'ll have closed"], "explain": "Future result → **will be** closed." },
    { "type": "gap", "q": "Karin got to the station at nine, but ___ then the train had left.", "answer": ["by"], "explain": "**by then** = by that time, it was already done." },
    { "type": "order", "words": ["let's", "wait", "until", "it", "stops", "raining"], "answer": ["Let's wait until it stops raining."], "explain": "**until** + subject + verb." },
    { "type": "fix", "q": "We have to be home 11 o'clock.", "answer": ["We have to be home by 11 o'clock.", "We have to be home by 11."], "explain": "A deadline needs **by**." },
    { "type": "listen", "task": "mcq", "say": "I'll have finished the report by Thursday.", "q": "When will the report be finished?", "options": ["On Thursday or before.", "It will take all the time up to Thursday and then continue.", "After Thursday."], "answer": 0, "explain": "*by Thursday* = not later than Thursday." },
    { "type": "mcq", "q": "Which Indonesian meaning matches *by 10 o'clock*?", "options": ["paling lambat jam 10", "sampai jam 10", "setelah jam 10"], "answer": 0, "explain": "**by** = paling lambat. *until* = sampai." }
  ],
  "summary": {
    "en": [
      "**by** + time = not later than (a deadline): *by Friday, by 6, by now*.",
      "**until / till** = a situation continues up to that time, then stops.",
      "*didn't … until ten* = it happened only at ten.",
      "**By the time** + clause = when the other thing was already done: *had left / will have started*.",
      "Future: present after *by the time*. **by then** = by that time."
    ],
    "id": [
      "**by** = paling lambat / sebelum: *by Friday*.",
      "**until / till** = sampai (keadaan berlanjut lalu berhenti).",
      "Selesai, kirim, sampai → biasanya **by**. Tunggu, tinggal, buka → biasanya **until**.",
      "**By the time** … = saat … (hal lain sudah terjadi).",
      "*By the time we get there*, bukan *will get*."
    ]
  }
});
