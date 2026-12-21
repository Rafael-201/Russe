#!/usr/bin/env python3
"""Vérifie la série du jour (data/latest.json) avant publication, puis l'archive.

Utilisation :
  python3 outils/valider.py            vérifie data/latest.json, l'archive dans data/archive/<date>.json
                                       et supprime les archives de plus de 30 jours
  python3 outils/valider.py --scene    affiche la scène du jour (id, titre, description)
  python3 outils/valider.py --deja-vus affiche, par niveau, le vocabulaire et les verbes à conjuguer
                                       des 30 derniers jours
  python3 outils/valider.py --any-date vérifie sans exiger que la date soit celle d'aujourd'hui
  python3 outils/valider.py --sans-archive vérifie sans toucher aux archives (utilisé par la publication)

Code de sortie 0 si tout va bien, 1 sinon (les erreurs sont listées en français).
"""
import datetime as dt
import json
import pathlib
import re
import shutil
import sys
from zoneinfo import ZoneInfo

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
LATEST = DATA / "latest.json"
ARCHIVE = DATA / "archive"
SCENES = DATA / "scenes.json"
LEVELS = ("A1", "A2", "B1")
CASES = ("nominatif", "genitif", "datif", "accusatif", "instrumental", "prepositionnel")
HOLE = re.compile(r"\{(\d+)\}")
KEEP_DAYS = 30
CYR = re.compile(r"[А-Яа-яЁё]")
LAT = re.compile(r"[A-Za-z]")
STRESS_OK = re.compile(r"^[^']*$|^(?:[^']*[аеёиоуыэюяАЕЁИОУЫЭЮЯ]')+[^']*$")

today = dt.datetime.now(ZoneInfo("Europe/Zurich")).date()


def scenes():
    return json.loads(SCENES.read_text(encoding="utf-8"))["scenes"]


def scene_of(day):
    sc = scenes()
    return sc[day.toordinal() % len(sc)]


def archived_days():
    out = []
    for p in sorted(ARCHIVE.glob("*.json")):
        try:
            out.append((dt.date.fromisoformat(p.stem), p))
        except ValueError:
            pass
    return out


def plain(s):
    return s.replace("'", "").replace("\u0301", "")


class Check:
    def __init__(self):
        self.errors, self.warnings = [], []

    def err(self, where, msg):
        self.errors.append(f"{where} : {msg}")

    def warn(self, where, msg):
        self.warnings.append(f"{where} : {msg}")

    def text(self, obj, key, where, ru=None, apostrophe=False):
        v = obj.get(key) if isinstance(obj, dict) else None
        if not isinstance(v, str) or not v.strip():
            self.err(where, f"« {key} » manquant ou vide")
            return ""
        if ru is True and not CYR.search(v):
            self.err(where, f"« {key} » doit être en russe (cyrillique) : {v!r}")
        if ru is True and LAT.search(v):
            self.warn(where, f"« {key} » contient des lettres latines : {v!r}")
        if ru is False and CYR.search(v) and key == "fr":
            self.warn(where, f"« {key} » contient du cyrillique : {v!r}")
        if ru is True and not apostrophe and "'" in v:
            self.err(where, f"« {key} » ne doit pas contenir d'apostrophe d'accent : {v!r}")
        if apostrophe and not STRESS_OK.match(v):
            self.err(where, f"« {key} » : l'apostrophe d'accent doit suivre une voyelle : {v!r}")
        return v

    def items(self, obj, key, where, lo, hi):
        v = obj.get(key) if isinstance(obj, dict) else None
        if not isinstance(v, list):
            self.err(where, f"« {key} » doit être une liste")
            return []
        if not lo <= len(v) <= hi:
            self.err(where, f"« {key} » doit contenir {lo} à {hi} éléments (il y en a {len(v)})")
        return [x for x in v if isinstance(x, (dict, str))]


def check_bases(c, L, n):
    w = f"{L} bases"
    b = n.get("bases")
    if not isinstance(b, dict):
        c.err(w, "« bases » manquant")
        return
    verbs = set()
    for i, v in enumerate(c.items(b, "conjugaison", w + " conjugaison", 3, 3), 1):
        vw = f"{w} verbe {i}"
        if not isinstance(v, dict):
            c.err(vw, "doit être un objet"); continue
        k = plain(c.text(v, "verbe", vw, ru=True, apostrophe=True)).lower()
        if k in verbs:
            c.err(vw, f"verbe en double : {k!r}")
        verbs.add(k)
        c.text(v, "fr", vw, ru=False); c.text(v, "type", vw); c.text(v, "remarque", vw)
        for f in c.items(v, "formes", vw + " formes", 6, 6):
            if not isinstance(f, str) or not CYR.search(f):
                c.err(vw, f"forme vide ou pas en russe : {f!r}")
            elif not STRESS_OK.match(f):
                c.err(vw, f"forme : l'apostrophe d'accent doit suivre une voyelle : {f!r}")
        ex = v.get("exemple")
        if not isinstance(ex, dict):
            c.err(vw, "« exemple » manquant")
        else:
            c.text(ex, "ru", vw + " exemple", ru=True); c.text(ex, "fr", vw + " exemple", ru=False)
    t = b.get("trous")
    tw = w + " texte à trous"
    if not isinstance(t, dict):
        c.err(tw, "manquant")
    else:
        c.text(t, "titre", tw)
        texte = c.text(t, "texte", tw, ru=True)
        c.text(t, "fr", tw, ru=False)
        holes = c.items(t, "trous", tw, 6, 6)
        nums = [int(x) for x in HOLE.findall(texte)]
        if nums != list(range(1, len(holes) + 1)):
            c.err(tw, f"le texte doit contenir {{1}} à {{{len(holes)}}}, une fois chacun et dans l'ordre (trouvé {nums})")
        for i, h in enumerate(holes, 1):
            hw = f"{tw} trou {i}"
            if not isinstance(h, dict):
                c.err(hw, "doit être un objet"); continue
            c.text(h, "base", hw, ru=True, apostrophe=True); c.text(h, "indice", hw)
            c.text(h, "reponse", hw, ru=True); c.text(h, "pourquoi", hw)
    cases = c.items(b, "cas", w + " cas", 6, 6)
    got = [x.get("cas") for x in cases if isinstance(x, dict)]
    if got != list(CASES):
        c.err(w + " cas", f"les 6 phrases doivent suivre l'ordre {list(CASES)} (trouvé {got})")
    for x in cases:
        if not isinstance(x, dict):
            continue
        xw = f"{w} cas {x.get('cas')}"
        c.text(x, "fr", xw, ru=False)
        ru = c.text(x, "ru", xw, ru=True)
        cle = c.text(x, "cle", xw, ru=True)
        if cle and ru and cle not in ru:
            c.err(xw, f"« cle » doit apparaître tel quel dans la phrase russe : {cle!r}")
        c.text(x, "base", xw, ru=True, apostrophe=True); c.text(x, "pourquoi", xw); c.text(x, "regle", xw)


def check_level(c, L, n, scene_id):
    w = L
    if not isinstance(n, dict):
        c.err(w, "niveau manquant")
        return
    c.text(n, "theme", w)
    check_bases(c, L, n)
    phrases = c.items(n, "phrases", w, 5, 5)
    sens = [p.get("sens") for p in phrases if isinstance(p, dict)]
    if sens != ["fr-ru"] * 3 + ["ru-fr"] * 2:
        c.err(w, f"les phrases doivent être 3 « fr-ru » puis 2 « ru-fr » (trouvé {sens})")
    for i, p in enumerate(phrases, 1):
        pw = f"{L} phrase {i}"
        if not isinstance(p, dict):
            c.err(pw, "doit être un objet"); continue
        c.text(p, "fr", pw, ru=False)
        c.text(p, "ru", pw, ru=True)
        e = p.get("explication")
        if not isinstance(e, dict):
            c.err(pw, "« explication » manquante"); continue
        for v in c.items(e, "variantes", pw + " variantes", 1, 3):
            c.text(v, "ru", pw + " variante", ru=True); c.text(v, "nuance", pw + " variante")
        for m in c.items(e, "mot_a_mot", pw + " mot à mot", 2, 16):
            c.text(m, "ru", pw + " mot", ru=True); c.text(m, "base", pw + " mot", ru=True, apostrophe=True)
            c.text(m, "forme", pw + " mot"); c.text(m, "pourquoi", pw + " mot")
        for pt in c.items(e, "points", pw + " points", 1, 3):
            c.text(pt, "titre", pw + " point"); c.text(pt, "explication", pw + " point")
            for x in c.items(pt, "exemples", pw + " point exemples", 1, 2):
                c.text(x, "ru", pw + " exemple", ru=True); c.text(x, "fr", pw + " exemple", ru=False)
        c.text(e, "astuce", pw)
    im = n.get("image")
    if not isinstance(im, dict):
        c.err(w, "« image » manquante")
    else:
        if im.get("scene") != scene_id:
            c.err(w + " image", f"la scène doit être « {scene_id} » (trouvé {im.get('scene')!r})")
        m = im.get("modele")
        if not isinstance(m, dict):
            c.err(w + " image", "« modele » manquant")
        else:
            c.text(m, "ru", w + " image modèle", ru=True); c.text(m, "fr", w + " image modèle", ru=False)
        for x in c.items(im, "conseils", w + " image conseils", 1, 3):
            if not isinstance(x, str) or not x.strip():
                c.err(w + " image", "conseil vide")
    for i, q in enumerate(c.items(n, "questions", w, 3, 3), 1):
        qw = f"{L} question {i}"
        if not isinstance(q, dict):
            c.err(qw, "doit être un objet"); continue
        c.text(q, "ru", qw, ru=True); c.text(q, "fr", qw, ru=False)
        for x in c.items(q, "reponses", qw + " réponses", 3, 3):
            c.text(x, "ru", qw + " réponse", ru=True); c.text(x, "fr", qw + " réponse", ru=False)
        for x in c.items(q, "tournures", qw + " tournures", 2, 4):
            c.text(x, "ru", qw + " tournure", ru=True); c.text(x, "fr", qw + " tournure"); c.text(x, "usage", qw + " tournure")
        for x in c.items(q, "vocabulaire", qw + " vocabulaire", 4, 6):
            c.text(x, "ru", qw + " mot", ru=True, apostrophe=True); c.text(x, "fr", qw + " mot", ru=False)
        for x in c.items(q, "conseils", qw + " conseils", 2, 3):
            if not isinstance(x, str) or not x.strip():
                c.err(qw, "conseil vide")
    seen = set()
    for i, v in enumerate(c.items(n, "vocabulaire", w, 8, 8), 1):
        vw = f"{L} vocabulaire {i}"
        if not isinstance(v, dict):
            c.err(vw, "doit être un objet"); continue
        ru = c.text(v, "ru", vw, ru=True, apostrophe=True)
        c.text(v, "fr", vw, ru=False); c.text(v, "ex_ru", vw, ru=True); c.text(v, "ex_fr", vw, ru=False)
        k = plain(ru).lower()
        if k in seen:
            c.err(vw, f"mot en double : {ru!r}")
        seen.add(k)


def validate(any_date=False, archive=True):
    c = Check()
    try:
        d = json.loads(LATEST.read_text(encoding="utf-8"))
    except Exception as e:  # noqa: BLE001
        print(f"ERREUR : data/latest.json illisible ({e})")
        return 1
    try:
        day = dt.date.fromisoformat(str(d.get("date")))
    except ValueError:
        c.err("date", f"format attendu AAAA-MM-JJ (trouvé {d.get('date')!r})"); day = today
    if not any_date and day != today:
        c.err("date", f"la série doit être datée d'aujourd'hui ({today}), pas du {day}")
    ga = d.get("generated_at")
    try:
        dt.datetime.fromisoformat(str(ga).replace("Z", "+00:00"))
    except ValueError:
        c.err("generated_at", f"horodatage ISO attendu (trouvé {ga!r})")
    niv = d.get("niveaux")
    if not isinstance(niv, dict):
        c.err("niveaux", "manquant")
        niv = {}
    sid = scene_of(day)["id"]
    for L in LEVELS:
        check_level(c, L, niv.get(L), sid)
    for x in c.warnings:
        print("Attention :", x)
    if c.errors:
        print(f"{len(c.errors)} erreur(s) — la série n'est PAS publiable :")
        for x in c.errors:
            print(" -", x)
        return 1
    if not archive:
        print(f"OK : série du {day} valide pour {', '.join(LEVELS)}.")
        return 0
    ARCHIVE.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(LATEST, ARCHIVE / f"{day.isoformat()}.json")
    removed = 0
    for dday, p in archived_days():
        if (today - dday).days > KEEP_DAYS:
            p.unlink(); removed += 1
    print(f"OK : série du {day} valide pour {', '.join(LEVELS)} ; archivée"
          + (f", {removed} ancienne(s) archive(s) supprimée(s)." if removed else "."))
    return 0


def main(argv):
    if "--scene" in argv:
        s = scene_of(today)
        print(json.dumps({"date": today.isoformat(), "scene": s["id"], "titre": s["fr"], "description": s["description"],
                          "mots": [m["ru"] for m in s["mots"]]}, ensure_ascii=False, indent=1))
        return 0
    if "--deja-vus" in argv:
        out = {L: [] for L in LEVELS}
        out["verbes"] = {L: [] for L in LEVELS}
        for dday, p in archived_days():
            if (today - dday).days > KEEP_DAYS:
                continue
            try:
                d = json.loads(p.read_text(encoding="utf-8"))
            except Exception:  # noqa: BLE001
                continue
            for L in LEVELS:
                for v in (d.get("niveaux", {}).get(L, {}) or {}).get("vocabulaire", []) or []:
                    w = plain(str(v.get("ru", ""))).strip()
                    if w and w not in out[L]:
                        out[L].append(w)
                for v in ((d.get("niveaux", {}).get(L, {}) or {}).get("bases", {}) or {}).get("conjugaison", []) or []:
                    w = plain(str(v.get("verbe", ""))).strip()
                    if w and w not in out["verbes"][L]:
                        out["verbes"][L].append(w)
        print(json.dumps(out, ensure_ascii=False, indent=1))
        return 0
    return validate(any_date="--any-date" in argv, archive="--sans-archive" not in argv)


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
