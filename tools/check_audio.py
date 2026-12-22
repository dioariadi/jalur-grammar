#!/usr/bin/env python3
"""Listen to recordings with a speech recogniser and measure the end of each last word.
Usage: <python with faster_whisper> tools/check_audio.py <folder> <part> <parts>   -> _work/voice/check_<folder>_<part>.jsonl (resumable)
  wrong = what the recogniser heard, when the words differ     tail = ms of sound after a final t, d, p, b, k or g (over 110 is audible)"""
import json, pathlib, re, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel
import build_audio as B
from kokoro_onnx.tokenizer import Tokenizer

folder, part, parts = pathlib.Path(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3])
B.ONLY_IN_SENTENCE.clear()
log = B.LIST.parent / f"check_{folder.name}_{part}.jsonl"
done = {json.loads(l)["key"] for l in open(log)} if log.exists() else set()
load = lambda size: WhisperModel(size, device="cpu", compute_type="int8", cpu_threads=2, local_files_only=True)
quick, sure, tok = load("base.en"), load("small"), Tokenizer()


def tail(a, h=120, w=360):
    p = np.pad(a ** 2, (w // 2, w // 2)); c = np.cumsum(p); r = np.sqrt(np.maximum(c[w:] - c[:-w], 0) / w)[::h]
    d = 20 * np.log10(r / r.max() + 1e-5); end = max(i for i, x in enumerate(d) if x > -30); best = 0
    for i in range(max(2, end - 70), end - 3):
        if d[i + 1:end + 1].max() - d[i] > 2.5 and d[max(0, i - 60):i].max() > d[i] + 2.5 and d[i] <= d[i - 2:i + 3].min() + .01 and d[i] < -9: best = (end - i) * 5
    return best


with open(log, "a") as out:
    for n, r in enumerate(json.loads(B.LIST.read_text())):
        f = folder / (r["key"] + ".mp3")
        if n % parts != part or r["key"] in done or not f.exists(): continue
        seg = B.segments(r["text"], r["where"], r["key"]); said = " ".join(t for _, t, _ in seg); want = B.matcher(said); heard = ""
        for m in (quick, sure):
            heard = " ".join(x.text.strip() for x in m.transcribe(str(f), language="en", beam_size=1, condition_on_previous_text=False, without_timestamps=True)[0])
            if want.fullmatch("".join(B.plain_words(heard))): heard = None; break
        a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-f", "f32le", "-ar", "24000", "-ac", "1", "-"], capture_output=True).stdout, np.float32)
        stop = re.sub(r"[^\w]", "", B.ipa(tok, seg[-1][1]))[-1:] in set("tdpbkɡ")
        out.write(json.dumps({"key": r["key"], "where": r["where"], "voice": seg[-1][0], "said": said, "wrong": heard, "tail": tail(a) if stop else None, "sec": round(len(a) / 24000, 2)}, ensure_ascii=False) + "\n"); out.flush()
