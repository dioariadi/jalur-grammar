#!/usr/bin/env python3
"""Print every quiz item of the given units in a compact form, for answer-key audits.
Usage: python3 tools/dump_items.py u001 u002 ..."""
import json, re, sys, pathlib

UNITS = pathlib.Path(__file__).resolve().parent.parent / "data" / "units"

for uid in sys.argv[1:]:
    text = (UNITS / f"{uid}.js").read_text(encoding="utf-8")
    d = json.loads(re.match(r"\s*registerUnit\((.*)\);?\s*$", text, re.S).group(1))
    print(f"===== {uid}")
    for sec in ("listening", "practice", "test"):
        for i, it in enumerate(d.get(sec) or []):
            t = it.get("type", "listen")
            if it.get("options"):
                opts = " / ".join(("[*]" if k == it.get("answer") else "") + o for k, o in enumerate(it["options"]))
                key = f"options: {opts}"
            elif t == "order":
                key = f"words: {it['words']}  answer: {it['answer']}"
            else:
                key = f"answer: {it.get('answer') or [it.get('say')]}"
            q = it.get("q") or ""
            say = f" say: {it['say']!r}" if it.get("say") else ""
            print(f"{sec}[{i}] {t}: {q}{say} || {key}")
