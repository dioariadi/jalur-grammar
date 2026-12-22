// Course map: levels → modules → units (in learning order).
// Module: stamp = the key words on its stamp (keep it under 10 characters).
// Unit entry: [id, English title, Indonesian gloss].
// Unit ids: s01–s10 = starter units, u001–u145 = core grammar units.
window.SYLLABUS = {
  levels: [
    { id: "L1", name: "Level 1 · Pondasi", cefr: "A1–A2", color: "#2E6BE6",
      blurb: "Kalimat sehari-hari: sekarang, masa lalu, rencana, bertanya, dan kata-kata kecil yang sering salah." },
    { id: "L2", name: "Level 2 · Menengah", cefr: "A2–B1", color: "#D98A00",
      blurb: "Sudah dan pernah, kemungkinan, pengandaian, kalimat pasif, dan kapan pakai -ing atau to." },
    { id: "L3", name: "Level 3 · Lanjut", cefr: "B1–B2", color: "#B8306F",
      blurb: "Kalimat panjang yang rapi: \"yang\", kata sambung, pasangan preposisi, dan phrasal verb (kata kerja + partikel)." }
  ],
  modules: [
    // ---------- LEVEL 1 ----------
    { id: "M00", stamp: "am is are", level: "L1", name: "Modul 0 · Paling dasar", goal: "Bisa membuat kalimat paling dasar: siapa, apa, di mana, punya apa.",
      units: [
        ["s01", "be: am / is / are", "kata kerja \"adalah\" untuk orang, benda, dan keadaan"],
        ["s02", "I, me, my, mine: pronouns and possessives", "kata ganti orang dan kepemilikan: aku, -ku, punyaku"],
        ["s03", "a / an and plural nouns", "a/an untuk satu benda, dan bentuk jamak"],
        ["s04", "this, that, these, those", "ini dan itu, untuk satu atau banyak benda"],
        ["s05", "there is / there are", "\"ada\" di suatu tempat"],
        ["s06", "have / has", "punya"],
        ["s07", "Question words: what, where, who, when, how", "kata tanya: apa, di mana, siapa, kapan, bagaimana"],
        ["s08", "can and can't (basic)", "bisa dan tidak bisa"],
        ["s09", "Imperatives and let's", "kalimat perintah dan ajakan"],
        ["s10", "Basic word order, days, dates and time", "urutan kata dasar, hari, tanggal, dan jam"]
      ] },
    { id: "M01", stamp: "-ing", level: "L1", name: "Modul 1 · Sekarang", goal: "Membedakan yang terjadi sekarang dan yang terjadi rutin.",
      units: [
        ["u001", "Present continuous (I am doing)", "sedang melakukan sesuatu"],
        ["u002", "Present simple (I do)", "kebiasaan dan fakta umum"],
        ["u003", "Present continuous or present simple? (1)", "sedang terjadi atau kebiasaan? (1)"],
        ["u004", "Present continuous or present simple? (2): state verbs", "sedang terjadi atau kebiasaan? (2): know, want, like"],
        ["u017", "have and have got", "punya, dan ungkapan dengan have (have lunch)"]
      ] },
    { id: "M02", stamp: "did", level: "L1", name: "Modul 2 · Masa lalu", goal: "Bercerita tentang kejadian yang sudah selesai.",
      units: [
        ["u005", "Past simple (I did)", "kejadian yang sudah selesai"],
        ["u006", "Past continuous (I was doing)", "sedang melakukan sesuatu di masa lalu"],
        ["u018", "used to (do)", "dulu biasa, sekarang tidak lagi"]
      ] },
    { id: "M03", stamp: "will", level: "L1", name: "Modul 3 · Masa depan", goal: "Memilih bentuk yang tepat untuk rencana, prediksi, dan keputusan spontan.",
      units: [
        ["u019", "Present tenses for the future", "jadwal dan janji yang sudah diatur"],
        ["u020", "I'm going to (do)", "rencana yang sudah diputuskan"],
        ["u021", "will and shall (1)", "keputusan spontan, tawaran, dan janji"],
        ["u022", "will and shall (2)", "perkiraan tentang masa depan"],
        ["u023", "will or going to?", "baru diputuskan atau sudah direncanakan?"]
      ] },
    { id: "M04", stamp: "a / the", level: "L1", name: "Modul 4 · Kata benda dan a / an / the", goal: "Tahu kapan pakai a, an, the, some, atau tanpa apa-apa.",
      units: [
        ["u069", "Countable and uncountable (1)", "benda yang bisa dihitung dan yang tidak (1)"],
        ["u070", "Countable and uncountable (2)", "benda yang bisa dihitung dan yang tidak (2)"],
        ["u071", "Countable nouns with a/an and some", "kapan pakai a/an dan some"],
        ["u072", "a/an and the", "benda baru disebut atau sudah jelas yang mana"],
        ["u079", "Singular and plural", "bentuk tunggal dan jamak yang sering menipu"],
        ["u081", "-'s and of (my sister's name / the name of the book)", "kepemilikan: punya siapa, bagian dari apa"]
      ] },
    { id: "M05", stamp: "some", level: "L1", name: "Modul 5 · Kata ganti dan jumlah", goal: "Memakai some, any, much, many, myself, dan there/it tanpa ragu.",
      units: [
        ["u082", "myself / yourself / themselves", "diri sendiri: kapan perlu -self"],
        ["u083", "a friend of mine, my own, by myself", "temanku, punya sendiri, sendirian"],
        ["u084", "there … and it …", "\"ada\" (there) dan \"itu\" (it)"],
        ["u085", "some and any", "beberapa, sesuatu, dan pertanyaan"],
        ["u086", "no / none / any, nothing / nobody", "tidak ada, tidak satu pun, tidak siapa pun"],
        ["u087", "much, many, little, few, a lot, plenty", "banyak dan sedikit"]
      ] },
    { id: "M06", stamp: "who?", level: "L1", name: "Modul 6 · Bertanya", goal: "Membuat pertanyaan yang benar dan menjawab dengan singkat.",
      units: [
        ["u049", "Questions (1)", "cara menyusun pertanyaan"],
        ["u050", "Questions (2): do you know where …?", "pertanyaan di dalam kalimat: kamu tahu di mana …?"],
        ["u051", "Auxiliary verbs: I think so, so do I", "jawaban pendek: aku juga, kayaknya begitu"],
        ["u052", "Question tags (do you? isn't it?)", "\"…, kan?\" di akhir kalimat"]
      ] },
    { id: "M07", stamp: "at on in", level: "L1", name: "Modul 7 · at / on / in", goal: "Preposisi waktu dan tempat yang paling sering dipakai.",
      units: [
        ["u121", "at / on / in (time)", "preposisi waktu: jam, hari, bulan"],
        ["u122", "on time / in time, at the end / in the end", "tepat waktu atau keburu, di akhir atau akhirnya"],
        ["u123", "in / at / on (position) 1", "preposisi tempat (1): di dalam, di titik, di permukaan"],
        ["u124", "in / at / on (position) 2", "preposisi tempat (2): di daftar, di pojok, di depan"],
        ["u125", "in / at / on (position) 3", "preposisi tempat (3): di rumah sakit, di acara, di bus"],
        ["u126", "to, at, in and into", "ke, di, dan masuk ke"]
      ] },
    { id: "M08", stamp: "-er", level: "L1", name: "Modul 8 · Kata sifat dan perbandingan", goal: "Mendeskripsikan dan membandingkan orang, barang, tempat.",
      units: [
        ["u098", "-ing and -ed adjectives (boring / bored)", "membosankan atau merasa bosan?"],
        ["u099", "Adjective order; you look tired", "urutan kata sifat, dan kata sifat setelah look/feel"],
        ["u100", "Adjectives and adverbs (1): quick / quickly", "kata sifat dan kata keterangan (1)"],
        ["u101", "Adjectives and adverbs (2): well, fast, hard / hardly", "kata sifat dan kata keterangan (2)"],
        ["u105", "Comparatives (1): cheaper, more expensive", "lebih … daripada (1)"],
        ["u106", "Comparatives (2): much better, any better", "lebih … daripada (2): jauh lebih, makin lama makin"],
        ["u107", "Comparatives (3): as … as / than", "se-… dengan: sama tinggi, tidak setinggi"],
        ["u108", "Superlatives: the longest, the most enjoyable", "paling …"]
      ] },
    { id: "M09", stamp: "must", level: "L1", name: "Modul 9 · Bisa, harus, sebaiknya (modal verbs)", goal: "Bisa, harus, sebaiknya, dan meminta dengan sopan.",
      units: [
        ["u026", "can, could and (be) able to", "bisa dan mampu, sekarang dan dulu"],
        ["u031", "have to and must", "harus: aturan atau dari diri sendiri"],
        ["u032", "must, mustn't, needn't", "harus, dilarang, dan tidak perlu"],
        ["u033", "should (1)", "sebaiknya (1)"],
        ["u037", "Requests, offers, permission: can/could/would you …?", "minta tolong, menawarkan, dan minta izin"]
      ] },
    // ---------- LEVEL 2 ----------
    { id: "M10", stamp: "have done", level: "L2", name: "Modul 10 · Sudah dan pernah (present perfect)", goal: "Kapan pakai I have done, dan kapan cukup I did.",
      units: [
        ["u007", "Present perfect (1): I have done", "sudah terjadi, dan ada akibatnya sekarang"],
        ["u008", "Present perfect (2): ever, never, this week", "pernah, belum pernah, sejauh ini"],
        ["u009", "Present perfect continuous: I have been doing", "sudah … dari tadi dan masih berlangsung"],
        ["u010", "I have been doing or I have done?", "sudah berapa lama atau sudah berapa banyak?"],
        ["u011", "How long have you (been) …?", "sudah berapa lama …?"],
        ["u012", "for and since, when …? and how long …?", "selama dan sejak; kapan dan berapa lama"],
        ["u013", "Present perfect or past simple? (1)", "sudah (akibatnya sekarang) atau cerita lampau? (1)"],
        ["u014", "Present perfect or past simple? (2)", "sudah (akibatnya sekarang) atau cerita lampau? (2)"]
      ] },
    { id: "M11", stamp: "had", level: "L2", name: "Modul 11 · Urutan waktu", goal: "Menceritakan dua kejadian lampau dan masa depan yang sudah selesai.",
      units: [
        ["u015", "Past perfect (I had done)", "sudah terjadi sebelum kejadian lampau lain"],
        ["u016", "Past perfect continuous (I had been doing)", "sudah berlangsung sebelum kejadian lampau lain"],
        ["u024", "will be doing and will have done", "akan sedang dan akan sudah selesai"],
        ["u025", "when I do / when I've done; if and when", "nanti kalau sudah …; beda if dan when"]
      ] },
    { id: "M12", stamp: "might", level: "L2", name: "Modul 12 · Mungkin, pasti, seharusnya (modal verbs)", goal: "Menebak, menyimpulkan, menyesal, dan memberi saran halus.",
      units: [
        ["u027", "could (do) and could have (done)", "bisa saja, dan sebenarnya dulu bisa"],
        ["u028", "must and can't (deduction)", "pasti dan tidak mungkin (menyimpulkan)"],
        ["u029", "may and might (1)", "mungkin (1): sekarang dan dulu"],
        ["u030", "may and might (2)", "mungkin (2): rencana yang belum pasti"],
        ["u034", "should (2)", "sebaiknya (2): setelah suggest, insist, dan lainnya"],
        ["u035", "I'd better …, it's time …", "mending … sekarang, dan sudah waktunya …"],
        ["u036", "would", "would untuk membayangkan, janji lampau, dan kebiasaan dulu"]
      ] },
    { id: "M13", stamp: "if", level: "L2", name: "Modul 13 · Kalau dan seandainya (if, wish)", goal: "Kalimat pengandaian: nyata, khayalan, dan penyesalan.",
      units: [
        ["u038", "if I do … and if I did …", "kalau (mungkin terjadi) dan seandainya (khayalan)"],
        ["u039", "if I knew … / I wish I knew …", "seandainya sekarang, padahal kenyataannya tidak"],
        ["u040", "if I had known … / I wish I had known …", "seandainya dulu, padahal sudah terlanjur"],
        ["u041", "wish", "andai saja: harapan dan penyesalan"]
      ] },
    { id: "M14", stamp: "is made", level: "L2", name: "Modul 14 · Kalimat pasif (passive)", goal: "Fokus ke apa yang terjadi, bukan siapa pelakunya.",
      units: [
        ["u042", "Passive (1): is done / was done", "kalimat pasif (1): di-, ter-"],
        ["u043", "Passive (2): be done / been done / being done", "kalimat pasif (2): setelah modal, perfect, dan continuous"],
        ["u044", "Passive (3)", "kalimat pasif (3): I was given, I was born, get"],
        ["u045", "it is said that …, he is supposed to …", "katanya …, konon …, seharusnya …"],
        ["u046", "have something done", "menyuruh orang lain mengerjakan: potong rambut, servis motor"]
      ] },
    { id: "M15", stamp: "he said", level: "L2", name: "Modul 15 · Dia bilang … (reported speech)", goal: "Menyampaikan ulang kata-kata orang lain.",
      units: [
        ["u047", "Reported speech (1): he said that …", "menyampaikan ucapan orang lain (1): dia bilang …"],
        ["u048", "Reported speech (2)", "menyampaikan ucapan orang lain (2): say, tell, ask"]
      ] },
    { id: "M16", stamp: "-ing / to", level: "L2", name: "Modul 16 · -ing atau to? (gerund dan infinitive) 1", goal: "Kata kerja mana yang diikuti -ing, mana yang diikuti to.",
      units: [
        ["u053", "Verb + -ing (enjoy doing, stop doing)", "kata kerja yang diikuti gerund (-ing)"],
        ["u054", "Verb + to … (decide to, forget to)", "kata kerja yang diikuti infinitive (to)"],
        ["u055", "Verb + object + to … (I want you to …)", "menyuruh, meminta, atau ingin orang lain melakukan sesuatu"],
        ["u056", "-ing or to? (1): remember, regret", "gerund atau infinitive (1): ingat dan menyesal"],
        ["u057", "-ing or to? (2): try, need, help", "gerund atau infinitive (2): coba, perlu, bantu"],
        ["u058", "-ing or to? (3): like, would like", "gerund atau infinitive (3): suka dan ingin"],
        ["u059", "prefer and would rather", "lebih suka … daripada …"],
        ["u061", "be / get used to …", "sudah terbiasa, dan mulai terbiasa"]
      ] },
    { id: "M17", stamp: "to do", level: "L2", name: "Modul 17 · -ing atau to? (gerund dan infinitive) 2", goal: "Pola setelah preposisi, kata sifat, dan untuk menyatakan tujuan.",
      units: [
        ["u060", "Preposition + -ing", "gerund setelah preposisi (in, for, about, without)"],
        ["u062", "Verb + preposition + -ing (insist on doing)", "kata kerja + preposisi + gerund"],
        ["u063", "there's no point in -ing, it's worth -ing", "percuma, dan layak dicoba"],
        ["u064", "to …, for … and so that …", "untuk, dan supaya"],
        ["u065", "Adjective + to …", "kata sifat + infinitive: sulit dipahami, senang bertemu"],
        ["u066", "afraid to do or afraid of doing?", "takut melakukan atau takut sesuatu terjadi?"],
        ["u067", "see somebody do / see somebody doing", "melihat atau mendengar orang melakukan sesuatu"],
        ["u068", "-ing clauses (He hurt his knee playing football)", "anak kalimat dengan -ing: sambil, setelah, karena"]
      ] },
    { id: "M18", stamp: "the", level: "L2", name: "Modul 18 · the lanjutan", goal: "Aturan the untuk tempat, nama, dan hal umum.",
      units: [
        ["u073", "the (1)", "kapan pakai the (1)"],
        ["u074", "the (2): school / the school", "kapan pakai the (2): sekolah, rumah sakit, penjara"],
        ["u075", "the (3): children / the children", "kapan pakai the (3): hal umum atau yang tertentu"],
        ["u076", "the (4): the giraffe, the telephone, the old", "kapan pakai the (4): jenis hewan, penemuan, kelompok orang"],
        ["u077", "Names with and without the (1)", "nama negara, laut, gunung, dan pulau"],
        ["u078", "Names with and without the (2)", "nama jalan, gedung, hotel, dan bandara"],
        ["u080", "Noun + noun (a bus driver, a headache)", "dua kata benda jadi satu: sopir bus, sakit kepala"]
      ] },
    { id: "M19", stamp: "both", level: "L2", name: "Modul 19 · all, both, each", goal: "Membicarakan sebagian, semua, atau tidak satu pun.",
      units: [
        ["u088", "all / all of, most / most of, none of", "semua, kebanyakan, sebagian, tidak satu pun"],
        ["u089", "both, neither, either", "dua-duanya, dua-duanya tidak, salah satu"],
        ["u090", "all, every, whole", "semua, setiap, dan seluruh"],
        ["u091", "each and every", "masing-masing dan setiap"]
      ] },
    // ---------- LEVEL 3 ----------
    { id: "M20", stamp: "who", level: "L3", name: "Modul 20 · Kalimat dengan \"yang\" (relative clauses)", goal: "Menyambung info tambahan dengan who, which, that, whose, where.",
      units: [
        ["u092", "Relative clauses (1): who / that / which", "\"yang\" untuk orang dan benda (1)"],
        ["u093", "Relative clauses (2): with and without who/that/which", "\"yang\" (2): kapan boleh dihilangkan"],
        ["u094", "Relative clauses (3): whose / whom / where", "\"yang\" (3): yang punya, yang kepadanya, tempat"],
        ["u095", "Relative clauses (4): extra information (1)", "\"yang\" (4): info tambahan dengan koma"],
        ["u096", "Relative clauses (5): extra information (2)", "\"yang\" (5): dengan preposisi, dan all of whom"],
        ["u097", "-ing and -ed clauses (the woman talking to Tom)", "\"yang sedang …\" dan \"yang di-…\" dalam bentuk pendek"]
      ] },
    { id: "M21", stamp: "so", level: "L3", name: "Modul 21 · Penekanan dan urutan kata", goal: "Memakai so/such, too/enough, still/yet, dan menaruh adverb di tempat yang benar.",
      units: [
        ["u102", "so and such", "begitu …, sampai-sampai …"],
        ["u103", "enough and too", "cukup dan terlalu"],
        ["u104", "quite, pretty, rather, fairly", "lumayan, cukup, agak"],
        ["u109", "Word order (1): verb + object, place and time", "urutan kata (1): objek, tempat, lalu waktu"],
        ["u110", "Word order (2): adverbs with the verb", "urutan kata (2): letak always, also, probably"],
        ["u111", "still, any more, yet, already", "masih, sudah tidak lagi, belum, sudah"],
        ["u112", "even", "bahkan"]
      ] },
    { id: "M22", stamp: "unless", level: "L3", name: "Modul 22 · Kata sambung (conjunctions)", goal: "Menghubungkan ide: walaupun, kalau-kalau, selama, sampai.",
      units: [
        ["u113", "although, though, even though, in spite of, despite", "walaupun dan meskipun"],
        ["u114", "in case", "buat jaga-jaga, siapa tahu"],
        ["u115", "unless, as long as, provided", "kecuali kalau, dan asalkan"],
        ["u116", "as (as I walked …)", "as: sambil, dan karena"],
        ["u117", "like and as", "seperti (mirip) dan sebagai (peran)"],
        ["u118", "like / as if", "seolah-olah, kayaknya"],
        ["u119", "during, for, while", "selama: during, for, dan while"],
        ["u120", "by and until, by the time …", "paling lambat, dan sampai"]
      ] },
    { id: "M23", stamp: "of / for", level: "L3", name: "Modul 23 · Pasangan preposisi", goal: "Pasangan kata dan preposisi yang paling gampang dihafal sebagai satu paket.",
      units: [
        ["u127", "in / on / at (other uses)", "ungkapan tetap dengan in, on, dan at"],
        ["u128", "by", "dengan, oleh, dan lewat"],
        ["u129", "Noun + preposition (reason for, cause of)", "kata benda + preposisi pasangannya"],
        ["u130", "Adjective + preposition (1)", "kata sifat + preposisi pasangannya (1)"],
        ["u131", "Adjective + preposition (2)", "kata sifat + preposisi pasangannya (2)"],
        ["u132", "Verb + preposition (1): to and at", "kata kerja + preposisi pasangannya (1)"],
        ["u133", "Verb + preposition (2): about / for / of / after", "kata kerja + preposisi pasangannya (2)"],
        ["u134", "Verb + preposition (3): about and of", "kata kerja + preposisi pasangannya (3)"],
        ["u135", "Verb + preposition (4): of / for / from / on", "kata kerja + preposisi pasangannya (4)"],
        ["u136", "Verb + preposition (5): in / into / with / to / on", "kata kerja + preposisi pasangannya (5)"]
      ] },
    { id: "M24", stamp: "give up", level: "L3", name: "Modul 24 · Kata kerja + partikel (phrasal verbs)", goal: "Kata kerja + partikel yang artinya berubah: give up, find out, run out.",
      units: [
        ["u137", "Phrasal verbs (1): introduction", "kata kerja + partikel yang artinya berubah (1): dasar"],
        ["u138", "Phrasal verbs (2): in / out", "kata kerja + partikel (2): masuk, keluar"],
        ["u139", "Phrasal verbs (3): out", "kata kerja + partikel (3): padam, habis, mencari tahu"],
        ["u140", "Phrasal verbs (4): on / off (1)", "kata kerja + partikel (4): menyala, mati, menunda"],
        ["u141", "Phrasal verbs (5): on / off (2)", "kata kerja + partikel (5): lanjut, tertidur, pamer, memarahi"],
        ["u142", "Phrasal verbs (6): up / down", "kata kerja + partikel (6): naik, turun"],
        ["u143", "Phrasal verbs (7): up (1)", "kata kerja + partikel (7): memulai, tumbuh besar, menyerah"],
        ["u144", "Phrasal verbs (8): up (2)", "kata kerja + partikel (8): memunculkan ide, menyemangati, merusak"],
        ["u145", "Phrasal verbs (9): away / back", "kata kerja + partikel (9): pergi, kembali"]
      ] }
  ]
};
