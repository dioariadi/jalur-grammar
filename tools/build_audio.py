#!/usr/bin/env python3
"""Record every sentence that has a sound button, with the open-source Kokoro voices Emma and George (British).

  node tools/list_speech.js > _work/voice/list.json
  <python with kokoro_onnx> tools/build_audio.py plan                 how each sentence will be read (no audio)
  <python with kokoro_onnx> tools/build_audio.py make [part] [parts]  record what is missing (split over processes)
  <python with kokoro_onnx> tools/build_audio.py retry                forget doubtful recordings; then "make <part> <parts> hard" tries more settings
  <python with kokoro_onnx> tools/build_audio.py prune                delete recordings of sentences that no longer exist

Each recording is checked by a speech recogniser (faster_whisper). If it hears other words, the sentence is
recorded again with a slightly different setting. What never matches is listed in _work/voice/doubt_<part>.jsonl.

Model files: KOKORO_DIR (kokoro-v1.0.onnx, voices-v1.0.bin). Needs ffmpeg."""
import difflib, json, os, pathlib, re, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT, LIST = ROOT / "audio", ROOT / "_work" / "voice" / "list.json"
MODEL = pathlib.Path(os.environ.get("KOKORO_DIR", pathlib.Path.home() / "lemo-opuscar/core/tts"))
# settings to try, in order: (share of a second voice that steadies short sentences, speed, keep the final full stop)
TRIES = {"E": [(0, 0.93, 1), (0, 0.98, 1), (0, 0.93, 0), (0.3, 0.93, 1), (0, 0.88, 1), (0.5, 0.95, 1)],
         "G": [(0, 0.93, 1), (0, 0.98, 1), (0, 0.93, 0), (0, 0.88, 1), (0.3, 0.95, 1)]}
VOICE, SECOND = {"E": "bf_emma", "G": "bm_george"}, {"E": "bf_isabella", "G": "bm_lewis"}

# ---- pronunciation: words the English engine reads wrongly (IPA, as Kokoro expects it)
SAY = {k: v for line in """
bayu bˈaɪjuː|rini ɹˈiːni|budi bˈuːdi|surabaya sˌʊɹəbˈaɪə|medan mədˈɑːn|bandung bˈɑːndʊŋ|bogor bˈəʊɡɔː|ojek ˈəʊdʒɛk|warung wˈɑːɹʊŋ|warungs wˈɑːɹʊŋz
goreng ɡˈɔːɹɛŋ|makassar məkˈɑːsɑː|rendang ɹˈɛndɑːŋ|malang mˈɑːlɑːŋ|depok dˈɛpɒk|bekasi bəkˈɑːsi|yogya dʒˈɒɡdʒə|semarang səmˈɑːɹɑːŋ|lebaran ləbˈɑːɹən
bakso bˈɑːksəʊ|harun hˈɑːɹuːn|martabak mˈɑːtɑːbˌɑːk|gambir ɡˈɑːmbɪə|puncak pˈʊntʃɑːk|ampat ˈɑːmpɑːt|musi mˈuːsi|dewi dˈɛwi|ancol ˈɑːntʃɒl|wati wˈɑːti
padang pˈɑːdɑːŋ|jalan dʒˈɑːlɑːn|garuda ɡəɹˈuːdə|sudirman suːdˈɪəmən|cirebon tʃˈɪɹəbɒn|futsal fˈʊtsæl|cendol tʃˈɛndɒl|trawangan tɹəwˈɑːŋən|tubruk tˈuːbɹʊk
dieng diːˈɛŋ|kampung kˈɑːmpʊŋ|sunda sˈʊndə|banjarmasin bˌɑːndʒəmˈɑːsɪn|gelora ɡəlˈɔːɹə|bung bˈʊŋ|ayam ˈɑːjɑːm|jaya dʒˈaɪə|jayawijaya dʒˌaɪəwɪdʒˈaɪə
wijayas wɪdʒˈaɪəz|merdeka mədˈeɪkə|bunaken buːnˈɑːkən|yusuf jˈuːsʊf|ternate tənˈɑːteɪ|pramoedya pɹəmˈuːdjə|toer tˈʊə|palembang pˈɑːləmbˌɑːŋ|kumis kˈuːmɪs
aceh ˈɑːtʃeɪ|maninjau mənˈɪndʒaʊ|gorengan ɡɔːɹˈɛŋən|kapuas kˈɑːpuːəs|uduk ˈuːdʊk|parangtritis pˌɑːɹɑːŋtɹˈiːtɪs|borobudur bˌɒɹəbʊdˈʊə|gili ɡˈiːli|delapan dəlˈɑːpɑːn
gadjah ɡˈɑːdʒə|rian ɹˈiːən|rinca ɹˈɪntʃə|ngurah ŋˈʊəɹə|setengah sətˈɛŋə|labuan lˌɑːbuːˈɑːn|purwakarta pˌʊəwəkˈɑːtə|martapura mˌɑːtəpˈʊəɹə|merapi məɹˈɑːpi
mochi mˈəʊtʃi|tini tˈiːni|chairil tʃˈaɪɹɪl|maldives mˈɔːldiːvz|dubai duːbˈaɪ|gobi ɡˈəʊbi|monas mˈəʊnɑːs|angklung ˈɑːŋklʊŋ|nasi nˈɑːsi|batik bətˈiːk|sate sˈɑːteɪ
rupiah ɹuːpˈiːə|es ˈɛs|sambal sˈɑːmbəl|jogja dʒˈɒɡdʒə|jepara dʒəpˈɑːɹə|shh ʃˈː|hendra hˈɛndɹə|wulan wˈuːlɑːn|anwar ˈɑːnwɑː|raka ɹˈɑːkə|durian dˈʊəɹiən|durians dˈʊəɹiənz|orangutan ɔːɹˈæŋʊtæn|orangutans ɔːɹˈæŋʊtænz|soggy sˈɒɡi|mall mˈɔːl|malls mˈɔːlz|ana ˈanə|pontianak pˌɒntiˈɑːnak|tari tˈɑːɹi
""".strip().splitlines() for k, v in [e.split(" ", 1) for e in line.split("|")]}
CLOSE_ADJ = re.compile(r"close (friends?|relationship)|(was|were|is|are|so|very|too|quite) close\b")
READ_PAST = {"Rina read a novel while Bayu played games.", "I read a novel last night.", "I read about it in the newspaper.", "I read about it in the Jakarta Post.", "Rina read the whole book in one night.", "I read each of the reports."}

# ---- conversations without quotes or dashes: the reply starts at the given words
REPLY = {a + " " + b: a for a, b in (l.split(" | ") for l in """
Are these your glasses? | Yes, they are.
Can you speak Korean? | No, I can't.
Do you speak Javanese? | A little.
Does your brother have a job? | No, he doesn't.
Have you ever tried kopi tubruk? | No, I've never tried it.
How did the thief get in? | The windows were closed.
How do you go to work? | By train.
How long did you wait? | For about an hour.
How many cousins do you have? | None.
How many emails did you get? | None.
How many people are there in your family? | There are four.
How many tickets are left? | None.
How much money do you have? | None.
How much rice is left? | None.
Is Dani coming to the meeting? | I don't think so.
Is Maya a teacher? | No, she isn't. She's a nurse.
Is the restaurant open on Monday? | I'm afraid not.
Is the shop open? | No, it isn't. It's closed.
Is there a train to Malang tonight? | There might be. I'll check.
Is there an ATM near here? | Yes, there is.
Is this your phone? | No, it's Rina's.
My sister is getting married next month. | Is she? That's great!
Tea or coffee? | Either. I don't mind.
What are you doing? | I'm writing a message.
What did you buy? | Nothing.
What do you do? | I'm a nurse.
What do you want to eat? | I don't mind. Anything.
What do you want? | Anything.
What happened? | Nothing.
Where are you going? | Nowhere.
Where are you going? | To the shop.
Where are you going? | Nowhere. I'm staying home.
Where were you last night? | I was at home.
Where's Bayu? | He's gone to Medan for work.
Where's Dani? | He's having a shower.
Where's Rina? | She's gone to the bank.
Where's Tari? | She's gone to the bank.
Who called? | Nobody.
Who cooked this rendang? | I made it myself!
Who do you live with? | With my grandmother.
Who fixed your phone? | I fixed it myself.
Why are you happy? | Because it's Friday!
Why didn't Rudi answer? | He may have been asleep.
You aren't coming tomorrow, are you? | Yes, I am.
I've never been to Lombok. | Neither have I.
Let's go out somewhere. | Where?
""".strip().splitlines())}
# vocabulary words that never came out clearly on their own: only their example sentence is read
ONLY_IN_SENTENCE = {"offer", "sore", "warn", "chop", "far", "half", "scissors", "each", "own", "bark", "whole", "ought to", "stare at", "orphan", "except if", "steal", "shout at", "rule", "packet", "pierce", "staff", "needn't"}
KEEP = {"that", "who", "to", "of", "someone", "somebody", "something", "with", "a", "the"}
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "x x twenty thirty forty fifty sixty seventy eighty ninety".split()
two = lambda n: ONES[n] if n < 20 else TENS[n // 10] + ("-" + ONES[n % 10] if n % 10 else "")


def numbers(t):
    t = re.sub(r"Rp ?([\d.]+)", lambda m: m.group(1).replace(".", ",") + " rupiah", t)
    def clock(m):
        h, mi = int(m.group(1)), int(m.group(2))
        return two(h) + (" o'clock" if mi == 0 else " oh " + ONES[mi] if mi < 10 else " " + two(mi))
    t = re.sub(r"\b(\d{1,2})[:.](\d{2})\b(?!%)", clock, t)
    def year(m):
        y, s = int(m.group(1)), m.group(2) or ""
        if 2000 <= y < 2010: w = "two thousand" + (" and " + ONES[y - 2000] if y > 2000 else "")
        else: w = two(y // 100) + " " + two(y % 100)
        return re.sub("y$", "ie", w) + "s" if s else w
    t = re.sub(r"(?<![\d,.])\b(1[89]\d\d|20[0-5]\d)(s)?\b(?![\d,])", year, t)
    return t.replace("km", "kilometres") if re.search(r"\d ?km\b", t) else t


def tidy(t):
    t = re.sub(r"[\U0001F000-\U0001FFFF\u2600-\u27BF\uFE0F]", "", t)
    t = re.sub(r"\(([^)]*)\)", lambda m: m.group(1) if m.group(1).lower() in KEEP else "", t)
    t = re.sub(r"\s*\+.*?(?=[.!?]|$)", "", t) if re.search(r"\+ -?ing|\+ comp", t) else t
    t = t.replace("×", " times ").replace("…", ", ").replace(" / ", ", or ").replace(" = ", " means ")
    t = numbers(re.sub(r"[\"“”‘]|(?<!\w)'|'(?!\w)", "", t))
    t = re.sub(r"\s+([.,!?])", r"\1", re.sub(r"\s+", " ", t)).strip()
    t = re.sub(r"[,.]*([.!?])[.,]*$", r"\1", re.sub(r"^[,.\s]+", "", t))
    return re.sub(r",$", ".", re.sub(r",\s*([.,!?])", r"\1", t))


def segments(text, where, key):
    """[(voice, text, pause before in seconds)], or [] when the sentence must not be read aloud."""
    if "✘" in text: return []
    t = text.replace("✔", "").replace("’", "'").strip()
    first, second = ("E", "G") if int(key[-1], 16) % 2 else ("G", "E")
    if "↘" in t: t = re.sub(r"\?(?=['\"]? *↘)", ".", t)  # the voice goes down on a real statement
    t = re.sub(r" +", " ", re.sub(r"[↘↗]", "", t)).strip()
    turns = None
    if re.match(r"A: ", t): turns = re.split(r"\s*\b[AB]: ", t)[1:]
    elif " — " in t: turns = re.split(r"(?:(?<=[.!?]) — )", t)
    elif re.match(r"^(['\"]).*[.!?]\1 \1", t): turns = re.split(r"(?<=[.!?])['\"] ['\"]", t)
    elif t in REPLY: turns = [REPLY[t], t[len(REPLY[t]) + 1:]]
    if where == "vocab" and ". " in t:
        w, ex = re.split(r"\.+ ", t, 1) if not turns else (t.split(". ", 1))
        turns = None
        w = re.sub(r"\([^)]*\)", lambda m: m.group(0) if m.group(0)[1:-1].lower() in KEEP else "", w)
        w = re.sub(r"\+.*", "", w).replace(" / ", ", ").replace("/", ", ").replace("?", "")
        parts = [("E", tidy(w).rstrip(",. ") + ".", 0)]
        rest = segments(ex, "vocab-example", key)
        if parts[0][1].rstrip(".").lower() in ONLY_IN_SENTENCE and rest: return rest
        return parts + [(v, x, 0.45 if i == 0 else p) for i, (v, x, p) in enumerate(rest)]
    if turns and len(turns) > 1: return [((first if i % 2 == 0 else second), tidy(x), 0.35 if i else 0) for i, x in enumerate(turns)]
    v = "G" if where == "listen" and int(key[-1], 16) % 2 == 0 and not re.search(r"\b(husband|pregnant)\b", t, re.I) else "E"
    if re.search(r"\bmy wife\b", t, re.I): v = "G"
    t = re.sub(r"^Compare: ", "", t)
    split = re.split(r"\s*→\s*|(?<=[.!?]) / (?=[A-Z…])", t)
    return [(v, tidy(x), 0.5 if i else 0) for i, x in enumerate(split) if tidy(x)]


def ipa(tok, text):
    """Phonemes for one turn. Fixed words are swapped for a stand-in, so the rest keeps its sentence rhythm."""
    fixes = []
    def stand(word, sound):
        # The stand-in starts and ends like the real word. That decides "a/an", "the", and the linking r ("Bogor-r-is", but never "Rina-r-is").
        fixes.append(sound); vowels = "aɑeɛiɪouʊʌɒəɔæɜː"; start = sound.lstrip("ˈˌ")[0] in vowels
        end = "r" if word.lower().endswith("r") else "v" if sound[-1] in vowels else "c"
        return {"c": ("zigzag", "eggnog"), "v": ("zulu", "igloo"), "r": ("zebra", "aroma")}[end][start]
    has_read = lambda t, i: text in READ_PAST or re.search(r"\b(have|has|had|having|'ve|'s|haven't|hasn't)\b[\w' ]{0,18}$", t[:i].replace("'ve", " have"), re.I) is not None and not re.search(r"\b(to|can|can't|could|must)\s*$", t[:i])
    def swap(m):
        w, i = m.group(0), m.start(); l = w.lower(); base = re.sub(r"'s$|'d$", "", l); tail = text[m.end():]
        if l == "used" and re.match(r" to\b", tail): return stand(w, "jˈuːst")
        if l == "use" and re.match(r" to (?!help)\w+", tail) and re.search(r"\b(did|didn't|people)\b", text, re.I): return stand(w, "jˈuːs")
        if l == "use": return stand(w, "jˈuːs" if re.search(r"\b(no|any)\s$", text[:i]) else "jˈuːz")
        if l == "live": return stand(w, "lˈɪv")
        if l == "lives": return stand(w, "lˈɪvz")
        if l == "close": return stand(w, "klˈəʊs" if CLOSE_ADJ.search(text) else "klˈəʊz")
        if l == "read": return stand(w, "ɹˈɛd" if has_read(text, i) else "ɹˈiːd")
        if base in SAY: return stand(w, SAY[base] + ("z" if l.endswith("'s") else "d" if l.endswith("'d") else ""))
        if len(l) > 2 and l.endswith("a") and "'" not in l: return stand(w, tok.phonemize(w, "en-gb").strip())
        return w
    out = tok.phonemize(re.sub(r"[A-Za-z]+(?:'[a-z]+)?", swap, text), "en-gb")
    marks = re.compile("[ˈˌ]?" + "|[ˈˌ]?".join("[ˈˌ]?".join(w) for w in ("zɪɡzaɡ", "ɛɡnɒɡ", "zuːluː", "ɪɡluː", "zɛbɹə", "ziːbɹə", "ɐɹəʊmə")))
    assert len(marks.findall(out)) == len(fixes), (text, out, fixes)
    it = iter(fixes); return marks.sub(lambda m: next(it), out)


# ---- did the recogniser hear the same words? Names, numbers, spelling and short forms are not counted as differences.
SAME = [("there|theyre|they are|they're", "their"), ("no", "know"), ("here", "hear"), ("your|you're|youre", "you are"), ("it's|its", "it is"), ("buy|bye", "by"), ("knew", "new"), ("whose|who's", "who is"),
        ("mom", "mum"), ("okay", "ok"), ("write", "right"), ("read", "red"), ("weather", "whether"), ("won", "one"), ("our", "are"), ("wear", "where"), ("meet", "meat"), ("too|two|2", "to"), ("for", "four"), ("ate", "eight"),
        ("lets|let's", "let us"), ("can't|cant|cannot", "can not"), ("won't", "will not"), ("gonna", "going to"), ("wanna", "want to"), ("mr", "mister"), ("tv", "t v"), ("been", "bin"), ("we're", "we are"), ("i'm", "i am"), ("allowed", "aloud"), ("seen", "scene")]
NUMW = set(ONES + TENS[2:] + ["first", "second", "third", "ninth", "fiftieth", "eighties", "nineties", "hundred", "thousand", "oh", "o'clock", "oclock", "am", "pm"]) - {"one"}
NAMES = set("ana ayu bayu bu budi dani dian lina maya pak rina rini sari tari tono sinta wati bali malacca durian seblak warung gambir strait sri".split())
WORDS = None


def plain_words(t):
    t = t.lower().replace("’", "'").replace("é", "e").replace("licence", "license").replace("practise", "practice").replace("chillies", "chilies").replace("per cent", "%").replace("%", " percent ").replace("used to", "use to").replace("learnt", "learned").replace("cosy", "cozy").replace("neighbour's", "neighbours").replace("neighbor's", "neighbors").replace("doctor's", "doctors").replace("queue", "q").replace("tailor", "taylor").replace("steal", "steel").replace("warn", "worn").replace("thousand and", "thousand")
    t = re.sub(r"(\d) ?km\b", r"\1 kilometers", re.sub(r"(\d) ?([ap])\.?m\b\.?", r"\1 \2m", t)); t = re.sub(r"[-–—/]", " ", t); t = re.sub(r"[^a-z0-9' ]", " ", re.sub(r"(?<=\d)[:.,](?=\d)", "", t)); t = " " + re.sub(r"\s+", " ", t) + " "
    for a, b in SAME: t = re.sub(rf"(?<= )({a})(?= )", b, t)
    t = re.sub(r"n't(?= )", " not", t); t = re.sub(r"'(s|d|ll|ve|re|m)(?= )", "", t.replace("'re ", " are ").replace("'ll ", " will ").replace("'ve ", " have "))
    t = re.sub(r"(?<= )(is|has|had|would)(?= )", "", t)  # 's and 'd are often written out
    t = re.sub(r"our(?=s? |ed |ite)", "or", t); t = re.sub(r"is(e|es|ed|ing|ation)(?= )", r"iz\1", t); t = re.sub(r"tre(s?)(?= )", r"ter\1", t); return re.sub(r"ll(ed|ing)(?= )", r"l\1", t).split()


def matcher(text):
    """A pattern for the expected words, without spaces, with room for names and numbers."""
    global WORDS
    if WORDS is None: WORDS = {w.strip() for w in open("/usr/share/dict/words") if w[0].islower()}
    names = {re.sub(r"'s$|'d$|'ll$", "", w).lower() for w in re.findall(r"[A-Z][a-z]+(?:'[a-z]+)?", text)}
    names = {w for w in names if w in SAY or w not in WORDS or w in NAMES or w in {"rose", "mark"}} | {w for w in re.findall(r"[a-z]+", text.lower()) if w in SAY}
    out = []
    for w in plain_words(text): out.append(r"[a-z]{1,16}" if w in names else r"[a-z0-9']{1,30}" if w in NUMW or re.search(r"\d", w) else re.escape(w))
    return re.compile("".join(out))


def retry():
    """Forget the recordings that are still doubtful under the current rules, and those whose pronunciation was corrected later."""
    fixed = re.compile(r"\b(malls?|Ana|Pontianak)\b"); rows = json.loads(LIST.read_text()); keys = set()
    for f in LIST.parent.glob("doubt_*.jsonl"):
        for d in map(json.loads, f.read_text().splitlines()):
            if not matcher(d["said"]).fullmatch("".join(plain_words(d["heard"]))): keys.add(d["key"])
        f.unlink()
    keys |= {r["key"] for r in rows if fixed.search(r["text"])}
    LIST.with_name("retry.json").write_text(json.dumps([r for r in rows if r["key"] in keys], ensure_ascii=False))
    for k in keys: (OUT / k[:2] / (k + ".mp3")).unlink(missing_ok=True)
    print("to record again:", len(keys))


def main():
    cmd = sys.argv[1]; rows = json.loads(LIST.read_text())
    if cmd == "retry": return retry()
    if len(sys.argv) > 4: rows = json.loads(LIST.with_name("retry.json").read_text())  # make <part> <parts> hard: more settings
    if cmd == "prune":
        want = {r["key"] for r in rows if segments(r["text"], r["where"], r["key"])}
        gone = [p for p in OUT.glob("*/*.mp3") if p.stem not in want]
        print("recordings without a sentence:", len(gone)); [p.unlink() for p in gone]; return
    from kokoro_onnx.tokenizer import Tokenizer
    tok = Tokenizer()
    if cmd == "plan":
        for r in rows: print(json.dumps({**r, "read": [(v, t, ipa(tok, t)) for v, t, _ in segments(r["text"], r["where"], r["key"])]}, ensure_ascii=False))
        return
    import numpy as np, onnxruntime as ort
    from kokoro_onnx import Kokoro
    part, parts = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (0, 1)
    opt = ort.SessionOptions(); opt.intra_op_num_threads = max(1, (os.cpu_count() or 4) // parts)
    k = Kokoro.from_session(ort.InferenceSession(str(MODEL / "kokoro-v1.0.onnx"), opt, providers=["CPUExecutionProvider"]), str(MODEL / "voices-v1.0.bin"))
    from faster_whisper import WhisperModel
    from scipy.signal import resample_poly
    quick = WhisperModel("base.en", device="cpu", compute_type="int8", cpu_threads=2, local_files_only=True)
    sure = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=2, local_files_only=True)
    sr = 24000; style = {v: k.get_voice_style(v) for v in list(VOICE.values()) + list(SECOND.values())}
    doubt = open(LIST.parent / f"doubt_{part}.jsonl", "a")

    def level(a): return np.clip(a * (0.09 / max(1e-4, float(np.sqrt(np.mean(a[np.abs(a) > 0.01] ** 2))))), -0.97, 0.97).astype(np.float32)

    def hear(model, a):
        w = resample_poly(np.concatenate([np.zeros(4800, np.float32), a, np.zeros(9600, np.float32)]), 2, 3).astype(np.float32)
        return " ".join(x.text.strip() for x in model.transcribe(w, language="en", beam_size=1, condition_on_previous_text=False, without_timestamps=True)[0])

    def record(v, text):
        sound, want, best = ipa(tok, text), matcher(text), None
        flat = "".join(plain_words(text))
        more = [(0, 1.04, 1), (0.5, 0.88, 1), (0.7, 0.93, 1), (0.2, 0.9, 1), (0, 0.84, 1), (0.4, 1.0, 0)] if len(sys.argv) > 4 else []
        for share, speed, stop in TRIES[v] + more + ([(0, 0.93, "G"), (0, 0.98, "G")] if more and v == "E" else []):  # last resort: George reads it
            if not stop and not text.endswith("."): continue
            p = sound if stop else sound.rstrip(". ")
            if stop == "G": share, speaker = 0, "G"
            else: speaker = v
            st = style[VOICE[speaker]] * (1 - share) + style[SECOND[v]] * share if share else style[VOICE[speaker]]
            a = level(k.create(p, voice=st, speed=speed, lang="en-gb", is_phonemes=True)[0]); heard = ""
            for model in (quick, sure):
                heard = hear(model, a); got = "".join(plain_words(heard))
                if want.fullmatch(got): return a, None
            score = difflib.SequenceMatcher(None, flat, got).ratio()
            if best is None or score > best[0]: best = (score, a, heard)
        return best[1], best[2]

    todo = [r for i, r in enumerate(rows) if i % parts == part]
    for n, r in enumerate(todo):
        f = OUT / r["key"][:2] / (r["key"] + ".mp3"); seg = segments(r["text"], r["where"], r["key"])
        if f.exists() or not seg: continue
        chunks = [np.zeros(1200, dtype=np.float32)]
        for v, t, gap in seg:
            a, wrong = record(v, t)
            if wrong is not None: doubt.write(json.dumps({"key": r["key"], "where": r["where"], "voice": v, "said": t, "heard": wrong}, ensure_ascii=False) + "\n"); doubt.flush()
            chunks += [np.zeros(int(sr * gap), dtype=np.float32), a]
        chunks.append(np.zeros(2400, dtype=np.float32)); f.parent.mkdir(parents=True, exist_ok=True); tmp = f.with_suffix(".tmp")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-", "-c:a", "libmp3lame", "-b:a", "40k", "-f", "mp3", str(tmp)], input=np.concatenate(chunks).tobytes(), check=True)
        tmp.rename(f)
        if n % 100 == 0: print(part, n, "/", len(todo), flush=True)


if __name__ == "__main__":
    main()
