#!/usr/bin/env python3
"""Write Indonesian feedback (explain_id) for quiz items that have none.

  python3 tools/feedback.py dump  u001 ...  -> _work/feedback/<id>.json, one entry per item without explain_id
  python3 tools/feedback.py apply u001 ...  -> copies each entry's explain_id into data/units/<id>.js

apply only ever adds explain_id. It refuses a file with missing, unknown or empty entries."""
import json, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import prose

WORK = prose.ROOT / "_work" / "feedback"


def right(it):
    if it.get("options"): return it["options"][it["answer"]]
    a = it.get("answer") or it.get("say")
    return a[0] if isinstance(a, list) else a


def todo(d):
    for sec in ("listening", "practice", "test"):
        for i, it in enumerate(d.get(sec) or []):
            if not it.get("explain_id"): yield f"{sec}.{i}", it


def main():
    cmd, ids = sys.argv[1], sys.argv[2:]
    WORK.mkdir(parents=True, exist_ok=True)
    for uid in ids:
        d, f = prose.load(uid), WORK / f"{uid}.json"
        if cmd == "dump":
            out = {}
            for key, it in todo(d):
                e = {"type": it.get("type", "listen") + (":" + it["task"] if it.get("task") else "")}
                for k in ("q", "say", "options"):
                    if it.get(k): e[k] = it[k]
                e["correct"] = right(it)
                if it.get("explain"): e["explain_en"] = it["explain"]
                e["explain_id"] = ""
                out[key] = e
            f.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
            print(f"{uid}: {len(out)} items -> {f}")
        else:
            new, want = json.loads(f.read_text(encoding="utf-8")), dict(todo(d))
            if set(new) != set(want):
                print(f"{uid}: REFUSED, items differ: missing {sorted(set(want)-set(new))[:5]} unknown {sorted(set(new)-set(want))[:5]}"); continue
            bad = [k for k, e in new.items() if not str(e.get("explain_id", "")).strip() or str(e["explain_id"]).count("**") % 2]
            if bad:
                print(f"{uid}: REFUSED, empty text or unbalanced ** at {bad[:6]}"); continue
            for k, it in want.items(): it["explain_id"] = new[k]["explain_id"].strip()
            prose.save(uid, d)
            print(f"{uid}: added {len(want)} explain_id")


if __name__ == "__main__":
    main()
