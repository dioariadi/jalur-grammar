#!/usr/bin/env python3
"""Print every quiz item with its key and both explanations, one block per item, for a consistency check.
Usage: python3 tools/dump_feedback.py u001 u002 ..."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import prose
from feedback import right

for uid in sys.argv[1:]:
    d = prose.load(uid); print(f"===== {uid}")
    for sec in ("listening", "practice", "test"):
        for i, it in enumerate(d.get(sec) or []):
            q = " ".join(filter(None, [it.get("q"), f"[audio: {it['say']}]" if it.get("say") else None])) or " / ".join(it.get("words", []))
            print(f"{sec}.{i} {q} => {right(it)}\n   EN: {it.get('explain','-')}\n   ID: {it.get('explain_id','-')}")
