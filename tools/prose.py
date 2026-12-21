#!/usr/bin/env python3
"""Extract and re-apply ONLY the prose fields of unit files, so prose can be rewritten
without touching examples, questions, options or answer keys.

  python3 tools/prose.py dump  u001 u002 ...   -> writes _work/prose/<id>.json  {path: text}
  python3 tools/prose.py apply u001 u002 ...   -> writes the edited text back into data/units/<id>.js

apply refuses a file whose set of paths changed, or whose values are not non-empty strings."""
import json, re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
UNITS = ROOT / "data" / "units"
WORK = ROOT / "_work" / "prose"

# (path pattern, language) — only these keys are prose
ITEM_KEYS = ("explain", "explain_id")


def walk(d):
    """Yield (path, value) for every prose field."""
    for k in ("hook", "hook_id"):
        if d.get(k): yield k, d[k]
    for i, b in enumerate(d.get("explain") or []):
        for k in ("heading", "en", "id"):
            if b.get(k): yield f"explain.{i}.{k}", b[k]
        for j, ex in enumerate(b.get("examples") or []):
            if isinstance(ex, dict) and ex.get("note"): yield f"explain.{i}.examples.{j}.note", ex["note"]
        v = b.get("visual") or {}
        for k in ("caption", "caption_id"):
            if v.get(k): yield f"explain.{i}.visual.{k}", v[k]
    w = d.get("when") or {}
    for i, u in enumerate(w.get("uses") or []):
        for k in ("en", "id"):
            if u.get(k): yield f"when.uses.{i}.{k}", u[k]
    for i, p in enumerate(w.get("pairs") or []):
        for k in ("diff", "diff_id"):
            if p.get(k): yield f"when.pairs.{i}.{k}", p[k]
    s = d.get("sim") or {}
    for k in ("title", "intro"):
        if s.get(k): yield f"sim.{k}", s[k]
    for key, r in (s.get("results") or {}).items():
        for k in ("note", "id"):
            if r.get(k): yield f"sim.results.{key}.{k}", r[k]
    for i, m in enumerate(d.get("mistakes") or []):
        for k in ("why", "why_id"):
            if m.get(k): yield f"mistakes.{i}.{k}", m[k]
    for i, v in enumerate(d.get("vocab") or []):
        if v.get("meaning"): yield f"vocab.{i}.meaning", v["meaning"]
    for sec in ("listening", "practice", "test"):
        for i, it in enumerate(d.get(sec) or []):
            for k in ITEM_KEYS:
                if it.get(k): yield f"{sec}.{i}.{k}", it[k]
    sm = d.get("summary") or {}
    for lang in ("en", "id"):
        for i, t in enumerate(sm.get(lang) or []):
            yield f"summary.{lang}.{i}", t


def setpath(d, path, value):
    parts = path.split(".")
    cur = d
    for p in parts[:-1]:
        cur = cur[int(p)] if isinstance(cur, list) else cur[p]
    last = parts[-1]
    if isinstance(cur, list): cur[int(last)] = value
    else: cur[last] = value


def load(uid):
    text = (UNITS / f"{uid}.js").read_text(encoding="utf-8")
    return json.loads(re.match(r"\s*registerUnit\((.*)\);?\s*$", text, re.S).group(1))


def save(uid, d):
    (UNITS / f"{uid}.js").write_text("registerUnit(" + json.dumps(d, ensure_ascii=False, indent=2) + ");\n", encoding="utf-8")


def main():
    cmd, ids = sys.argv[1], sys.argv[2:]
    WORK.mkdir(parents=True, exist_ok=True)
    for uid in ids:
        d = load(uid)
        orig = dict(walk(d))
        f = WORK / f"{uid}.json"
        if cmd == "dump":
            f.write_text(json.dumps(orig, ensure_ascii=False, indent=1), encoding="utf-8")
            print(f"{uid}: {len(orig)} prose fields -> {f}")
        elif cmd == "apply":
            new = json.loads(f.read_text(encoding="utf-8"))
            if set(new) != set(orig):
                print(f"{uid}: REFUSED, paths changed: added {sorted(set(new)-set(orig))[:5]} removed {sorted(set(orig)-set(new))[:5]}"); continue
            bad = [k for k, v in new.items() if not isinstance(v, str) or not v.strip()]
            if bad:
                print(f"{uid}: REFUSED, empty or non-string values at {bad[:5]}"); continue
            blob = json.dumps(d, ensure_ascii=False)
            warn = []
            for k, v in new.items():
                if v == orig[k]: continue
                for seg in re.findall(r"(?<!\*)\*([^*]+?)\*(?!\*)", v):
                    if seg not in blob: warn.append((k, seg))
            changed = 0
            for k, v in new.items():
                if v != orig[k]:
                    setpath(d, k, v); changed += 1
            save(uid, d)
            print(f"{uid}: applied {changed} changed fields")
            for k, seg in warn:
                print(f"   CHECK {k}: italic *{seg}* does not appear anywhere in the original unit. If it is a quoted English example, restore the original wording; if it is a new Indonesian word you added in italics, it is fine.")


if __name__ == "__main__":
    main()
