registerUnit({
  "id": "u107",
  "hook": "Three friends compare their heights. Dani is 175 cm, Bayu is 170 cm and Rina is 160 cm. *Bayu is taller than Rina, but he **isn't as tall as** Dani.* You can compare without a winner too: *Tari is 175 cm, so she's **as tall as** Dani.*",
  "hook_id": "Dani 175 cm, Bayu 170 cm, Rina 160 cm. *Bayu isn't as tall as Dani* = Bayu tidak setinggi Dani. *Tari is as tall as Dani* = Tari setinggi Dani. Dalam bahasa Indonesia kita pakai awalan **se-** (setinggi, semahal); bahasa Inggris pakai **as … as**.",
  "explain": [
    {
      "heading": "not as … as = less than",
      "en": "**not as + adjective / adverb + as** means **less**. *Bayu isn't as tall as Dani* = Dani is taller. You can also say **not so … as**. Or use **less … than**.",
      "form": "A **isn't as** + adjective + **as** B · A is **less** + adjective + **than** B",
      "visual": {
        "type": "scene",
        "items": [
          { "emoji": "🧍‍♂️", "en": "Dani: 175 cm", "id": "Dani: 175 cm" },
          { "emoji": "🧍", "en": "Bayu: 170 cm → taller than Rina, but not as tall as Dani", "id": "Bayu: lebih tinggi dari Rina, tapi tidak setinggi Dani" },
          { "emoji": "🧍‍♀️", "en": "Rina: 160 cm → not as tall as Bayu", "id": "Rina: tidak setinggi Bayu" }
        ],
        "caption": "not as tall as = shorter than"
      },
      "examples": [
        { "en": "The mall wasn't as crowded as usual.", "note": "= it is usually more crowded" },
        { "en": "I don't have as many followers as you.", "note": "as many + plural noun" },
        { "en": "'Was it 100,000?' 'No, not as much as that.'", "note": "as much + uncountable" },
        { "en": "I spent less money than you. (= I didn't spend as much as you)" }
      ],
      "id": "**not as … as** = **tidak se-…**. *Bayu isn't as tall as Dani* = Bayu tidak setinggi Dani (Dani lebih tinggi). Bisa juga **not so … as** atau **less … than** (*kurang … daripada*). Untuk jumlah: *as many* (benda yang bisa dihitung), *as much* (yang tidak bisa dihitung)."
    },
    {
      "heading": "as … as: the same amount, and twice as … as",
      "en": "In positive sentences and questions, **as … as** means **equal**. Common phrases: **as soon as possible**, **as much as you want**, **as fast as I could**. For bigger amounts: **twice as … as**, **three times as … as**.",
      "form": "A is **as** + adjective + **as** B · A is **twice / three times as** + adjective + **as** B",
      "visual": {
        "type": "table",
        "headers": ["", "example", "meaning"],
        "rows": [
          ["equal", "Taking the train is just as quick as driving.", "the same speed"],
          ["phrase", "Please reply as soon as possible.", "secepatnya"],
          ["phrase", "Take as much as you want.", "sebanyak yang kamu mau"],
          ["× 2", "Rice is twice as expensive as it was ten years ago.", "dua kali lipat"],
          ["× 3", "Their garden is three times as big as ours.", "tiga kali lipat"]
        ]
      },
      "examples": [
        { "en": "Sorry I'm late. I came as fast as I could." },
        { "en": "Is Surabaya as hot as Jakarta?" },
        { "en": "This phone is twice as fast as my old one." }
      ],
      "id": "**as … as** = **se-…** / sama …-nya. *as quick as* = secepat. *as soon as possible* = secepatnya. *twice as expensive as* = dua kali lebih mahal (dua kali lipat). Pola: **twice / three times + as … as**."
    },
    {
      "heading": "the same as (not the same like)",
      "en": "To say two things are equal, use **the same as**. With a noun: **the same + noun + as**. Never *the same like*.",
      "form": "A is **the same as** B · A has **the same** + noun + **as** B",
      "examples": [
        { "en": "My birthday is the same as my cousin's." },
        { "en": "Sari is the same age as Maya.", "note": "same + age + as" },
        { "en": "He still looks the same as he did at school." },
        { "en": "I ordered the same drink as you." }
      ],
      "id": "**the same as** = sama dengan. Jangan pakai *like*: *the same like* salah. Dengan kata benda: *the same age as* (seumur dengan), *the same size as* (ukurannya sama dengan)."
    },
    {
      "heading": "than me or than I am?",
      "en": "After **than** and **as**, everyday English uses an **object pronoun**: **me, him, her, us, them**. You can also use a **subject + verb**: *than I am, as he can*. *Than I* alone sounds unnatural.",
      "visual": {
        "type": "table",
        "headers": ["everyday", "also correct (subject + verb)"],
        "rows": [
          ["You're taller than me.", "You're taller than I am."],
          ["She isn't as patient as him.", "She isn't as patient as he is."],
          ["They have more money than us.", "They have more money than we have / we do."],
          ["I can't swim as fast as her.", "I can't swim as fast as she can."]
        ],
        "caption": "Not usually: taller than I."
      },
      "examples": [
        { "en": "My little brother is already taller than me." },
        { "en": "Rina cooks better than I do." },
        { "en": "Nobody works as hard as them." }
      ],
      "id": "Setelah **than** dan **as**, dalam percakapan biasa pakai **me, him, her, us, them**: *taller than me*. Kalau mau lebih formal, pakai subjek + kata kerja: *taller than I am*. *Taller than I* saja jarang dipakai."
    }
  ],
  "when": {
    "uses": [
      { "en": "Say one thing has **less** of a quality than another.", "example": "This hotel isn't as nice as the last one.", "id": "Menyatakan **kurang** / tidak se-… → not as … as / less … than." },
      { "en": "Say two things are **equal**.", "example": "The new bridge is as long as the old one.", "id": "Menyatakan **sama** → as … as / the same as." },
      { "en": "Give a **multiple**: two times, three times.", "example": "The flight takes twice as long in bad weather.", "id": "**Kelipatan** → twice / three times as … as." },
      { "en": "Use fixed phrases for **limits**: as soon as possible, as much as you can.", "example": "Drink as much water as you can.", "id": "Ungkapan batas: secepatnya, sebanyak mungkin." }
    ],
    "signals": ["not as … as", "just as", "twice / three times", "as soon as possible", "the same … as", "less … than"],
    "pairs": [
      { "a": "Bayu isn't as tall as Dani.", "b": "Bayu is taller than Rina.", "diff": "Left: **less** (not as … as). Right: **more** (-er than).", "diff_id": "Kiri: Bayu tidak setinggi Dani. Kanan: Bayu lebih tinggi daripada Rina." },
      { "a": "My bag is the same as yours.", "b": "My bag is like yours.", "diff": "Left: **identical**, equal. Right: **similar** (unit 117). Never *the same like*.", "diff_id": "Kiri: sama persis. Kanan: mirip. Jangan pakai *the same like*." },
      { "a": "You're older than me.", "b": "You're older than I am.", "diff": "Both are correct. Left is everyday; right is a little more formal.", "diff_id": "Dua-duanya benar. Kiri lebih santai, kanan lebih formal." }
    ]
  },
  "sim": {
    "title": "Simulation: Dani, Tari and their savings",
    "intro": "Dani has 4 million. Pick how Tari's savings compare, and the style after as / than.",
    "controls": [
      { "name": "rel", "label": "Tari has…", "options": [ { "value": "equal", "label": "4 million (equal)" }, { "value": "less", "label": "2 million (less)" }, { "value": "more", "label": "5 million (more)" }, { "value": "double", "label": "8 million (× 2)" } ] },
      { "name": "style", "label": "After as / than", "options": [ { "value": "obj", "label": "Everyday (him)" }, { "value": "subj", "label": "Formal (he has)" } ] }
    ],
    "results": {
      "equal|obj": { "en": "Tari has saved **as much as him**.", "note": "Equal → as much as + object pronoun", "id": "Tabungan Tari sama banyaknya dengan Dani." },
      "equal|subj": { "en": "Tari has saved **as much as he has**.", "note": "as … as + subject + verb (more formal)", "id": "Tabungan Tari sama banyaknya dengan Dani." },
      "less|obj": { "en": "Tari **hasn't saved as much as him**. (= She's saved **less than him**.)", "note": "Less → not as … as / less than", "id": "Tabungan Tari tidak sebanyak Dani." },
      "less|subj": { "en": "Tari **hasn't saved as much as he has**.", "note": "not as … as + subject + verb", "id": "Tabungan Tari tidak sebanyak Dani." },
      "more|obj": { "en": "Tari has saved **more than him**.", "note": "More → more than + object pronoun", "id": "Tabungan Tari lebih banyak daripada Dani." },
      "more|subj": { "en": "Tari has saved **more than he has**.", "note": "than + subject + verb", "id": "Tabungan Tari lebih banyak daripada Dani." },
      "double|obj": { "en": "Tari has saved **twice as much as him**.", "note": "× 2 → twice as … as", "id": "Tabungan Tari dua kali lipat tabungan Dani." },
      "double|subj": { "en": "Tari has saved **twice as much as he has**.", "note": "twice as … as + subject + verb", "id": "Tabungan Tari dua kali lipat tabungan Dani." }
    }
  },
  "mistakes": [
    { "wrong": "My phone is the same like yours.", "right": "My phone is the same **as** yours.", "why": "Always **the same as**.", "why_id": "Selalu **the same as**, bukan *the same like*." },
    { "wrong": "I'm the same age like you.", "right": "I'm the same age **as** you.", "why": "**the same + noun + as**.", "why_id": "the same + kata benda + **as**." },
    { "wrong": "This film isn't as good than the book.", "right": "This film isn't as good **as** the book.", "why": "**as … as**, not as … than.", "why_id": "Pasangannya **as … as**, bukan as … than." },
    { "wrong": "He doesn't earn as much money like his wife.", "right": "He doesn't earn as much money **as** his wife.", "why": "The second word is **as**, not like.", "why_id": "Kata keduanya **as**, bukan like." },
    { "wrong": "This room is two times as big than mine.", "right": "This room is **twice as big as** mine.", "why": "Use **twice as … as** (two times as … as is possible, but never *than*).", "why_id": "Pakai **twice as … as**; jangan pakai *than*." }
  ],
  "vocab": [
    { "word": "as soon as possible", "meaning": "secepatnya", "example": "Call me as soon as possible." },
    { "word": "twice", "meaning": "dua kali (lipat)", "example": "It's twice as big as my room." },
    { "word": "three times", "meaning": "tiga kali (lipat)", "example": "It costs three times as much." },
    { "word": "the same as", "meaning": "sama dengan", "example": "Your answer is the same as mine." },
    { "word": "less … than", "meaning": "kurang … daripada", "example": "It's less expensive than I thought." },
    { "word": "crowded", "meaning": "ramai, penuh", "example": "It wasn't as crowded as last week." },
    { "word": "patient", "meaning": "sabar", "example": "She's more patient than me." },
    { "word": "savings", "meaning": "tabungan", "example": "Her savings are twice as big as mine." },
    { "word": "just as", "meaning": "sama saja…-nya", "example": "The bus is just as fast as the train." }
  ],
  "listening": [
    { "task": "type", "say": "Please come as soon as possible." },
    { "task": "type", "say": "She's the same age as me." },
    { "task": "mcq", "say": "The beach wasn't as crowded as last weekend.", "q": "When were there more people?", "options": ["Last weekend", "This time", "The same both times"], "answer": 0, "explain": "*wasn't as crowded as last weekend* = last weekend was more crowded." },
    { "task": "mcq", "say": "Our new office is three times as big as the old one.", "q": "How big is the new office?", "options": ["A third of the old one", "Three times the old one", "The same size"], "answer": 1, "explain": "*three times as big as* = × 3." }
  ],
  "practice": [
    { "type": "mcq", "q": "Rina is 160 cm. Bayu is 170 cm. Rina isn't ___ Bayu.", "options": ["as tall as", "as tall than", "taller as"], "answer": 0, "explain": "Less → **not as tall as**.", "explain_id": "Tidak setinggi → not as tall as." },
    { "type": "mcq", "q": "My salary is ___ yours. We both get 6 million.", "options": ["the same like", "the same as", "same than"], "answer": 1, "explain": "Equal → **the same as**.", "explain_id": "Sama → the same as." },
    { "type": "gap", "q": "Petrol now costs 10,000. Five years ago it cost 5,000. It's ___ as expensive as before.", "answer": ["twice", "two times"], "explain": "× 2 → **twice** as expensive as.", "explain_id": "Dua kali lipat → twice." },
    { "type": "gap", "q": "I ran as fast ___ I could.", "answer": ["as"], "explain": "**as fast as** I could.", "explain_id": "as … as." },
    { "type": "gap", "q": "Dani is the same height ___ his father.", "answer": ["as"], "explain": "**the same + noun + as**.", "explain_id": "the same + kata benda + as." },
    { "type": "mcq", "q": "The village was ___ than I expected.", "options": ["less noisy", "not as noisy", "less noisier"], "answer": 0, "explain": "**less + adjective + than**.", "explain_id": "less + kata sifat + than." },
    { "type": "mcq", "q": "In everyday English: *You're stronger than ___.*", "options": ["me", "I", "my"], "answer": 0, "explain": "After **than** → object pronoun **me** (or *than I am*).", "explain_id": "Setelah than → me (atau than I am)." },
    { "type": "gap", "q": "I don't eat as ___ rice as my brother. (much / many)", "answer": ["much"], "explain": "rice is uncountable → **as much**.", "explain_id": "rice tidak bisa dihitung → much." },
    { "type": "gap", "q": "She doesn't have as ___ friends as her sister. (much / many)", "answer": ["many"], "explain": "friends is plural → **as many**.", "explain_id": "friends jamak → many." },
    { "type": "order", "words": ["isn't", "as", "the", "sequel", "good", "as", "the", "first", "film"], "answer": ["The sequel isn't as good as the first film."], "explain": "**isn't as + adjective + as**.", "explain_id": "isn't as … as." },
    { "type": "order", "words": ["much", "as", "take", "as", "you", "want"], "answer": ["Take as much as you want."], "explain": "Fixed phrase: **as much as you want**.", "explain_id": "Ungkapan: as much as you want." },
    { "type": "fix", "q": "Your shoes are the same like mine.", "answer": ["Your shoes are the same as mine."], "explain": "**the same as**.", "explain_id": "the same as." },
    { "type": "fix", "q": "This test isn't as hard than the last one.", "answer": ["This test isn't as hard as the last one.", "This test is not as hard as the last one."], "explain": "**as … as**.", "explain_id": "as … as, bukan as … than." }
  ],
  "test": [
    { "type": "mcq", "q": "The bus is just ___ the train. Both take two hours.", "options": ["as quick as", "quicker as", "as quick than", "the same quick"], "answer": 0, "explain": "Equal → **as quick as**." },
    { "type": "mcq", "q": "Which sentence means *Maya is older than Ayu*?", "options": ["Ayu isn't as old as Maya.", "Maya isn't as old as Ayu.", "Ayu is as old as Maya.", "Maya is the same age as Ayu."], "answer": 0, "explain": "*Ayu isn't as old as Maya* = Maya is older." },
    { "type": "mcq", "q": "Choose the correct sentence.", "options": ["He's the same age like me.", "He's the same age as me.", "He's same age as me.", "He's the same age than me."], "answer": 1, "explain": "**the same age as**." },
    { "type": "gap", "q": "Please send the report as soon ___ possible.", "answer": ["as"], "explain": "**as soon as possible**." },
    { "type": "gap", "q": "Their house is three times ___ big as ours.", "answer": ["as"], "explain": "**three times as big as**." },
    { "type": "gap", "q": "I spent ___ money than you. I only spent 50,000. (less / fewer)", "answer": ["less"], "explain": "**less** money than." },
    { "type": "order", "words": ["can't", "I", "as", "fast", "swim", "as", "her"], "answer": ["I can't swim as fast as her."], "explain": "**not as + adverb + as** + object pronoun." },
    { "type": "fix", "q": "My English isn't as good like yours.", "answer": ["My English isn't as good as yours.", "My English is not as good as yours."], "explain": "**as good as**." },
    { "type": "listen", "task": "type", "say": "It isn't as cold as yesterday.", "explain": "*isn't as cold as* = less cold." },
    { "type": "listen", "task": "mcq", "say": "My brother earns twice as much as I do.", "q": "Who earns more?", "options": ["The speaker", "The brother", "They earn the same"], "answer": 1, "explain": "*twice as much as I do* = the brother earns × 2." }
  ],
  "summary": {
    "en": [
      "**not as … as** = less: Rina isn't as tall as Bayu. Also **less … than**.",
      "**as … as** = equal: as quick as, as soon as possible, as much as you want.",
      "Multiples: **twice as … as**, **three times as … as**.",
      "**the same as** / **the same + noun + as**. Never *the same like*.",
      "After than / as: **me, him, her** (everyday) or **I am, he is** (formal)."
    ],
    "id": [
      "**not as … as** = tidak se-… (kurang).",
      "**as … as** = se-… (sama): *as tall as* = setinggi.",
      "**twice as … as** = dua kali lipat.",
      "**the same as** = sama dengan; jangan *the same like*.",
      "*taller than me* (santai) = *taller than I am* (formal)."
    ]
  }
});
