registerUnit({
  "id": "s02",
  "hook": "In Indonesian, *dia* can be a man or a woman, and *aku* stays *aku* everywhere: *aku suka dia*, *dia suka aku*, *bukuku*. English changes the word: *I like **her**. She likes **me**. It's **my** book. It's **mine**.*",
  "hook_id": "Dalam bahasa Indonesia, *dia* bisa laki-laki atau perempuan, dan *aku* tetap *aku* di mana saja. Bahasa Inggris berbeda: kata gantinya **berubah bentuk** tergantung posisinya di kalimat: *I*, *me*, *my*, *mine*.",
  "explain": [
    {
      "heading": "Subject pronouns: I, you, he, she, it, we, they",
      "en": "A pronoun is a short word we use instead of a name. A **subject pronoun** comes **before the verb**. It is the person who does the action.",
      "form": "**I / you / he / she / it / we / they** + verb",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "🙋", "en": "I", "id": "aku / saya" },
          { "emoji": "👉", "en": "you", "id": "kamu / kalian" },
          { "emoji": "👨", "en": "he", "id": "dia (laki-laki)" },
          { "emoji": "👩", "en": "she", "id": "dia (perempuan)" },
          { "emoji": "📱", "en": "it", "id": "itu (benda / hewan)" },
          { "emoji": "👨‍👩‍👧", "en": "we", "id": "kami / kita" },
          { "emoji": "👥", "en": "they", "id": "mereka" }
        ],
        "caption": "He = a man or boy. She = a woman or girl. It = a thing or an animal."
      },
      "examples": [
        { "en": "Rina is my friend. She lives in Depok.", "note": "Rina → she" },
        { "en": "Bayu is tall. He plays basketball.", "note": "Bayu → he" },
        { "en": "I like this phone. It's fast.", "note": "the phone → it" }
      ],
      "id": "**Kata ganti subjek** dipakai di **depan kata kerja**, sebagai pelaku. Perhatikan: bahasa Indonesia punya satu kata *dia*, tapi bahasa Inggris membedakan **he** (laki-laki) dan **she** (perempuan). Benda dan hewan pakai **it**. *You* bisa berarti *kamu* atau *kalian*. *We* bisa berarti *kami* atau *kita*."
    },
    {
      "heading": "Object pronouns: me, you, him, her, it, us, them",
      "en": "An **object pronoun** comes **after the verb** or after a small word like *with*, *for*, *to*. It is the person who receives the action.",
      "form": "verb / with / for / to + **me / you / him / her / it / us / them**",
      "visual": {
        "type": "table",
        "headers": ["Subject (before the verb)", "Object (after the verb)", "Example"],
        "rows": [
          ["I", "me", "Call **me**."],
          ["you", "you", "I love **you**."],
          ["he", "him", "I know **him**."],
          ["she", "her", "Ask **her**."],
          ["it", "it", "I like **it**."],
          ["we", "us", "Help **us**!"],
          ["they", "them", "Come with **them**."]
        ]
      },
      "examples": [
        { "en": "She likes me. I like her.", "note": "same people, different words" },
        { "en": "Where are Dani and Maya? I can't see them." },
        { "en": "This gift is for you." }
      ],
      "id": "**Kata ganti objek** dipakai **setelah kata kerja** atau setelah kata kecil seperti *with* (dengan), *for* (untuk), *to* (ke/kepada). Bahasa Indonesia tetap pakai *aku* dan *dia*: *dia suka aku*. Bahasa Inggris harus ganti: *She likes **me***, bukan *She likes I*."
    },
    {
      "heading": "Possessive adjectives: my, your, his, her, its, our, their",
      "en": "Use **my, your, his, her, its, our, their** to say who something belongs to. They always come **before a noun** (a thing or person).",
      "form": "**my / your / his / her / its / our / their** + noun",
      "examples": [
        { "en": "This is my bag.", "note": "my + noun" },
        { "en": "Bayu is with his sister.", "note": "Bayu (a man) → his" },
        { "en": "Rina loves her cat. Its name is Mochi.", "note": "its = belonging to it (no apostrophe)" },
        { "en": "Our house is small. Their house is big." }
      ],
      "id": "Untuk menyatakan **milik**, pakai *my, your, his, her, its, our, their*, lalu **kata benda**. Urutannya terbalik dari bahasa Indonesia: *buku saya* → **my book**. Ingat: *his* untuk milik laki-laki, *her* untuk milik perempuan. Pilihannya ikut **pemiliknya**, bukan bendanya: *Rina and her brother* (pemiliknya Rina, perempuan → her)."
    },
    {
      "heading": "Possessive pronouns: mine, yours, his, hers, ours, theirs",
      "en": "**mine, yours, his, hers, ours, theirs** also show who owns something, but they stand **alone**, with **no noun after them**. They replace *my bag*, *her phone*, and so on.",
      "form": "It's **my** bag. = It's **mine**.",
      "visual": {
        "type": "table",
        "headers": ["Subject", "Object", "Before a noun", "Alone"],
        "rows": [
          ["I", "me", "my", "mine"],
          ["you", "you", "your", "yours"],
          ["he", "him", "his", "his"],
          ["she", "her", "her", "hers"],
          ["it", "it", "its", "—"],
          ["we", "us", "our", "ours"],
          ["they", "them", "their", "theirs"]
        ],
        "caption": "Read across: one person, four forms."
      },
      "examples": [
        { "en": "Is this your pen? — Yes, it's mine.", "note": "mine = my pen" },
        { "en": "That isn't my coffee. It's hers.", "note": "hers = her coffee" },
        { "en": "Our car is red. Theirs is white." }
      ],
      "id": "*mine, yours, hers, ours, theirs* artinya juga milik, tapi berdiri **sendiri**, tanpa kata benda di belakangnya. *Ini punyaku* = **It's mine**. Jangan tulis *It's mine bag*: kalau ada kata benda, pakai **my**. Kalau tidak ada, pakai **mine**."
    }
  ],
  "when": {
    "uses": [
      { "en": "**Before the verb** (the person doing the action): I, you, he, she, it, we, they.", "example": "She works in a bank.", "id": "Sebelum kata kerja (pelaku) → I, he, she, we, they." },
      { "en": "**After the verb** or after with / for / to: me, you, him, her, it, us, them.", "example": "Please help me.", "id": "Setelah kata kerja atau setelah with/for/to → me, him, her, us, them." },
      { "en": "**Before a noun**, to show the owner: my, your, his, her, its, our, their.", "example": "This is our teacher.", "id": "Di depan kata benda, menunjukkan pemilik → my, his, her, our, their." },
      { "en": "**Alone**, without a noun: mine, yours, his, hers, ours, theirs.", "example": "The blue bag is mine.", "id": "Berdiri sendiri tanpa kata benda → mine, yours, hers, ours, theirs." }
    ],
    "pairs": [
      { "a": "She knows me.", "b": "I know her.", "diff": "Before the verb: **I / she**. After the verb: **me / her**.", "diff_id": "Sebelum kata kerja: I, she. Sesudah kata kerja: me, her." },
      { "a": "This is my phone.", "b": "This phone is mine.", "diff": "**my** + noun. **mine** alone, at the end.", "diff_id": "*my* diikuti kata benda. *mine* berdiri sendiri." },
      { "a": "Bayu loves his mother.", "b": "Rina loves her mother.", "diff": "The choice follows the **owner**: Bayu (a man) → his; Rina (a woman) → her.", "diff_id": "Pilihannya ikut pemiliknya: Bayu (laki-laki) → his, Rina (perempuan) → her." },
      { "a": "The cat is eating its food.", "b": "It's a nice cat.", "diff": "**its** = belonging to it (no apostrophe). **it's** = it is.", "diff_id": "*its* = miliknya (benda/hewan). *it's* = it is. Jangan tertukar." }
    ]
  },
  "sim": {
    "title": "Simulation: one person, four words",
    "intro": "Pick a person and a place in the sentence. Watch the pronoun change.",
    "controls": [
      { "name": "who", "label": "Who?", "options": [ { "value": "i", "label": "I (aku)" }, { "value": "he", "label": "Bayu (he)" }, { "value": "she", "label": "Rina (she)" }, { "value": "they", "label": "my parents (they)" } ] },
      { "name": "slot", "label": "Where in the sentence?", "options": [ { "value": "subj", "label": "Before the verb" }, { "value": "obj", "label": "After the verb" }, { "value": "adj", "label": "Before a noun" }, { "value": "alone", "label": "Alone" } ] }
    ],
    "results": {
      "i|subj": { "en": "**I** like tea.", "note": "Subject → I", "id": "Aku suka teh." },
      "i|obj": { "en": "Rina knows **me**.", "note": "After the verb → me", "id": "Rina kenal aku." },
      "i|adj": { "en": "This is **my** cup.", "note": "Before a noun → my", "id": "Ini cangkirku." },
      "i|alone": { "en": "This cup is **mine**.", "note": "Alone → mine", "id": "Cangkir ini punyaku." },
      "he|subj": { "en": "**He** likes tea.", "note": "Subject, a man → he", "id": "Dia (Bayu) suka teh." },
      "he|obj": { "en": "Rina knows **him**.", "note": "After the verb → him", "id": "Rina kenal dia (Bayu)." },
      "he|adj": { "en": "This is **his** cup.", "note": "Before a noun → his", "id": "Ini cangkir Bayu." },
      "he|alone": { "en": "This cup is **his**.", "note": "Alone → his (same word)", "id": "Cangkir ini punya Bayu." },
      "she|subj": { "en": "**She** likes tea.", "note": "Subject, a woman → she", "id": "Dia (Rina) suka teh." },
      "she|obj": { "en": "Bayu knows **her**.", "note": "After the verb → her", "id": "Bayu kenal dia (Rina)." },
      "she|adj": { "en": "This is **her** cup.", "note": "Before a noun → her", "id": "Ini cangkir Rina." },
      "she|alone": { "en": "This cup is **hers**.", "note": "Alone → hers", "id": "Cangkir ini punya Rina." },
      "they|subj": { "en": "**They** like tea.", "note": "Subject, more than one → they", "id": "Mereka suka teh." },
      "they|obj": { "en": "Rina knows **them**.", "note": "After the verb → them", "id": "Rina kenal mereka." },
      "they|adj": { "en": "This is **their** cup.", "note": "Before a noun → their", "id": "Ini cangkir mereka." },
      "they|alone": { "en": "This cup is **theirs**.", "note": "Alone → theirs", "id": "Cangkir ini punya mereka." }
    }
  },
  "mistakes": [
    { "wrong": "My sister is a nurse. He works at night.", "right": "My sister is a nurse. **She** works at night.", "why": "A woman or girl → **she**. A man or boy → **he**.", "why_id": "Bahasa Indonesia cuma punya *dia*. Bahasa Inggris membedakan: perempuan → **she**, laki-laki → **he**." },
    { "wrong": "She likes I.", "right": "She likes **me**.", "why": "After the verb, use the object form: **me**.", "why_id": "Setelah kata kerja pakai bentuk objek: **me**, bukan I." },
    { "wrong": "Me and Dani are friends.", "right": "Dani and **I** are friends.", "why": "Before the verb, use **I**. It's polite to put the other person first.", "why_id": "Sebagai subjek pakai **I**. Lebih sopan menyebut orang lain dulu: *Dani and I*." },
    { "wrong": "This is mine bag.", "right": "This is **my** bag. / This bag is **mine**.", "why": "Before a noun use **my**. Use **mine** only alone.", "why_id": "Kalau ada kata benda, pakai **my**. *Mine* hanya berdiri sendiri." },
    { "wrong": "Rina and his brother", "right": "Rina and **her** brother", "why": "The word follows the owner. Rina is a woman → **her**.", "why_id": "Ikut pemiliknya, bukan bendanya. Rina perempuan → **her**." }
  ],
  "vocab": [
    { "word": "friend", "meaning": "teman", "example": "He's my best friend." },
    { "word": "belong to", "meaning": "milik", "example": "This bag belongs to me." },
    { "word": "know", "meaning": "kenal, tahu", "example": "Do you know her?" },
    { "word": "help", "meaning": "membantu", "example": "Can you help us?" },
    { "word": "call", "meaning": "menelepon, memanggil", "example": "Call me tonight." },
    { "word": "neighbour", "meaning": "tetangga", "example": "Their neighbour is very nice." },
    { "word": "husband / wife", "meaning": "suami / istri", "example": "Her husband is a chef." },
    { "word": "pet", "meaning": "hewan peliharaan", "example": "Our pet is a rabbit." }
  ],
  "listening": [
    { "task": "type", "say": "Please call me tonight." },
    { "task": "type", "say": "This phone is mine." },
    { "task": "mcq", "say": "Maya is with her brother.", "q": "Who is Maya with?", "options": ["his brother", "her brother", "their brother"], "answer": 1, "explain": "Maya is a woman → **her** brother." },
    { "task": "mcq", "say": "That isn't my coffee. It's hers.", "q": "Whose coffee is it?", "options": ["the speaker's", "a woman's", "a man's"], "answer": 1, "explain": "*hers* = belonging to a woman." },
    { "task": "mcq", "say": "We love them.", "q": "What do you hear?", "options": ["We love them.", "We love him.", "They love us."], "answer": 0 }
  ],
  "practice": [
    { "type": "mcq", "q": "Dani is my cousin. ___ lives in Bogor.", "options": ["He", "She", "Him", "His"], "answer": 0, "explain": "Dani (a man) before the verb → **He**.", "explain_id": "Dani laki-laki, sebagai subjek → **He**." },
    { "type": "mcq", "q": "I know Maya. I see ___ every day.", "options": ["she", "her", "hers", "he"], "answer": 1, "explain": "After the verb *see* → **her**.", "explain_id": "Setelah kata kerja → bentuk objek **her**." },
    { "type": "mcq", "q": "Are these ___ keys?", "options": ["you", "yours", "your", "you're"], "answer": 2, "explain": "Before a noun (*keys*) → **your**.", "explain_id": "Di depan kata benda → **your**." },
    { "type": "gap", "q": "Bayu and I are hungry. Please give ___ some food. (we)", "answer": ["us"], "explain": "After the verb → **us**.", "explain_id": "Setelah kata kerja, *we* jadi **us**." },
    { "type": "gap", "q": "Where are my glasses? I can't find ___. (they)", "answer": ["them"], "explain": "After *find* → **them**.", "explain_id": "Setelah kata kerja, *they* jadi **them**." },
    { "type": "gap", "q": "Rina is talking to ___ mother. (she)", "answer": ["her"], "explain": "Before a noun, owner Rina → **her**.", "explain_id": "Pemiliknya Rina (perempuan) → **her** mother." },
    { "type": "gap", "q": "This is not your umbrella. It's ___. (I)", "answer": ["mine"], "explain": "Alone at the end → **mine**.", "explain_id": "Berdiri sendiri → **mine**." },
    { "type": "gap", "q": "The dog is wagging ___ tail. (it)", "answer": ["its"], "explain": "Belonging to it → **its** (no apostrophe).", "explain_id": "Milik benda/hewan → **its**, tanpa apostrof." },
    { "type": "order", "words": ["is", "her", "this", "laptop"], "answer": ["This is her laptop.", "Is this her laptop?"], "explain": "**her** + noun.", "explain_id": "her + kata benda." },
    { "type": "order", "words": ["them", "with", "come", "please"], "answer": ["Please come with them.", "Come with them, please.", "Come with them please."], "explain": "After *with* → **them**.", "explain_id": "Setelah *with* pakai bentuk objek." },
    { "type": "fix", "q": "Him is my brother.", "answer": ["He is my brother.", "He's my brother."], "explain": "Before the verb → **He**.", "explain_id": "Sebagai subjek pakai **He**, bukan him." },
    { "type": "fix", "q": "Is this bag your?", "answer": ["Is this bag yours?", "Is this your bag?"], "explain": "Alone at the end → **yours**. Or: *your bag*.", "explain_id": "Di akhir, tanpa kata benda → **yours**." },
    { "type": "mcq", "q": "Which sentence is correct?", "options": ["Our house is bigger than their.", "Our house is bigger than theirs.", "Ours house is bigger than theirs.", "Us house is bigger than theirs."], "answer": 1, "explain": "*Our* + noun; *theirs* alone.", "explain_id": "*Our* + house; *theirs* berdiri sendiri." }
  ],
  "test": [
    { "type": "mcq", "q": "My grandmother is 80. ___ is very healthy.", "options": ["He", "She", "Her", "It"], "answer": 1, "explain": "A woman, before the verb → **She**." },
    { "type": "mcq", "q": "Can you help ___?", "options": ["we", "our", "us", "ours"], "answer": 2, "explain": "After the verb → **us**." },
    { "type": "mcq", "q": "Is this pen ___? — No, it's Dani's.", "options": ["your", "yours", "you", "you're"], "answer": 1, "explain": "Alone at the end → **yours**." },
    { "type": "gap", "q": "Bayu washes ___ car every Sunday. (he)", "answer": ["his"], "explain": "Before a noun, owner Bayu → **his**." },
    { "type": "gap", "q": "Those books aren't mine. They're ___. (she)", "answer": ["hers"], "explain": "Alone → **hers**." },
    { "type": "gap", "q": "I like Rina and Maya. I often visit ___. (they)", "answer": ["them"], "explain": "After the verb → **them**." },
    { "type": "order", "words": ["is", "our", "Sari", "teacher", "Ms"], "answer": ["Our teacher is Ms Sari.", "Ms Sari is our teacher."], "explain": "**Our** + noun (teacher), then is." },
    { "type": "fix", "q": "Me and Bayu play futsal.", "answer": ["Bayu and I play futsal."], "explain": "Subject → **I**, and we put the other person first: *Bayu and I*.", "explain_id": "Sebagai subjek pakai **I**, bukan *me*. Sopannya, sebut orang lain dulu: *Bayu and I*." },
    { "type": "fix", "q": "Maya is my friend. I like him.", "answer": ["Maya is my friend. I like her.", "I like her."], "explain": "Maya is a woman → **her**." },
    { "type": "listen", "task": "type", "say": "Their house is next to ours.", "explain": "*Their* + house; *ours* alone." }
  ],
  "summary": {
    "en": [
      "Before the verb: **I, you, he, she, it, we, they**.",
      "After the verb or with / for / to: **me, you, him, her, it, us, them**.",
      "Before a noun: **my, your, his, her, its, our, their** + noun.",
      "Alone: **mine, yours, his, hers, ours, theirs**.",
      "He = man, she = woman, it = thing or animal. *its* (owner) ≠ *it's* (it is)."
    ],
    "id": [
      "*Dia* dalam bahasa Inggris ada dua: **he** (laki-laki) dan **she** (perempuan).",
      "Subjek (depan kata kerja): I, he, she, we, they.",
      "Objek (setelah kata kerja): me, him, her, us, them. *She likes **me***, bukan *She likes I*.",
      "Milik + kata benda: **my** book. Milik tanpa kata benda: It's **mine**.",
      "Pilih his/her berdasarkan **pemilik**, bukan bendanya."
    ]
  }
});
