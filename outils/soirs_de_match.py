#!/usr/bin/env python3
"""Soirs et week-ends de match : le site reçoit les scores dans la demi-heure (accord de Damien du 29/12/2026).

Pourquoi : GitHub ne lance le robot « publier.yml » que 3 ou 4 fois par jour. Pendant un créneau de match, ce programme
regarde les 8 poules toutes les 20 minutes (une dizaine de questions à l'API) et lance une publication complète
seulement quand quelque chose a changé. Aucune donnée n'est écrite dans le journal, qui est public : seulement des comptes.

Créneaux, calculés avec donnees/phase2.json (heure de Paris) :
- match à 20h : de 21h45 à 1h ; match à 16h : de 17h45 à 22h ; match du dimanche matin : de 11h15 à 15h ;
- dimanche des semaines de match : de 17h30 à 20h30 (les autres clubs finissent de saisir, les classements bougent).

Usage : soirs_de_match.py --demarrer   lancé par publier.yml : démarre la surveillance si un créneau est ouvert ou proche
        soirs_de_match.py --boucle     lancé par soirs-de-match.yml
        soirs_de_match.py --essai      une lecture et une publication, tout de suite
        soirs_de_match.py --plan       affiche les créneaux (aucun accès au réseau)"""
import datetime
import hashlib
import json
import os
import pathlib
import sys
import time
import urllib.request
from zoneinfo import ZoneInfo

ICI = pathlib.Path(__file__).resolve().parent
PARIS = ZoneInfo("Europe/Paris")
H = datetime.timedelta(hours=1)
PAS = 20 * 60              # une lecture toutes les 20 minutes
AVANCE = 5 * H             # la surveillance peut démarrer jusqu'à 5 h avant le créneau
DUREE_MAX = 5.4 * 3600     # un travail GitHub s'arrête à 6 h : au-delà, il se relance lui-même


def creneaux(matchs):
    """[(début, fin)] des périodes à surveiller, fusionnées et triées."""
    brut = []
    for m in matchs:
        jour = datetime.datetime.combine(datetime.date.fromisoformat(m[0]), datetime.time(), PARIS)
        h, _, mn = (m[4] or "20h").partition("h")
        debut = jour.replace(hour=int(h), minute=int(mn or 0))
        if debut.hour >= 18:
            fin = (jour + datetime.timedelta(days=1)).replace(hour=1)
        elif debut.hour >= 13:
            fin = jour.replace(hour=22)
        else:
            fin = jour.replace(hour=15)
        brut.append((debut + 1.75 * H, fin))
        if jour.weekday() >= 3:            # jeudi à dimanche : la journée se termine le dimanche
            dim = jour + datetime.timedelta(days=6 - jour.weekday())
            brut.append((dim.replace(hour=17, minute=30), dim.replace(hour=20, minute=30)))
    res = []
    for a, b in sorted(brut):
        if res and a <= res[-1][1]:
            res[-1] = (res[-1][0], max(b, res[-1][1]))
        else:
            res.append((a, b))
    return res


def prochain(liste, now):
    """Le créneau ouvert ou qui s'ouvre bientôt, sinon None."""
    return next(((a, b) for a, b in liste if now < b and a - now <= AVANCE), None)


def github(chemin, corps=None):
    req = urllib.request.Request(f"https://api.github.com/repos/{os.environ['GITHUB_REPOSITORY']}/{chemin}",
                                 data=json.dumps(corps).encode() if corps is not None else None,
                                 headers={"Authorization": "Bearer " + os.environ["GH_TOKEN"], "Accept": "application/vnd.github+json",
                                          "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "TT-Rosenau-site"})
    with urllib.request.urlopen(req, timeout=30) as r:
        t = r.read()
    return json.loads(t) if t else {}


def lancer(fichier):
    github(f"actions/workflows/{fichier}/dispatches", {"ref": "main"})


def deja_lance():
    return any(r["status"] != "completed" for r in github("actions/workflows/soirs-de-match.yml/runs?per_page=5").get("workflow_runs", []))


def empreinte():
    """(nombre de poules lues, empreinte de leurs rencontres) : change dès qu'un score est saisi ou corrigé."""
    sys.path.insert(0, str(ICI))
    from smartping import Smartping, poules_par_phase
    api = Smartping()
    if not api.initialiser():
        raise RuntimeError("connexion refusée")
    poules, h = poules_par_phase(api).get(2, {}), hashlib.sha256()
    for num, (d1, poule, _lib) in sorted(poules.items()):
        for t in api.appel("xml_result_equ.php", auto="1", D1=d1, cx_poule=poule).findall("tour"):
            h.update("|".join([str(num)] + [(t.findtext(k) or "").strip() for k in ("equa", "equb", "scorea", "scoreb")]).encode())
    return len(poules), h.hexdigest()


def boucle(liste, essai=False):
    depart, avant, publications = time.time(), None, 0
    while True:
        now = datetime.datetime.now(PARIS)
        c = (now, now) if essai else prochain(liste, now)
        if not c:
            print("Aucun créneau de match dans les 5 heures : fin.")
            break
        if now < c[0]:
            print(f"Créneau à {c[0]:%H:%M} : attente.", flush=True)
            attente = min((c[0] - now).total_seconds(), depart + DUREE_MAX - time.time())
            if attente > 0:
                time.sleep(attente)
        else:
            try:
                n, e = empreinte()
                if e != avant:             # première lecture du créneau, ou changement depuis la dernière
                    lancer("publier.yml")
                    publications += 1
                print(f"{now:%H:%M} : {n} poules lues, {'publication lancée' if e != avant else 'rien de nouveau'}.", flush=True)
                avant = e
            except Exception as x:  # noqa: BLE001 — une panne passagère ne doit ni arrêter la soirée ni envoyer un e-mail d'erreur
                print(f"{now:%H:%M} : lecture impossible ({type(x).__name__}), nouvel essai dans 20 minutes.", flush=True)
            if essai:
                break
            time.sleep(PAS)
        if time.time() - depart >= DUREE_MAX - 60:
            if prochain(liste, datetime.datetime.now(PARIS)):
                lancer("soirs-de-match.yml")
                print("Limite de durée : la suite est relancée.")
            break
    print(f"Publications lancées : {publications}.")


def main():
    matchs = json.loads((ICI.parent / "donnees/phase2.json").read_text(encoding="utf-8"))["matchs"]
    liste = creneaux(matchs)
    if "--plan" in sys.argv:
        for a, b in liste:
            print(f"{a:%a %d/%m %H:%M} -> {b:%a %H:%M}")
        return
    if "--demarrer" in sys.argv:
        c = prochain(liste, datetime.datetime.now(PARIS))
        if not c:
            print("Pas de match dans les 5 heures.")
        elif deja_lance():
            print("Surveillance déjà en cours.")
        else:
            lancer("soirs-de-match.yml")
            print(f"Surveillance lancée pour le créneau de {c[0]:%H:%M}.")
        return
    boucle(liste, essai="--essai" in sys.argv)


if __name__ == "__main__":
    main()
