registerUnit({
  "id": "u123",
  "hook": "Your friend can't find you at the mall. You text: *I'm **at** the entrance.* Later: *I'm **in** the café.* Then: *My bag is **on** the table.* Indonesian says *di* for all three. English chooses by the **shape** of the place.",
  "hook_id": "Temanmu mencarimu di mal. Kamu kirim pesan: *I'm **at** the entrance* (di pintu masuk), *I'm **in** the café* (di dalam kafe), *My bag is **on** the table* (di atas meja). Bahasa Indonesia cukup memakai **di**. Bahasa Inggris memilih **in, at** atau **on** sesuai **bentuk tempatnya**: ruang, titik, atau permukaan.",
  "explain": [
    {
      "heading": "in = inside a space",
      "en": "Use **in** when something is **inside** a space with borders: a room, a building, a box, a bag, a garden, a town, a country, and also **water** (a pool, the sea, a river).",
      "form": "**in** + room / building / box / garden / town / water",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "🏠", "en": "in the house", "id": "di dalam rumah" },
          { "emoji": "📦", "en": "in a box", "id": "di dalam kotak" },
          { "emoji": "👜", "en": "in my bag", "id": "di dalam tasku" },
          { "emoji": "🌳", "en": "in the garden", "id": "di kebun / taman" },
          { "emoji": "🏙️", "en": "in Jakarta", "id": "di Jakarta" },
          { "emoji": "🏊", "en": "in the pool / in the sea", "id": "di kolam / di laut" }
        ],
        "caption": "in = surrounded on all sides. Picture a border around it."
      },
      "examples": [
        { "en": "There's nobody in the classroom." },
        { "en": "What do you have in your hand?" },
        { "en": "My grandparents live in a small village in the mountains." },
        { "en": "The kids are swimming in the river." }
      ],
      "id": "**in** = **di dalam** ruang yang punya batas: kamar, gedung, kotak, tas, kebun, kota, negara. Air juga dianggap ruang: *in the pool, in the sea* (di dalam air). Bayangkan ada **garis batas** di sekelilingnya."
    },
    {
      "heading": "at = a point",
      "en": "Use **at** for a place as a **point**: where you stop, wait or do something. You don't think about the inside. *at the bus stop, at the door, at the window, at her desk, at the traffic lights, at reception*.",
      "form": "**at** + a point / a spot (stop, door, desk, junction)",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "🚏", "en": "at the bus stop", "id": "di halte bus" },
          { "emoji": "🚪", "en": "at the door (standing there)", "id": "di depan pintu" },
          { "emoji": "🚦", "en": "at the traffic lights", "id": "di lampu merah" },
          { "emoji": "🧑‍💻", "en": "at her desk", "id": "di mejanya (sedang bekerja)" },
          { "emoji": "🛎️", "en": "at reception", "id": "di resepsionis" },
          { "emoji": "🔄", "en": "at the roundabout", "id": "di bundaran" }
        ],
        "caption": "at = a dot on the map. You stop or do something there."
      },
      "examples": [
        { "en": "Who's that man waiting at the bus stop?" },
        { "en": "Turn right at the traffic lights." },
        { "en": "Please leave your key at reception." },
        { "en": "There's someone at the door. Can you open it?" }
      ],
      "id": "**at** = tempat sebagai **titik**: tempat kita berhenti, menunggu, atau melakukan sesuatu. Kita tidak memikirkan bagian dalamnya. *at the bus stop* (di halte), *at the traffic lights* (di lampu merah), *at the door* (di pintu, misalnya orang yang mengetuk)."
    },
    {
      "heading": "in or at? Inside or a point",
      "en": "The same place can take **in** or **at**. Use **in** when you mean **inside** it. Use **at** when it is a **point** (on a route, a meeting point, or outside it).",
      "visual": {
        "type": "compare",
        "left": { "title": "in (inside)", "items": ["There were many people **in** the shop. It was crowded.", "Let's meet **in** the hotel lobby."] },
        "right": { "title": "at (a point)", "items": ["Go along this road and turn left **at** the shop.", "Let's meet **at** the entrance of the hotel."] },
        "caption": "in the lobby = inside the building. at the entrance = the point by the door."
      },
      "examples": [
        { "en": "I'm in the supermarket, looking for eggs.", "note": "inside" },
        { "en": "The bus stops at the supermarket.", "note": "a point on the route" }
      ],
      "id": "Tempat yang sama bisa memakai **in** atau **at**. Pakai **in** kalau maksudmu **di dalam**. Pakai **at** kalau tempat itu hanya **titik** (patokan jalan, titik temu, atau di luarnya). *Turn left at the shop* = belok kiri di toko itu (patokan, bukan masuk ke dalam toko)."
    },
    {
      "heading": "on = on a surface",
      "en": "Use **on** when something touches a **surface**: the floor, the table, a wall, the ceiling, a door, a page, your nose, your shirt, and also **an island**.",
      "form": "**on** + surface (floor / table / wall / ceiling / page / island)",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "🍽️", "en": "on the table", "id": "di atas meja" },
          { "emoji": "🖼️", "en": "on the wall", "id": "di dinding (menempel)" },
          { "emoji": "💡", "en": "on the ceiling", "id": "di langit-langit" },
          { "emoji": "📄", "en": "on page 12", "id": "di halaman 12" },
          { "emoji": "🏝️", "en": "on an island", "id": "di sebuah pulau" },
          { "emoji": "🏖️", "en": "on the beach / on the grass", "id": "di pantai / di rumput" }
        ],
        "caption": "on = touching the surface: on top, on the side, even under (the ceiling)."
      },
      "examples": [
        { "en": "I sat on the floor because there were no chairs." },
        { "en": "There's a mark on your shirt." },
        { "en": "Read the instructions on page five." },
        { "en": "Gili Trawangan is a small island. There are no cars on it." }
      ],
      "id": "**on** = **menempel pada permukaan**: lantai, meja, dinding, langit-langit, pintu, halaman buku. Tidak harus 'di atas': lampu *on the ceiling* menempel di bawah langit-langit, lukisan *on the wall* menempel di samping. Pulau juga pakai **on**: *on Bali, on an island*."
    },
    {
      "heading": "in / on and at / on: compare",
      "en": "Two useful comparisons. A **bottle**: water is **in** it, a label is **on** it. A **door**: a person is **at** it, a sign is **on** it.",
      "visual": {
        "type": "table",
        "headers": ["", "in / at", "on"],
        "rows": [
          ["🍾 bottle", "There's water **in** the bottle. (inside)", "There's a label **on** the bottle. (surface)"],
          ["🚪 door", "Someone is **at** the door. (standing there)", "There's a sign **on** the door. (stuck to it)"]
        ]
      },
      "examples": [
        { "en": "There's somebody at the door. Shall I open it?" },
        { "en": "The sign on the door says 'Closed'." }
      ],
      "id": "Bandingkan: air **in** the bottle (di dalam botol), label **on** the bottle (menempel di luar botol). Orang **at** the door (berdiri di pintu), tulisan **on** the door (menempel di pintu)."
    }
  ],
  "when": {
    "uses": [
      { "en": "Something is **inside** a space with borders (room, box, town, water) → **in**.", "example": "My phone is in my pocket.", "id": "**Di dalam** ruang yang berbatas → in." },
      { "en": "A place is a **point** where you stop, wait or do something → **at**.", "example": "I'll wait for you at the gate.", "id": "Tempat sebagai **titik** (berhenti, menunggu, patokan) → at." },
      { "en": "Something **touches a surface** (table, wall, floor, page) or is on an **island** → **on**.", "example": "Your keys are on the table.", "id": "**Menempel** pada permukaan atau di pulau → on." },
      { "en": "You give **directions** with a landmark → **at**.", "example": "Turn left at the mosque.", "id": "Memberi **petunjuk arah** dengan patokan → at." }
    ],
    "signals": ["room, box, bag, garden, town, sea → in", "bus stop, door, desk, traffic lights, reception → at", "floor, wall, ceiling, table, page, island → on"],
    "pairs": [
      { "a": "I'm in the hotel.", "b": "I'm at the hotel entrance.", "diff": "Left: inside the building. Right: a point by the door.", "diff_id": "Kiri: di dalam hotel. Kanan: di titik pintu masuk." },
      { "a": "water in the bottle", "b": "a label on the bottle", "diff": "Left: inside. Right: on the surface.", "diff_id": "Kiri: di dalam. Kanan: menempel di luar." },
      { "a": "someone at the door", "b": "a notice on the door", "diff": "Left: a person standing there. Right: a paper stuck to it.", "diff_id": "Kiri: orang berdiri di pintu. Kanan: kertas menempel di pintu." }
    ]
  },
  "sim": {
    "title": "Simulation: in, at or on?",
    "intro": "Choose a place. See the preposition and the picture in your head.",
    "controls": [
      { "name": "p", "label": "Where?", "options": [
        { "value": "room", "label": "🛏️ my room" },
        { "value": "busstop", "label": "🚏 the bus stop" },
        { "value": "wall", "label": "🖼️ the wall" },
        { "value": "sea", "label": "🌊 the sea" },
        { "value": "desk", "label": "🧑‍💻 her desk" },
        { "value": "ceiling", "label": "💡 the ceiling" },
        { "value": "box", "label": "📦 the box" },
        { "value": "doorperson", "label": "🚪 the door (a visitor)" },
        { "value": "doorsign", "label": "🪧 the door (a sign)" },
        { "value": "island", "label": "🏝️ a small island" },
        { "value": "lights", "label": "🚦 the traffic lights" },
        { "value": "page", "label": "📄 page 20" }
      ] }
    ],
    "results": {
      "room": { "en": "Rina is **in** her room.", "note": "Inside a space → in", "id": "Rina ada di kamarnya." },
      "busstop": { "en": "I'm waiting **at** the bus stop.", "note": "A point where you wait → at", "id": "Aku menunggu di halte." },
      "wall": { "en": "There's a photo **on** the wall.", "note": "Surface → on", "id": "Ada foto di dinding." },
      "sea": { "en": "The kids are swimming **in** the sea.", "note": "Water = a space → in", "id": "Anak-anak berenang di laut." },
      "desk": { "en": "Sari is **at** her desk.", "note": "The place where she works → at", "id": "Sari ada di mejanya (sedang bekerja)." },
      "ceiling": { "en": "There's a lizard **on** the ceiling.", "note": "Surface (even upside down) → on", "id": "Ada cicak di langit-langit." },
      "box": { "en": "The cables are **in** the box.", "note": "Inside a container → in", "id": "Kabelnya di dalam kotak." },
      "doorperson": { "en": "There's someone **at** the door.", "note": "A person standing there → at", "id": "Ada orang di pintu." },
      "doorsign": { "en": "There's a 'No Smoking' sign **on** the door.", "note": "Stuck to the surface → on", "id": "Ada tanda dilarang merokok di pintu." },
      "island": { "en": "They stayed **on** a small island near Lombok.", "note": "Island → on", "id": "Mereka menginap di sebuah pulau kecil dekat Lombok." },
      "lights": { "en": "Turn left **at** the traffic lights.", "note": "A point on the route → at", "id": "Belok kiri di lampu merah." },
      "page": { "en": "The answer is **on** page 20.", "note": "Page = surface → on", "id": "Jawabannya ada di halaman 20." }
    }
  },
  "mistakes": [
    { "wrong": "The calendar is in the wall.", "right": "The calendar is **on** the wall.", "why": "It is stuck to the surface → **on**.", "why_id": "Menempel di permukaan dinding → **on**. Bahasa Indonesia *di dinding* membuat orang sering salah pakai *in*." },
    { "wrong": "I'll meet you in the bus stop.", "right": "I'll meet you **at** the bus stop.", "why": "A bus stop is a point, not a space you go inside.", "why_id": "Halte = titik, bukan ruang tertutup → **at**." },
    { "wrong": "There's a label in the bottle.", "right": "There's a label **on** the bottle.", "why": "The label is on the outside surface → **on**.", "why_id": "Label menempel di luar botol → **on**. Yang di dalam (air) baru **in**." },
    { "wrong": "My cousin lives at Surabaya.", "right": "My cousin lives **in** Surabaya.", "why": "Towns and cities are areas → **in**.", "why_id": "Kota = wilayah berbatas → **in**." },
    { "wrong": "The answer is in page 7.", "right": "The answer is **on** page 7.", "why": "A page is a surface → **on**.", "why_id": "Halaman = permukaan → **on** page 7." }
  ],
  "vocab": [
    { "word": "entrance", "meaning": "pintu masuk", "example": "Meet me at the main entrance." },
    { "word": "reception", "meaning": "meja resepsionis", "example": "Ask at reception." },
    { "word": "traffic lights", "meaning": "lampu lalu lintas", "example": "Stop at the traffic lights." },
    { "word": "roundabout", "meaning": "bundaran", "example": "Turn right at the roundabout." },
    { "word": "ceiling", "meaning": "langit-langit", "example": "There's a fan on the ceiling." },
    { "word": "junction", "meaning": "persimpangan", "example": "Turn left at the next junction." },
    { "word": "label", "meaning": "label, etiket", "example": "Read the label on the bottle." },
    { "word": "lobby", "meaning": "lobi", "example": "I'm waiting in the hotel lobby." }
  ],
  "listening": [
    { "task": "type", "say": "Your glasses are on the table." },
    { "task": "type", "say": "I'm waiting at the bus stop." },
    { "task": "mcq", "say": "There's somebody at the door.", "q": "What does this mean?", "options": ["A person is standing by the door.", "A paper is stuck to the door.", "Somebody is inside the door."], "answer": 0 },
    { "task": "mcq", "say": "Turn left at the petrol station, then go straight.", "q": "What is the petrol station here?", "options": ["A landmark on the route", "The place to buy petrol", "The final destination"], "answer": 0, "explain": "*at* = a point on the route." },
    { "task": "mcq", "say": "We spent a week on a small island.", "q": "Which preposition do you hear for the island?", "options": ["on", "in", "at"], "answer": 0 }
  ],
  "practice": [
    { "type": "mcq", "q": "There's some milk ___ the fridge.", "options": ["in", "at", "on"], "answer": 0, "explain": "Inside a container → **in**.", "explain_id": "Di dalam kulkas → in." },
    { "type": "mcq", "q": "There's a mosquito ___ the ceiling.", "options": ["in", "at", "on"], "answer": 2, "explain": "Surface → **on** the ceiling.", "explain_id": "Permukaan → on." },
    { "type": "mcq", "q": "Wait for me ___ the gate.", "options": ["in", "at", "on"], "answer": 1, "explain": "A point where you wait → **at**.", "explain_id": "Titik menunggu → at." },
    { "type": "gap", "q": "Dani is swimming ___ the pool.", "answer": ["in"], "explain": "Water → **in**.", "explain_id": "Air → in." },
    { "type": "gap", "q": "Don't sit ___ the floor. It's dirty.", "answer": ["on"], "explain": "Surface → **on** the floor.", "explain_id": "Lantai → on." },
    { "type": "gap", "q": "Go straight and turn right ___ the roundabout.", "answer": ["at"], "explain": "A point on the route → **at**.", "explain_id": "Patokan arah → at." },
    { "type": "gap", "q": "There's a big map ___ the wall of our classroom.", "answer": ["on"], "explain": "Stuck to a surface → **on**.", "explain_id": "Menempel di dinding → on." },
    { "type": "mcq", "q": "Bali is famous. Many tourists stay ___ the island.", "options": ["in", "at", "on"], "answer": 2, "explain": "Island → **on**.", "explain_id": "Pulau → on." },
    { "type": "mcq", "q": "It was so crowded ___ the lift. Nobody could move.", "options": ["in", "at", "on"], "answer": 0, "explain": "Inside a small space → **in**.", "explain_id": "Di dalam ruang kecil → in." },
    { "type": "order", "words": ["at", "is", "Sari", "her", "desk"], "answer": ["Sari is at her desk.", "Is Sari at her desk?"], "explain": "The place where she works → **at**.", "explain_id": "Tempat dia bekerja → at." },
    { "type": "fix", "q": "My parents live at a small town near Garut.", "answer": ["My parents live in a small town near Garut."], "explain": "A town is an area → **in**.", "explain_id": "Kota kecil = wilayah → in." },
    { "type": "fix", "q": "There's a stain in your shirt.", "answer": ["There's a stain on your shirt.", "There is a stain on your shirt."], "explain": "A mark on a surface → **on**.", "explain_id": "Noda di permukaan baju → on." }
  ],
  "test": [
    { "type": "mcq", "q": "What are you holding ___ your hand?", "options": ["in", "at", "on", "to"], "answer": 0, "explain": "Inside your hand (closed) → **in**." },
    { "type": "mcq", "q": "The instructions are ___ the back page.", "options": ["in", "at", "on", "into"], "answer": 2, "explain": "A page → **on**." },
    { "type": "mcq", "q": "We have to get off the bus ___ the next stop.", "options": ["in", "at", "on", "to"], "answer": 1, "explain": "A stop is a point → **at**." },
    { "type": "gap", "q": "There's a 'Push' sign ___ the glass door.", "answer": ["on"], "explain": "Stuck to the surface → **on**." },
    { "type": "gap", "q": "The children are playing ___ the garden.", "answer": ["in"], "explain": "A garden is an area → **in**." },
    { "type": "gap", "q": "Leave your passport ___ reception, please.", "answer": ["at"], "explain": "**at reception** = at the reception desk." },
    { "type": "gap", "q": "I love lying ___ the beach in the afternoon.", "answer": ["on"], "explain": "A surface → **on the beach**." },
    { "type": "fix", "q": "There's a lot of water on the bottle.", "answer": ["There's a lot of water in the bottle.", "There is a lot of water in the bottle."], "explain": "Water is inside → **in** the bottle." },
    { "type": "listen", "task": "mcq", "say": "Let's meet at the entrance of the museum.", "q": "Where will they meet?", "options": ["By the door of the museum", "Inside the museum", "On top of the museum"], "answer": 0, "explain": "*at the entrance* = a point by the door." },
    { "type": "listen", "task": "type", "say": "There's a spider on the ceiling.", "explain": "Surface → **on** the ceiling." }
  ],
  "summary": {
    "en": [
      "**in** = inside a space: in the room, in a box, in the sea, in Jakarta.",
      "**at** = a point: at the bus stop, at the door, at her desk, at the traffic lights.",
      "**on** = a surface: on the table, on the wall, on the ceiling, on page 5, on an island.",
      "Same place, two views: **in** the shop (inside) / turn left **at** the shop (a point).",
      "water **in** the bottle / a label **on** the bottle; someone **at** the door / a sign **on** the door."
    ],
    "id": [
      "**in** = di dalam ruang (kamar, kotak, laut, kota).",
      "**at** = di titik (halte, pintu, meja kerja, lampu merah).",
      "**on** = menempel di permukaan (meja, dinding, langit-langit, halaman, pulau).",
      "Bahasa Indonesia cukup *di*; bahasa Inggris memilih sesuai **bentuk** tempat.",
      "Tanya dirimu: ruang? titik? permukaan?"
    ]
  }
});
