registerUnit({
  "id": "u037",
  "hook": "You are in a café in Singapore. You say: *I want a coffee.* The waiter looks surprised. In English that sounds very direct. Try: *Could I have a coffee, please?* or *I'd like a coffee, please.* Same idea, much friendlier.",
  "hook_id": "Di kafe kamu bilang *I want a coffee*. Dalam bahasa Indonesia 'Saya mau kopi' itu biasa, tapi dalam bahasa Inggris *I want* terdengar kasar atau terlalu langsung. Lebih sopan: *Could I have a coffee, please?* atau *I'd like a coffee, please.*",
  "explain": [
    {
      "heading": "Asking people to do things",
      "en": "To ask someone to **do** something, use **Can you …?** or **Could you …?** + base verb. **Could** sounds a little softer. **Do you think you could …?** is softer still. (Not *Do you think you can*.)",
      "form": "**Can / Could you** + base verb …, please? · **Do you think you could** + base verb …?",
      "visual": {
        "type": "table",
        "headers": ["", "request", "feels"],
        "rows": [
          ["Can you …?", "Can you pass the salt?", "friendly, everyday"],
          ["Could you …?", "Could you close the window, please?", "polite"],
          ["Do you think you could …?", "Do you think you could lend me your car?", "very polite, for a big favour"]
        ]
      },
      "examples": [
        { "en": "Can you wait a minute, please?" },
        { "en": "Excuse me, could you tell me where the toilets are?" },
        { "en": "Rina, can you do me a favour?", "note": "do someone a favour = help them" },
        { "en": "Do you think you could pick me up from the airport?" }
      ],
      "id": "Untuk **minta tolong**, pakai **Can you…?** atau **Could you…?** + kata kerja dasar. *Could* terdengar lebih halus. Untuk minta tolong yang besar, pakai **Do you think you could…?** (Kira-kira kamu bisa…?). Jangan lupa *please*."
    },
    {
      "heading": "Asking for things",
      "en": "To ask for a **thing** (in a shop, a restaurant, at a desk), use **Can I have …?**, **Could I have …?** or **Can I get …?** **May I have …?** is more formal. Use **we** if you ask for a group.",
      "form": "**Can / Could / May I have** + noun …, please? · **Can I get** + noun …?",
      "examples": [
        { "en": "Can I have two iced teas, please?", "note": "in a café" },
        { "en": "Could we have the bill, please?", "note": "for the whole table" },
        { "en": "Can I get a small bag for this?" },
        { "en": "May I have your name, please?", "note": "formal, e.g. at a hotel" }
      ],
      "id": "Untuk **minta barang**, pakai **Can I have…?**, **Could I have…?** atau **Can I get…?** *May I have…?* lebih formal. Ini cara yang benar untuk 'Saya mau…' di toko atau restoran."
    },
    {
      "heading": "Asking for permission",
      "en": "To ask if **you** can do something, use **Can I …?**, **Could I …?** or **May I …?** (May is the most formal). You can also say **Do you mind if I …?** or **Is it all right / OK if I …?**",
      "form": "**Can / Could / May I** + base verb …? · **Do you mind if I** + present simple …? · **Is it OK if I** + present simple …?",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "🔌", "en": "Could I use your charger?", "id": "Boleh pinjam charger-mu?" },
          { "emoji": "🪑", "en": "Is it all right if I sit here?", "id": "Boleh aku duduk di sini?" },
          { "emoji": "🪟", "en": "Do you mind if I open the window?", "id": "Kamu keberatan kalau aku buka jendela?" },
          { "emoji": "📞", "en": "(on the phone) Hello, can I speak to Pak Budi, please?", "id": "Halo, bisa bicara dengan Pak Budi?" }
        ],
        "caption": "Careful: Do you mind…? → 'No, not at all' = yes, you can."
      },
      "examples": [
        { "en": "May I ask you a question?", "note": "formal" },
        { "en": "Do you think I could borrow your bike?" },
        { "en": "'Do you mind if I turn on the fan?' 'No, go ahead.'", "note": "No = I don't mind = OK" }
      ],
      "id": "Untuk **minta izin**, pakai **Can I…?**, **Could I…?** atau **May I…?** (paling formal). Bisa juga **Do you mind if I…?** (Keberatan tidak kalau aku…?). Hati-hati menjawabnya: *No, not at all* artinya **boleh** (aku tidak keberatan)."
    },
    {
      "heading": "Offering and inviting",
      "en": "To offer to **do** something, use **Can I …?** To **offer** a thing or to **invite**, use **Would you like …?** (not *Do you like …?*). To say what **you** want politely, use **I'd like …** (= I would like).",
      "form": "**Can I** + verb …? · **Would you like** + noun / **to** + verb …? · **I'd like** + noun / **to** + verb",
      "visual": {
        "type": "compare",
        "left": { "title": "Would you like …? = offer / invite", "items": ["Would you like some tea?", "Would you like to come to my wedding?", "→ Do you want it now?"] },
        "right": { "title": "Do you like …? = general taste", "items": ["Do you like tea?", "Do you like weddings?", "→ Is it something you enjoy?"] },
        "caption": "Offers and invitations always use would like."
      },
      "examples": [
        { "en": "'Can I help you?' 'No, thanks. I can manage.'", "note": "offer to do" },
        { "en": "Would you like to have dinner with us on Saturday?", "note": "invitation" },
        { "en": "I'd like some information about trains to Malang, please." },
        { "en": "I'd like to try on these shoes, please." }
      ],
      "id": "Untuk **menawarkan bantuan**, pakai **Can I…?** (*Can I help you?*). Untuk **menawarkan sesuatu** atau **mengundang**, pakai **Would you like…?**, bukan *Do you like…?* (*Do you like* artinya 'kamu suka…?' secara umum). Untuk bilang 'saya mau' dengan sopan, pakai **I'd like…**."
    }
  ],
  "when": {
    "uses": [
      { "en": "You want someone to **do** something for you.", "example": "Could you check my English, please?", "id": "**Minta tolong** → Can / Could you…?" },
      { "en": "You **ask for a thing** in a shop, café or office.", "example": "Can I have a receipt, please?", "id": "**Minta barang** → Can / Could I have…?" },
      { "en": "You want **permission** to do something.", "example": "Is it OK if I leave early today?", "id": "**Minta izin** → Can / Could / May I…? Do you mind if I…?" },
      { "en": "You **offer** help or something, or you **invite** someone.", "example": "Would you like to come with us?", "id": "**Menawarkan / mengundang** → Can I…? / Would you like…?" },
      { "en": "You say **what you want**, politely.", "example": "I'd like a window seat, please.", "id": "Bilang 'saya mau' dengan sopan → I'd like…" }
    ],
    "signals": ["please", "Excuse me, …", "do me a favour", "Sure / Of course", "No problem", "No, not at all (→ Do you mind…?)", "That would be nice"],
    "pairs": [
      { "a": "Would you like some coffee?", "b": "Do you like coffee?", "diff": "Left: an **offer** now. Right: a question about your **general taste**.", "diff_id": "Kiri: menawarkan kopi sekarang. Kanan: bertanya apakah kamu suka kopi secara umum." },
      { "a": "Can you open the door?", "b": "Can I open the door?", "diff": "Left: **you** do it (a request). Right: **I** do it (asking permission).", "diff_id": "Kiri: minta orang lain membuka pintu. Kanan: minta izin, aku yang membuka." },
      { "a": "I want the menu.", "b": "Could I have the menu, please?", "diff": "Left: sounds **rude** in English. Right: **polite**.", "diff_id": "Kiri: terdengar kasar. Kanan: sopan." }
    ]
  },
  "sim": {
    "title": "Simulation: say it politely",
    "intro": "Pick what you want to do and how polite you want to be.",
    "controls": [
      { "name": "goal", "label": "I want to…", "options": [ { "value": "request", "label": "ask someone to help" }, { "value": "thing", "label": "ask for a thing" }, { "value": "permission", "label": "ask permission" }, { "value": "offer", "label": "offer something" }, { "value": "invite", "label": "invite someone" } ] },
      { "name": "tone", "label": "Tone", "options": [ { "value": "friendly", "label": "Friendly (friends, family)" }, { "value": "polite", "label": "Extra polite (strangers, boss)" } ] }
    ],
    "results": {
      "request|friendly": { "en": "**Can you** help me carry this box?", "note": "Request → Can you + base verb", "id": "Bisa bantu aku angkat kotak ini?" },
      "request|polite": { "en": "**Do you think you could** help me carry this box?", "note": "Softer → Could you…? / Do you think you could…? (not you can)", "id": "Kira-kira Anda bisa bantu saya mengangkat kotak ini?" },
      "thing|friendly": { "en": "**Can I have** a glass of water, please?", "note": "Asking for a thing → Can I have / Can I get", "id": "Boleh minta segelas air?" },
      "thing|polite": { "en": "**Could I have** the bill, please? (or **May I have** …?)", "note": "Could / May I have → more polite", "id": "Boleh minta bonnya?" },
      "permission|friendly": { "en": "**Can I** use your charger?", "note": "Permission → Can I + base verb", "id": "Boleh pakai charger-mu?" },
      "permission|polite": { "en": "**Do you mind if I** use your charger? (or **May I** use …?)", "note": "Answer 'No, not at all' = yes, you can", "id": "Apakah Anda keberatan kalau saya memakai charger Anda?" },
      "offer|friendly": { "en": "Your bag looks heavy. **Can I** carry it for you?", "note": "Offer to do something → Can I…?", "id": "Tasmu kelihatan berat. Mau aku bawakan?" },
      "offer|polite": { "en": "**Would you like** some tea?", "note": "Offer a thing → Would you like…? (not Do you like…?)", "id": "Mau teh?" },
      "invite|friendly": { "en": "**Do you want to** come for dinner on Sunday?", "note": "Very casual, only with friends. Would you like to… is always safe.", "id": "Mau makan malam di rumahku hari Minggu?" },
      "invite|polite": { "en": "**Would you like to** come for dinner on Sunday?", "note": "Invitation → Would you like to + base verb", "id": "Maukah Anda datang makan malam hari Minggu?" }
    }
  },
  "mistakes": [
    { "wrong": "Do you like some coffee?", "right": "**Would** you like some coffee?", "why": "For an **offer**, use **Would you like**. *Do you like* asks about your taste in general.", "why_id": "Untuk menawarkan, pakai **Would you like**. *Do you like* = apakah kamu suka (secara umum)." },
    { "wrong": "Do you think you can help me?", "right": "Do you think you **could** help me?", "why": "After **Do you think you…**, use **could** for a polite request.", "why_id": "Setelah *Do you think you…* pakai **could**, biar sopan." },
    { "wrong": "Can I to borrow your pen?", "right": "Can I **borrow** your pen?", "why": "After **can / could / may**, use the base verb with no *to*.", "why_id": "Setelah can/could/may langsung kata kerja dasar, tanpa to." },
    { "wrong": "I want the menu.", "right": "**Could I have** the menu, please? / **I'd like** the menu, please.", "why": "*I want* sounds too direct. Use **Could I have…?** or **I'd like…**.", "why_id": "*I want* terdengar kasar. Pakai **Could I have…?** atau **I'd like…**." },
    { "wrong": "'Do you mind if I sit here?' 'Yes, sit down.'", "right": "'Do you mind if I sit here?' '**No, not at all.** Sit down.'", "why": "*Do you mind?* = *Is it a problem?* So **No** means it's OK.", "why_id": "*Do you mind?* = keberatan tidak? Jadi jawaban **No** artinya boleh." }
  ],
  "vocab": [
    { "word": "favour", "meaning": "bantuan, pertolongan", "example": "Can you do me a favour?" },
    { "word": "offer", "meaning": "menawarkan", "example": "She offered to help me." },
    { "word": "invitation", "meaning": "undangan", "example": "Thanks for the invitation!" },
    { "word": "permission", "meaning": "izin", "example": "You need permission to park here." },
    { "word": "borrow", "meaning": "meminjam", "example": "Could I borrow your umbrella?" },
    { "word": "mind", "meaning": "keberatan", "example": "Do you mind if I sit here?" },
    { "word": "manage", "meaning": "bisa sendiri, mampu", "example": "No, thanks. I can manage." },
    { "word": "give someone a lift", "meaning": "memberi tumpangan", "example": "Could you give me a lift to the station?" },
    { "word": "polite", "meaning": "sopan", "example": "'Could you' is more polite than 'can you'." }
  ],
  "listening": [
    { "task": "type", "say": "Could you close the door, please?" },
    { "task": "type", "say": "Would you like some cake?" },
    { "task": "mcq", "say": "Do you mind if I open the window?", "q": "What is the speaker doing?", "options": ["Asking for permission", "Offering help", "Inviting someone"], "answer": 0, "explain": "*Do you mind if I…?* = asking permission." },
    { "task": "mcq", "say": "Would you like to come to the beach with us on Saturday?", "q": "What is this?", "options": ["A request for help", "An invitation", "A question about taste"], "answer": 1, "explain": "*Would you like to…?* = an invitation." },
    { "task": "type", "say": "I'd like a table for two, please." }
  ],
  "practice": [
    { "type": "mcq", "q": "(in a café) ___ have a hot chocolate, please?", "options": ["Can I", "Do I", "Would I"], "answer": 0, "explain": "Asking for a thing → **Can I have**…?", "explain_id": "Minta barang → Can I have…?" },
    { "type": "mcq", "q": "___ some more rice? There's plenty.", "options": ["Do you like", "Would you like", "Can you like"], "answer": 1, "explain": "Offer → **Would you like**…?", "explain_id": "Menawarkan → Would you like…?" },
    { "type": "mcq", "q": "Your hands are full. You want your friend to open the door. You say:", "options": ["Can I open the door?", "Can you open the door?", "Would you like the door?"], "answer": 1, "explain": "You want **them** to do it → **Can you**…?", "explain_id": "Minta orang lain melakukan → Can you…?" },
    { "type": "mcq", "q": "You want to use your colleague's stapler. You say:", "options": ["Could you use your stapler?", "Could I use your stapler?", "Would you like your stapler?"], "answer": 1, "explain": "Permission for **you** → **Could I**…?", "explain_id": "Minta izin untuk diri sendiri → Could I…?" },
    { "type": "gap", "q": "Do you think you ___ lend me 50,000 until Friday?", "answer": ["could", "can"], "explain": "**Do you think you could**…? is the most polite. *can* is also OK.", "explain_id": "Setelah Do you think you… pakai could." },
    { "type": "gap", "q": "(to a friend) ___ you like to watch a film tonight?", "answer": ["Would"], "explain": "Invitation → **Would** you like to…?", "explain_id": "Mengundang → Would you like to…?" },
    { "type": "gap", "q": "(at a hotel desk) I ___ (would / like) a room with a view, please.", "answer": ["'d like", "would like", "I'd like", "I would like"], "explain": "Polite way to say what you want → **I'd like**.", "explain_id": "Cara sopan bilang 'saya mau' → I'd like." },
    { "type": "order", "words": ["mind", "you", "if", "do", "I", "sit", "here"], "answer": ["Do you mind if I sit here?"], "explain": "**Do you mind if I** + verb…?", "explain_id": "Minta izin: Do you mind if I…?" },
    { "type": "order", "words": ["you", "could", "me", "help", "please"], "answer": ["Could you help me, please?", "Could you please help me?", "Please could you help me?"], "explain": "**Could you** + base verb + please.", "explain_id": "Could you + kata kerja + please." },
    { "type": "fix", "q": "Do you like a cup of tea?", "answer": ["Would you like a cup of tea?"], "explain": "Offer → **Would you like**.", "explain_id": "Menawarkan → Would you like." },
    { "type": "fix", "q": "May I to ask a question?", "answer": ["May I ask a question?", "May I ask you a question?"], "explain": "**May I** + base verb, no to.", "explain_id": "May I tanpa to." },
    { "type": "mcq", "q": "'Do you mind if I turn off the TV?' Which answer means *Yes, you can*?", "options": ["Yes, I do.", "No, not at all.", "Yes, please mind."], "answer": 1, "explain": "*No, not at all* = I don't mind = it's OK.", "explain_id": "*No, not at all* = tidak keberatan = boleh." }
  ],
  "test": [
    { "type": "mcq", "q": "You are at a shop. You want these two T-shirts. You say:", "options": ["I want these.", "Can I have these two T-shirts, please?", "Do you like these T-shirts?", "Can you have these T-shirts?"], "answer": 1, "explain": "Asking for a thing → **Can I have**…, please?" },
    { "type": "mcq", "q": "An old man has a heavy suitcase. You say:", "options": ["Can I help you with that?", "Can you help me with that?", "Do you mind if you help?", "Do you like help?"], "answer": 0, "explain": "Offer to do something → **Can I** help…?" },
    { "type": "mcq", "q": "Which is the most polite way to ask your boss for a big favour?", "options": ["Can you sign this?", "Sign this.", "Do you think you could sign this today?", "You can sign this?"], "answer": 2, "explain": "**Do you think you could**…? is the softest." },
    { "type": "gap", "q": "(on the phone) Hello, ___ I speak to Mr Tan, please?", "answer": ["can", "could", "may"], "explain": "Permission on the phone → **Can / Could / May I** speak to…?" },
    { "type": "gap", "q": "___ you like to join our team dinner on Friday?", "answer": ["Would"], "explain": "Invitation → **Would** you like to…?" },
    { "type": "gap", "q": "Is it all right ___ I leave my bag here?", "answer": ["if"], "explain": "**Is it all right if I**…?" },
    { "type": "order", "words": ["like", "I'd", "to", "pay", "card", "by"], "answer": ["I'd like to pay by card."], "explain": "**I'd like to** + verb = polite want." },
    { "type": "fix", "q": "Do you think you could to turn the music down?", "answer": ["Do you think you could turn the music down?", "Do you think you can turn the music down?", "Could you turn the music down?"], "explain": "**could** + verb, no *to*: **Do you think you could**…?" },
    { "type": "listen", "task": "type", "say": "Can I get a small coffee, please?", "explain": "*Can I get…?* = asking for a thing." },
    { "type": "listen", "task": "mcq", "say": "Could you give me a lift to the station?", "q": "What does the speaker want?", "options": ["To give the listener a ride", "A ride to the station", "Permission to go to the station"], "answer": 1, "explain": "*give me a lift* = drive me there. It's a request." }
  ],
  "summary": {
    "en": [
      "Ask someone to do something: **Can you / Could you** + verb? Softer: **Do you think you could…?**",
      "Ask for a thing: **Can I have / Could I have / Can I get …?** Formal: **May I have…?**",
      "Ask permission: **Can I / Could I / May I** + verb? **Do you mind if I…? Is it OK if I…?**",
      "Offer help: **Can I** + verb? Offer or invite: **Would you like…?** (not Do you like).",
      "Say what you want politely: **I'd like…** (not I want)."
    ],
    "id": [
      "Minta tolong: **Can / Could you…?** Lebih halus: **Do you think you could…?**",
      "Minta barang: **Can / Could I have…?**",
      "Minta izin: **Can / Could / May I…?** atau **Do you mind if I…?** (jawab *No, not at all* = boleh).",
      "Menawarkan / mengundang: **Would you like…?**, bukan *Do you like…?*",
      "'Saya mau' yang sopan: **I'd like…**, bukan *I want*."
    ]
  }
});
