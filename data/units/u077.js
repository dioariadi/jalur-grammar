registerUnit({
  "id": "u077",
  "hook": "You write a travel post: *Last month I sailed on **the** Java Sea, swam in Lake Toba and climbed Mount Bromo.* Why does the sea get **the** but the lake and the mountain don't? It depends on the **kind of place**.",
  "hook_id": "Kamu menulis cerita perjalanan: *I sailed on **the** Java Sea, swam in Lake Toba and climbed Mount Bromo.* Kenapa laut pakai **the**, tapi danau dan gunung tidak? Jawabannya tergantung **jenis tempatnya**. Bahasa Indonesia tidak punya *the*, jadi aturan ini perlu dihafal per jenis tempat.",
  "explain": [
    {
      "heading": "No the: most places with one name",
      "en": "We don't use **the** with names of people (Rina, Bayu Pratama). In the same way, most **place names** have no *the*: continents, countries, provinces and states, islands, cities and single mountains. But we use **the** when the name has a word like **Republic**, **Kingdom** or **States** in it.",
      "visual": {
        "type": "table",
        "headers": ["Kind of place", "No the", "With the"],
        "rows": [
          ["continents", "Asia, Africa, South America", "—"],
          ["countries, provinces, states", "Indonesia, Japan, Bali, Texas", "the Republic of Indonesia, the United Kingdom, the United States (the USA), the Czech Republic"],
          ["islands", "Java, Sumatra, Lombok, Sicily", "—"],
          ["cities, towns", "Jakarta, Surabaya, Bangkok", "—"],
          ["mountains (one)", "Rinjani, Everest, Kilimanjaro", "—"]
        ],
        "caption": "Republic / Kingdom / States are ordinary nouns, so the name takes the."
      },
      "examples": [
        { "en": "Surabaya is the second biggest city in Indonesia.", "note": "city, country → no the" },
        { "en": "My cousin works in the United Arab Emirates.", "note": "Emirates / States / Kingdom → the" },
        { "en": "Have you been to Malaysia or the Philippines?", "note": "the Philippines is plural (see D)" }
      ],
      "id": "Sama seperti nama orang, **sebagian besar nama tempat tidak memakai the**: benua (Asia), negara (Indonesia), provinsi (Bali), pulau (Jawa), kota (Surabaya), gunung tunggal (Rinjani). Tapi kalau namanya mengandung kata **Republic, Kingdom, States**, pakai **the**: *the United Kingdom*, *the Republic of Indonesia*."
    },
    {
      "heading": "Titles, Mount and Lake + name: no the",
      "en": "When **Mr, Ms, Doctor, Captain, President, Uncle** etc. comes before a name, we don't use *the*. We use **Mount** and **Lake** before a name in the same way. Compare: *the doctor* (a normal noun) but *Doctor Sari* (a name). *The lake* but *Lake Toba*.",
      "form": "Doctor / Captain / Uncle + name · **Mount** + name · **Lake** + name (no the)",
      "visual": {
        "type": "compare",
        "left": { "title": "normal noun → the", "items": ["We called **the** doctor.", "We camped near **the** lake.", "**The** mountain was covered in cloud."] },
        "right": { "title": "title / Mount / Lake + name → no the", "items": ["We called **Doctor Sari**.", "We camped near **Lake Toba**.", "**Mount Bromo** was covered in cloud."] }
      },
      "examples": [
        { "en": "Captain Bayu will fly the plane today." },
        { "en": "Lake Toba is in North Sumatra.", "note": "not *the Lake Toba*" },
        { "en": "Mount Rinjani is on Lombok.", "note": "not *the Mount Rinjani*" }
      ],
      "id": "Gelar + nama tidak pakai *the*: **Doctor Sari**, **Captain Bayu**, **Uncle Dani**. Mirip *Pak Budi* atau *Bu Rina*. **Mount + nama** dan **Lake + nama** juga tanpa *the*: *Mount Bromo*, *Lake Toba*. Tapi kalau tanpa nama, itu kata benda biasa: *the lake*, *the mountain*."
    },
    {
      "heading": "the: oceans, seas, rivers, canals and deserts",
      "en": "Names of **water** take **the**: oceans, seas, rivers, straits and canals. Names of **deserts** take **the** too. We often drop the word *Ocean*, *River* or *Desert*, but keep *the*.",
      "form": "**the** + Ocean / Sea / River / Strait / Canal / Desert",
      "visual": {
        "type": "table",
        "headers": ["Kind of place", "Examples (always the)"],
        "rows": [
          ["oceans", "the Indian Ocean, the Pacific (Ocean)"],
          ["seas", "the Java Sea, the Banda Sea, the Mediterranean"],
          ["rivers", "the Musi (River), the Kapuas, the Mahakam, the Nile"],
          ["straits, canals", "the Sunda Strait, the Suez Canal, the Panama Canal"],
          ["deserts", "the Sahara (Desert), the Gobi Desert"]
        ]
      },
      "examples": [
        { "en": "The ferry crosses the Sunda Strait every hour." },
        { "en": "The Kapuas is the longest river in Indonesia.", "note": "*River* is dropped, *the* stays" },
        { "en": "Bali is between the Java Sea and the Indian Ocean." }
      ],
      "id": "Nama **perairan** selalu pakai **the**: samudra (*the Indian Ocean*), laut (*the Java Sea*), sungai (*the Musi*), selat (*the Sunda Strait*), kanal (*the Suez Canal*). Gurun juga: *the Sahara*. Kata *River* atau *Ocean* boleh dibuang, tapi *the* tetap ada."
    },
    {
      "heading": "the: plural names",
      "en": "Plural names take **the**: families, countries with a plural name, groups of islands and mountain ranges. But one mountain inside a range has no *the*.",
      "form": "**the** + plural name (the Wijayas, the Netherlands, the Maldives, the Himalayas)",
      "visual": {
        "type": "table",
        "headers": ["Kind of name", "Examples (the)"],
        "rows": [
          ["families", "the Wijayas (= the Wijaya family), the Smiths"],
          ["countries", "the Netherlands, the Philippines, the Maldives"],
          ["groups of islands", "the Thousand Islands, the Moluccas, the Bahamas"],
          ["mountain ranges", "the Himalayas, the Alps, the Jayawijaya Mountains"]
        ]
      },
      "examples": [
        { "en": "The Wijayas are moving to Medan.", "note": "the whole Wijaya family" },
        { "en": "We took a boat to the Thousand Islands." },
        { "en": "Everest is the highest mountain in the Himalayas.", "note": "one mountain → no the; the range → the" }
      ],
      "id": "Nama yang **jamak** pakai **the**: keluarga (*the Wijayas* = keluarga Wijaya), negara jamak (*the Netherlands, the Philippines*), kepulauan (*the Thousand Islands* = Kepulauan Seribu), dan pegunungan (*the Himalayas*). Satu gunung saja tetap tanpa *the*."
    },
    {
      "heading": "the north of… vs northern… and North Sumatra",
      "en": "With **north, south, east, west** as a noun, use **the**: *the north of Sumatra*. With the adjective **northern, southern** etc., there is no *the*: *northern Sumatra*. When **North / South / East / West** is part of a region's name, there is no *the*: *North Sumatra*, *East Java*, *Southeast Asia*, *South Korea*. On maps, *the* is usually left out.",
      "form": "**the** north (of …) · **northern** … (no the) · **North** Sumatra = a name (no the)",
      "examples": [
        { "en": "It rains a lot in the west of Java.", "note": "the + direction noun" },
        { "en": "Coffee grows well in northern Sumatra.", "note": "northern + place → no the" },
        { "en": "My parents live in East Java.", "note": "the name of a province → no the" },
        { "en": "Vietnam is in Southeast Asia." }
      ],
      "id": "**the north/south/east/west (of …)** pakai *the*: *the west of Java* (bagian barat Jawa). Bentuk kata sifat **northern/southern…** tanpa *the*: *northern Sumatra*. Kalau arah itu bagian dari **nama wilayah**, tanpa *the*: *North Sumatra* (Sumatera Utara), *East Java* (Jawa Timur), *Southeast Asia*."
    }
  ],
  "when": {
    "uses": [
      { "en": "The place is a **continent, country, province, island, city or one mountain** → no *the*.", "example": "We flew from Jakarta to Lombok.", "id": "Benua, negara, provinsi, pulau, kota, satu gunung → **tanpa the**." },
      { "en": "The name has **Mount, Lake** or a **title** (Doctor, Captain) before it → no *the*.", "example": "Uncle Dani took us to Lake Maninjau.", "id": "Ada **Mount, Lake**, atau gelar di depan nama → **tanpa the**." },
      { "en": "The place is **water** (ocean, sea, river, strait, canal) or a **desert** → *the*.", "example": "Big ships use the Malacca Strait.", "id": "**Perairan** atau **gurun** → pakai **the**." },
      { "en": "The name is **plural** (family, island group, mountain range) or has **Republic / Kingdom / States** → *the*.", "example": "The Maldives are south of India.", "id": "Nama **jamak** atau ada **Republic/Kingdom/States** → pakai **the**." },
      { "en": "You name a **part** of a country with *north/south* as a noun → *the north of…*.", "example": "The south of Bali has the best beaches.", "id": "Menyebut **bagian** suatu wilayah dengan kata arah sebagai kata benda → *the south of Bali*." }
    ],
    "signals": ["Mount …", "Lake …", "… Sea / Ocean / River / Strait / Canal", "… Islands / Mountains", "Republic / Kingdom / States", "the north of / northern"],
    "pairs": [
      { "a": "We stayed near the lake.", "b": "We stayed near Lake Toba.", "diff": "Left: an ordinary noun → **the**. Right: **Lake + name** → no the.", "diff_id": "Kiri: kata benda biasa → *the*. Kanan: Lake + nama → tanpa *the*." },
      { "a": "Lake Toba is beautiful.", "b": "The Musi is very wide.", "diff": "A **lake** name has no *the*. A **river** name has *the*.", "diff_id": "Nama danau tanpa *the*, nama sungai pakai *the*." },
      { "a": "Mount Bromo is an active volcano.", "b": "The Alps are in Europe.", "diff": "One **mountain** → no the. A mountain **range** (plural) → the.", "diff_id": "Satu gunung → tanpa *the*. Pegunungan (jamak) → pakai *the*." },
      { "a": "It's cold in the north of Japan.", "b": "It's cold in northern Japan.", "diff": "*the north of* (noun) needs **the**. *northern* (adjective) has no the.", "diff_id": "*the north of* pakai *the*. *northern* tanpa *the*." }
    ]
  },
  "sim": {
    "title": "Simulation: the or no the?",
    "intro": "Pick a kind of place. See if its name takes the.",
    "controls": [
      { "name": "place", "label": "Kind of place", "options": [
        { "value": "country", "label": "a country" },
        { "value": "republic", "label": "a name with Republic / Kingdom / States" },
        { "value": "island", "label": "an island" },
        { "value": "mountain", "label": "one mountain" },
        { "value": "lake", "label": "a lake" },
        { "value": "sea", "label": "a sea or ocean" },
        { "value": "river", "label": "a river" },
        { "value": "islands", "label": "a group of islands" },
        { "value": "range", "label": "a mountain range" },
        { "value": "desert", "label": "a desert" },
        { "value": "region", "label": "a region name like North Sumatra" },
        { "value": "part", "label": "part of a country (north, south…)" }
      ] }
    ],
    "results": {
      "country": { "en": "**Indonesia** has more than 17,000 islands.", "note": "Country → no the", "id": "Indonesia punya lebih dari 17.000 pulau." },
      "republic": { "en": "My aunt lives in **the United States**.", "note": "States / Republic / Kingdom → the", "id": "Bibiku tinggal di Amerika Serikat." },
      "island": { "en": "We spent a week on **Sumatra**.", "note": "Island → no the", "id": "Kami menghabiskan seminggu di Sumatra." },
      "mountain": { "en": "We watched the sunrise from **Mount Bromo**.", "note": "Mount + name → no the", "id": "Kami melihat matahari terbit dari Gunung Bromo." },
      "lake": { "en": "There is an island in the middle of **Lake Toba**.", "note": "Lake + name → no the", "id": "Ada pulau di tengah Danau Toba." },
      "sea": { "en": "The ship crossed **the Java Sea** at night.", "note": "Sea / ocean → the", "id": "Kapal itu menyeberangi Laut Jawa pada malam hari." },
      "river": { "en": "Boats sell fruit on **the Martapura** in Banjarmasin.", "note": "River → the (even without the word River)", "id": "Perahu-perahu menjual buah di Sungai Martapura." },
      "islands": { "en": "Many people from Jakarta visit **the Thousand Islands**.", "note": "Group of islands (plural) → the", "id": "Banyak orang Jakarta berkunjung ke Kepulauan Seribu." },
      "range": { "en": "There is snow in **the Jayawijaya Mountains**.", "note": "Mountain range (plural) → the", "id": "Ada salju di Pegunungan Jayawijaya." },
      "desert": { "en": "Camels can cross **the Sahara**.", "note": "Desert → the", "id": "Unta bisa menyeberangi Gurun Sahara." },
      "region": { "en": "Medan is the capital of **North Sumatra**.", "note": "North / East… as part of a name → no the", "id": "Medan adalah ibu kota Sumatera Utara." },
      "part": { "en": "The best surfing is in **the south** of Bali.", "note": "the + north / south (of …)", "id": "Tempat selancar terbaik ada di bagian selatan Bali." }
    }
  },
  "mistakes": [
    { "wrong": "We swam in the Lake Toba.", "right": "We swam in **Lake Toba**.", "why": "**Lake** + name has no *the*.", "why_id": "Lake + nama tanpa *the*. Ingat: *the lake*, tapi *Lake Toba*." },
    { "wrong": "I want to climb the Mount Rinjani.", "right": "I want to climb **Mount Rinjani**.", "why": "**Mount** + name has no *the*.", "why_id": "Mount + nama tanpa *the*." },
    { "wrong": "Bali is between Java Sea and Indian Ocean.", "right": "Bali is between **the** Java Sea and **the** Indian Ocean.", "why": "Seas and oceans always take **the**.", "why_id": "Laut dan samudra selalu pakai *the*." },
    { "wrong": "She studied in the Australia.", "right": "She studied in **Australia**.", "why": "Most country names have no *the*.", "why_id": "Sebagian besar nama negara tanpa *the*." },
    { "wrong": "Aceh is in north of Sumatra.", "right": "Aceh is in **the** north of Sumatra.", "why": "*north* used as a noun needs **the**. Or say *northern Sumatra*.", "why_id": "*north* sebagai kata benda butuh *the*. Atau pakai *northern Sumatra*." }
  ],
  "vocab": [
    { "word": "continent", "meaning": "benua", "example": "Asia is the biggest continent." },
    { "word": "republic", "meaning": "republik", "example": "Indonesia is a republic." },
    { "word": "kingdom", "meaning": "kerajaan", "example": "Thailand is a kingdom." },
    { "word": "strait", "meaning": "selat", "example": "The Bali Strait is very narrow." },
    { "word": "mountain range", "meaning": "pegunungan", "example": "The Andes are a long mountain range." },
    { "word": "volcano", "meaning": "gunung berapi", "example": "Mount Merapi is an active volcano." },
    { "word": "desert", "meaning": "gurun", "example": "The Gobi is a cold desert." },
    { "word": "northern", "meaning": "(bagian) utara", "example": "It's cooler in northern Thailand." },
    { "word": "region", "meaning": "wilayah, daerah", "example": "This region grows a lot of coffee." }
  ],
  "listening": [
    { "task": "type", "say": "We stayed near Lake Toba." },
    { "task": "type", "say": "The ferry crossed the Bali Strait." },
    { "task": "mcq", "say": "My uncle has a farm in the east of Java.", "q": "Where is the farm?", "options": ["In East Java province (the name)", "In the eastern part of Java", "East of the island of Java, in the sea"], "answer": 1, "explain": "*the east of Java* = the eastern part of Java." },
    { "task": "mcq", "say": "The Wijayas are coming for dinner tonight.", "q": "Who is coming?", "options": ["One person called Wijaya", "The Wijaya family", "A company called Wijaya"], "answer": 1, "explain": "*the* + plural family name = the whole family." },
    { "task": "mcq", "say": "Have you ever been to the Maldives?", "q": "What do you hear?", "options": ["Have you ever been to Maldives?", "Have you ever been to the Maldives?", "Have you ever been to the Maldive?"], "answer": 1 }
  ],
  "practice": [
    { "type": "mcq", "q": "___ is the capital of Thailand.", "options": ["The Bangkok", "Bangkok", "A Bangkok"], "answer": 1, "explain": "City → no the.", "explain_id": "Nama kota tanpa *the*." },
    { "type": "mcq", "q": "The Amazon flows into ___.", "options": ["Atlantic", "the Atlantic", "an Atlantic"], "answer": 1, "explain": "Ocean → **the** Atlantic.", "explain_id": "Samudra → pakai *the*." },
    { "type": "mcq", "q": "Which is correct?", "options": ["Komodo Island is in the Indonesia.", "Komodo Island is in Indonesia.", "The Komodo Island is in the Indonesia."], "answer": 1, "explain": "Country → no the; Komodo Island (island + name) → no the.", "explain_id": "Nama negara dan pulau tanpa *the*." },
    { "type": "mcq", "q": "We hiked in ___ last summer.", "options": ["Alps", "the Alps", "the Alp"], "answer": 1, "explain": "Mountain range (plural) → **the Alps**.", "explain_id": "Pegunungan (jamak) → *the Alps*." },
    { "type": "gap", "q": "Many tourists climb ___ to see the sunrise. (Mount Batur)", "answer": ["Mount Batur"], "explain": "Mount + name → no the.", "explain_id": "Mount + nama → tanpa *the*." },
    { "type": "gap", "q": "Jakarta is on the coast of ___. (Java Sea)", "answer": ["the Java Sea"], "explain": "Sea → **the** Java Sea.", "explain_id": "Laut → *the Java Sea*." },
    { "type": "gap", "q": "___ is the longest river in Africa. (Nile)", "answer": ["The Nile"], "explain": "River → **the** Nile.", "explain_id": "Sungai → *the Nile*." },
    { "type": "gap", "q": "Amsterdam is in ___. (Netherlands)", "answer": ["the Netherlands"], "explain": "Plural country name → **the** Netherlands.", "explain_id": "Nama negara jamak → *the Netherlands*." },
    { "type": "gap", "q": "Kuala Lumpur is in ___ Asia. (south-east, part of the name)", "answer": ["Southeast", "South-east", "South East"], "explain": "*Southeast Asia* is a name → no the.", "explain_id": "*Southeast Asia* adalah nama wilayah → tanpa *the*." },
    { "type": "order", "words": ["Doctor", "is", "Sari", "the", "in", "Philippines"], "answer": ["Doctor Sari is in the Philippines.", "Is Doctor Sari in the Philippines?"], "explain": "Title + name → no the. Plural country → **the** Philippines.", "explain_id": "Gelar + nama tanpa *the*; negara jamak pakai *the*." },
    { "type": "order", "words": ["lives", "the", "my", "in", "of", "brother", "north", "Bali"], "answer": ["My brother lives in the north of Bali."], "explain": "**the north of** + place.", "explain_id": "*the north of* + tempat." },
    { "type": "fix", "q": "Have you ever crossed the Sahara or swum in Red Sea?", "answer": ["Have you ever crossed the Sahara or swum in the Red Sea?"], "explain": "Seas take **the**: the Red Sea.", "explain_id": "Laut pakai *the*: *the Red Sea*." },
    { "type": "fix", "q": "They live in the northern Sumatra.", "answer": ["They live in northern Sumatra.", "They live in the north of Sumatra."], "explain": "*northern* + place has **no the**. Or say *the north of Sumatra*.", "explain_id": "*northern Sumatra* tanpa *the*, atau *the north of Sumatra*." }
  ],
  "test": [
    { "type": "mcq", "q": "___ is the highest mountain in the world.", "options": ["The Everest", "Everest", "The Mount Everest", "A Everest"], "answer": 1, "explain": "One mountain → no the (Everest / Mount Everest)." },
    { "type": "mcq", "q": "The Suez Canal joins ___ and the Red Sea.", "options": ["Mediterranean", "the Mediterranean", "a Mediterranean", "Mediterranean Sea"], "answer": 1, "explain": "Sea → **the** Mediterranean." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["Captain Bayu sailed to the Moluccas.", "The Captain Bayu sailed to the Moluccas.", "Captain Bayu sailed to Moluccas.", "The Captain Bayu sailed to Moluccas."], "answer": 0, "explain": "Title + name → no the. Island group → **the** Moluccas." },
    { "type": "mcq", "q": "My aunt moved to ___ last year.", "options": ["the United Kingdom", "United Kingdom", "a United Kingdom", "the Kingdom United"], "answer": 0, "explain": "Kingdom → **the** United Kingdom." },
    { "type": "gap", "q": "The ferry to Bali crosses ___. (Bali Strait)", "answer": ["the Bali Strait"], "explain": "Strait → **the**." },
    { "type": "gap", "q": "We had a picnic by ___. (Lake Maninjau)", "answer": ["Lake Maninjau"], "explain": "Lake + name → no the." },
    { "type": "gap", "q": "Medan is in ___ Sumatra. (north, part of the province name)", "answer": ["North"], "explain": "*North Sumatra* is a province name → no the." },
    { "type": "order", "words": ["the", "Himalayas", "are", "Asia", "in"], "answer": ["The Himalayas are in Asia.", "Are the Himalayas in Asia?"], "explain": "Range → **the** Himalayas. Continent → no the." },
    { "type": "fix", "q": "The Mahakam flows into Makassar Strait.", "answer": ["The Mahakam flows into the Makassar Strait."], "explain": "Strait → **the** Makassar Strait." },
    { "type": "listen", "task": "mcq", "say": "Lombok is east of Bali, across the Lombok Strait.", "q": "Which name in the sentence has 'the'?", "options": ["Lombok", "Bali", "the Lombok Strait", "none of them"], "answer": 2, "explain": "Islands → no the; strait (water) → **the** Lombok Strait." }
  ],
  "summary": {
    "en": [
      "**No the**: continents, countries, provinces, islands, cities, one mountain (Asia, Indonesia, Bali, Jakarta, Rinjani).",
      "**No the**: titles + name and **Mount / Lake** + name (Doctor Sari, Mount Bromo, Lake Toba).",
      "**the**: water and deserts (the Java Sea, the Indian Ocean, the Musi, the Sunda Strait, the Sahara).",
      "**the**: plural names and Republic / Kingdom / States (the Philippines, the Himalayas, the Wijayas, the USA).",
      "**the north of** Bali, but **northern** Bali and **North** Sumatra (no the)."
    ],
    "id": [
      "**Tanpa the**: benua, negara, provinsi, pulau, kota, satu gunung.",
      "**Tanpa the**: gelar + nama, Mount + nama, Lake + nama (*Lake Toba*).",
      "**Pakai the**: perairan dan gurun (*the Java Sea, the Musi, the Sahara*).",
      "**Pakai the**: nama jamak dan Republic/Kingdom/States (*the Philippines, the Himalayas*).",
      "*the north of Bali* pakai *the*; *northern Bali* dan *North Sumatra* tanpa *the*."
    ]
  }
});
