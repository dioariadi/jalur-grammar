registerUnit({
  "id": "u123",
  "hook": "Your friend cannot find you at the mall. You text: *I'm **at** the entrance.* Later: *I'm **in** the café.* Then: *My bag is **on** the table.* Indonesian says *di* for all three. English chooses by the shape of the place.",
  "hook_id": "Temanmu mencarimu di mal. Kamu kirim pesan: *I'm **at** the entrance* (aku di pintu masuk), lalu *I'm **in** the café* (aku di dalam kafe), lalu *My bag is **on** the table* (tasku di atas meja). Dalam bahasa Indonesia, semuanya cukup pakai *di*. Bahasa Inggris memilih sesuai bentuk tempatnya: ruang, titik, atau permukaan.",
  "explain": [
    {
      "heading": "in: inside a space",
      "en": "Use **in** when something is inside a space with borders. This can be a room, a building, a box, a bag, a garden, a town or a country. Water is also a space: a pool, the sea, a river.",
      "form": "**in** + room / building / box / garden / town / water",
      "visual": {
        "type": "scene",
        "items": [
          {
            "emoji": "🏠",
            "en": "in the house",
            "id": "di dalam rumah"
          },
          {
            "emoji": "📦",
            "en": "in a box",
            "id": "di dalam kotak"
          },
          {
            "emoji": "👜",
            "en": "in my bag",
            "id": "di dalam tasku"
          },
          {
            "emoji": "🌳",
            "en": "in the garden",
            "id": "di kebun / taman"
          },
          {
            "emoji": "🏙️",
            "en": "in Jakarta",
            "id": "di Jakarta"
          },
          {
            "emoji": "🏊",
            "en": "in the pool / in the sea",
            "id": "di kolam / di laut"
          }
        ],
        "caption": "in: surrounded on all sides. Picture a border around it."
      },
      "examples": [
        {
          "en": "There's nobody in the classroom."
        },
        {
          "en": "What do you have in your hand?"
        },
        {
          "en": "My grandparents live in a small village in the mountains."
        },
        {
          "en": "The kids are swimming in the river."
        }
      ],
      "id": "**in** artinya di dalam ruang yang punya batas, seperti kamar, gedung, kotak, tas, kebun, kota atau negara. Air juga dianggap ruang, jadi *in the pool, in the sea*. Bayangkan ada garis batas di sekeliling tempat itu."
    },
    {
      "heading": "at: a point",
      "en": "Use **at** for a place as a point. It is where you stop, wait or do something. You do not think about the inside. *at the bus stop, at the door, at the window, at her desk, at the traffic lights, at reception*.",
      "form": "**at** + a point / a spot (stop, door, desk, junction)",
      "visual": {
        "type": "scene",
        "items": [
          {
            "emoji": "🚏",
            "en": "at the bus stop",
            "id": "di halte bus"
          },
          {
            "emoji": "🚪",
            "en": "at the door (standing there)",
            "id": "di depan pintu"
          },
          {
            "emoji": "🚦",
            "en": "at the traffic lights",
            "id": "di lampu merah"
          },
          {
            "emoji": "🧑‍💻",
            "en": "at her desk",
            "id": "di mejanya (sedang bekerja)"
          },
          {
            "emoji": "🛎️",
            "en": "at reception",
            "id": "di resepsionis"
          },
          {
            "emoji": "🔄",
            "en": "at the roundabout",
            "id": "di bundaran"
          }
        ],
        "caption": "at: a dot on the map. You stop or do something there."
      },
      "examples": [
        {
          "en": "Who's that man waiting at the bus stop?"
        },
        {
          "en": "Turn right at the traffic lights."
        },
        {
          "en": "Please leave your key at reception."
        },
        {
          "en": "There's someone at the door. Can you open it?"
        }
      ],
      "id": "**at** melihat tempat sebagai titik, yaitu tempat kamu berhenti, menunggu, atau melakukan sesuatu. Bagian dalamnya tidak dipikirkan. Contohnya *at the bus stop* (di halte), *at the traffic lights* (di lampu merah) dan *at the door* (di pintu, misalnya orang yang mengetuk)."
    },
    {
      "heading": "in or at? Inside or a point",
      "en": "The same place can take **in** or **at**. If you mean inside it, use *in*. If it is a point on a route, a meeting point, or outside it, use *at*.",
      "visual": {
        "type": "compare",
        "left": {
          "title": "in (inside)",
          "items": [
            "There were many people **in** the shop. It was crowded.",
            "Let's meet **in** the hotel lobby."
          ]
        },
        "right": {
          "title": "at (a point)",
          "items": [
            "Go along this road and turn left **at** the shop.",
            "Let's meet **at** the entrance of the hotel."
          ]
        },
        "caption": "in the lobby means inside the building. at the entrance is the point by the door."
      },
      "examples": [
        {
          "en": "I'm in the supermarket, looking for eggs.",
          "note": "Inside."
        },
        {
          "en": "The bus stops at the supermarket.",
          "note": "A point on the route."
        }
      ],
      "id": "Tempat yang sama bisa pakai **in** atau **at**. Kalau maksudmu di dalamnya, pakai *in*. Kalau tempat itu cuma titik, misalnya patokan jalan, titik temu, atau bagian luarnya, pakai *at*. *Turn left at the shop* artinya belok kiri di toko itu. Tokonya cuma patokan, kamu tidak masuk ke dalam."
    },
    {
      "heading": "on: on a surface",
      "en": "Use **on** when something touches a surface. This can be the floor, a table, a wall, the ceiling, a door, a page, your nose or your shirt. We also say *on* for an island.",
      "form": "**on** + surface (floor / table / wall / ceiling / page / island)",
      "visual": {
        "type": "scene",
        "items": [
          {
            "emoji": "🍽️",
            "en": "on the table",
            "id": "di atas meja"
          },
          {
            "emoji": "🖼️",
            "en": "on the wall",
            "id": "di dinding (menempel)"
          },
          {
            "emoji": "💡",
            "en": "on the ceiling",
            "id": "di langit-langit"
          },
          {
            "emoji": "📄",
            "en": "on page 12",
            "id": "di halaman 12"
          },
          {
            "emoji": "🏝️",
            "en": "on an island",
            "id": "di sebuah pulau"
          },
          {
            "emoji": "🏖️",
            "en": "on the beach / on the grass",
            "id": "di pantai / di rumput"
          }
        ],
        "caption": "on: touching the surface. It can be on top, on the side, or even under the ceiling."
      },
      "examples": [
        {
          "en": "I sat on the floor because there were no chairs."
        },
        {
          "en": "There's a mark on your shirt."
        },
        {
          "en": "Read the instructions on page five."
        },
        {
          "en": "Gili Trawangan is a small island. There are no cars on it."
        }
      ],
      "id": "**on** artinya menempel pada permukaan, seperti lantai, meja, dinding, langit-langit, pintu atau halaman buku. Tidak harus di atas. Lampu *on the ceiling* menempel di bawah langit-langit, dan lukisan *on the wall* menempel di samping. Pulau juga pakai *on*: *on Bali, on an island*."
    },
    {
      "heading": "in and on, at and on: compare",
      "en": "Look at a bottle. Water is **in** it, and a label is **on** it. Now look at a door. A person is *at* it, and a sign is on it.",
      "visual": {
        "type": "table",
        "headers": [
          "",
          "in / at",
          "on"
        ],
        "rows": [
          [
            "🍾 bottle",
            "There's water **in** the bottle. (inside)",
            "There's a label **on** the bottle. (surface)"
          ],
          [
            "🚪 door",
            "Someone is **at** the door. (standing there)",
            "There's a sign **on** the door. (stuck to it)"
          ]
        ]
      },
      "examples": [
        {
          "en": "There's somebody at the door. Shall I open it?"
        },
        {
          "en": "The sign on the door says 'Closed'."
        }
      ],
      "id": "Coba bandingkan. Air ada **in** the bottle (di dalam botol), sedangkan label ada **on** the bottle (menempel di luar botol). Orang berdiri *at the door* (di pintu), sedangkan tulisan menempel *on the door*."
    }
  ],
  "when": {
    "uses": [
      {
        "en": "When something is inside a space with borders, like a room, a box, a town or water, use **in**.",
        "example": "My phone is in my pocket.",
        "id": "Kalau sesuatu ada di dalam ruang yang berbatas, pakai **in**."
      },
      {
        "en": "When a place is a point where you stop, wait or do something, use **at**.",
        "example": "I'll wait for you at the gate.",
        "id": "Kalau tempatnya cuma titik untuk berhenti, menunggu atau jadi patokan, pakai **at**."
      },
      {
        "en": "When something touches a surface, or is on an island, use **on**.",
        "example": "Your keys are on the table.",
        "id": "Kalau sesuatu menempel pada permukaan, atau ada di pulau, pakai **on**."
      },
      {
        "en": "When you give directions with a landmark, use **at**.",
        "example": "Turn left at the mosque.",
        "id": "Kalau kamu memberi petunjuk arah dengan patokan, pakai **at**."
      }
    ],
    "signals": [
      "room, box, bag, garden, town, sea → in",
      "bus stop, door, desk, traffic lights, reception → at",
      "floor, wall, ceiling, table, page, island → on"
    ],
    "pairs": [
      {
        "a": "I'm in the hotel.",
        "b": "I'm at the hotel entrance.",
        "diff": "The first sentence is about inside the building. The second is about a point by the door.",
        "diff_id": "Kalimat pertama artinya di dalam hotel. Kalimat kedua artinya di titik pintu masuk."
      },
      {
        "a": "water in the bottle",
        "b": "a label on the bottle",
        "diff": "The first is inside the bottle. The second is on its surface.",
        "diff_id": "Yang pertama ada di dalam botol. Yang kedua menempel di luarnya."
      },
      {
        "a": "someone at the door",
        "b": "a notice on the door",
        "diff": "The first is a person standing there. The second is a paper stuck to the door.",
        "diff_id": "Yang pertama orang yang berdiri di pintu. Yang kedua kertas yang menempel di pintu."
      }
    ]
  },
  "sim": {
    "title": "Simulation: in, at or on?",
    "intro": "Choose a place. See the preposition and the picture in your head.",
    "controls": [
      {
        "name": "p",
        "label": "Where?",
        "options": [
          {
            "value": "room",
            "label": "🛏️ my room"
          },
          {
            "value": "busstop",
            "label": "🚏 the bus stop"
          },
          {
            "value": "wall",
            "label": "🖼️ the wall"
          },
          {
            "value": "sea",
            "label": "🌊 the sea"
          },
          {
            "value": "desk",
            "label": "🧑‍💻 her desk"
          },
          {
            "value": "ceiling",
            "label": "💡 the ceiling"
          },
          {
            "value": "box",
            "label": "📦 the box"
          },
          {
            "value": "doorperson",
            "label": "🚪 the door (a visitor)"
          },
          {
            "value": "doorsign",
            "label": "🪧 the door (a sign)"
          },
          {
            "value": "island",
            "label": "🏝️ a small island"
          },
          {
            "value": "lights",
            "label": "🚦 the traffic lights"
          },
          {
            "value": "page",
            "label": "📄 page 20"
          }
        ]
      }
    ],
    "results": {
      "room": {
        "en": "Rina is **in** her room.",
        "note": "Her room is a space, and she is inside it. So use in.",
        "id": "Rina ada di kamarnya."
      },
      "busstop": {
        "en": "I'm waiting **at** the bus stop.",
        "note": "A bus stop is a point where you wait, so use at.",
        "id": "Aku lagi menunggu di halte."
      },
      "wall": {
        "en": "There's a photo **on** the wall.",
        "note": "The photo touches the surface of the wall, so use on.",
        "id": "Ada foto di dinding."
      },
      "sea": {
        "en": "The kids are swimming **in** the sea.",
        "note": "Water counts as a space, so use in.",
        "id": "Anak-anak berenang di laut."
      },
      "desk": {
        "en": "Sari is **at** her desk.",
        "note": "Her desk is the place where she works, so use at.",
        "id": "Sari ada di mejanya, sedang bekerja."
      },
      "ceiling": {
        "en": "There's a lizard **on** the ceiling.",
        "note": "The ceiling is a surface, even upside down. So use on.",
        "id": "Ada cicak di langit-langit."
      },
      "box": {
        "en": "The cables are **in** the box.",
        "note": "A box is a container, and the cables are inside. So use in.",
        "id": "Kabelnya ada di dalam kotak."
      },
      "doorperson": {
        "en": "There's someone **at** the door.",
        "note": "A person stands at the door as a point, so use at.",
        "id": "Ada orang di pintu."
      },
      "doorsign": {
        "en": "There's a 'No Smoking' sign **on** the door.",
        "note": "The sign is stuck to the surface, so use on.",
        "id": "Ada tanda dilarang merokok di pintu."
      },
      "island": {
        "en": "They stayed **on** a small island near Lombok.",
        "note": "We say on for an island.",
        "id": "Mereka menginap di sebuah pulau kecil dekat Lombok."
      },
      "lights": {
        "en": "Turn left **at** the traffic lights.",
        "note": "The traffic lights are a point on the route, so use at.",
        "id": "Belok kiri di lampu merah."
      },
      "page": {
        "en": "The answer is **on** page 20.",
        "note": "A page is a surface, so use on.",
        "id": "Jawabannya ada di halaman 20."
      }
    }
  },
  "mistakes": [
    {
      "wrong": "The calendar is in the wall.",
      "right": "The calendar is **on** the wall.",
      "why": "A calendar hangs flat on the wall. It touches the surface, so use **on**.",
      "why_id": "Kalendernya menempel di permukaan dinding, jadi pakai **on**. Orang sering salah pakai *in* karena dalam bahasa Indonesia cukup bilang *di dinding*."
    },
    {
      "wrong": "I'll meet you in the bus stop.",
      "right": "I'll meet you **at** the bus stop.",
      "why": "A bus stop is a point, not a space you go inside. So use **at**.",
      "why_id": "Halte itu titik, bukan ruang tertutup, jadi pakai **at**."
    },
    {
      "wrong": "There's a label in the bottle.",
      "right": "There's a label **on** the bottle.",
      "why": "The label is on the outside surface of the bottle, so use **on**.",
      "why_id": "Label menempel di luar botol, jadi pakai **on**. Yang ada di dalam botol, seperti air, baru pakai *in*."
    },
    {
      "wrong": "My cousin lives at Surabaya.",
      "right": "My cousin lives **in** Surabaya.",
      "why": "A town or a city is an area with borders, so use **in**.",
      "why_id": "Kota itu wilayah yang punya batas, jadi pakai **in**."
    },
    {
      "wrong": "The answer is in page 7.",
      "right": "The answer is **on** page 7.",
      "why": "The answer is printed on a page, and a page is a surface. So use **on**.",
      "why_id": "Jawabannya tercetak di halaman, dan halaman itu permukaan. Jadi pakai **on** page 7."
    }
  ],
  "vocab": [
    {
      "word": "entrance",
      "meaning": "pintu masuk",
      "example": "Meet me at the main entrance."
    },
    {
      "word": "reception",
      "meaning": "meja resepsionis",
      "example": "Ask at reception."
    },
    {
      "word": "traffic lights",
      "meaning": "lampu lalu lintas",
      "example": "Stop at the traffic lights."
    },
    {
      "word": "roundabout",
      "meaning": "bundaran",
      "example": "Turn right at the roundabout."
    },
    {
      "word": "ceiling",
      "meaning": "langit-langit",
      "example": "There's a fan on the ceiling."
    },
    {
      "word": "junction",
      "meaning": "persimpangan",
      "example": "Turn left at the next junction."
    },
    {
      "word": "label",
      "meaning": "label, etiket",
      "example": "Read the label on the bottle."
    },
    {
      "word": "lobby",
      "meaning": "lobi",
      "example": "I'm waiting in the hotel lobby."
    }
  ],
  "listening": [
    {
      "task": "type",
      "say": "Your glasses are on the table.",
      "explain_id": "Artinya: Kacamatamu ada di atas meja. *Glasses* berbunyi dua suku kata, dan karena bentuknya jamak, kata kerjanya *are*."
    },
    {
      "task": "type",
      "say": "I'm waiting at the bus stop.",
      "explain_id": "Artinya: Aku sedang menunggu di halte bus. *I'm* terdengar pendek, dan *at the* diucapkan cepat."
    },
    {
      "task": "mcq",
      "say": "There's somebody at the door.",
      "q": "What does this mean?",
      "options": [
        "A person is standing by the door.",
        "A paper is stuck to the door.",
        "Somebody is inside the door."
      ],
      "answer": 0,
      "explain_id": "*At the door* artinya di depan atau dekat pintu, misalnya ada tamu yang mengetuk. Kalau menempel di pintu, bunyinya *on the door*."
    },
    {
      "task": "mcq",
      "say": "Turn left at the petrol station, then go straight.",
      "q": "What is the petrol station here?",
      "options": [
        "A landmark on the route",
        "The place to buy petrol",
        "The final destination"
      ],
      "answer": 0,
      "explain": "Here *at* gives a point on the route, so the petrol station is a landmark.",
      "explain_id": "*Turn left at the petrol station* artinya belok kiri di pom bensin. Pom bensinnya cuma patokan, karena setelah itu masih jalan lurus."
    },
    {
      "task": "mcq",
      "say": "We spent a week on a small island.",
      "q": "Which preposition do you hear for the island?",
      "options": [
        "on",
        "in",
        "at"
      ],
      "answer": 0,
      "explain_id": "Yang terdengar *on a small island*. Orangnya berada di atas daratan pulau itu, jadi *island* pasangannya *on*."
    }
  ],
  "practice": [
    {
      "type": "mcq",
      "q": "There's some milk ___ the fridge.",
      "options": [
        "in",
        "at",
        "on"
      ],
      "answer": 0,
      "explain": "The fridge is a container, so use **in**.",
      "explain_id": "Susunya ada di dalam kulkas, jadi pakai **in**."
    },
    {
      "type": "mcq",
      "q": "There's a mosquito ___ the ceiling.",
      "options": [
        "in",
        "at",
        "on"
      ],
      "answer": 2,
      "explain": "The ceiling is a surface, so use **on** the ceiling.",
      "explain_id": "Langit-langit itu permukaan, jadi pakai **on**."
    },
    {
      "type": "mcq",
      "q": "Wait for me ___ the gate.",
      "options": [
        "in",
        "at",
        "on"
      ],
      "answer": 1,
      "explain": "The gate is a point where you wait, so use **at**.",
      "explain_id": "Gerbang itu titik tempat menunggu, jadi pakai **at**."
    },
    {
      "type": "gap",
      "q": "Dani is swimming ___ the pool.",
      "answer": [
        "in"
      ],
      "explain": "A pool is water, so use **in**.",
      "explain_id": "Kolam itu air, jadi pakai **in**."
    },
    {
      "type": "gap",
      "q": "Don't sit ___ the floor. It's dirty.",
      "answer": [
        "on"
      ],
      "explain": "The floor is a surface, so use **on** the floor.",
      "explain_id": "Lantai itu permukaan, jadi pakai **on**."
    },
    {
      "type": "gap",
      "q": "Go straight and turn right ___ the roundabout.",
      "answer": [
        "at"
      ],
      "explain": "The roundabout is a point on the route, so use **at**.",
      "explain_id": "Bundaran itu patokan arah, jadi pakai **at**."
    },
    {
      "type": "gap",
      "q": "There's a big map ___ the wall of our classroom.",
      "answer": [
        "on"
      ],
      "explain": "The map is stuck to the wall, so use **on**.",
      "explain_id": "Petanya menempel di dinding, jadi pakai **on**."
    },
    {
      "type": "mcq",
      "q": "Bali is famous. Many tourists stay ___ the island.",
      "options": [
        "in",
        "at",
        "on"
      ],
      "answer": 2,
      "explain": "Bali is an island, so use **on**.",
      "explain_id": "Bali itu pulau, jadi pakai **on**."
    },
    {
      "type": "mcq",
      "q": "It was so crowded ___ the lift. Nobody could move.",
      "options": [
        "in",
        "at",
        "on"
      ],
      "answer": 0,
      "explain": "A lift is a small space, and people are inside it. So use **in**.",
      "explain_id": "Lift itu ruang kecil dan orangnya di dalam, jadi pakai **in**."
    },
    {
      "type": "order",
      "words": [
        "at",
        "is",
        "Sari",
        "her",
        "desk"
      ],
      "answer": [
        "Sari is at her desk.",
        "Is Sari at her desk?"
      ],
      "explain": "Her desk is the place where she works, so use **at**.",
      "explain_id": "Meja itu tempat dia bekerja, jadi pakai **at**."
    },
    {
      "type": "fix",
      "q": "My parents live at a small town near Garut.",
      "answer": [
        "My parents live in a small town near Garut."
      ],
      "explain": "A town is an area, so use **in**.",
      "explain_id": "Kota kecil itu wilayah, jadi pakai **in**."
    },
    {
      "type": "fix",
      "q": "There's a stain in your shirt.",
      "answer": [
        "There's a stain on your shirt.",
        "There is a stain on your shirt."
      ],
      "explain": "A stain is a mark on a surface, so use **on**.",
      "explain_id": "Nodanya ada di permukaan baju, jadi pakai **on**."
    }
  ],
  "test": [
    {
      "type": "mcq",
      "q": "What are you holding ___ your hand?",
      "options": [
        "in",
        "at",
        "on",
        "to"
      ],
      "answer": 0,
      "explain": "The thing is inside your closed hand, so use **in**.",
      "explain_id": "Bendanya ada di dalam genggaman, jadi pakai **in**. Bahasa Indonesianya sama-sama \"di tangan\", tapi bahasa Inggris melihatnya sebagai \"di dalam\"."
    },
    {
      "type": "mcq",
      "q": "The instructions are ___ the back page.",
      "options": [
        "in",
        "at",
        "on",
        "into"
      ],
      "answer": 2,
      "explain": "A page is a surface, so use **on**.",
      "explain_id": "Tulisannya ada di permukaan halaman, jadi pakai **on**. *In* cocok untuk bukunya, misalnya *in the book*."
    },
    {
      "type": "mcq",
      "q": "We have to get off the bus ___ the next stop.",
      "options": [
        "in",
        "at",
        "on",
        "to"
      ],
      "answer": 1,
      "explain": "A stop is a point, so use **at**.",
      "explain_id": "Halte dianggap satu titik di perjalanan, jadi pakai **at**. Jangan terkecoh \"di\" yang dalam bahasa Indonesia dipakai untuk semuanya."
    },
    {
      "type": "gap",
      "q": "There's a 'Push' sign ___ the glass door.",
      "answer": [
        "on"
      ],
      "explain": "The sign is stuck to the surface, so use **on**.",
      "explain_id": "Tandanya menempel di permukaan pintu kaca, jadi pakai **on**. Kalau *at the door*, artinya di dekat pintu."
    },
    {
      "type": "gap",
      "q": "The children are playing ___ the garden.",
      "answer": [
        "in"
      ],
      "explain": "A garden is an area, so use **in**.",
      "explain_id": "Kebun itu area yang ada batasnya, dan anak-anak bermain di dalamnya. Jadi pakai **in**."
    },
    {
      "type": "gap",
      "q": "Leave your passport ___ reception, please.",
      "answer": [
        "at"
      ],
      "explain": "**at reception** means at the reception desk.",
      "explain_id": "*Reception* di sini meja resepsionis, tempat orang menitipkan barang. Tempat seperti ini dianggap satu titik, jadi pakai **at**."
    },
    {
      "type": "gap",
      "q": "I love lying ___ the beach in the afternoon.",
      "answer": [
        "on"
      ],
      "explain": "The beach is a surface you lie on, so use **on the beach**.",
      "explain_id": "Kamu berbaring di atas pasirnya, jadi pantai dianggap permukaan. Pasangannya **on**: *on the beach*."
    },
    {
      "type": "fix",
      "q": "There's a lot of water on the bottle.",
      "answer": [
        "There's a lot of water in the bottle.",
        "There is a lot of water in the bottle."
      ],
      "explain": "The water is inside, so use **in** the bottle.",
      "explain_id": "Airnya ada di dalam botol, jadi pakai **in**. *On the bottle* berarti airnya menempel di bagian luar."
    },
    {
      "type": "listen",
      "task": "mcq",
      "say": "Let's meet at the entrance of the museum.",
      "q": "Where will they meet?",
      "options": [
        "By the door of the museum",
        "Inside the museum",
        "On top of the museum"
      ],
      "answer": 0,
      "explain": "*at the entrance* means a point by the door.",
      "explain_id": "*At the entrance* artinya di pintu masuk, titik tempat mereka bertemu. Mereka belum masuk ke museumnya."
    },
    {
      "type": "listen",
      "task": "type",
      "say": "There's a spider on the ceiling.",
      "explain": "The ceiling is a surface, so use **on** the ceiling.",
      "explain_id": "Artinya: Ada laba-laba di langit-langit. *There's a* terdengar seperti satu kata pendek, jadi dengarkan baik-baik bunyi \"s\"-nya."
    }
  ],
  "summary": {
    "en": [
      "**in** means inside a space: in the room, in a box, in the sea, in Jakarta.",
      "**at** means a point: at the bus stop, at the door, at her desk, at the traffic lights.",
      "**on** means on a surface: on the table, on the wall, on page 5, on an island.",
      "One place can have two views: in the shop means inside, but turn left at the shop means a point.",
      "Water is in the bottle and a label is on it. Someone is at the door and a sign is on it."
    ],
    "id": [
      "**in** artinya di dalam ruang, seperti kamar, kotak, laut atau kota.",
      "**at** artinya di satu titik, seperti halte, pintu, meja kerja atau lampu merah.",
      "**on** artinya menempel di permukaan, seperti meja, dinding, halaman atau pulau.",
      "Bahasa Indonesia cukup pakai *di*, tapi bahasa Inggris memilih sesuai bentuk tempatnya.",
      "Tanya dirimu dulu: ini ruang, titik, atau permukaan?"
    ]
  }
});
