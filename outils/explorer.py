#!/usr/bin/env python3
"""Exploration temporaire : toutes les équipes du club dans l'API (toutes compétitions) avec poules et rencontres.

Écrit un fichier publié seulement sur GitHub Pages (remplacé à chaque passage, jamais enregistré dans le dépôt).
Usage : explorer.py --sortie _site/exploration.json   (pas lancé par la publication ; à utiliser pour la Coupe du Haut-Rhin)
"""
import argparse
import json
import os
import sys
import urllib.parse

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from smartping import CLUB, Smartping, propre  # noqa: E402


def enfants(x):
    return {c.tag: propre(c.text) for c in x}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--sortie", required=True)
    a = ap.parse_args()
    api = Smartping()
    if not api.initialiser():
        raise SystemExit("Connexion refusée par l'API.")
    out = {"equipes": {}, "poules": {}}
    vus = set()
    for typ in ("M", "F", ""):
        try:
            x = api.appel("xml_equipe.php", numclu=CLUB, type=typ)
        except Exception as e:  # noqa: BLE001
            out["equipes"][typ or "vide"] = {"erreur": str(e)[:200]}
            continue
        liste = [enfants(e) for e in x.findall("equipe")]
        out["equipes"][typ or "vide"] = liste
        for e in liste:
            if "championnat de france par equipes" in e.get("libepr", "").lower().replace("é", "e"):
                continue
            lien = urllib.parse.parse_qs(e.get("liendivision", ""))
            d1, poule = (lien.get("D1") or [""])[0], (lien.get("cx_poule") or [""])[0]
            if not d1 or (d1, poule) in vus:
                continue
            vus.add((d1, poule))
            p = {"equipe": e.get("libequipe"), "epreuve": e.get("libepr"), "division": e.get("libdivision")}
            try:
                p["classement"] = [enfants(c) for c in api.appel("xml_result_equ.php", action="classement", auto="1", D1=d1, cx_poule=poule).findall("classement")]
                p["tours"] = [enfants(t) for t in api.appel("xml_result_equ.php", auto="1", D1=d1, cx_poule=poule).findall("tour")]
                p["poules_division"] = [enfants(t) for t in api.appel("xml_result_equ.php", action="poule", auto="1", D1=d1).findall("poule")]
            except Exception as ex:  # noqa: BLE001
                p["erreur"] = str(ex)[:200]
            out["poules"][f"{d1}|{poule}"] = p
    json.dump(out, open(a.sortie, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("équipes :", {k: (len(v) if isinstance(v, list) else v) for k, v in out["equipes"].items()}, "poules :", len(out["poules"]))


if __name__ == "__main__":
    main()
