#!/usr/bin/env python3
"""Validate unit data files in data/units/. Usage: python3 tools/validate.py [u001 u002 ...]
Prints one line per unit: OK or the list of problems. Exit code 1 if any unit fails."""
import json, re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
UNITS = ROOT / "data" / "units"
ITEM_TYPES = {"mcq", "gap", "order", "fix", "listen"}


def norm(s):
    s = str(s).lower().replace("\u2019", "'").replace("\u2018", "'")
    s = re.sub(r"\s+", " ", s).strip()
    s = re.sub(r"\s+([,.!?;:])", r"\1", s)
    return re.sub(r"[.!?]+$", "", s).strip()


def load(path):
    text = path.read_text(encoding="utf-8")
    m = re.match(r"\s*registerUnit\((.*)\);?\s*$", text, re.S)
    if not m:
        raise ValueError("file must be: registerUnit({...});")
    return json.loads(m.group(1))


def check_item(it, where, errs):
    t = it.get("type")
    if t not in ITEM_TYPES:
        errs.append(f"{where}: unknown type {t!r}"); return
    if not it.get("explain_id"): errs.append(f"{where}: missing explain_id (Indonesian feedback)")
    if t == "listen":
        if not it.get("say"): errs.append(f"{where}: listen needs 'say'")
        if it.get("task") not in ("type", "mcq"): errs.append(f"{where}: listen task must be type|mcq")
        if it.get("task") == "mcq": check_mcq(it, where, errs)
        return
    if t == "mcq":
        check_mcq(it, where, errs); return
    if not it.get("explain"): errs.append(f"{where}: missing explain")
    ans = it.get("answer")
    if not isinstance(ans, list) or not ans or not all(isinstance(a, str) and a.strip() for a in ans):
        errs.append(f"{where}: answer must be a non-empty list of strings"); return
    if t == "gap" and "___" not in it.get("q", ""):
        errs.append(f"{where}: gap q must contain ___")
    if t == "fix":
        if not it.get("q"): errs.append(f"{where}: fix needs q (the wrong sentence)")
        elif any(norm(a) == norm(it["q"]) for a in ans): errs.append(f"{where}: fix answer equals the wrong sentence")
    if t == "order":
        w = it.get("words")
        if not isinstance(w, list) or len(w) < 3:
            errs.append(f"{where}: order needs words list (3+)"); return
        built = sorted(norm(" ".join(w)).replace(",", "").split())
        if sorted(norm(ans[0]).replace(",", "").split()) != built:
            errs.append(f"{where}: order words do not match answer[0]")


def check_mcq(it, where, errs):
    o, a = it.get("options"), it.get("answer")
    if not isinstance(o, list) or len(o) < 2: errs.append(f"{where}: mcq needs 2+ options"); return
    if not isinstance(a, int) or not 0 <= a < len(o): errs.append(f"{where}: mcq answer must be index into options")
    if len(set(map(norm, o))) != len(o): errs.append(f"{where}: duplicate options")
    if it.get("type") == "mcq" and not it.get("explain"): errs.append(f"{where}: missing explain")


def validate(d, uid):
    errs = []
    if d.get("id") != uid: errs.append(f"id {d.get('id')!r} != filename {uid}")
    for k in ("hook", "hook_id"):
        if not d.get(k): errs.append(f"missing {k}")
    ex = d.get("explain") or []
    if len(ex) < 2: errs.append("explain: need 2+ blocks")
    for i, b in enumerate(ex):
        if not b.get("en") or not b.get("id"): errs.append(f"explain[{i}]: needs en and id")
        if len(b.get("examples") or []) < 2: errs.append(f"explain[{i}]: need 2+ examples")
        v = b.get("visual")
        if v and v.get("type") not in ("timeline", "table", "scene", "compare"): errs.append(f"explain[{i}]: bad visual type")
        if v and v.get("type") == "timeline":
            for mk in v.get("marks", []):
                for key in ("at", "from", "to"):
                    if key in mk and not -3 <= mk[key] <= 3: errs.append(f"explain[{i}]: timeline {key} out of -3..3")
    w = d.get("when") or {}
    if len(w.get("uses") or []) < 2: errs.append("when.uses: need 2+")
    for i, u in enumerate(w.get("uses") or []):
        if not u.get("en") or not u.get("id"): errs.append(f"when.uses[{i}]: needs en and id")
    for i, p in enumerate(w.get("pairs") or []):
        if not all(p.get(k) for k in ("a", "b", "diff", "diff_id")): errs.append(f"when.pairs[{i}]: needs a, b, diff, diff_id")
    sim = d.get("sim")
    if sim:
        ctr = sim.get("controls") or []
        keys = [[]]
        for c in ctr:
            keys = [k + [o["value"]] for k in keys for o in c.get("options", [])]
        missing = ["|".join(k) for k in keys if "|".join(k) not in (sim.get("results") or {})]
        if missing: errs.append(f"sim: missing results for {missing[:4]}")
    if len(d.get("mistakes") or []) < 3: errs.append("mistakes: need 3+")
    for i, m in enumerate(d.get("mistakes") or []):
        if not all(m.get(k) for k in ("wrong", "right", "why", "why_id")): errs.append(f"mistakes[{i}]: needs wrong, right, why, why_id")
    if len(d.get("vocab") or []) < 6: errs.append("vocab: need 6+")
    if len(d.get("listening") or []) < 4: errs.append("listening: need 4+")
    for i, it in enumerate(d.get("listening") or []):
        check_item(dict(it, type="listen"), f"listening[{i}]", errs)
    pr, te = d.get("practice") or [], d.get("test") or []
    if len(pr) < 10: errs.append(f"practice: need 10+ (has {len(pr)})")
    if len(te) != 10: errs.append(f"test: need exactly 10 (has {len(te)})")
    for i, it in enumerate(pr): check_item(it, f"practice[{i}]", errs)
    for i, it in enumerate(te): check_item(it, f"test[{i}]", errs)
    if len({it.get('type') for it in pr}) < 3: errs.append("practice: use 3+ item types")
    if len({it.get('type') for it in te}) < 3: errs.append("test: use 3+ item types")
    sm = d.get("summary") or {}
    if len(sm.get("en") or []) < 3 or len(sm.get("id") or []) < 3: errs.append("summary: need 3+ en and 3+ id")
    blob = json.dumps(d, ensure_ascii=False)
    if blob.count("**") % 2: errs.append("unbalanced ** markup somewhere")
    if blob.count("==") % 2: errs.append("unbalanced == markup somewhere")
    return errs


def main():
    ids = sys.argv[1:] or sorted(p.stem for p in UNITS.glob("*.js"))
    bad = 0
    for uid in ids:
        p = UNITS / f"{uid}.js"
        try:
            errs = validate(load(p), uid)
        except Exception as e:  # noqa
            errs = [f"cannot load: {e}"]
        if errs:
            bad += 1
            print(f"{uid}: FAIL")
            for e in errs: print("   -", e)
        else:
            print(f"{uid}: OK")
    print(f"\n{len(ids) - bad}/{len(ids)} OK")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
