registerUnit({
  "id": "s10",
  "hook": "You invite a friend: *Let's meet **at the café** **on Saturday** **at half past seven**.* To make a plan in English, you need the right word order, the days, the dates and the time.",
  "hook_id": "Kamu mengajak teman: *Kita ketemu di kafe hari Sabtu jam setengah delapan.* Untuk membuat janji dalam bahasa Inggris, kamu perlu urutan kata yang benar, nama hari, tanggal, dan cara menyebut jam.",
  "explain": [
    {
      "heading": "Subject + verb + object; adjective before the noun",
      "en": "A basic English sentence goes: **subject + verb + object**. The object is the thing or person after the verb. An **adjective** (a describing word) goes **before** the noun. This is the opposite of Indonesian.",
      "form": "**Subject + verb + object**  /  **adjective + noun**",
      "visual": {
        "type": "compare",
        "left": { "title": "Indonesian", "items": ["rumah **besar**", "kucing **hitam**", "teman **baik** saya", "Saya suka nasi goreng **sekali**."] },
        "right": { "title": "English", "items": ["a **big** house", "a **black** cat", "my **good** friend", "I like nasi goreng **very much**."] },
        "caption": "Adjective first, then the noun. very much goes after the object."
      },
      "examples": [
        { "en": "Rina drinks hot tea.", "note": "subject + verb + (adjective + noun)" },
        { "en": "We have a small garden.", "note": "not: a garden small" },
        { "en": "I like this song very much.", "note": "not: I like very much this song" }
      ],
      "id": "Urutan dasar: **subjek + kata kerja + objek**, sama seperti bahasa Indonesia (*Rina minum teh*). Tapi **kata sifat** posisinya terbalik: *rumah besar* → **a big house**. *Very much* diletakkan **setelah** objek: *I like coffee very much*, bukan *I like very much coffee*."
    },
    {
      "heading": "Place before time",
      "en": "When a sentence has a **place** and a **time**, the place usually comes first, then the time. You can also put the time at the very start.",
      "form": "subject + verb + (object) + **place** + **time**",
      "examples": [
        { "en": "I go to work at eight.", "note": "place (to work) → time (at eight)" },
        { "en": "We're at home on Sundays." },
        { "en": "Tomorrow, I'm in Surabaya.", "note": "time at the start is fine too" }
      ],
      "id": "Kalau ada **tempat** dan **waktu**, biasanya **tempat dulu, baru waktu**: *I go to school at 7*, bukan *I go at 7 to school*. Waktu juga boleh di **awal** kalimat: *On Monday, I have a test.*"
    },
    {
      "heading": "Days and months: capital letters, on and in",
      "en": "Days and months always start with a **capital letter**. Use **on** with days and dates. Use **in** with months, years and parts of the day. Use **at** with clock times and *night*.",
      "visual": {
        "type": "table",
        "headers": ["Preposition", "With…", "Examples"],
        "rows": [
          ["at", "clock times, night, the weekend (UK)", "at 7 o'clock, at noon, at night"],
          ["on", "days and dates", "on Monday, on Friday morning, on 17th August"],
          ["in", "months, years, parts of the day", "in March, in 2026, in the morning, in the evening"]
        ],
        "caption": "Days: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Months: January … December."
      },
      "examples": [
        { "en": "My birthday is in May." },
        { "en": "See you on Tuesday!" },
        { "en": "I study in the evening, not at night." }
      ],
      "id": "Nama hari dan bulan selalu **huruf kapital**: *Monday*, *January*. **on** untuk hari dan tanggal (*on Monday*). **in** untuk bulan, tahun, dan bagian hari (*in May*, *in the morning*). **at** untuk jam (*at 7*) dan *at night*. Bahasa Indonesia cukup *pada / di* atau tanpa kata depan, jadi ini perlu dihafal."
    },
    {
      "heading": "Dates: first, second, third…",
      "en": "For dates we use **ordinal numbers**: first (1st), second (2nd), third (3rd), fourth (4th) … We write *17 August* or *August 17*, and we say *the seventeenth of August* or *August the seventeenth*.",
      "visual": {
        "type": "table",
        "headers": ["Number", "Ordinal", "Number", "Ordinal"],
        "rows": [
          ["1", "1st first", "11", "11th eleventh"],
          ["2", "2nd second", "12", "12th twelfth"],
          ["3", "3rd third", "20", "20th twentieth"],
          ["4", "4th fourth", "21", "21st twenty-first"],
          ["5", "5th fifth", "22", "22nd twenty-second"],
          ["9", "9th ninth", "31", "31st thirty-first"]
        ],
        "caption": "Most add -th. Watch the spelling: fifth, ninth, twelfth, twentieth."
      },
      "examples": [
        { "en": "Independence Day is on 17th August.", "note": "say: on the seventeenth of August" },
        { "en": "My birthday is on the 3rd of June." },
        { "en": "What's the date today? — It's the twenty-first." }
      ],
      "id": "Tanggal memakai **bilangan urutan**: *first, second, third, fourth…* (ke-1, ke-2, ke-3). Saat diucapkan, tambahkan *the*: *17 Agustus* = **the seventeenth of August**. Untuk bertanya tanggal: *What's the date today?* Untuk bertanya hari: *What day is it today?* — *It's Friday*."
    },
    {
      "heading": "Telling the time",
      "en": "Ask: **What time is it?** Answer with **It's …**. There are two ways: clock words (*half past seven*) or just the numbers (*seven thirty*). Use **past** for minutes after the hour and **to** for minutes before the next hour.",
      "visual": {
        "type": "table",
        "headers": ["Clock", "Clock words", "Numbers"],
        "rows": [
          ["7:00", "seven o'clock", "seven"],
          ["7:10", "ten past seven", "seven ten"],
          ["7:15", "quarter past seven", "seven fifteen"],
          ["7:30", "half past seven", "seven thirty"],
          ["7:45", "quarter to eight", "seven forty-five"],
          ["7:50", "ten to eight", "seven fifty"]
        ],
        "caption": "am = morning (before 12 noon). pm = afternoon and evening."
      },
      "examples": [
        { "en": "What time is it? — It's half past seven.", "note": "7:30" },
        { "en": "The train leaves at quarter to nine.", "note": "8:45" },
        { "en": "The shop opens at 9 am and closes at 10 pm." }
      ],
      "id": "Hati-hati! *Setengah delapan* dalam bahasa Indonesia = **7:30** = **half past seven** (setengah lewat jam tujuh), **bukan** *half past eight*. *past* = lewat, *to* = kurang. *Quarter* = seperempat jam (15 menit). Kalau ragu, sebut angkanya saja: *seven thirty*. *am* = pagi (sebelum jam 12 siang), *pm* = siang sampai malam."
    }
  ],
  "when": {
    "uses": [
      { "en": "**Describe** things: adjective + noun.", "example": "She has a new red car.", "id": "Menjelaskan benda: kata sifat **di depan** kata benda." },
      { "en": "Say **where and when**: place, then time.", "example": "I'm at the gym on Mondays.", "id": "Menyebut tempat dan waktu: tempat dulu, lalu waktu." },
      { "en": "Make **plans** with days and dates: on, in.", "example": "The wedding is on 5th July.", "id": "Membuat janji dengan hari dan tanggal: *on*, *in*." },
      { "en": "Say the **time**: at + time.", "example": "Let's meet at quarter past six.", "id": "Menyebut jam: *at* + jam." }
    ],
    "signals": ["on + day / date", "in + month / year", "at + time", "What time…?", "What's the date…?", "What day…?"],
    "pairs": [
      { "a": "a beautiful beach", "b": "The beach is beautiful.", "diff": "Before a noun: **adjective + noun**. After *be*: the adjective comes at the end.", "diff_id": "Di depan kata benda: kata sifat dulu. Setelah *be*: kata sifat di akhir." },
      { "a": "on Monday", "b": "in May", "diff": "**on** + day / date; **in** + month / year.", "diff_id": "*on* untuk hari/tanggal; *in* untuk bulan/tahun." },
      { "a": "half past seven (7:30)", "b": "setengah delapan (7:30)", "diff": "Same time! English counts **past** the hour (7). Indonesian counts **to** the next hour (8).", "diff_id": "Jam yang sama! Bahasa Inggris menghitung dari jam 7 (lewat), bahasa Indonesia menuju jam 8." },
      { "a": "What time is it?", "b": "What day is it?", "diff": "**What time** → It's 3 o'clock. **What day** → It's Tuesday.", "diff_id": "*What time* = jam berapa. *What day* = hari apa." }
    ]
  },
  "sim": {
    "title": "Simulation: what time is it?",
    "intro": "Pick the minutes and a style. Watch how to say the time.",
    "controls": [
      { "name": "min", "label": "Time", "options": [ { "value": "00", "label": "7:00" }, { "value": "10", "label": "7:10" }, { "value": "15", "label": "7:15" }, { "value": "30", "label": "7:30" }, { "value": "45", "label": "7:45" }, { "value": "50", "label": "7:50" } ] },
      { "name": "style", "label": "Style", "options": [ { "value": "words", "label": "Clock words" }, { "value": "numbers", "label": "Numbers" } ] }
    ],
    "results": {
      "00|words": { "en": "It's seven **o'clock**.", "note": "Exact hour → o'clock", "id": "Jam tujuh tepat." },
      "00|numbers": { "en": "It's **seven**.", "note": "Exact hour: just the number", "id": "Jam tujuh." },
      "10|words": { "en": "It's ten **past** seven.", "note": "10 minutes after 7 → past", "id": "Jam tujuh lewat sepuluh." },
      "10|numbers": { "en": "It's seven **ten**.", "note": "hour + minutes", "id": "Jam tujuh lewat sepuluh." },
      "15|words": { "en": "It's **quarter past** seven.", "note": "15 minutes after → quarter past", "id": "Jam tujuh lewat seperempat (07.15)." },
      "15|numbers": { "en": "It's seven **fifteen**.", "note": "hour + minutes", "id": "Jam tujuh lima belas." },
      "30|words": { "en": "It's **half past** seven.", "note": "30 minutes after 7 → half past seven (= setengah delapan!)", "id": "Jam setengah delapan." },
      "30|numbers": { "en": "It's seven **thirty**.", "note": "hour + minutes", "id": "Jam tujuh tiga puluh (setengah delapan)." },
      "45|words": { "en": "It's **quarter to** eight.", "note": "15 minutes before 8 → quarter to eight", "id": "Jam delapan kurang seperempat." },
      "45|numbers": { "en": "It's seven **forty-five**.", "note": "hour + minutes", "id": "Jam tujuh empat puluh lima." },
      "50|words": { "en": "It's ten **to** eight.", "note": "10 minutes before 8 → to", "id": "Jam delapan kurang sepuluh." },
      "50|numbers": { "en": "It's seven **fifty**.", "note": "hour + minutes", "id": "Jam tujuh lima puluh." }
    }
  },
  "mistakes": [
    { "wrong": "I have a house big.", "right": "I have a **big house**.", "why": "Adjective **before** the noun.", "why_id": "Kata sifat di **depan** kata benda: *big house*, bukan *house big*." },
    { "wrong": "I like very much durian.", "right": "I like durian **very much**.", "why": "*very much* goes **after** the object.", "why_id": "*very much* diletakkan **setelah** objek." },
    { "wrong": "It's half past eight. (meaning 7:30)", "right": "It's **half past seven**.", "why": "*half past seven* = 30 minutes after 7 = 7:30.", "why_id": "*Setengah delapan* = 7:30 = **half past seven**. Jangan diterjemahkan langsung." },
    { "wrong": "See you in Monday.", "right": "See you **on** Monday.", "why": "Days take **on**.", "why_id": "Nama hari pakai **on**." },
    { "wrong": "my birthday is in june.", "right": "My birthday is in **June**.", "why": "Months (and days) start with a **capital letter**.", "why_id": "Nama bulan dan hari wajib huruf **kapital**." }
  ],
  "vocab": [
    { "word": "o'clock", "meaning": "jam (tepat)", "example": "It's six o'clock." },
    { "word": "half past", "meaning": "lewat setengah (jam)", "example": "Class starts at half past eight." },
    { "word": "quarter", "meaning": "seperempat (15 menit)", "example": "It's quarter to ten." },
    { "word": "date", "meaning": "tanggal", "example": "What's the date today?" },
    { "word": "weekend", "meaning": "akhir pekan", "example": "What do you do at the weekend?" },
    { "word": "noon / midnight", "meaning": "tengah hari / tengah malam", "example": "Lunch is at noon." },
    { "word": "early / late", "meaning": "pagi-pagi, lebih awal / terlambat", "example": "I get up early on Mondays." },
    { "word": "appointment", "meaning": "janji (temu)", "example": "I have an appointment on Thursday." }
  ],
  "listening": [
    { "task": "type", "say": "It's quarter past six." },
    { "task": "type", "say": "See you on Friday." },
    { "task": "mcq", "say": "The meeting is at half past ten.", "q": "What time is the meeting?", "options": ["10:30", "9:30", "10:15"], "answer": 0, "explain": "*half past ten* = 10:30 (setengah sebelas)." },
    { "task": "mcq", "say": "My birthday is on the twenty-second of March.", "q": "When is the birthday?", "options": ["2nd March", "22nd March", "20th March"], "answer": 1 },
    { "task": "mcq", "say": "It's ten to nine. Hurry up!", "q": "What time is it?", "options": ["9:10", "8:50", "10:09"], "answer": 1, "explain": "*ten to nine* = 10 minutes before 9 = 8:50." }
  ],
  "practice": [
    { "type": "mcq", "q": "'Mobil merah' in English is:", "options": ["a car red", "a red car", "a car is red"], "answer": 1, "explain": "Adjective **before** the noun.", "explain_id": "Kata sifat di depan: *a red car*." },
    { "type": "mcq", "q": "I was born ___ 2005.", "options": ["on", "in", "at"], "answer": 1, "explain": "Years → **in**.", "explain_id": "Tahun → **in**." },
    { "type": "mcq", "q": "The party is ___ Saturday.", "options": ["in", "on", "at"], "answer": 1, "explain": "Days → **on**.", "explain_id": "Hari → **on**." },
    { "type": "mcq", "q": "8:30 is:", "options": ["half past eight", "half past nine", "half to eight"], "answer": 0, "explain": "30 minutes after 8 → **half past eight** (setengah sembilan).", "explain_id": "8:30 = setengah sembilan = *half past eight*." },
    { "type": "mcq", "q": "4:45 is:", "options": ["quarter past four", "quarter to five", "quarter to four"], "answer": 1, "explain": "15 minutes before 5 → **quarter to five**.", "explain_id": "15 menit sebelum jam 5 → *quarter to five*." },
    { "type": "gap", "q": "Let's meet ___ 6 o'clock.", "answer": ["at"], "explain": "Clock time → **at**.", "explain_id": "Jam → **at**." },
    { "type": "gap", "q": "I usually read ___ the evening.", "answer": ["in"], "explain": "Part of the day → **in** the evening.", "explain_id": "Bagian hari → **in** the evening." },
    { "type": "gap", "q": "1st = first, 2nd = second, 3rd = ___", "answer": ["third"], "explain": "3rd = **third**.", "explain_id": "3rd = **third**." },
    { "type": "gap", "q": "What ___ is it? — It's Wednesday.", "answer": ["day"], "explain": "The answer is a day → **What day**.", "explain_id": "Jawabannya hari → **What day**." },
    { "type": "order", "words": ["at", "I", "start", "work", "nine"], "answer": ["I start work at nine.", "At nine I start work."], "explain": "Subject + verb + object + time.", "explain_id": "Subjek + kata kerja + objek + waktu." },
    { "type": "order", "words": ["very", "I", "like", "much", "rendang"], "answer": ["I like rendang very much."], "explain": "*very much* after the object.", "explain_id": "*very much* setelah objek." },
    { "type": "order", "words": ["go", "we", "on", "the", "Sundays", "to", "beach"], "answer": ["We go to the beach on Sundays.", "On Sundays we go to the beach."], "explain": "Place (**to the beach**) before time (**on Sundays**).", "explain_id": "Tempat dulu, baru waktu." },
    { "type": "fix", "q": "She has hair long.", "answer": ["She has long hair."], "explain": "Adjective before noun → **long hair**.", "explain_id": "Kata sifat di depan: *long hair*." },
    { "type": "fix", "q": "I go at 7 to school.", "answer": ["I go to school at 7.", "I go to school at seven.", "At 7 I go to school.", "At 7, I go to school."], "explain": "Place before time: **to school at 7**.", "explain_id": "Tempat dulu, lalu waktu." }
  ],
  "test": [
    { "type": "mcq", "q": "'Setengah tujuh' (6:30) in English is:", "options": ["half past seven", "half past six", "half to seven", "six and half"], "answer": 1, "explain": "6:30 → **half past six**." },
    { "type": "mcq", "q": "Which is correct?", "options": ["in 25th December", "at 25th December", "on 25th December", "25th December in"], "answer": 2, "explain": "Dates → **on**." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["I have a cat very cute.", "I have a very cute cat.", "I have very a cute cat.", "I have a cute very cat."], "answer": 1, "explain": "**very + adjective + noun**: a very cute cat." },
    { "type": "gap", "q": "My exam is ___ July.", "answer": ["in"], "explain": "Months → **in**." },
    { "type": "gap", "q": "The film starts ___ quarter past eight.", "answer": ["at"], "explain": "Clock time → **at**." },
    { "type": "gap", "q": "12th = ___ (spell it)", "answer": ["twelfth"], "explain": "12th = **twelfth** (f, not ve)." },
    { "type": "order", "words": ["new", "has", "a", "Dani", "phone"], "answer": ["Dani has a new phone."], "explain": "Subject + verb + **a new phone**." },
    { "type": "fix", "q": "See you in friday.", "answer": ["See you on Friday."], "explain": "Days → **on** + capital letter." },
    { "type": "fix", "q": "We eat dinner at 7 at home.", "answer": ["We eat dinner at home at 7.", "We eat dinner at home at seven.", "At 7 we eat dinner at home.", "At 7, we eat dinner at home."], "explain": "Place before time: **at home at 7**." },
    { "type": "listen", "task": "mcq", "say": "The bus leaves at quarter to six.", "q": "When does the bus leave?", "options": ["6:15", "5:45", "6:45"], "answer": 1, "explain": "*quarter to six* = 15 minutes before 6 = 5:45." }
  ],
  "summary": {
    "en": [
      "**Subject + verb + object**. Adjective **before** the noun: a big house.",
      "**Place before time**: I go to school at seven.",
      "Days and months have **capital letters**. **on** + day / date, **in** + month / year, **at** + clock time.",
      "Dates use ordinals: first, second, third, twenty-first. Say *the 17th of August*.",
      "Time: **past** = after, **to** = before. 7:30 = **half past seven**."
    ],
    "id": [
      "Kata sifat di **depan** kata benda: *rumah besar* = *a big house*.",
      "*very much* setelah objek: *I like it very much*.",
      "Tempat dulu, baru waktu: *I go to school at 7*.",
      "*on* Monday, *in* May, *at* 7 o'clock. Hari dan bulan huruf kapital.",
      "Setengah delapan = 7:30 = **half past seven**, bukan *half past eight*."
    ]
  }
});
