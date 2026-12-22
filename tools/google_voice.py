#!/usr/bin/env python3
"""Google Cloud Text-to-Speech for the course. Uses the separate gcloud profile "jalur-grammar", never the work account.

  python3 tools/google_voice.py check     is the login, the project and the API ready? (costs no characters)
  python3 tools/google_voice.py names     try every fixed pronunciation once with both voices
  python3 tools/google_voice.py make      record what is missing in _work/voice/google/ (list: _work/voice/list.json)
  python3 tools/google_voice.py install   move the finished recordings into audio/ (only when none is missing)
  python3 tools/google_voice.py samples   a page with several British voices to choose from (about 3,000 characters)

Every character sent is counted in _work/voice/google_chars.json. The tool stops at 900,000 a month; Google gives 1,000,000 free."""
import base64, concurrent.futures as cf, datetime, json, pathlib, re, subprocess, sys, threading, time

ROOT = pathlib.Path(__file__).resolve().parent.parent
WORK, PROFILE, LIMIT = ROOT / "_work" / "voice", "jalur-grammar", 900_000
COUNT = WORK / "google_chars.json"
API = "https://texttospeech.googleapis.com/v1/"


def gcloud(*a):
    r = subprocess.run(["gcloud", *a, f"--configuration={PROFILE}"], capture_output=True, text=True)
    return r.stdout.strip()


def session():
    account, project = gcloud("config", "get-value", "account"), gcloud("config", "get-value", "project")
    if not account or account == "(unset)": sys.exit("Belum login. Jalankan: gcloud auth login --configuration=jalur-grammar")
    work = [subprocess.run(["gcloud", "config", "get-value", k, "--configuration=default"], capture_output=True, text=True).stdout.strip() for k in ("account", "project")]
    if account == work[0] or project == work[1]: sys.exit("Berhenti: profil ini memakai akun atau proyek kerja.")
    if not project or project == "(unset)": sys.exit("Proyek belum dipilih. Jalankan: gcloud config set project ID-PROYEK --configuration=jalur-grammar")
    token = gcloud("auth", "print-access-token")
    if not token: sys.exit("Login sudah kedaluwarsa. Login lagi.")
    return account, project, {"Authorization": "Bearer " + token, "x-goog-user-project": project, "Content-Type": "application/json"}


def call(head, path, body=None):
    # curl, because the certificates of this Python are not set up
    cmd = ["curl", "-sS", "-m", "60", "-K", "-", API + path]
    conf = "".join(f'header = "{k}: {v}"\n' for k, v in head.items()) + (f"data = {json.dumps(json.dumps(body))}\n" if body else "")
    out = subprocess.run(cmd, input=conf, capture_output=True, text=True)
    data = json.loads(out.stdout or "{}")
    if out.returncode or "error" in data: sys.exit("Google menjawab: " + str(data.get("error", {}).get("message", out.stderr)))
    return data


VOICE = {"E": "en-GB-Neural2-C", "G": "en-GB-Chirp3-HD-Algieba"}  # E and G are the two speakers in build_audio.segments()
LOCK, OUT = threading.Lock(), WORK / "google"


def count(n):
    month = datetime.date.today().strftime("%Y-%m")
    with LOCK:
        used = json.loads(COUNT.read_text()) if COUNT.exists() else {}
        if used.get(month, 0) + n > LIMIT: raise SystemExit(f"Berhenti: {used[month]} karakter bulan ini, mendekati batas gratis.")
        used[month] = used.get(month, 0) + n; COUNT.write_text(json.dumps(used))


def sounds(text):
    """{word: IPA} for the words of this text that need a fixed pronunciation"""
    from build_audio import CLOSE_ADJ, READ_PAST, SAY
    out = {}
    for m in re.finditer(r"[A-Za-z]+(?:'[a-z]+)?", text):
        w = m.group(0); l = w.lower(); base = re.sub(r"'s$|'d$", "", l)
        if base in SAY: v = SAY[base] + ("z" if l.endswith("'s") else "d" if l.endswith("'d") else "")
        elif l == "read" and (text in READ_PAST or re.search(r"\b(have|has|had|haven't|hasn't|\w+'ve|\w+'s)\b[\w' ]{0,18}$", text[:m.start()], re.I)) and not re.search(r"\b(to|can|can't|could|must)\s*$", text[:m.start()]): v = "ɹˈɛd"
        elif l == "close" and CLOSE_ADJ.search(text): v = "klˈəʊs"
        else: continue
        if base == "shh": continue
        v = re.sub(r"a(?![ɪʊ])", "æ", re.sub(r"i(?!ː)", "iː", v))  # Google wants full vowels: rini -> riːniː
        out[w] = re.sub(r"((?:tʃ|dʒ|[kpb]l|[bdfɡhjklmnŋpɹstvwzʃ]|(?<=.)[jw])?)([ˈˌ])", r"\2\1", v)  # stress mark before the syllable
    return out


def wav(head, text, speaker, fixed=None, rate=1.0):
    """24 kHz samples (bytes, 16 bit mono) of one turn"""
    name, fix = VOICE[speaker], sounds(text) if fixed is None else fixed
    if "Chirp3" in name:
        inp = {"text": text}
        if fix: inp["customPronunciations"] = {"pronunciations": [{"phrase": w, "phoneticEncoding": "PHONETIC_ENCODING_IPA", "pronunciation": v} for w, v in fix.items()]}
        n = len(text)
    else:
        esc = lambda t: t.replace("&", "&amp;").replace("<", "&lt;"); body = esc(text)
        for w, v in fix.items(): body = re.sub(rf"(?<![\w>'\"]){re.escape(w)}(?![\w'])", f'<phoneme alphabet="ipa" ph="{v}">{w}</phoneme>', body)
        inp = {"ssml": f"<speak>{body}</speak>"} if fix else {"text": text}; n = len(inp.get("ssml", text))
    count(n)
    body = {"input": inp, "voice": {"languageCode": "en-GB", "name": name}, "audioConfig": {"audioEncoding": "LINEAR16", "sampleRateHertz": 24000, "speakingRate": rate}}
    for wait in (0, 2, 6, 20, 45):
        time.sleep(wait); d = post(head, body)
        if "audioContent" in d:
            raw = base64.b64decode(d["audioContent"]); i = raw.find(b"data"); return raw[i + 8:] if raw[:4] == b"RIFF" else raw
        if d.get("error", {}).get("code") not in (429, 500, 503, None): break
    raise RuntimeError(d.get("error", {}).get("message", "no answer") + " | " + text)


def post(head, body):
    conf = "".join(f'header = "{k}: {v}"\n' for k, v in head.items()) + f"data = {json.dumps(json.dumps(body))}\n"
    r = subprocess.run(["curl", "-sS", "-m", "60", "-K", "-", API + "text:synthesize"], input=conf, capture_output=True, text=True)
    try: return json.loads(r.stdout)
    except ValueError: return {"error": {"code": None, "message": r.stderr[-200:]}}


def try_names(head):
    from build_audio import SAY
    jobs = [(sp, w) for w in sorted(SAY) for sp in "EG" if not sys.argv[2:] or w in sys.argv[2:]]
    def one(j):
        try: return None if len(wav(head, f"This is {j[1]}.", j[0], sounds(j[1]))) > 9000 else (j, "too short")
        except Exception as e: return j, str(e)
    with cf.ThreadPoolExecutor(6) as ex: bad = [b for b in ex.map(one, jobs) if b]
    print(len(jobs), "tried, refused:", len(bad)); [print(*b) for b in bad]


def make(head, only=None, out=None, rate=1.0, swap=False):
    out = out or OUT
    import numpy as np
    import build_audio as B
    B.ONLY_IN_SENTENCE.clear()  # these voices say single words clearly
    rows = [r for r in json.loads((WORK / "list.json").read_text()) if (not only or r["key"] in only) and not (out / (r["key"] + ".mp3")).exists()]
    out.mkdir(exist_ok=True); gate, last = threading.Lock(), [0.0]
    def one(r):
        seg = B.segments(r["text"], r["where"], r["key"])
        if not seg: return None
        parts = [np.zeros(1200)]
        for v, t, gap in seg:
            if swap: v = "E" if v == "G" else "G"
            if v == "G":  # Chirp 3 allows 200 requests a minute
                with gate: time.sleep(max(0, last[0] + 0.34 - time.time())); last[0] = time.time()
            a = np.frombuffer(wav(head, t, v, rate=rate), "<i2") / 32768; loud = np.where(np.abs(a) > 0.006)[0]
            a = a[max(0, loud[0] - 480): loud[-1] + 960]; a = np.clip(a * (0.09 / np.sqrt(np.mean(a[np.abs(a) > 0.01] ** 2))), -0.97, 0.97)
            parts += [np.zeros(int(24000 * gap)), a]
        parts.append(np.zeros(3600)); f = out / (r["key"] + ".mp3"); tmp = f.with_suffix(".tmp")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ar", "24000", "-ac", "1", "-i", "-", "-c:a", "libmp3lame", "-b:a", "48k", "-f", "mp3", str(tmp)], input=np.concatenate(parts).astype(np.float32).tobytes(), check=True)
        tmp.rename(f)
    t0, bad = time.time(), []
    with cf.ThreadPoolExecutor(8) as ex:
        jobs = {ex.submit(one, r): r for r in rows}
        for i, j in enumerate(cf.as_completed(jobs), 1):
            if j.exception(): bad.append(str(j.exception()))
            if i % 500 == 0: print(i, "/", len(rows), round(time.time() - t0), "s", len(bad), "failed", flush=True)
            if len(bad) > 40: ex.shutdown(cancel_futures=True); break
    print("done", len(rows), "failed", len(bad), bad[:5], COUNT.read_text())


def install():
    import build_audio as B
    B.ONLY_IN_SENTENCE.clear(); rows = json.loads((WORK / "list.json").read_text()); new = {p.stem: p for p in OUT.glob("*.mp3")}
    miss = [r["text"] for r in rows if B.segments(r["text"], r["where"], r["key"]) and r["key"] not in new and not (B.OUT / r["key"][:2] / (r["key"] + ".mp3")).exists()]
    if miss: sys.exit(f"{len(miss)} kalimat belum punya rekaman, misalnya: {miss[:3]}")
    for k, p in new.items(): (B.OUT / k[:2]).mkdir(parents=True, exist_ok=True); p.replace(B.OUT / k[:2] / p.name)
    print("terpasang", len(new))


def speak(head, text, voice, rate=1.0):
    count(len(text))
    d = call(head, "text:synthesize", {"input": {"text": text}, "voice": {"languageCode": "en-GB", "name": voice}, "audioConfig": {"audioEncoding": "MP3", "sampleRateHertz": 24000, "speakingRate": rate}})
    return d["audioContent"]


SAMPLE = ["I'm tired.", "Student.", "I'm a student.", "We're looking for a cheap hotel.", "Bayu used to live in Yogyakarta.", "What's your brother's name?"]


def main():
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd not in ("check", "samples", "names", "make", "retry", "install"): sys.exit(__doc__)
    if cmd == "install": return install()
    account, project, head = session()
    names = {v["name"]: v["ssmlGender"] for v in call(head, "voices?languageCode=en-GB")["voices"]}
    kinds = {k: sorted(n for n in names if k in n) for k in ("Chirp3-HD", "Neural2", "Wavenet")}
    print("akun", account, "| proyek", project, "|", {k: len(v) for k, v in kinds.items()})
    if cmd == "check": return
    if cmd == "names": return try_names(head)
    if cmd == "make": return make(head)
    if cmd == "retry":  # other speeds, then the other speaker, for the keys in _work/voice/redo.json; check_audio.py picks the first good one
        keys = set(json.loads((WORK / "redo.json").read_text()))
        for name, rate, swap in (("a", 0.93, False), ("b", 0.86, False), ("c", 1.0, True)): make(head, keys, WORK / ("google_" + name), rate, swap)
        return
    pick = []
    for kind, each in (("Chirp3-HD", 3), ("Neural2", 2), ("Wavenet", 1)):
        for g in ("FEMALE", "MALE"): pick += [n for n in kinds[kind] if names[n] == g][:each]
    h = '<!DOCTYPE html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Contoh suara Google</title><style>body{font:17px/1.5 system-ui,sans-serif;max-width:720px;margin:0 auto;padding:24px 16px;color:#1A2238;background:#F3F5F9}h2{font-size:1.1rem;margin:28px 0 6px}p{margin:8px 0 2px}audio{width:100%;height:38px}</style><h1>Contoh suara Google Cloud</h1>'
    for n in pick:
        h += f"<h2>{n} ({'perempuan' if names[n] == 'FEMALE' else 'laki-laki'})</h2>" + "".join(f'<p>{t}</p><audio controls preload="none" src="data:audio/mpeg;base64,{speak(head, t, n)}"></audio>' for t in SAMPLE); print("ok", n)
    (WORK / "contoh-google.html").write_text(h); print("http://localhost:8765/_work/voice/contoh-google.html", COUNT.read_text())


if __name__ == "__main__":
    main()
