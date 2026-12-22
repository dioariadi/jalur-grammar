registerUnit({
  "id": "u078",
  "hook": "A visitor in Jakarta asks you for directions. You say: *Take the train from Gambir Station, walk past **the** National Monument, and the hotel is next to **the** Grand Hyatt.* Some names need *the*, and some do not. It depends on the kind of name.",
  "hook_id": "Seorang turis di Jakarta bertanya arah. Kamu menjawab: *Take the train from Gambir Station, walk past the National Monument…* (naik kereta dari Stasiun Gambir, lalu jalan melewati Monas…). Ada nama yang pakai **the**, ada yang tidak. Unit ini membahas nama jalan, gedung, toko, koran, organisasi dan perusahaan.",
  "explain": [
    {
      "heading": "No the: streets, squares, parks and Place + building names",
      "en": "Most names of streets, roads, squares and parks have **no the**. Many public buildings, like airports, stations, universities and palaces, have two-word names. The first word is the name of a place or person, and the second is the kind of building. These usually have no *the* either. But if the first word is an adjective, like *Royal*, *National* or *Presidential*, use *the*.",
      "form": "Malioboro Street · Merdeka Square · Gambir Station · Gadjah Mada University (no the)",
      "visual": {
        "type": "table",
        "headers": [
          "Kind of place",
          "No the",
          "Compare"
        ],
        "rows": [
          [
            "streets, roads",
            "Malioboro Street, Orchard Road, Braga Street",
            "—"
          ],
          [
            "squares, parks",
            "Merdeka Square, Central Park, Hyde Park",
            "—"
          ],
          [
            "airports, stations",
            "Soekarno-Hatta Airport, Gambir Station",
            "—"
          ],
          [
            "universities",
            "Gadjah Mada University, Harvard University",
            "—"
          ],
          [
            "palaces, castles",
            "Bogor Palace, Buckingham Palace",
            "**the** Presidential Palace (adjective + noun)"
          ]
        ]
      },
      "examples": [
        {
          "en": "We bought batik on Malioboro Street.",
          "note": "A street takes no the."
        },
        {
          "en": "My flight leaves from Ngurah Rai Airport.",
          "note": "Place name + Airport takes no the."
        },
        {
          "en": "Bogor Palace has deer in its garden, but the Presidential Palace is in Jakarta.",
          "note": "Presidential is an adjective, so use the."
        }
      ],
      "id": "Nama jalan, alun-alun dan taman biasanya **tanpa the**: *Malioboro Street*, *Merdeka Square*. Gedung publik yang namanya terdiri dari nama tempat atau orang + jenis gedung juga tanpa *the*: *Gambir Station*, *Bogor Palace*. Tapi kalau kata pertamanya kata sifat, seperti *National*, *Royal* atau *Presidential*, pakai *the*: *the Presidential Palace*."
    },
    {
      "heading": "the: hotels, cinemas, museums and most other buildings",
      "en": "Most other buildings take **the**. This covers hotels, theatres, cinemas, museums, galleries, towers and famous buildings. We often leave out the noun, like *Hotel* or *Museum*, but we keep *the*. Some names are only *the* + one word.",
      "form": "**the** + hotel / theatre / cinema / museum / building name",
      "visual": {
        "type": "table",
        "headers": [
          "Kind of building",
          "Examples (the)"
        ],
        "rows": [
          [
            "hotels",
            "the Grand Hyatt, the Shangri-La (Hotel)"
          ],
          [
            "theatres, cinemas",
            "the Royal Cinema, the Esplanade (theatre in Singapore)"
          ],
          [
            "museums, galleries",
            "the National Museum, the Fatahillah Museum, the Louvre"
          ],
          [
            "other famous buildings",
            "the National Monument (Monas), the Istiqlal Mosque, the Petronas Towers, the Eiffel Tower"
          ],
          [
            "the + one word",
            "the Kremlin, the Pentagon, the Colosseum"
          ]
        ]
      },
      "examples": [
        {
          "en": "We stayed at the Shangri-La in Surabaya.",
          "note": "The word Hotel is left out, but the stays."
        },
        {
          "en": "The National Museum has a huge collection of old statues."
        },
        {
          "en": "Have you been up the Petronas Towers?"
        }
      ],
      "id": "Kebanyakan gedung lain pakai **the**. Contohnya hotel (*the Grand Hyatt*), bioskop, teater, museum (*the National Museum*) dan bangunan terkenal (*the National Monument*, *the Istiqlal Mosque*). Kata *Hotel* atau *Museum* sering dibuang, tapi *the* tetap ada: *the Shangri-La*."
    },
    {
      "heading": "Names with of take the",
      "en": "If a name has *of* in it, it usually takes **the**. Compare two names for the same kind of place. We say *the University of Indonesia*, because it has *of*. But we say *Gadjah Mada University*, because it is a person's name + *University*.",
      "form": "**the** + X **of** Y",
      "visual": {
        "type": "compare",
        "left": {
          "title": "with of → the",
          "items": [
            "**the** University of Indonesia",
            "**the** Great Wall of China",
            "**the** Museum of Modern Art",
            "**the** Temple of Heaven"
          ]
        },
        "right": {
          "title": "Name + building → no the",
          "items": [
            "Gadjah Mada University",
            "Edinburgh Castle",
            "Gambir Station",
            "Bogor Palace"
          ]
        }
      },
      "examples": [
        {
          "en": "My sister studies at the University of Indonesia.",
          "note": "University of … takes the."
        },
        {
          "en": "You can walk on the Great Wall of China."
        },
        {
          "en": "The Tower of London is next to the river."
        }
      ],
      "id": "Nama yang mengandung *of* biasanya pakai **the**: *the University of Indonesia*, *the Great Wall of China*. Bandingkan dengan *Gadjah Mada University*. Namanya terdiri dari nama orang + *University*, jadi tanpa *the*."
    },
    {
      "heading": "No the: shops and restaurants named after people, and St … Church",
      "en": "Many shops, restaurants, cafés and banks are named after a person. These names end in -'s or -s, and they have **no the**. Churches named after a saint (St means Saint) have no *the* either.",
      "form": "McDonald's · Dani's Café · Starbucks · St Mary's Church (no the)",
      "examples": [
        {
          "en": "Let's meet at McDonald's near the station.",
          "note": "A name with -'s takes no the."
        },
        {
          "en": "Bu Tini's Warung sells the best soto in town.",
          "note": "It is named after a person, so there is no the."
        },
        {
          "en": "The wedding is at St Mary's Church on Saturday."
        }
      ],
      "id": "Toko, restoran, kafe atau bank yang dinamai dari nama orang biasanya berakhiran -'s atau -s, dan **tidak pakai the**. Contohnya *McDonald's*, *Starbucks* dan *Bu Tini's Warung*. Gereja yang dinamai dari nama santo juga tanpa *the*: *St Mary's Church*."
    },
    {
      "heading": "Newspapers and organisations: the · companies and airlines: no the",
      "en": "Most newspapers and many organisations have names with **the**. Names of companies and airlines usually have no *the*.",
      "visual": {
        "type": "compare",
        "left": {
          "title": "the",
          "items": [
            "**the** Jakarta Post (newspaper)",
            "**the** New York Times",
            "**the** United Nations (UN)",
            "**the** Red Cross",
            "**the** World Health Organization (WHO)",
            "**the** BBC"
          ]
        },
        "right": {
          "title": "no the",
          "items": [
            "Garuda Indonesia (airline)",
            "AirAsia",
            "Gojek",
            "Samsung",
            "Toyota",
            "Pertamina"
          ]
        }
      },
      "examples": [
        {
          "en": "I read the Jakarta Post on my phone every morning.",
          "note": "A newspaper takes the."
        },
        {
          "en": "My cousin works for the Red Cross in Aceh.",
          "note": "An organisation takes the."
        },
        {
          "en": "My uncle flies with Garuda Indonesia.",
          "note": "An airline takes no the."
        },
        {
          "en": "Samsung makes phones and TVs.",
          "note": "A company takes no the."
        }
      ],
      "id": "Koran dan banyak organisasi pakai **the**: *the Jakarta Post*, *the United Nations*, *the Red Cross*. Perusahaan dan maskapai biasanya tanpa *the*: *Garuda Indonesia*, *Gojek*, *Samsung*."
    }
  ],
  "when": {
    "uses": [
      {
        "en": "When you name a street, road, square or park, use no *the*.",
        "example": "The hotel is on Braga Street.",
        "id": "Kalau menyebut nama jalan, alun-alun atau taman, tidak usah pakai *the*."
      },
      {
        "en": "When an airport, station, university or palace has a place or person name + the building, use no *the*.",
        "example": "Take the bus to Gambir Station.",
        "id": "Kalau namanya terdiri dari nama tempat atau orang + jenis gedung, tidak usah pakai *the*."
      },
      {
        "en": "When you name a hotel, museum, cinema, theatre or famous building, or a name with *of*, use **the**.",
        "example": "We met in front of the National Museum.",
        "id": "Kalau menyebut hotel, museum, bioskop, bangunan terkenal, atau nama dengan *of*, pakai **the**."
      },
      {
        "en": "When you name a shop or restaurant with -'s, or a company or airline, use no *the*.",
        "example": "I'm having lunch at Dani's Café.",
        "id": "Kalau menyebut toko atau restoran dengan -'s, perusahaan atau maskapai, tidak usah pakai *the*."
      },
      {
        "en": "When you name a newspaper or an organisation, use **the**.",
        "example": "The United Nations has an office in Jakarta.",
        "id": "Kalau menyebut koran atau organisasi, pakai **the**."
      }
    ],
    "signals": [
      "… Street / Road / Square / Park",
      "… Airport / Station / University",
      "Hotel / Museum / Theatre",
      "… of …",
      "…'s",
      "newspaper / organisation",
      "company / airline"
    ],
    "pairs": [
      {
        "a": "Gadjah Mada University",
        "b": "the University of Indonesia",
        "diff": "A name + *University* takes no *the*. *University of* … takes **the**.",
        "diff_id": "Nama + *University* tidak pakai *the*. *University of* … pakai *the*."
      },
      {
        "a": "Bogor Palace",
        "b": "the Presidential Palace",
        "diff": "A place name before *Palace* takes no *the*. An adjective before *Palace* takes *the*.",
        "diff_id": "Kalau di depannya nama tempat, tanpa *the*. Kalau di depannya kata sifat, pakai *the*."
      },
      {
        "a": "We ate at McDonald's.",
        "b": "We stayed at the Grand Hyatt.",
        "diff": "A restaurant named after a person, with -'s, takes no *the*. A hotel takes **the**.",
        "diff_id": "Restoran dengan -'s tidak pakai *the*, sedangkan hotel pakai *the*."
      },
      {
        "a": "He works for the Red Cross.",
        "b": "He works for Toyota.",
        "diff": "An organisation takes **the**. A company takes no *the*.",
        "diff_id": "Organisasi pakai *the*, sedangkan perusahaan tidak."
      }
    ]
  },
  "sim": {
    "title": "Simulation: city directions",
    "intro": "Pick a kind of name. See whether it takes the.",
    "controls": [
      {
        "name": "kind",
        "label": "Kind of name",
        "options": [
          {
            "value": "street",
            "label": "a street or square"
          },
          {
            "value": "station",
            "label": "Place + Airport / Station / University"
          },
          {
            "value": "adj",
            "label": "Adjective + Palace (Royal, Presidential)"
          },
          {
            "value": "hotel",
            "label": "a hotel"
          },
          {
            "value": "museum",
            "label": "a museum or cinema"
          },
          {
            "value": "of",
            "label": "a name with of"
          },
          {
            "value": "shop",
            "label": "a shop or café with -'s"
          },
          {
            "value": "church",
            "label": "St … Church"
          },
          {
            "value": "paper",
            "label": "a newspaper"
          },
          {
            "value": "org",
            "label": "an organisation"
          },
          {
            "value": "company",
            "label": "a company or airline"
          }
        ]
      }
    ],
    "results": {
      "street": {
        "en": "Walk along **Braga Street** to **Merdeka Square**.",
        "note": "Streets and squares take no the.",
        "id": "Jalan menyusuri Jalan Braga sampai Alun-alun Merdeka."
      },
      "station": {
        "en": "The train leaves from **Bandung Station**.",
        "note": "Place name + Station takes no the.",
        "id": "Kereta berangkat dari Stasiun Bandung."
      },
      "adj": {
        "en": "The guards stand outside **the Presidential Palace**.",
        "note": "Adjective + Palace takes the.",
        "id": "Para penjaga berdiri di luar Istana Kepresidenan."
      },
      "hotel": {
        "en": "Our room at **the Grand Hyatt** has a city view.",
        "note": "A hotel takes the.",
        "id": "Kamar kami di Grand Hyatt menghadap ke kota."
      },
      "museum": {
        "en": "There's a batik show at **the National Museum**.",
        "note": "A museum, cinema or theatre takes the.",
        "id": "Ada pameran batik di Museum Nasional."
      },
      "of": {
        "en": "She teaches at **the University of Indonesia**.",
        "note": "A name with of takes the.",
        "id": "Dia mengajar di Universitas Indonesia."
      },
      "shop": {
        "en": "I'll wait for you at **Dani's Café**.",
        "note": "It is named after a person with -'s, so there is no the.",
        "id": "Aku tunggu kamu di Kafe Dani."
      },
      "church": {
        "en": "The choir sings at **St Mary's Church** on Sundays.",
        "note": "St … Church takes no the.",
        "id": "Paduan suara bernyanyi di Gereja St Maria setiap Minggu."
      },
      "paper": {
        "en": "I read about it in **the Jakarta Post**.",
        "note": "A newspaper takes the.",
        "id": "Aku membacanya di koran Jakarta Post."
      },
      "org": {
        "en": "**The Red Cross** sent food to the flood area.",
        "note": "An organisation takes the.",
        "id": "Palang Merah mengirim makanan ke daerah banjir."
      },
      "company": {
        "en": "We flew to Medan with **Garuda Indonesia**.",
        "note": "An airline or a company takes no the.",
        "id": "Kami terbang ke Medan dengan Garuda Indonesia."
      }
    }
  },
  "mistakes": [
    {
      "wrong": "Our flight leaves from the Soekarno-Hatta Airport.",
      "right": "Our flight leaves from **Soekarno-Hatta Airport**.",
      "why": "Soekarno and Hatta are people. A person's name + *Airport* takes no *the*.",
      "why_id": "Namanya terdiri dari nama orang + *Airport*, jadi tanpa *the*."
    },
    {
      "wrong": "We stayed at Grand Hyatt.",
      "right": "We stayed at **the** Grand Hyatt.",
      "why": "Hotel names take **the**, even when the word *Hotel* is left out.",
      "why_id": "Nama hotel pakai *the*, walaupun kata *Hotel* tidak disebut."
    },
    {
      "wrong": "Let's eat at the McDonald's.",
      "right": "Let's eat at **McDonald's**.",
      "why": "This restaurant is named after a person, with -'s. Names like this have no *the*.",
      "why_id": "Restoran dengan -'s dinamai dari nama orang, jadi tidak pakai *the*."
    },
    {
      "wrong": "She works for the Samsung.",
      "right": "She works for **Samsung**.",
      "why": "Company names usually have no *the*.",
      "why_id": "Nama perusahaan biasanya tidak pakai *the*."
    },
    {
      "wrong": "He studies at University of Indonesia.",
      "right": "He studies at **the** University of Indonesia.",
      "why": "The name has *of* in it, so it takes **the**.",
      "why_id": "Namanya mengandung *of*, jadi pakai *the*."
    }
  ],
  "vocab": [
    {
      "word": "square",
      "meaning": "alun-alun",
      "example": "There's a market in the square."
    },
    {
      "word": "station",
      "meaning": "stasiun",
      "example": "Gambir Station is near Monas."
    },
    {
      "word": "palace",
      "meaning": "istana",
      "example": "The palace has a big garden."
    },
    {
      "word": "cathedral",
      "meaning": "katedral",
      "example": "The cathedral is very old."
    },
    {
      "word": "museum",
      "meaning": "museum",
      "example": "The museum is closed on Mondays."
    },
    {
      "word": "newspaper",
      "meaning": "koran, surat kabar",
      "example": "My dad reads a newspaper every day."
    },
    {
      "word": "organisation",
      "meaning": "organisasi",
      "example": "The WHO is an international organisation."
    },
    {
      "word": "company",
      "meaning": "perusahaan",
      "example": "She works for a big company."
    },
    {
      "word": "airline",
      "meaning": "maskapai penerbangan",
      "example": "Which airline are you flying with?"
    }
  ],
  "listening": [
    {
      "task": "type",
      "say": "Meet me at Gambir Station at six.",
      "explain_id": "Artinya: \"Ketemu aku di Stasiun Gambir jam enam, ya.\" Ada dua *at* pendek di sini: satu untuk tempat, satu untuk jam."
    },
    {
      "task": "type",
      "say": "We stayed at the Shangri-La.",
      "explain_id": "Artinya: \"Kami menginap di Shangri-La.\" Nama hotel pakai *the*, tapi bunyinya pendek dan mudah terlewat setelah *at*."
    },
    {
      "task": "mcq",
      "say": "Turn left at the National Museum.",
      "q": "Where do you turn?",
      "options": [
        "At a station",
        "At a museum",
        "At a café"
      ],
      "answer": 1,
      "explain_id": "*At the National Museum* artinya di Museum Nasional. *Turn left* berarti belok kiri, jadi museum itu patokannya."
    },
    {
      "task": "mcq",
      "say": "My brother works for the United Nations.",
      "q": "What is the United Nations?",
      "options": [
        "A company",
        "An organisation",
        "A newspaper"
      ],
      "answer": 1,
      "explain": "*The United Nations* is an international organisation.",
      "explain_id": "*The United Nations* itu PBB, organisasi yang anggotanya negara-negara. *Works for* memang bisa untuk perusahaan juga, tapi PBB bukan perusahaan."
    },
    {
      "task": "mcq",
      "say": "Let's have coffee at Bayu's Café on Braga Street.",
      "q": "What do you hear?",
      "options": [
        "at the Bayu's Café on Braga Street",
        "at Bayu's Café on Braga Street",
        "at Bayu's Café on the Braga Street"
      ],
      "answer": 1,
      "explain_id": "Tidak ada *the* sama sekali di kalimat ini. Kafe yang memakai nama orang (*Bayu's*) dan nama jalan sama-sama tanpa *the*."
    }
  ],
  "practice": [
    {
      "type": "mcq",
      "q": "The hotel is on ___.",
      "options": [
        "the Orchard Road",
        "Orchard Road",
        "an Orchard Road"
      ],
      "answer": 1,
      "explain": "Orchard Road is a road, so it takes no *the*.",
      "explain_id": "Ini nama jalan, jadi tidak pakai *the*."
    },
    {
      "type": "mcq",
      "q": "We saw a film at ___ last night.",
      "options": [
        "Royal Cinema",
        "the Royal Cinema",
        "a Royal Cinema"
      ],
      "answer": 1,
      "explain": "This is a cinema, so use **the Royal Cinema**.",
      "explain_id": "Ini nama bioskop, jadi pakai *the*."
    },
    {
      "type": "mcq",
      "q": "Which is correct?",
      "options": [
        "the Great Wall of China",
        "Great Wall of China",
        "a Great Wall of China"
      ],
      "answer": 0,
      "explain": "The name has *of* in it, so it takes **the**.",
      "explain_id": "Namanya mengandung *of*, jadi pakai *the*."
    },
    {
      "type": "mcq",
      "q": "My dad bought a new car from ___.",
      "options": [
        "the Toyota",
        "Toyota",
        "the Toyota's"
      ],
      "answer": 1,
      "explain": "Toyota is a company, so it takes no *the*.",
      "explain_id": "Toyota nama perusahaan, jadi tidak pakai *the*."
    },
    {
      "type": "gap",
      "q": "The train from Yogyakarta arrives at ___. (Gambir Station)",
      "answer": [
        "Gambir Station"
      ],
      "explain": "Place name + *Station* takes no *the*: **Gambir Station**.",
      "explain_id": "Nama tempat + *Station* tidak pakai *the*: **Gambir Station**."
    },
    {
      "type": "gap",
      "q": "The best view of Jakarta is from the top of ___. (National Monument)",
      "answer": [
        "the National Monument"
      ],
      "explain": "This is a famous building with the adjective *National*, so use **the**.",
      "explain_id": "Ini bangunan terkenal, jadi pakai *the*."
    },
    {
      "type": "gap",
      "q": "I'll buy you a burger at ___. (McDonald's)",
      "answer": [
        "McDonald's",
        "McDonalds"
      ],
      "explain": "A name with -'s takes no *the*: **McDonald's**.",
      "explain_id": "Nama dengan -'s tidak pakai *the*: **McDonald's**."
    },
    {
      "type": "gap",
      "q": "I read the news in ___ this morning. (Jakarta Post)",
      "answer": [
        "the Jakarta Post"
      ],
      "explain": "This is a newspaper, so use **the Jakarta Post**.",
      "explain_id": "Ini nama koran, jadi pakai *the*."
    },
    {
      "type": "order",
      "words": [
        "at",
        "studies",
        "Rina",
        "Gadjah",
        "Mada",
        "University"
      ],
      "answer": [
        "Rina studies at Gadjah Mada University."
      ],
      "explain": "Person name + *University* takes no *the*.",
      "explain_id": "Nama orang + *University* tidak pakai *the*."
    },
    {
      "type": "order",
      "words": [
        "the",
        "Bayu",
        "Red",
        "for",
        "works",
        "Cross",
        "in",
        "Lombok"
      ],
      "answer": [
        "Bayu works for the Red Cross in Lombok."
      ],
      "explain": "The Red Cross is an organisation, so it takes **the**. Lombok is an island, so it has no *the*.",
      "explain_id": "Organisasi pakai *the*, sedangkan nama pulau tidak."
    },
    {
      "type": "fix",
      "q": "We flew with the Garuda Indonesia to the Ngurah Rai Airport.",
      "answer": [
        "We flew with Garuda Indonesia to Ngurah Rai Airport."
      ],
      "explain": "An airline takes no *the*, and name + *Airport* takes no *the* either.",
      "explain_id": "Maskapai dan nama + *Airport* sama-sama tidak pakai *the*."
    },
    {
      "type": "fix",
      "q": "The Louvre is a museum in Paris, and Eiffel Tower is near it.",
      "answer": [
        "The Louvre is a museum in Paris, and the Eiffel Tower is near it."
      ],
      "explain": "The Eiffel Tower is a famous building, so it takes **the**.",
      "explain_id": "Menara Eiffel itu bangunan terkenal, jadi pakai *the*."
    }
  ],
  "test": [
    {
      "type": "mcq",
      "q": "There's a big flower market in ___.",
      "options": [
        "the Merdeka Square",
        "Merdeka Square",
        "a Merdeka Square",
        "Merdeka's Square"
      ],
      "answer": 1,
      "explain": "Merdeka Square is a square, so it takes no *the*.",
      "explain_id": "Nama lapangan atau alun-alun tidak pakai *the*, sama seperti nama jalan. Jadi cukup **Merdeka Square**."
    },
    {
      "type": "mcq",
      "q": "Which name needs **the**?",
      "options": [
        "Starbucks",
        "Bandung Station",
        "Fatahillah Museum",
        "Braga Street"
      ],
      "answer": 2,
      "explain": "Museums take **the**, so we say *the Fatahillah Museum*.",
      "explain_id": "Nama museum pakai *the*, jadi **the** *Fatahillah Museum*. Nama toko, stasiun dan jalan tidak pakai *the*."
    },
    {
      "type": "mcq",
      "q": "Which name does NOT need **the**?",
      "options": [
        "Shangri-La Hotel",
        "World Health Organization",
        "Bank of England",
        "St Peter's Church"
      ],
      "answer": 3,
      "explain": "St … Church takes no *the*. The hotel, the organisation and the Bank *of* England all take *the*.",
      "explain_id": "Gereja yang namanya diawali *St* tidak pakai *the*. Hotel, organisasi, dan nama dengan *of* seperti *Bank of England* semuanya pakai *the*."
    },
    {
      "type": "mcq",
      "q": "My cousin is a pilot. He works for ___.",
      "options": [
        "the AirAsia",
        "AirAsia",
        "an AirAsia",
        "the AirAsia company"
      ],
      "answer": 1,
      "explain": "AirAsia is an airline, so it takes no *the*.",
      "explain_id": "Nama maskapai dan perusahaan biasanya tanpa *the*. Jadi \"kerja di AirAsia\" cukup *works for* **AirAsia**."
    },
    {
      "type": "gap",
      "q": "The tourists took photos of ___. (Petronas Towers)",
      "answer": [
        "the Petronas Towers"
      ],
      "explain": "This is a famous building, so use **the Petronas Towers**.",
      "explain_id": "Menara Petronas itu bangunan terkenal, dan namanya berbentuk jamak (*Towers*). Pakai *the*: **the Petronas Towers**."
    },
    {
      "type": "gap",
      "q": "She has a degree from ___. (University of Melbourne)",
      "answer": [
        "the University of Melbourne"
      ],
      "explain": "*University of* … takes **the**.",
      "explain_id": "Ada *of* di dalam namanya, jadi perlu *the*: **the University of Melbourne**. Kalau urutannya *Melbourne University*, *the* tidak dipakai."
    },
    {
      "type": "order",
      "words": [
        "Istiqlal",
        "is",
        "the",
        "Mosque",
        "near",
        "Gambir",
        "Station"
      ],
      "answer": [
        "The Istiqlal Mosque is near Gambir Station.",
        "Is the Istiqlal Mosque near Gambir Station?"
      ],
      "explain": "The mosque is a famous building, so it takes **the**. Name + *Station* takes no *the*.",
      "explain_id": "*Mosque* di sini bangunan terkenal, jadi pakai **the**. Nama stasiun tidak, jadi langsung *near Gambir Station*."
    },
    {
      "type": "fix",
      "q": "I bought this book at the Gramedia on the Malioboro Street.",
      "answer": [
        "I bought this book at Gramedia on Malioboro Street."
      ],
      "explain": "Gramedia is a shop and company name, and Malioboro Street is a street. Neither takes *the*.",
      "explain_id": "Gramedia itu nama toko, dan Malioboro nama jalan. Dua-duanya tidak pakai *the*, jadi buang keduanya."
    },
    {
      "type": "fix",
      "q": "The article was in New York Times.",
      "answer": [
        "The article was in the New York Times."
      ],
      "explain": "This is a newspaper, so use **the New York Times**.",
      "explain_id": "Nama koran seperti ini pakai *the*, dan *the* tetap ada setelah *in*. Jadi *in* **the New York Times**."
    },
    {
      "type": "listen",
      "task": "mcq",
      "say": "The concert is at the Esplanade, not on Orchard Road.",
      "q": "Which name in the sentence has 'the'?",
      "options": [
        "Orchard Road",
        "the Esplanade",
        "both",
        "neither"
      ],
      "answer": 1,
      "explain": "*The Esplanade* is a theatre, so it takes **the**. Orchard Road is a road, so it has no *the*.",
      "explain_id": "Yang terdengar *at the Esplanade*. Gedung teater pakai *the*, sedangkan nama jalan seperti Orchard Road tidak."
    }
  ],
  "summary": {
    "en": [
      "Streets, squares and parks take **no the**: *Malioboro Street*, *Merdeka Square*.",
      "Place or person + *Station*, *Airport* or *University* takes no *the*. But say *the Presidential Palace*.",
      "Hotels, cinemas, museums and famous buildings take **the**: *the National Museum*.",
      "Names with *of*, newspapers and organisations take *the*: *the Jakarta Post*, *the Red Cross*.",
      "Shops with -'s, St … Church, companies and airlines take no *the*: *McDonald's*, *Garuda Indonesia*."
    ],
    "id": [
      "Jalan, alun-alun dan taman **tidak pakai the**.",
      "Nama tempat atau orang + *Airport*, *Station* atau *University* tanpa *the*. Kata sifat + *Palace* pakai *the*.",
      "Hotel, bioskop, museum, bangunan terkenal dan nama dengan *of* **pakai the**.",
      "Koran dan organisasi juga pakai *the*: *the Jakarta Post*, *the Red Cross*.",
      "Toko dengan -'s, gereja St …, perusahaan dan maskapai tidak pakai *the*."
    ]
  }
});
