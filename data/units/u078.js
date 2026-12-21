registerUnit({
  "id": "u078",
  "hook": "A visitor in Jakarta asks for directions. You say: *Take the train from Gambir Station, walk past **the** National Monument, and the hotel is next to **the** Grand Hyatt.* Some names need **the** and some don't. It depends on what kind of name it is.",
  "hook_id": "Turis di Jakarta bertanya arah. Kamu menjawab: *Take the train from Gambir Station, walk past **the** National Monument…* Ada nama yang pakai **the**, ada yang tidak. Unit ini membahas nama jalan, gedung, toko, koran, organisasi dan perusahaan.",
  "explain": [
    {
      "heading": "No the: streets, squares, parks and Place + building names",
      "en": "Most names of **streets, roads, squares and parks** have no *the*. Many **public buildings** (airports, stations, universities, palaces) have two-word names: the **name of a place or person** + the kind of building. These usually have no *the* either. But if the first word is an **adjective** (Royal, National, Presidential), use *the*.",
      "form": "Malioboro Street · Merdeka Square · Gambir Station · Gadjah Mada University (no the)",
      "visual": {
        "type": "table",
        "headers": ["Kind of place", "No the", "Compare"],
        "rows": [
          ["streets, roads", "Malioboro Street, Orchard Road, Braga Street", "—"],
          ["squares, parks", "Merdeka Square, Central Park, Hyde Park", "—"],
          ["airports, stations", "Soekarno-Hatta Airport, Gambir Station", "—"],
          ["universities", "Gadjah Mada University, Harvard University", "—"],
          ["palaces, castles", "Bogor Palace, Buckingham Palace", "**the** Presidential Palace (adjective + noun)"]
        ]
      },
      "examples": [
        { "en": "We bought batik on Malioboro Street.", "note": "street → no the" },
        { "en": "My flight leaves from Ngurah Rai Airport.", "note": "place name + Airport → no the" },
        { "en": "Bogor Palace has deer in its garden, but the Presidential Palace is in Jakarta.", "note": "Presidential is an adjective → the" }
      ],
      "id": "Nama **jalan, alun-alun dan taman** biasanya tanpa *the*: *Malioboro Street*, *Merdeka Square*. Gedung publik yang namanya **nama tempat/orang + jenis gedung** juga tanpa *the*: *Gambir Station*, *Gadjah Mada University*, *Bogor Palace*. Tapi kalau kata pertamanya **kata sifat** (National, Royal, Presidential), pakai *the*: *the Presidential Palace*."
    },
    {
      "heading": "the: hotels, cinemas, museums and most other buildings",
      "en": "Most other buildings take **the**: hotels, theatres, cinemas, museums, galleries, towers and famous buildings. We often leave out the noun (Hotel, Museum) but keep *the*. Some names are only *the* + one word.",
      "form": "**the** + hotel / theatre / cinema / museum / building name",
      "visual": {
        "type": "table",
        "headers": ["Kind of building", "Examples (the)"],
        "rows": [
          ["hotels", "the Grand Hyatt, the Shangri-La (Hotel)"],
          ["theatres, cinemas", "the Royal Cinema, the Esplanade (theatre in Singapore)"],
          ["museums, galleries", "the National Museum, the Fatahillah Museum, the Louvre"],
          ["other famous buildings", "the National Monument (Monas), the Istiqlal Mosque, the Petronas Towers, the Eiffel Tower"],
          ["the + one word", "the Kremlin, the Pentagon, the Colosseum"]
        ]
      },
      "examples": [
        { "en": "We stayed at the Shangri-La in Surabaya.", "note": "Hotel is left out; the stays" },
        { "en": "The National Museum has a huge collection of old statues." },
        { "en": "Have you been up the Petronas Towers?" }
      ],
      "id": "Sebagian besar gedung lain pakai **the**: hotel (*the Grand Hyatt*), bioskop, teater, museum (*the National Museum*), dan bangunan terkenal (*the National Monument*, *the Istiqlal Mosque*). Kata *Hotel* atau *Museum* sering dibuang, tapi *the* tetap ada: *the Shangri-La*."
    },
    {
      "heading": "Names with of → the",
      "en": "When a name has **of** in it, it usually takes **the**. Compare two names for the same kind of place: *the University of Indonesia* (with of → the) but *Gadjah Mada University* (place/person + University → no the).",
      "form": "**the** + X **of** Y",
      "visual": {
        "type": "compare",
        "left": { "title": "with of → the", "items": ["**the** University of Indonesia", "**the** Great Wall of China", "**the** Museum of Modern Art", "**the** Temple of Heaven"] },
        "right": { "title": "Name + building → no the", "items": ["Gadjah Mada University", "Edinburgh Castle", "Gambir Station", "Bogor Palace"] }
      },
      "examples": [
        { "en": "My sister studies at the University of Indonesia.", "note": "University of … → the" },
        { "en": "You can walk on the Great Wall of China." },
        { "en": "The Tower of London is next to the river." }
      ],
      "id": "Nama yang mengandung **of** biasanya pakai **the**: *the University of Indonesia*, *the Great Wall of China*. Bandingkan: *Gadjah Mada University* (nama orang + University) tanpa *the*."
    },
    {
      "heading": "No the: shops and restaurants named after people, and St … Church",
      "en": "Many shops, restaurants, cafés and banks are named after a **person**. These names end in **-'s** or **-s**. They have no *the*. Churches named after a **saint** (St = Saint) have no *the* either.",
      "form": "McDonald's · Dani's Café · Starbucks · St Mary's Church (no the)",
      "examples": [
        { "en": "Let's meet at McDonald's near the station.", "note": "-'s name → no the" },
        { "en": "Bu Tini's Warung sells the best soto in town.", "note": "named after a person → no the" },
        { "en": "The wedding is at St Mary's Church on Saturday." }
      ],
      "id": "Toko, restoran, kafe atau bank yang dinamai dari **nama orang** (berakhiran **-'s** atau **-s**) tidak pakai *the*: *McDonald's*, *Starbucks*, *Bu Tini's Warung*. Gereja yang dinamai dari santo juga tanpa *the*: *St Mary's Church*."
    },
    {
      "heading": "Newspapers and organisations: the · companies and airlines: no the",
      "en": "Most **newspapers** and many **organisations** have names with **the**. Names of **companies** and **airlines** usually have no *the*.",
      "visual": {
        "type": "compare",
        "left": { "title": "the", "items": ["**the** Jakarta Post (newspaper)", "**the** New York Times", "**the** United Nations (UN)", "**the** Red Cross", "**the** World Health Organization (WHO)", "**the** BBC"] },
        "right": { "title": "no the", "items": ["Garuda Indonesia (airline)", "AirAsia", "Gojek", "Samsung", "Toyota", "Pertamina"] }
      },
      "examples": [
        { "en": "I read the Jakarta Post on my phone every morning.", "note": "newspaper → the" },
        { "en": "My cousin works for the Red Cross in Aceh.", "note": "organisation → the" },
        { "en": "My uncle flies with Garuda Indonesia.", "note": "airline → no the" },
        { "en": "Samsung makes phones and TVs.", "note": "company → no the" }
      ],
      "id": "Koran dan banyak **organisasi** pakai **the**: *the Jakarta Post*, *the United Nations*, *the Red Cross*. **Perusahaan** dan **maskapai** biasanya tanpa *the*: *Garuda Indonesia*, *Gojek*, *Samsung*."
    }
  ],
  "when": {
    "uses": [
      { "en": "You name a **street, road, square or park** → no *the*.", "example": "The hotel is on Braga Street.", "id": "Nama **jalan, alun-alun, taman** → tanpa *the*." },
      { "en": "You name an airport, station, university or palace as **Place/Person + building** → no *the*.", "example": "Take the bus to Gambir Station.", "id": "Nama **tempat/orang + jenis gedung** → tanpa *the*." },
      { "en": "You name a **hotel, museum, cinema, theatre or famous building**, or a name with **of** → *the*.", "example": "We met in front of the National Museum.", "id": "**Hotel, museum, bioskop, bangunan terkenal**, atau nama dengan **of** → pakai *the*." },
      { "en": "You name a **shop or restaurant** with **-'s**, or a company / airline → no *the*.", "example": "I'm having lunch at Dani's Café.", "id": "Toko/restoran dengan **-'s**, perusahaan, maskapai → tanpa *the*." },
      { "en": "You name a **newspaper** or an **organisation** → *the*.", "example": "The United Nations has an office in Jakarta.", "id": "**Koran** dan **organisasi** → pakai *the*." }
    ],
    "signals": ["… Street / Road / Square / Park", "… Airport / Station / University", "Hotel / Museum / Theatre", "… of …", "…'s", "newspaper / organisation", "company / airline"],
    "pairs": [
      { "a": "Gadjah Mada University", "b": "the University of Indonesia", "diff": "Name + University → **no the**. University **of** … → **the**.", "diff_id": "Nama + University → tanpa *the*. University of … → pakai *the*." },
      { "a": "Bogor Palace", "b": "the Presidential Palace", "diff": "A **place name** before Palace → no the. An **adjective** before Palace → the.", "diff_id": "Nama tempat → tanpa *the*. Kata sifat → pakai *the*." },
      { "a": "We ate at McDonald's.", "b": "We stayed at the Grand Hyatt.", "diff": "Restaurant named after a person (-'s) → no the. Hotel → **the**.", "diff_id": "Restoran dengan -'s → tanpa *the*. Hotel → pakai *the*." },
      { "a": "He works for the Red Cross.", "b": "He works for Toyota.", "diff": "Organisation → **the**. Company → no the.", "diff_id": "Organisasi → pakai *the*. Perusahaan → tanpa *the*." }
    ]
  },
  "sim": {
    "title": "Simulation: city directions",
    "intro": "Pick a kind of name. See whether it takes the.",
    "controls": [
      { "name": "kind", "label": "Kind of name", "options": [
        { "value": "street", "label": "a street or square" },
        { "value": "station", "label": "Place + Airport / Station / University" },
        { "value": "adj", "label": "Adjective + Palace (Royal, Presidential)" },
        { "value": "hotel", "label": "a hotel" },
        { "value": "museum", "label": "a museum or cinema" },
        { "value": "of", "label": "a name with of" },
        { "value": "shop", "label": "a shop or café with -'s" },
        { "value": "church", "label": "St … Church" },
        { "value": "paper", "label": "a newspaper" },
        { "value": "org", "label": "an organisation" },
        { "value": "company", "label": "a company or airline" }
      ] }
    ],
    "results": {
      "street": { "en": "Walk along **Braga Street** to **Merdeka Square**.", "note": "Streets and squares → no the", "id": "Jalan menyusuri Jalan Braga sampai Alun-alun Merdeka." },
      "station": { "en": "The train leaves from **Bandung Station**.", "note": "Place name + Station → no the", "id": "Kereta berangkat dari Stasiun Bandung." },
      "adj": { "en": "The guards stand outside **the Presidential Palace**.", "note": "Adjective + Palace → the", "id": "Para penjaga berdiri di luar Istana Kepresidenan." },
      "hotel": { "en": "Our room at **the Grand Hyatt** has a city view.", "note": "Hotel → the", "id": "Kamar kami di Grand Hyatt menghadap kota." },
      "museum": { "en": "There's a batik show at **the National Museum**.", "note": "Museum / cinema / theatre → the", "id": "Ada pameran batik di Museum Nasional." },
      "of": { "en": "She teaches at **the University of Indonesia**.", "note": "Name with of → the", "id": "Dia mengajar di Universitas Indonesia." },
      "shop": { "en": "I'll wait for you at **Dani's Café**.", "note": "Named after a person (-'s) → no the", "id": "Aku tunggu kamu di Kafe Dani." },
      "church": { "en": "The choir sings at **St Mary's Church** on Sundays.", "note": "St … Church → no the", "id": "Paduan suara bernyanyi di Gereja St Maria setiap Minggu." },
      "paper": { "en": "I read about it in **the Jakarta Post**.", "note": "Newspaper → the", "id": "Aku membacanya di koran Jakarta Post." },
      "org": { "en": "**The Red Cross** sent food to the flood area.", "note": "Organisation → the", "id": "Palang Merah mengirim makanan ke daerah banjir." },
      "company": { "en": "We flew to Medan with **Garuda Indonesia**.", "note": "Airline / company → no the", "id": "Kami terbang ke Medan dengan Garuda Indonesia." }
    }
  },
  "mistakes": [
    { "wrong": "Our flight leaves from the Soekarno-Hatta Airport.", "right": "Our flight leaves from **Soekarno-Hatta Airport**.", "why": "Person/place name + Airport → no *the*.", "why_id": "Nama orang/tempat + Airport → tanpa *the*." },
    { "wrong": "We stayed at Grand Hyatt.", "right": "We stayed at **the** Grand Hyatt.", "why": "Hotels take **the**.", "why_id": "Nama hotel pakai *the*." },
    { "wrong": "Let's eat at the McDonald's.", "right": "Let's eat at **McDonald's**.", "why": "Shops and restaurants named after a person (-'s) have no *the*.", "why_id": "Toko/restoran dengan -'s tidak pakai *the*." },
    { "wrong": "She works for the Samsung.", "right": "She works for **Samsung**.", "why": "Company names usually have no *the*.", "why_id": "Nama perusahaan biasanya tanpa *the*." },
    { "wrong": "He studies at University of Indonesia.", "right": "He studies at **the** University of Indonesia.", "why": "Names with **of** take **the**.", "why_id": "Nama dengan **of** pakai *the*." }
  ],
  "vocab": [
    { "word": "square", "meaning": "alun-alun, lapangan kota", "example": "There's a market in the square." },
    { "word": "station", "meaning": "stasiun", "example": "Gambir Station is near Monas." },
    { "word": "palace", "meaning": "istana", "example": "The palace has a big garden." },
    { "word": "cathedral", "meaning": "katedral", "example": "The cathedral is very old." },
    { "word": "museum", "meaning": "museum", "example": "The museum is closed on Mondays." },
    { "word": "newspaper", "meaning": "koran, surat kabar", "example": "My dad reads a newspaper every day." },
    { "word": "organisation", "meaning": "organisasi", "example": "The WHO is an international organisation." },
    { "word": "company", "meaning": "perusahaan", "example": "She works for a big company." },
    { "word": "airline", "meaning": "maskapai penerbangan", "example": "Which airline are you flying with?" }
  ],
  "listening": [
    { "task": "type", "say": "Meet me at Gambir Station at six." },
    { "task": "type", "say": "We stayed at the Shangri-La." },
    { "task": "mcq", "say": "Turn left at the National Museum.", "q": "Where do you turn?", "options": ["At a station", "At a museum", "At a café"], "answer": 1 },
    { "task": "mcq", "say": "My brother works for the United Nations.", "q": "What is the United Nations?", "options": ["A company", "An organisation", "A newspaper"], "answer": 1, "explain": "*the United Nations* is an international organisation." },
    { "task": "mcq", "say": "Let's have coffee at Bayu's Café on Braga Street.", "q": "What do you hear?", "options": ["at the Bayu's Café on Braga Street", "at Bayu's Café on Braga Street", "at Bayu's Café on the Braga Street"], "answer": 1 }
  ],
  "practice": [
    { "type": "mcq", "q": "The hotel is on ___.", "options": ["the Orchard Road", "Orchard Road", "an Orchard Road"], "answer": 1, "explain": "Roads → no the.", "explain_id": "Nama jalan tanpa *the*." },
    { "type": "mcq", "q": "We saw a film at ___ last night.", "options": ["Royal Cinema", "the Royal Cinema", "a Royal Cinema"], "answer": 1, "explain": "Cinemas → **the**.", "explain_id": "Bioskop pakai *the*." },
    { "type": "mcq", "q": "Which is correct?", "options": ["the Great Wall of China", "Great Wall of China", "a Great Wall of China"], "answer": 0, "explain": "Name with **of** → the.", "explain_id": "Nama dengan of → pakai *the*." },
    { "type": "mcq", "q": "My dad bought a new car from ___.", "options": ["the Toyota", "Toyota", "the Toyota's"], "answer": 1, "explain": "Company → no the.", "explain_id": "Perusahaan → tanpa *the*." },
    { "type": "gap", "q": "The train from Yogyakarta arrives at ___. (Gambir Station)", "answer": ["Gambir Station"], "explain": "Place name + Station → no the.", "explain_id": "Nama tempat + Station → tanpa *the*." },
    { "type": "gap", "q": "The best view of Jakarta is from the top of ___. (National Monument)", "answer": ["the National Monument"], "explain": "Famous building with an adjective (National) → **the**.", "explain_id": "Bangunan terkenal → pakai *the*." },
    { "type": "gap", "q": "I'll buy you a burger at ___. (McDonald's)", "answer": ["McDonald's", "McDonalds"], "explain": "-'s name → no the.", "explain_id": "Nama dengan -'s → tanpa *the*." },
    { "type": "gap", "q": "I read the news in ___ this morning. (Jakarta Post)", "answer": ["the Jakarta Post"], "explain": "Newspaper → **the**.", "explain_id": "Koran → pakai *the*." },
    { "type": "order", "words": ["at", "studies", "Rina", "Gadjah", "Mada", "University"], "answer": ["Rina studies at Gadjah Mada University."], "explain": "Person name + University → no the.", "explain_id": "Nama orang + University → tanpa *the*." },
    { "type": "order", "words": ["the", "Bayu", "Red", "for", "works", "Cross", "in", "Lombok"], "answer": ["Bayu works for the Red Cross in Lombok."], "explain": "Organisation → **the** Red Cross. Island → no the.", "explain_id": "Organisasi pakai *the*; pulau tanpa *the*." },
    { "type": "fix", "q": "We flew with the Garuda Indonesia to the Ngurah Rai Airport.", "answer": ["We flew with Garuda Indonesia to Ngurah Rai Airport."], "explain": "Airline → no the. Name + Airport → no the.", "explain_id": "Maskapai dan nama + Airport → tanpa *the*." },
    { "type": "fix", "q": "The Louvre is a museum in Paris, and Eiffel Tower is near it.", "answer": ["The Louvre is a museum in Paris, and the Eiffel Tower is near it."], "explain": "Famous buildings → **the** Eiffel Tower.", "explain_id": "Bangunan terkenal → *the Eiffel Tower*." }
  ],
  "test": [
    { "type": "mcq", "q": "There's a big flower market in ___.", "options": ["the Merdeka Square", "Merdeka Square", "a Merdeka Square", "Merdeka's Square"], "answer": 1, "explain": "Squares → no the." },
    { "type": "mcq", "q": "Which name needs **the**?", "options": ["Starbucks", "Bandung Station", "Fatahillah Museum", "Braga Street"], "answer": 2, "explain": "Museums take **the**: the Fatahillah Museum." },
    { "type": "mcq", "q": "Which name does NOT need **the**?", "options": ["Shangri-La Hotel", "World Health Organization", "Bank of England", "St Peter's Church"], "answer": 3, "explain": "St … Church → no the. The others: the hotel, the organisation, the Bank **of** England." },
    { "type": "mcq", "q": "My cousin is a pilot. He works for ___.", "options": ["the AirAsia", "AirAsia", "an AirAsia", "the AirAsia company"], "answer": 1, "explain": "Airline → no the." },
    { "type": "gap", "q": "The tourists took photos of ___. (Petronas Towers)", "answer": ["the Petronas Towers"], "explain": "Famous building → **the**." },
    { "type": "gap", "q": "She has a degree from ___. (University of Melbourne)", "answer": ["the University of Melbourne"], "explain": "University **of** … → **the**." },
    { "type": "order", "words": ["Istiqlal", "is", "the", "Mosque", "near", "Gambir", "Station"], "answer": ["The Istiqlal Mosque is near Gambir Station.", "Is the Istiqlal Mosque near Gambir Station?"], "explain": "Famous building → **the**. Name + Station → no the." },
    { "type": "fix", "q": "I bought this book at the Gramedia on the Malioboro Street.", "answer": ["I bought this book at Gramedia on Malioboro Street."], "explain": "Shop/company name → no the. Street → no the." },
    { "type": "fix", "q": "The article was in New York Times.", "answer": ["The article was in the New York Times."], "explain": "Newspaper → **the** New York Times." },
    { "type": "listen", "task": "mcq", "say": "The concert is at the Esplanade, not on Orchard Road.", "q": "Which name in the sentence has 'the'?", "options": ["Orchard Road", "the Esplanade", "both", "neither"], "answer": 1, "explain": "*the Esplanade* is a theatre → **the**. *Orchard Road* is a road → no the." }
  ],
  "summary": {
    "en": [
      "**No the**: streets, squares, parks (Malioboro Street, Merdeka Square).",
      "**No the**: Place/Person + Airport / Station / University / Palace (Gambir Station). But **the** + adjective: the Presidential Palace.",
      "**the**: hotels, cinemas, theatres, museums, famous buildings (the Grand Hyatt, the National Museum).",
      "**the**: names with **of** (the University of Indonesia), newspapers and organisations (the Jakarta Post, the Red Cross).",
      "**No the**: shops with -'s (McDonald's), St … Church, companies and airlines (Samsung, Garuda Indonesia)."
    ],
    "id": [
      "**Tanpa the**: jalan, alun-alun, taman.",
      "**Tanpa the**: nama tempat/orang + Airport/Station/University. Tapi kata sifat + Palace → *the*.",
      "**Pakai the**: hotel, bioskop, museum, bangunan terkenal, nama dengan **of**.",
      "**Pakai the**: koran dan organisasi (*the Jakarta Post, the Red Cross*).",
      "**Tanpa the**: toko dengan -'s, gereja St …, perusahaan dan maskapai."
    ]
  }
});
