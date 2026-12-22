#!/usr/bin/env python3
"""Listen to the recordings with a speech recogniser and list those that do not match their sentence.
Usage: <python with faster_whisper> tools/check_audio.py <base.en|small> [limit] [part] [parts]   -> _work/voice/heard_<part>.jsonl (resumable)"""
import json, pathlib, sys
from faster_whisper import WhisperModel
from build_audio import LIST, OUT, segments

size, limit = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 10 ** 9
part, parts = (int(sys.argv[3]), int(sys.argv[4])) if len(sys.argv) > 4 else (0, 1)
log = LIST.parent / f"heard_{size}_{part}.jsonl"
done = {json.loads(l)["key"] for l in open(log)} if log.exists() else set()
m = WhisperModel(size, device="cpu", compute_type="int8", cpu_threads=2, local_files_only=True)
rows = [r for i, r in enumerate(json.loads(LIST.read_text())) if i % parts == part]
n = 0
with open(log, "a") as out:
    for r in rows:
        f = OUT / r["key"][:2] / (r["key"] + ".mp3")
        if r["key"] in done or not f.exists(): continue
        s, info = m.transcribe(str(f), language="en", beam_size=1, condition_on_previous_text=False, without_timestamps=True)
        said = " ".join(t for _, t, _ in segments(r["text"], r["where"], r["key"]))
        out.write(json.dumps({"key": r["key"], "where": r["where"], "said": said, "heard": " ".join(x.text.strip() for x in s), "sec": round(info.duration, 2)}, ensure_ascii=False) + "\n"); out.flush()
        n += 1
        if n >= limit: break
