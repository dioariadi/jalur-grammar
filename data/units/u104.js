registerUnit({
  "id": "u104",
  "hook": "Your friend asks about your new kos. You say: *It's **quite** big, but the street is **rather** noisy.* Not *very* big, not *a little* big. These words let you give a level in the middle, and show if you like it or not.",
  "hook_id": "Temanmu bertanya tentang kos barumu. Kamu bilang: *It's quite big, but the street is rather noisy* (lumayan besar, tapi jalannya agak berisik). Kata-kata ini memberi tingkat **di tengah**: bukan *sangat*, bukan *sedikit*. Juga menunjukkan kamu suka atau tidak.",
  "explain": [
    {
      "heading": "quite and pretty = more than a little, less than very",
      "en": "**quite** and **pretty** mean **more than a little, but less than very**. **pretty** is informal and used mostly in speaking. **quite** goes **before a/an**: *quite a good job*. **pretty** goes after a: *a pretty good job*. Only **quite** (not pretty) can be used in three more ways: **quite a/an + noun**, **quite a lot (of)**, and **quite + verb** (like, enjoy).",
      "form": "quite / pretty + adjective · **quite a** + adj + noun · **a pretty** + adj + noun",
      "visual": {
        "type": "table",
        "headers": ["", "quite", "pretty"],
        "rows": [
          ["+ adjective", "She's **quite** famous.", "She's **pretty** famous."],
          ["with a + adj + noun", "**quite a** good job", "**a pretty** good job"],
          ["a + noun (no adjective)", "It was **quite a** surprise.", "✗"],
          ["a lot (of)", "**quite a lot of** guests", "✗"],
          ["+ verb (like / enjoy)", "I **quite like** jazz.", "✗"]
        ],
        "caption": "Same meaning. pretty is informal. Watch where a goes."
      },
      "examples": [
        { "en": "Bayu lives quite near the office, so he walks to work." },
        { "en": "We had a pretty busy day.", "note": "informal" },
        { "en": "There were quite a lot of people at the night market." },
        { "en": "I quite enjoy cooking, but I don't do it every day." }
      ],
      "id": "**quite** dan **pretty** ≈ **lumayan / cukup** (lebih dari sedikit, kurang dari *sangat*). *pretty* lebih santai, untuk percakapan. Posisi *a* berbeda: **quite a** good job, tapi **a pretty** good job. Hanya *quite* yang bisa dipakai di *quite a surprise* (cukup mengejutkan), *quite a lot of* (lumayan banyak), dan *I quite like ...* (aku lumayan suka ...)."
    },
    {
      "heading": "rather: usually for negative ideas",
      "en": "**rather** is similar to quite and pretty. We often use it for **negative** ideas (things we don't like). When we use rather with a **positive** word (good, nice), it means **unusually** or **surprisingly**.",
      "visual": {
        "type": "compare",
        "left": { "title": "rather + negative = a bit bad", "items": ["It's rather cold today.", "He's rather shy.", "The room was rather small."] },
        "right": { "title": "rather + positive = surprisingly good", "items": ["These mangoes are rather good!", "Her English is rather good, actually.", "(better than I expected)"] },
        "caption": "quite is also possible for the negative ideas."
      },
      "examples": [
        { "en": "The bus was rather crowded, so we stood all the way." },
        { "en": "Dani is rather quiet. He doesn't talk much." },
        { "en": "This hotel is rather nice. I didn't expect that.", "note": "= surprisingly nice" }
      ],
      "id": "**rather** ≈ **agak**, dan biasanya untuk hal yang **kurang enak**: *rather cold* (agak dingin), *rather shy* (agak pemalu). Kalau dipakai dengan kata positif (*good, nice*), artinya **ternyata bagus / lebih bagus dari dugaan**: *These mangoes are rather good!*"
    },
    {
      "heading": "fairly: the weakest",
      "en": "**fairly** is **weaker** than quite, pretty and rather. *fairly good* = OK, not very good. It could be better.",
      "visual": {
        "type": "table",
        "headers": ["weaker ←", "", "", "→ stronger"],
        "rows": [
          ["a little / slightly", "**fairly**", "**quite / pretty / rather**", "very"]
        ],
        "caption": "fairly is just above a little."
      },
      "examples": [
        { "en": "My room is fairly big, but I'd like a bigger one." },
        { "en": "We meet fairly often, but not every week." },
        { "en": "The test was fairly easy. I passed, but I made some mistakes." }
      ],
      "id": "**fairly** ≈ **cukup / lumayan (biasa saja)**, paling lemah di antara keempatnya. *fairly big* = cukup besar, tapi masih bisa lebih besar."
    },
    {
      "heading": "quite = completely (with some words)",
      "en": "With some adjectives, **quite** means **completely**: sure, certain, right, wrong, true, safe, clear, obvious, different, impossible, amazing. Also with the verb **agree**: *I quite agree*. **not quite** = not completely.",
      "form": "**quite** + sure / right / true / different / impossible ... = completely · **not quite** = not completely",
      "visual": {
        "type": "compare",
        "left": { "title": "quite = less than very", "items": ["The story is quite interesting.", "The room is quite big."] },
        "right": { "title": "quite = completely", "items": ["The story is quite true.", "You're quite right.", "That's quite impossible."] },
        "caption": "The adjective decides the meaning."
      },
      "examples": [
        { "en": "'Are you sure?' 'Yes, quite sure.'", "note": "= completely sure" },
        { "en": "Life in Jakarta is quite different from life in my village.", "note": "= completely different" },
        { "en": "I don't quite understand. Can you explain again?", "note": "not quite = not completely" },
        { "en": "'Are you ready?' 'Not quite. Two more minutes.'" }
      ],
      "id": "Dengan kata seperti *sure, right, true, different, impossible*, **quite** berarti **benar-benar / sepenuhnya**: *You're quite right* = kamu benar sekali. *I quite agree* = aku sepenuhnya setuju. **not quite** = belum sepenuhnya: *I don't quite understand* = aku belum begitu paham."
    }
  ],
  "when": {
    "uses": [
      { "en": "You want a **middle level**, not very and not a little.", "example": "The film was quite funny.", "id": "Memberi tingkat **tengah**: lumayan." },
      { "en": "You talk **casually** with friends.", "example": "The concert was pretty good.", "id": "Percakapan santai: pakai **pretty**." },
      { "en": "You **criticise** gently, or say something is **surprisingly** good.", "example": "The room was rather dirty. / Your cake is rather good!", "id": "Mengkritik dengan halus (*rather* = agak), atau memuji karena **di luar dugaan**." },
      { "en": "You mean **only OK**, it could be better.", "example": "My Spanish is fairly good.", "id": "Maksudnya **biasa saja / cukup**, masih bisa lebih baik." },
      { "en": "You mean **completely** (with sure, right, true, different ...).", "example": "I'm quite sure I locked the door.", "id": "Maksudnya **sepenuhnya** (dengan *sure, right, true, different*)." }
    ],
    "signals": ["quite a / an", "a pretty", "quite a lot of", "I quite like", "rather + negative word", "fairly", "quite sure / right / true", "not quite"],
    "pairs": [
      { "a": "She has quite a good job.", "b": "She has a pretty good job.", "diff": "Same meaning. **quite a** + adjective + noun / **a pretty** + adjective + noun.", "diff_id": "Artinya sama. Posisi *a* yang berbeda." },
      { "a": "The answer is quite good.", "b": "The answer is quite right.", "diff": "Left: quite = **less than very**. Right: quite = **completely**.", "diff_id": "Kiri: lumayan bagus. Kanan: benar sepenuhnya." },
      { "a": "The house is fairly old.", "b": "The house is rather old.", "diff": "**fairly** is weaker. **rather** is stronger and often sounds negative.", "diff_id": "*fairly* lebih lemah. *rather* lebih kuat dan sering bernada negatif." }
    ]
  },
  "sim": {
    "title": "Simulation: describe the new café",
    "intro": "Choose what you want to say. Watch which word fits.",
    "controls": [
      { "name": "meaning", "label": "What do you mean?", "options": [ { "value": "middle", "label": "More than a little, less than very" }, { "value": "casual", "label": "Same, but casual (with friends)" }, { "value": "negative", "label": "A bit bad" }, { "value": "surprise", "label": "Surprisingly good" }, { "value": "ok", "label": "Only OK, could be better" }, { "value": "complete", "label": "Completely" } ] }
    ],
    "results": {
      "middle": { "en": "The café is **quite** cosy.", "note": "quite = less than very", "id": "Kafenya lumayan nyaman." },
      "casual": { "en": "The café is **pretty** cosy.", "note": "pretty = informal quite", "id": "Kafenya lumayan nyaman (santai)." },
      "negative": { "en": "The café is **rather** noisy.", "note": "rather + negative idea", "id": "Kafenya agak berisik." },
      "surprise": { "en": "The coffee is **rather** good, actually!", "note": "rather + positive = surprisingly", "id": "Kopinya ternyata enak juga!" },
      "ok": { "en": "The prices are **fairly** cheap.", "note": "fairly = weakest", "id": "Harganya cukup murah (biasa saja)." },
      "complete": { "en": "I'm **quite** sure we'll come back.", "note": "quite + sure = completely", "id": "Aku yakin sekali kita akan kembali." }
    }
  },
  "mistakes": [
    { "wrong": "We stayed in a quite old house.", "right": "We stayed in **quite an** old house.", "why": "**quite** goes **before** a/an.", "why_id": "*quite* ditaruh **di depan** *a/an*: *quite an old house*." },
    { "wrong": "It was pretty a surprise.", "right": "It was **quite a** surprise.", "why": "Only **quite** can go before a + noun.", "why_id": "Hanya *quite* yang bisa di depan *a* + kata benda." },
    { "wrong": "I am quite agree with you.", "right": "I **quite agree** with you.", "why": "*agree* is a verb. Don't add *am*.", "why_id": "*agree* sudah kata kerja. Jangan tambah *am* (seperti *saya setuju*, bukan *saya adalah setuju*)." },
    { "wrong": "Dear Sir, the report is pretty good.", "right": "Dear Sir, the report is **quite** good.", "why": "**pretty** is informal. In formal writing use **quite** or **fairly**.", "why_id": "*pretty* itu santai. Untuk tulisan formal pakai *quite* atau *fairly*." }
  ],
  "vocab": [
    { "word": "quite", "meaning": "lumayan; (dengan sure/right) sepenuhnya", "example": "It's quite hot today." },
    { "word": "pretty", "meaning": "lumayan (santai)", "example": "The film was pretty good." },
    { "word": "rather", "meaning": "agak (sering negatif)", "example": "It's rather expensive." },
    { "word": "fairly", "meaning": "cukup (biasa saja)", "example": "The test was fairly easy." },
    { "word": "famous", "meaning": "terkenal", "example": "She's quite famous in Indonesia." },
    { "word": "noisy", "meaning": "berisik", "example": "The street is rather noisy at night." },
    { "word": "shy", "meaning": "pemalu", "example": "He's rather shy with new people." },
    { "word": "certain", "meaning": "pasti, yakin", "example": "I'm quite certain she said Monday." },
    { "word": "impossible", "meaning": "mustahil", "example": "Finishing today is quite impossible." }
  ],
  "listening": [
    { "task": "type", "say": "The food was pretty good." },
    { "task": "type", "say": "It was quite a surprise." },
    { "task": "mcq", "say": "My room is fairly small, but it's OK.", "q": "How does the speaker feel about the room?", "options": ["It's terrible.", "It's small but acceptable.", "It's perfect."], "answer": 1, "explain": "*fairly small, but it's OK* = acceptable." },
    { "task": "mcq", "say": "You're quite right.", "q": "What does the speaker mean?", "options": ["You are a little right.", "You are completely right.", "You are wrong."], "answer": 1, "explain": "*quite right* = completely right." },
    { "task": "mcq", "say": "We live in quite an old house.", "q": "What do you hear?", "options": ["a quite old house", "quite an old house", "quite old houses"], "answer": 1 }
  ],
  "practice": [
    { "type": "mcq", "q": "We stayed in ___ old hotel near the beach.", "options": ["quite an", "a quite", "pretty an", "a quite an"], "answer": 0, "explain": "**quite** goes before **an**.", "explain_id": "*quite* di depan *an*." },
    { "type": "mcq", "q": "In which sentence does *quite* mean **completely**?", "options": ["The film was quite good.", "You're quite right.", "It's quite cold today."], "answer": 1, "explain": "With **right**, quite = completely.", "explain_id": "Dengan *right*, quite = sepenuhnya." },
    { "type": "gap", "q": "It was ___ a surprise to see them at the airport. (quite / pretty)", "answer": ["quite"], "explain": "Only **quite** can go before a + noun.", "explain_id": "Hanya *quite* sebelum *a* + kata benda." },
    { "type": "gap", "q": "There were ___ a lot of people at the concert. (quite / pretty)", "answer": ["quite"], "explain": "**quite a lot of** (not pretty).", "explain_id": "*quite a lot of*, bukan *pretty a lot*." },
    { "type": "gap", "q": "I ___ like durian, but it isn't my favourite fruit. (quite / pretty)", "answer": ["quite"], "explain": "**quite** + like / enjoy.", "explain_id": "*quite* + kata kerja *like*." },
    { "type": "mcq", "q": "*These rambutans are rather good! Where did you buy them?* What does *rather good* mean here?", "options": ["a bit bad", "surprisingly good", "only OK"], "answer": 1, "explain": "rather + positive word = **surprisingly** good.", "explain_id": "*rather* + kata positif = ternyata enak." },
    { "type": "mcq", "q": "*My flat is fairly big, but I'd like a bigger one.* How big is the flat?", "options": ["very big", "OK, but it could be bigger", "too big"], "answer": 1, "explain": "**fairly** is weak: OK, not very.", "explain_id": "*fairly* = cukup, masih bisa lebih." },
    { "type": "mcq", "q": "Which word do we **often** use for negative ideas, like *___ boring*?", "options": ["rather", "fairly", "quite a"], "answer": 0, "explain": "**rather** is typical for things we don't like.", "explain_id": "*rather* biasa untuk hal yang kurang enak." },
    { "type": "gap", "q": "'Are you ready?' 'Not ___. Give me two minutes.'", "answer": ["quite"], "explain": "**not quite** = not completely.", "explain_id": "*not quite* = belum sepenuhnya." },
    { "type": "order", "words": ["it", "was", "quite", "an", "easy", "test"], "answer": ["It was quite an easy test.", "Was it quite an easy test?"], "explain": "**quite an** + adjective + noun.", "explain_id": "*quite an* + kata sifat + kata benda." },
    { "type": "order", "words": ["I", "don't", "quite", "agree", "with", "you"], "answer": ["I don't quite agree with you."], "explain": "**not quite** + verb = not completely.", "explain_id": "*don't quite agree* = tidak sepenuhnya setuju." },
    { "type": "fix", "q": "She has a quite good job.", "answer": ["She has quite a good job.", "She has a pretty good job.", "She has a fairly good job.", "She has a rather good job."], "explain": "**quite a** good job, or **a pretty** good job.", "explain_id": "*quite a good job* atau *a pretty good job*." },
    { "type": "fix", "q": "It was pretty a shock.", "answer": ["It was quite a shock.", "It was rather a shock."], "explain": "Before a + noun, only **quite**.", "explain_id": "Sebelum *a* + kata benda, hanya *quite*." }
  ],
  "test": [
    { "type": "mcq", "q": "Ana lives ___ near me, so we meet often.", "options": ["pretty", "a pretty", "rather a"], "answer": 0, "explain": "**pretty** + adjective/adverb (no a here).", "explain_id": "*pretty near* = lumayan dekat." },
    { "type": "mcq", "q": "Which word is **informal** and used mainly in speaking?", "options": ["quite", "pretty", "fairly"], "answer": 1, "explain": "**pretty** is informal.", "explain_id": "*pretty* itu santai." },
    { "type": "gap", "q": "Everything he said was ___ true. I checked it. (= completely)", "answer": ["quite"], "explain": "**quite true** = completely true.", "explain_id": "*quite true* = benar sepenuhnya." },
    { "type": "gap", "q": "It's ___ a long way to the station. Take a taxi. (quite / pretty)", "answer": ["quite"], "explain": "**quite a** + adjective + noun.", "explain_id": "*quite a long way*." },
    { "type": "mcq", "q": "*The story is quite interesting.* / *The story is quite true.* Which explanation is right?", "options": ["Both mean 'completely'.", "First = less than very; second = completely.", "First = completely; second = less than very."], "answer": 1, "explain": "With **true**, quite = completely.", "explain_id": "Dengan *true*, quite = sepenuhnya." },
    { "type": "order", "words": ["the", "exam", "was", "fairly", "easy"], "answer": ["The exam was fairly easy.", "Was the exam fairly easy?"], "explain": "**fairly** + adjective.", "explain_id": "*fairly* + kata sifat." },
    { "type": "fix", "q": "We stayed in a quite nice hotel.", "answer": ["We stayed in quite a nice hotel.", "We stayed in a pretty nice hotel.", "We stayed in a fairly nice hotel.", "We stayed in a rather nice hotel."], "explain": "**quite a** nice hotel.", "explain_id": "*quite a nice hotel*." },
    { "type": "fix", "q": "I am quite agree with you.", "answer": ["I quite agree with you."], "explain": "*agree* is a verb. No *am*.", "explain_id": "Tanpa *am*." },
    { "type": "listen", "task": "type", "say": "The street is rather noisy at night.", "explain": "*rather* + negative idea." },
    { "type": "listen", "task": "mcq", "say": "There were quite a lot of guests at the wedding.", "q": "How many guests were there?", "options": ["Very few", "A fairly large number", "Nobody"], "answer": 1, "explain": "*quite a lot of* = a fairly large number." }
  ],
  "summary": {
    "en": [
      "**quite / pretty** = more than a little, less than very. pretty is informal.",
      "**quite a** good job / **a pretty** good job. Only quite: quite a surprise, quite a lot of, I quite like.",
      "**rather**: often for negative ideas; with positive words = surprisingly.",
      "**fairly** is the weakest: OK, could be better.",
      "**quite** + sure / right / true / different = completely. **not quite** = not completely."
    ],
    "id": [
      "*quite / pretty* ≈ lumayan. *pretty* untuk percakapan santai.",
      "**quite a** + kata benda, tapi **a pretty** + kata benda.",
      "*rather* ≈ agak (sering negatif). *rather good* = ternyata bagus.",
      "*fairly* ≈ cukup, biasa saja.",
      "*quite sure / right / true* = sepenuhnya. *not quite* = belum sepenuhnya."
    ]
  }
});
