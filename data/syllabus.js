// Course map: levels → modules → units (in learning order).
// Unit ids: s01–s10 = starter units, u001–u145 = core grammar units.
window.SYLLABUS = {
  levels: [
    { id: "L1", name: "Level 1 · Pondasi", cefr: "A1–A2", color: "#2E6BE6",
      blurb: "Kalimat sehari-hari: sekarang, masa lalu, rencana, bertanya, dan kata-kata kecil yang sering salah." },
    { id: "L2", name: "Level 2 · Menengah", cefr: "A2–B1", color: "#D98A00",
      blurb: "Present perfect, modal, if, passive, reported speech, dan pola -ing / to." },
    { id: "L3", name: "Level 3 · Lanjut", cefr: "B1–B2", color: "#B8306F",
      blurb: "Kalimat panjang yang rapi: relative clause, konjungsi, preposisi, dan phrasal verb." }
  ],
  modules: [
    // ---------- LEVEL 1 ----------
    { id: "M00", level: "L1", name: "Modul 0 · Starter", goal: "Bisa membuat kalimat paling dasar: siapa, apa, di mana, punya apa.",
      units: [
        ["s01", "be: am / is / are"],
        ["s02", "I, me, my, mine: pronouns and possessives"],
        ["s03", "a / an and plural nouns"],
        ["s04", "this, that, these, those"],
        ["s05", "there is / there are"],
        ["s06", "have / has"],
        ["s07", "Question words: what, where, who, when, how"],
        ["s08", "can and can't (basic)"],
        ["s09", "Imperatives and let's"],
        ["s10", "Basic word order, days, dates and time"]
      ] },
    { id: "M01", level: "L1", name: "Modul 1 · Sekarang", goal: "Membedakan yang terjadi sekarang dan yang terjadi rutin.",
      units: [
        ["u001", "Present continuous (I am doing)"],
        ["u002", "Present simple (I do)"],
        ["u003", "Present continuous or present simple? (1)"],
        ["u004", "Present continuous or present simple? (2): state verbs"],
        ["u017", "have and have got"]
      ] },
    { id: "M02", level: "L1", name: "Modul 2 · Masa lalu", goal: "Bercerita tentang kejadian yang sudah selesai.",
      units: [
        ["u005", "Past simple (I did)"],
        ["u006", "Past continuous (I was doing)"],
        ["u018", "used to (do)"]
      ] },
    { id: "M03", level: "L1", name: "Modul 3 · Masa depan", goal: "Memilih bentuk yang tepat untuk rencana, prediksi, dan keputusan spontan.",
      units: [
        ["u019", "Present tenses for the future"],
        ["u020", "I'm going to (do)"],
        ["u021", "will and shall (1)"],
        ["u022", "will and shall (2)"],
        ["u023", "will or going to?"]
      ] },
    { id: "M04", level: "L1", name: "Modul 4 · Kata benda & a/an/the", goal: "Tahu kapan pakai a, an, the, some, atau tanpa apa-apa.",
      units: [
        ["u069", "Countable and uncountable (1)"],
        ["u070", "Countable and uncountable (2)"],
        ["u071", "Countable nouns with a/an and some"],
        ["u072", "a/an and the"],
        ["u079", "Singular and plural"],
        ["u081", "-'s and of (my sister's name / the name of the book)"]
      ] },
    { id: "M05", level: "L1", name: "Modul 5 · Kata ganti & jumlah", goal: "Memakai some, any, much, many, myself, dan there/it tanpa ragu.",
      units: [
        ["u082", "myself / yourself / themselves"],
        ["u083", "a friend of mine, my own, by myself"],
        ["u084", "there … and it …"],
        ["u085", "some and any"],
        ["u086", "no / none / any, nothing / nobody"],
        ["u087", "much, many, little, few, a lot, plenty"]
      ] },
    { id: "M06", level: "L1", name: "Modul 6 · Bertanya", goal: "Membuat pertanyaan yang benar dan menjawab dengan singkat.",
      units: [
        ["u049", "Questions (1)"],
        ["u050", "Questions (2): do you know where …?"],
        ["u051", "Auxiliary verbs: I think so, so do I"],
        ["u052", "Question tags (do you? isn't it?)"]
      ] },
    { id: "M07", level: "L1", name: "Modul 7 · at / on / in", goal: "Preposisi waktu dan tempat yang paling sering dipakai.",
      units: [
        ["u121", "at / on / in (time)"],
        ["u122", "on time / in time, at the end / in the end"],
        ["u123", "in / at / on (position) 1"],
        ["u124", "in / at / on (position) 2"],
        ["u125", "in / at / on (position) 3"],
        ["u126", "to, at, in and into"]
      ] },
    { id: "M08", level: "L1", name: "Modul 8 · Kata sifat & perbandingan", goal: "Mendeskripsikan dan membandingkan orang, barang, tempat.",
      units: [
        ["u098", "-ing and -ed adjectives (boring / bored)"],
        ["u099", "Adjective order; you look tired"],
        ["u100", "Adjectives and adverbs (1): quick / quickly"],
        ["u101", "Adjectives and adverbs (2): well, fast, hard / hardly"],
        ["u105", "Comparatives (1): cheaper, more expensive"],
        ["u106", "Comparatives (2): much better, any better"],
        ["u107", "Comparatives (3): as … as / than"],
        ["u108", "Superlatives: the longest, the most enjoyable"]
      ] },
    { id: "M09", level: "L1", name: "Modul 9 · Modal dasar", goal: "Bisa, harus, sebaiknya, dan meminta dengan sopan.",
      units: [
        ["u026", "can, could and (be) able to"],
        ["u031", "have to and must"],
        ["u032", "must, mustn't, needn't"],
        ["u033", "should (1)"],
        ["u037", "Requests, offers, permission: can/could/would you …?"]
      ] },
    // ---------- LEVEL 2 ----------
    { id: "M10", level: "L2", name: "Modul 10 · Present perfect", goal: "Kapan pakai I have done, dan kapan cukup I did.",
      units: [
        ["u007", "Present perfect (1): I have done"],
        ["u008", "Present perfect (2): ever, never, this week"],
        ["u009", "Present perfect continuous: I have been doing"],
        ["u010", "I have been doing or I have done?"],
        ["u011", "How long have you (been) …?"],
        ["u012", "for and since, when …? and how long …?"],
        ["u013", "Present perfect or past simple? (1)"],
        ["u014", "Present perfect or past simple? (2)"]
      ] },
    { id: "M11", level: "L2", name: "Modul 11 · Urutan waktu", goal: "Menceritakan dua kejadian lampau dan masa depan yang sudah selesai.",
      units: [
        ["u015", "Past perfect (I had done)"],
        ["u016", "Past perfect continuous (I had been doing)"],
        ["u024", "will be doing and will have done"],
        ["u025", "when I do / when I've done; if and when"]
      ] },
    { id: "M12", level: "L2", name: "Modul 12 · Modal lanjut", goal: "Menebak, menyimpulkan, menyesal, dan memberi saran halus.",
      units: [
        ["u027", "could (do) and could have (done)"],
        ["u028", "must and can't (deduction)"],
        ["u029", "may and might (1)"],
        ["u030", "may and might (2)"],
        ["u034", "should (2)"],
        ["u035", "I'd better …, it's time …"],
        ["u036", "would"]
      ] },
    { id: "M13", level: "L2", name: "Modul 13 · if dan wish", goal: "Kalimat pengandaian: nyata, khayalan, dan penyesalan.",
      units: [
        ["u038", "if I do … and if I did …"],
        ["u039", "if I knew … / I wish I knew …"],
        ["u040", "if I had known … / I wish I had known …"],
        ["u041", "wish"]
      ] },
    { id: "M14", level: "L2", name: "Modul 14 · Passive", goal: "Fokus ke apa yang terjadi, bukan siapa pelakunya.",
      units: [
        ["u042", "Passive (1): is done / was done"],
        ["u043", "Passive (2): be done / been done / being done"],
        ["u044", "Passive (3)"],
        ["u045", "it is said that …, he is supposed to …"],
        ["u046", "have something done"]
      ] },
    { id: "M15", level: "L2", name: "Modul 15 · Reported speech", goal: "Menyampaikan ulang kata-kata orang lain.",
      units: [
        ["u047", "Reported speech (1): he said that …"],
        ["u048", "Reported speech (2)"]
      ] },
    { id: "M16", level: "L2", name: "Modul 16 · -ing atau to? (1)", goal: "Kata kerja mana yang diikuti -ing, mana yang diikuti to.",
      units: [
        ["u053", "Verb + -ing (enjoy doing, stop doing)"],
        ["u054", "Verb + to … (decide to, forget to)"],
        ["u055", "Verb + object + to … (I want you to …)"],
        ["u056", "-ing or to? (1): remember, regret"],
        ["u057", "-ing or to? (2): try, need, help"],
        ["u058", "-ing or to? (3): like, would like"],
        ["u059", "prefer and would rather"],
        ["u061", "be / get used to …"]
      ] },
    { id: "M17", level: "L2", name: "Modul 17 · -ing atau to? (2)", goal: "Pola setelah preposisi, kata sifat, dan untuk menyatakan tujuan.",
      units: [
        ["u060", "Preposition + -ing"],
        ["u062", "Verb + preposition + -ing (insist on doing)"],
        ["u063", "there's no point in -ing, it's worth -ing"],
        ["u064", "to …, for … and so that …"],
        ["u065", "Adjective + to …"],
        ["u066", "afraid to do or afraid of doing?"],
        ["u067", "see somebody do / see somebody doing"],
        ["u068", "-ing clauses (He hurt his knee playing football)"]
      ] },
    { id: "M18", level: "L2", name: "Modul 18 · the lanjutan", goal: "Aturan the untuk tempat, nama, dan hal umum.",
      units: [
        ["u073", "the (1)"],
        ["u074", "the (2): school / the school"],
        ["u075", "the (3): children / the children"],
        ["u076", "the (4): the giraffe, the telephone, the old"],
        ["u077", "Names with and without the (1)"],
        ["u078", "Names with and without the (2)"],
        ["u080", "Noun + noun (a bus driver, a headache)"]
      ] },
    { id: "M19", level: "L2", name: "Modul 19 · all, both, each", goal: "Membicarakan sebagian, semua, atau tidak satu pun.",
      units: [
        ["u088", "all / all of, most / most of, none of"],
        ["u089", "both, neither, either"],
        ["u090", "all, every, whole"],
        ["u091", "each and every"]
      ] },
    // ---------- LEVEL 3 ----------
    { id: "M20", level: "L3", name: "Modul 20 · Relative clauses", goal: "Menyambung info tambahan dengan who, which, that, whose, where.",
      units: [
        ["u092", "Relative clauses (1): who / that / which"],
        ["u093", "Relative clauses (2): with and without who/that/which"],
        ["u094", "Relative clauses (3): whose / whom / where"],
        ["u095", "Relative clauses (4): extra information (1)"],
        ["u096", "Relative clauses (5): extra information (2)"],
        ["u097", "-ing and -ed clauses (the woman talking to Tom)"]
      ] },
    { id: "M21", level: "L3", name: "Modul 21 · Penekanan & urutan kata", goal: "Memakai so/such, too/enough, still/yet, dan menaruh adverb di tempat yang benar.",
      units: [
        ["u102", "so and such"],
        ["u103", "enough and too"],
        ["u104", "quite, pretty, rather, fairly"],
        ["u109", "Word order (1): verb + object, place and time"],
        ["u110", "Word order (2): adverbs with the verb"],
        ["u111", "still, any more, yet, already"],
        ["u112", "even"]
      ] },
    { id: "M22", level: "L3", name: "Modul 22 · Konjungsi", goal: "Menghubungkan ide: walaupun, kalau-kalau, selama, sampai.",
      units: [
        ["u113", "although, though, even though, in spite of, despite"],
        ["u114", "in case"],
        ["u115", "unless, as long as, provided"],
        ["u116", "as (as I walked …)"],
        ["u117", "like and as"],
        ["u118", "like / as if"],
        ["u119", "during, for, while"],
        ["u120", "by and until, by the time …"]
      ] },
    { id: "M23", level: "L3", name: "Modul 23 · Pasangan preposisi", goal: "Pasangan kata dan preposisi yang paling gampang dihafal sebagai satu paket.",
      units: [
        ["u127", "in / on / at (other uses)"],
        ["u128", "by"],
        ["u129", "Noun + preposition (reason for, cause of)"],
        ["u130", "Adjective + preposition (1)"],
        ["u131", "Adjective + preposition (2)"],
        ["u132", "Verb + preposition (1): to and at"],
        ["u133", "Verb + preposition (2): about / for / of / after"],
        ["u134", "Verb + preposition (3): about and of"],
        ["u135", "Verb + preposition (4): of / for / from / on"],
        ["u136", "Verb + preposition (5): in / into / with / to / on"]
      ] },
    { id: "M24", level: "L3", name: "Modul 24 · Phrasal verbs", goal: "Kata kerja + partikel yang artinya berubah: give up, find out, run out.",
      units: [
        ["u137", "Phrasal verbs (1): introduction"],
        ["u138", "Phrasal verbs (2): in / out"],
        ["u139", "Phrasal verbs (3): out"],
        ["u140", "Phrasal verbs (4): on / off (1)"],
        ["u141", "Phrasal verbs (5): on / off (2)"],
        ["u142", "Phrasal verbs (6): up / down"],
        ["u143", "Phrasal verbs (7): up (1)"],
        ["u144", "Phrasal verbs (8): up (2)"],
        ["u145", "Phrasal verbs (9): away / back"]
      ] }
  ]
};
