#!/usr/bin/env python3
"""Construit les données « calendrier, résultats, classements » du site à partir de l'API Smartping.

Format produit = celui du JSON `ttr-donnees` du site :
  {"maj": "...", "classements": {"1": {"div", "poule", "lignes": [[pos, nom, joués, points], …]}, …},
   "matchs": [["AAAA-MM-JJ", équipe, "adversaire", "dom"|"salle"|"ext", "heure", "score Rosenau d'abord"], …]}

Informations propres au club (pas dans l'API) : donnees/rencontres-club.json
  - noms d'affichage des équipes adverses, libellés des divisions, heures et lieux des matchs à domicile,
    exceptions (match inversé, salle des sports, horaire particulier).
donnees/phase2.json : poules, divisions et calendrier de la phase 2 (Ligue Grand Est).
donnees/poules.json : numéros techniques des poules, pour relire la phase 1 même si l'API ne la cite plus.

Usage :
  resultats.py --sortie fichier.json          → écrit les données (à ne pas conserver plus de 24 h)
  resultats.py --comparer donnees/calendrier.json --rapport rapports/api-fftt-comparaison.md
                                               → compare avec le site, sans rien conserver de l'API
"""
import argparse
import datetime
import difflib
import json
import os
import re
import sys
import unicodedata

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from smartping import CLUB, PARIS, Smartping, numero_rosenau, poules_par_phase, propre  # noqa: E402

MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"]
SIGLES = {"TT", "TTC", "TTSJB", "PPA", "CSS", "MJC", "MDP", "SSSA", "CA", "FCJ", "SU", "CTT", "ASTT", "USTT", "PPC", "ASCS",
          "AS", "SRD", "T", "ABTT", "ATT", "ALTT", "C.T.", "T.T.", "U.S.T.T", "C.T.T.", "E.S", "E.S.", "J.S.", "C.P.", "P.P.C.",
          "CLLTT", "CS", "SD", "SP10", "FJ", "PP", "EP", "UTT", "U.", "C.S.N", "TSP", "T.S.P.", "OFP", "O.F.P.", "LOI", "TTH",
          "T.T.H", "CENTRE", "CERCLE", "P", "M.J.", "F.J.E.", "SAV", "BHTT", "KHSL", "ECAC", "ASATT", "ASPTT", "ASPTT-JAR"}


def charger_club(chemin):
    try:
        return json.load(open(chemin, encoding="utf-8"))
    except FileNotFoundError:
        return {}


def nom_affiche(nom_api, club):
    nom = propre(nom_api)
    noms = club.get("noms", {})
    if nom in noms:
        return noms[nom]
    num = numero_rosenau(nom)
    if num:
        return f"Rosenau {num}"
    m = re.match(r"(.*?)\s*\(?(\d+)\)?$", nom)
    base, n = (m.group(1), m.group(2)) if m else (nom, "")
    mots = [w for w in base.split() if w.upper() not in SIGLES]
    joli = " ".join(w.capitalize() if w.isupper() else w for w in mots) or base
    joli = re.sub(r"\bSt\b", "Saint", joli)
    return f"{joli} {n}".strip()


def date_iso(t):
    m = re.match(r"(\d{1,2})/(\d{1,2})/(\d{4})", propre(t))
    return f"{m.group(3)}-{int(m.group(2)):02d}-{int(m.group(1)):02d}" if m else ""


def enfants(x):
    return {c.tag: propre(c.text) for c in x}


def entier(t, defaut=0):
    """« 7 » → 7 ; vide, « - » ou texte → la valeur par défaut (une case vide ne doit jamais bloquer la publication)."""
    m = re.match(r"\s*(-?\d+)", str(t if t is not None else ""))
    return int(m.group(1)) if m else defaut


def lire_api(poules_connues=None):
    """{phase: {équipe: {division, classement, tours}}} pour les deux phases, et les équipes jeunes."""
    api = Smartping()
    if not api.initialiser():
        raise SystemExit("Connexion refusée par l'API.")
    poules = poules_par_phase(api)
    c = poules_connues or {}
    if datetime.datetime.now(PARIS).date().isoformat() <= c.get("jusqu_au", ""):
        for num, (d1, poule) in c.get("1", {}).items():
            poules.setdefault(1, {}).setdefault(int(num), (d1, poule, ""))
    brut = {}
    for phase in sorted(poules):
        for num, (d1, poule, libdiv) in sorted(poules[phase].items()):
            clt = [enfants(c) for c in api.appel("xml_result_equ.php", action="classement", auto="1", D1=d1, cx_poule=poule).findall("classement")]
            tours = [enfants(t) for t in api.appel("xml_result_equ.php", auto="1", D1=d1, cx_poule=poule).findall("tour")]
            brut.setdefault(phase, {})[num] = {"division": libdiv, "classement": clt, "tours": tours}
    try:
        lire_api.licences = lire_licences(api)
        lire_api.parties = lire_parties(api, lire_api.licences, charger_club(os.environ.get("CLUB_JSON", "donnees/rencontres-club.json")))
    except Exception as e:  # noqa: BLE001 — les progressions ne doivent jamais bloquer les résultats
        print("Licences non lues :", str(e)[:200], file=sys.stderr)
        lire_api.licences = None
    try:
        jeunes = lire_jeunes(api)
    except Exception as e:  # noqa: BLE001 — les jeunes ne doivent jamais bloquer les résultats adultes
        print("Équipes jeunes non lues :", str(e)[:200], file=sys.stderr)
        jeunes = None
    return brut, jeunes


CATEGORIES = [("BENJ/POU", "Benjamins / Poussins"), ("POUSSINS", "Poussins"), ("BENJAMINS", "Benjamins"),
              ("MINIMES", "Minimes"), ("CADETS", "Cadets"), ("JUNIORS", "Juniors")]


def lire_jeunes(api):
    """Championnat d'Alsace jeunes : une poule de 4 par catégorie et par tour (toutes les rencontres le même jour)."""
    import urllib.parse
    # Documentation FFTT : type vide = « toutes les autres équipes » (hors championnat de France)
    x = api.appel("xml_equipe.php", numclu=CLUB, type="")
    vus, res = set(), []
    for e in x.findall("equipe"):
        if "jeunes" not in (e.findtext("libepr") or "").lower():
            continue
        lien = urllib.parse.parse_qs(e.findtext("liendivision") or "")
        d1, poule = (lien.get("D1") or [""])[0], (lien.get("cx_poule") or [""])[0]
        if not d1 or (d1, poule) in vus:
            continue
        vus.add((d1, poule))
        clt = [enfants(c) for c in api.appel("xml_result_equ.php", action="classement", auto="1", D1=d1, cx_poule=poule).findall("classement")]
        tours = [enfants(t) for t in api.appel("xml_result_equ.php", auto="1", D1=d1, cx_poule=poule).findall("tour")]
        res.append({"division": propre(e.findtext("libdivision")), "equipe": propre(e.findtext("libequipe")), "classement": clt, "tours": tours})
    return res


def nom_jeune(nom_api, club):
    """« MULHOUSE TT (1) » → « Mulhouse » ; « ISSENHEIM TT 3 » → « Issenheim 3 »."""
    nom = re.sub(r"\s*\(1\)$", "", propre(nom_api))
    if re.match(r"ROSENAU TT\b", nom, re.I):
        n = re.search(r"\(?(\d+)\)?$", nom)
        return "Rosenau" + (f" {n.group(1)}" if n else "")
    return re.sub(r"\bSaint Louis\b", "Saint-Louis", nom_affiche(nom, {"noms": {}}))


def construire_jeunes(brut_jeunes, club):
    out = []
    for b in brut_jeunes:
        div = b["division"].upper()
        cat = next((lib for cle, lib in CATEGORIES if cle in div), "")
        if not cat:
            m = re.search(r"JEUNES\s+(\S+)", div)
            cat = m.group(1).capitalize() if m else "Jeunes"
        ordre = next((i for i, (cle, _) in enumerate(CATEGORIES) if cle in div), 99)
        m = re.search(r"\bD(\d+)\b", div)
        niveau = f"Division {m.group(1)}" if m else ""
        m = re.search(r"TOUR\s+(\d+)", div)
        tour = f"Tour {m.group(1)}" if m else ""
        m = re.search(r"POULE\s+(\d+)", div)
        poule = f"Poule {m.group(1)}" if m else ""
        lignes = []
        for i, c in enumerate(sorted(b["classement"], key=lambda c: entier(c.get("clt"), 99)), 1):
            lignes.append([entier(c.get("clt"), i), nom_jeune(c.get("equipe"), club), entier(c.get("joue")), entier(c.get("pts"))])
        rencontres, dates = [], set()
        for t in b["tours"]:
            a, z = t.get("equa", ""), t.get("equb", "")
            date = date_iso(t.get("datereelle")) or date_iso(t.get("dateprevue"))
            if date:
                dates.add(date)
            ra, rz = bool(re.match(r"ROSENAU TT\b", propre(a), re.I)), bool(re.match(r"ROSENAU TT\b", propre(z), re.I))
            if not (ra or rz):
                continue
            sa, sb = t.get("scorea", ""), t.get("scoreb", "")
            score = ""
            if sa not in ("", "-") and sb not in ("", "-"):
                score = f"{sa}-{sb}" if ra else f"{sb}-{sa}"
            rencontres.append([date, nom_jeune(z if ra else a, club)] + ([score] if score else []))
        out.append({"ordre": ordre, "cat": cat, "niveau": niveau, "tour": tour, "poule": poule,
                    "date": min(dates) if dates else "", "lignes": lignes, "rencontres": rencontres})
    out.sort(key=lambda j: (j["ordre"], j["cat"]))
    for j in out:
        del j["ordre"]
    return out


# Progressions : SEULEMENT les adultes (catégories Seniors et Vétérans, 19 ans et plus).
# Demande de Damien (14/12/2026) : ne jamais publier les mineurs ; les juniors sont aussi exclus (certains ont 18 ans au plus).
ADULTES = re.compile(r"^(S|V\d+)$")


def _empreinte(x):
    import hashlib
    return hashlib.sha256(f"{propre(x.get('prenom')).upper()} {propre(x.get('nom')).upper()}".encode()).hexdigest()[:16]


def est_adulte(x, club=None):
    """Seniors et vétérans ; un junior seulement s'il a été confirmé majeur par Damien (liste « majeurs_confirmes »)."""
    if ADULTES.match((x.get("cat") or "").strip().upper()):
        return True
    return _empreinte(x) in ((club or {}).get("majeurs_confirmes") or {})


def lire_licences(api):
    return [enfants(x) for x in api.appel("xml_licence_b.php", club=CLUB).findall("licence")]


def _nombre(t):
    try:
        return float((t or "").replace(",", "."))
    except ValueError:
        return None


def _nom(prenom, nom):
    def joli(t):
        t = propre(t)
        return t.title() if t.isupper() or t.islower() else t
    return f"{joli(prenom)} {joli(nom)}".strip()


def lire_parties(api, licences, club=None):
    """Parties de la saison des adultes compétiteurs seulement (jamais de mineurs)."""
    out = {}
    for x in licences:
        if est_adulte(x, club) and (x.get("validation") or "").strip() and x.get("licence"):
            try:
                out[x["licence"]] = [enfants(p) for p in (lambda r: r.findall("partie") or r.findall("resultat"))(api.appel("xml_partie.php", numlic=x["licence"]))]
            except Exception:  # noqa: BLE001
                out[x["licence"]] = None
    return out


def _date(t):
    m = re.match(r"(\d{1,2})/(\d{1,2})/(\d{4})", propre(t))
    return datetime.date(int(m.group(3)), int(m.group(2)), int(m.group(1))) if m else None


def _pts_adversaire(t):
    n = [int(x) for x in re.findall(r"\d+", t or "") if 500 <= int(x) <= 4000]
    return max(n) if n else 0


def _epreuve(t):
    t = (t or "").lower()
    if "championnat" in t:
        return "championnat"
    if "rit" in t and "rium" in t:
        return "critérium"
    if "coupe" in t:
        return "coupe"
    if "tournoi" in t:
        return "tournoi"
    return ""


def meilleure_victoire(parties, debut, fin):
    """[points de l'adversaire, date ISO, épreuve] de la victoire contre l'adversaire le mieux classé (sans son nom)."""
    best = None
    for p in parties or []:
        jour = _date(p.get("date"))
        if not jour or not (debut <= jour <= fin) or (p.get("forfait") or "0") != "0" or (p.get("victoire") or "").upper() != "V":
            continue
        pts = _pts_adversaire(p.get("classement"))
        if pts and (best is None or pts > best[0]):
            best = [pts, jour.isoformat(), _epreuve(p.get("epreuve"))]
    return best


def bilan(parties, debut, fin):
    """Victoires, défaites et meilleure perf (points de l'adversaire le mieux classé battu) entre deux dates.
    Les forfaits ne comptent pas. Aucun nom d'adversaire n'est gardé."""
    v = d = perf = 0
    for p in parties or []:
        jour = _date(p.get("date"))
        if not jour or not (debut <= jour <= fin) or (p.get("forfait") or "0") != "0":
            continue
        if (p.get("victoire") or "").upper() == "V":
            v += 1
            perf = max(perf, _pts_adversaire(p.get("classement")))
        elif (p.get("victoire") or "").upper() == "D":
            d += 1
    return [v, d, perf]


def _courts(joueurs):
    """« Lucas Sery » → « Lucas S. » (demande de Damien du 14/12/2026 : pas de nom complet).
    Si deux joueurs ont le même prénom et la même initiale, on garde une lettre de plus."""
    def court(j, n):
        return f"{j['prenom']} {j['nom_famille'][:n].strip()}."
    for j in joueurs:
        j["nom"] = court(j, 1)
    for n in (2, 3, 4):
        vus = {}
        for j in joueurs:
            vus.setdefault(j["nom"], []).append(j)
        doublons = [l for l in vus.values() if len(l) > 1]
        if not doublons:
            break
        for l in doublons:
            for j in l:
                j["nom"] = court(j, n)


def construire_progressions(licences, maintenant, parties=None, club=None):
    parties = parties or {}
    aujourd = maintenant.date()
    debut_saison = datetime.date(aujourd.year if aujourd.month >= 7 else aujourd.year - 1, 7, 1)
    # La phase 2 commence avec ses matchs, pas le 1er janvier : jusque-là, on garde les bilans de la phase 1
    # (sinon tous les joueurs afficheraient « 0 victoire, 0 défaite » pendant deux semaines).
    debut_p2 = datetime.date(aujourd.year, 1, 1)
    premier = min([m[0] for m in ((club or {}).get("phase2") or {}).get("matchs", [])] or [f"{aujourd.year}-01-14"])
    ont_joue = sum(1 for pa in parties.values() if pa and sum(bilan(pa, debut_p2, aujourd)[:2]))
    phase = 2 if maintenant.month <= 7 and aujourd.isoformat() >= premier and ont_joue >= 8 else 1
    debut_phase = debut_saison if phase == 1 else debut_p2
    joueurs = []
    for x in licences:
        if not est_adulte(x, club):
            continue                      # mineurs : jamais (juniors seulement si confirmés majeurs)
        if not (x.get("validation") or "").strip():
            continue                      # licence pas encore validée cette saison
        pm, am, im = _nombre(x.get("pointm")), _nombre(x.get("apointm")), _nombre(x.get("initm"))
        if None in (pm, am, im) or pm <= 0:
            continue
        pa = parties.get(x.get("licence"))
        joueurs.append({"prenom": _nom(x.get("prenom"), ""), "nom_famille": _nom("", x.get("nom")), "pts": round(pm), "mois": round(pm - am), "saison": round(pm - im),
                        # onglet du mois : bilan de la phase en cours (les points mensuels ne suivent pas exactement le mois civil)
                        "b_mois": bilan(pa, debut_phase, aujourd) if pa is not None else None,
                        "b_saison": bilan(pa, debut_saison, aujourd) if pa is not None else None,
                        "perf_phase": meilleure_victoire(pa, debut_phase, aujourd),
                        "perf_saison": meilleure_victoire(pa, debut_saison, aujourd)})

    _courts(joueurs)

    def top(cle):
        l = sorted((j for j in joueurs if j[cle] > 0), key=lambda j: (-j[cle], -j["pts"], j["nom"]))[:10]
        return [[j["nom"], j["pts"], j[cle]] + (j["b_" + cle] if sum((j["b_" + cle] or [0, 0])[:2]) else []) for j in l]
    def perf_club(cle):
        l = [j for j in joueurs if j[cle]]
        if not l:
            return None
        j = max(l, key=lambda j: (j[cle][0], j[cle][1]))
        return [j["nom"]] + j[cle]
    return {"phase": phase, "mois_points": MOIS[maintenant.month - 1], "mois": top("mois"), "saison": top("saison"),
            "perf_phase": perf_club("perf_phase"), "perf_saison": perf_club("perf_saison")}


EN_LIGNE = "https://rossifiumi.github.io/ttrosenau-resultats/donnees.json"


def fichier_en_ligne():
    """Le fichier déjà publié (moins de 24 h), ou {} s'il n'est pas lisible."""
    import urllib.request
    try:
        with urllib.request.urlopen(EN_LIGNE, timeout=20) as r:
            return json.loads(r.read().decode("utf-8"))
    except Exception:  # noqa: BLE001 — sans lui, on nomme simplement le mois en cours
        return {}


def mois_des_points(progressions, precedent, maintenant):
    """Mois des points affichés. La fédération publie les points d'un mois vers le 8 ou le 10 :
    tant que les gains n'ont pas changé, ce sont toujours ceux du mois déjà nommé en ligne."""
    av = (precedent or {}).get("progressions") or {}
    a, b = ({j[0]: j[2] for j in p.get("mois") or []} for p in (av, progressions))
    if a and av.get("mois_points") and sum(1 for n in a if b.get(n) != a[n]) <= 0.3 * len(a):
        return av["mois_points"]
    return MOIS[maintenant.month - 1]


def _cle(t):
    """« Villers-lès-Nancy 4 » et « VILLERS LES NANCY TT 4 » → même clé, sans accents, sigles ni ponctuation."""
    t = unicodedata.normalize("NFD", propre(t)).encode("ascii", "ignore").decode().upper().replace("SAINT", "ST")
    return " ".join(w for w in re.split(r"[^A-Z0-9]+", t) if w and w not in SIGLES)


def noms_phase2(b, attendus):
    """{nom donné par l'API: nom du calendrier de la Ligue} pour une poule : même numéro d'équipe, puis nom le plus proche."""
    api = sorted({c.get("equipe", "") for c in b["classement"]} | {t.get(k, "") for t in b["tours"] for k in ("equa", "equb")})
    api = [n for n in api if n and "exempt" not in n.lower() and not numero_rosenau(n)]
    libres = [n for n in attendus if n != "Exempt" and not n.startswith("Rosenau ")]
    num = lambda n: (re.findall(r"\d+", n) or ["1"])[-1]
    notes = []
    for x in api:
        for y in libres:
            ka, kb = _cle(x), _cle(y)
            communs = set(ka.split()) & set(kb.split()) - {num(x)}
            r = difflib.SequenceMatcher(None, ka, kb).ratio() + 0.15 * len(communs)
            if num(x) == num(y) and r >= 0.55:
                notes.append((r, x, y))
    res = {}
    for _r, x, y in sorted(notes, reverse=True):
        if x not in res and y not in res.values():
            res[x] = y
    return res


def lire_matchs(num, phase, b, club, div, noms):
    """Les matchs de Rosenau dans une poule : [date, équipe, adversaire, lieu, heure, score, division] et la date de l'API."""
    out = []
    for t in b["tours"]:
        na, nb = numero_rosenau(t.get("equa")), numero_rosenau(t.get("equb"))
        if num not in (na, nb):
            continue
        domicile = na == num
        adv = (t.get("equb") if domicile else t.get("equa")) or ""
        if not adv or "exempt" in adv.lower():
            continue                      # journée sans match
        date = date_iso(t.get("datereelle")) or date_iso(t.get("dateprevue"))
        sa, sb = t.get("scorea", ""), t.get("scoreb", "")
        score = ""
        if sa not in ("", "-") and sb not in ("", "-"):
            score = f"{sa}-{sb}" if domicile else f"{sb}-{sa}"
        nom_adv = noms.get(adv) or nom_affiche(adv, club)
        # Calendrier du club (vraie date, lieu, heure) : prioritaire sur la date officielle de la journée
        cal = club.get("calendrier", {}).get(f"{num}|{nom_adv}|{phase}") if phase == 1 else None
        e = club.get("exceptions", {}).get(f"{date}|{num}", {})
        if cal:
            date, lieu, heure = cal
        else:
            domicile = e.get("domicile", domicile)
            lieu = e.get("lieu", "dom" if domicile else "ext")
            hr = re.sub(r"^0", "", t.get("heurereelle", "").replace(":", "h")).replace("h00", "h")
            heure = e.get("heure", hr or (club.get("heures_domicile", {}).get(str(num), "") if domicile else ""))
        out.append([date, num, nom_adv, lieu, heure, score, div])
    return out


def ajouter_phase2(api, p2, aujourd):
    """Calendrier de la phase 2 (donnees/phase2.json) : il fixe l'adversaire, la date, le lieu et l'heure ;
    le score vient toujours de l'API. Chaque match de l'API est rattaché par le nom de l'adversaire, sinon par la date."""
    if not p2:
        return api
    jour = datetime.date.fromisoformat
    cal = [list(c[:5]) + ["", p2["divisions"][str(c[1])]["div"]] for c in p2["matchs"]]
    reste, lies = list(api), {}
    for i, c in enumerate(cal):
        m = next((m for m in reste if m[1] == c[1] and _cle(m[2]) == _cle(c[2])), None)
        if m:
            reste.remove(m)
            lies[i] = m
    paires = sorted((abs((jour(m[0]) - jour(c[0])).days), i, j) for i, c in enumerate(cal) if i not in lies
                    for j, m in enumerate(reste) if m[0] and m[1] == c[1])
    pris = set()
    for _ecart, i, j in paires:
        if i not in lies and j not in pris:
            lies[i] = reste[j]
            pris.add(j)
    for i, m in lies.items():
        cal[i][5] = m[5]
        # joué plus tôt que prévu : la date de l'API remplace celle du calendrier
        if m[5] and cal[i][0] > aujourd.isoformat() >= m[0]:
            cal[i][0] = m[0]
    return cal + [m for j, m in enumerate(reste) if j not in pris]


def phase_des_classements(brut, p2, aujourd):
    """Phase 2 dès que ses poules ont commencé à jouer ; avant, le classement final de la phase 1 reste affiché
    (des poules à 0 point partout n'apprendraient rien)."""
    b1, b2 = brut.get(1) or {}, brut.get(2) or {}
    if not b1 or not b2:
        return 2 if b2 else 1
    commencees = sum(1 for b in b2.values() if any(entier(c.get("joue")) for c in b["classement"]))
    debut = datetime.date.fromisoformat(min(m[0] for m in p2["matchs"])) if p2 else aujourd
    tardif = aujourd >= debut + datetime.timedelta(days=6) and commencees >= 6
    return 2 if len(b2) >= len(b1) and (commencees == len(b2) or tardif) else 1


def construire(brut, club, aujourd=None):
    now = datetime.datetime.now(PARIS)
    aujourd = aujourd or now.date()
    p2 = club.get("phase2") or {}
    divs = {1: club.get("divisions", {}), 2: p2.get("divisions", {})}
    affiche = phase_des_classements(brut, p2, aujourd)
    classements, matchs, api2 = {}, [], []
    for phase in sorted(brut):
        for num, b in sorted(brut[phase].items()):
            d = divs.get(phase, {}).get(str(num), {})
            div = d.get("div") or b["division"]
            noms = noms_phase2(b, p2.get("poules", {}).get(str(num), [])) if phase == 2 else {}
            (api2 if phase == 2 else matchs).extend(lire_matchs(num, phase, b, club, div, noms))
            if phase != affiche:
                continue
            lignes = []
            for i, c in enumerate(sorted(b["classement"], key=lambda c: entier(c.get("clt"), 99)), 1):
                nom = c.get("equipe", "")
                if "exempt" not in nom.lower():
                    lignes.append([entier(c.get("clt"), i), noms.get(nom) or nom_affiche(nom, club), entier(c.get("joue")), entier(c.get("pts"))])
            classements[str(num)] = {"div": div, "poule": d.get("poule", ""), "lignes": lignes}
    matchs += ajouter_phase2(api2, p2, aujourd)
    matchs.sort(key=lambda m: (m[0], m[1]))
    return {"maj": f"mis à jour le {now.day} {MOIS[now.month - 1]} à {now:%H}h{now:%M}", "genere": now.isoformat(timespec="seconds"),
            "source": "API Smartping FFTT", "phase": affiche, "classements": classements, "matchs": matchs}


def comparer(nouveau, site, brut, club, rapport):
    L = [f"# Comparaison API FFTT ↔ site — {datetime.datetime.now(PARIS):%d/%m/%Y %H:%M}", "",
         "_Rapport technique : aucun score ni classement n'est recopié ici, seulement ce qui diffère._", ""]
    tags_c = sorted({k for b in brut.values() for c in b["classement"] for k in c})
    tags_t = sorted({k for b in brut.values() for t in b["tours"] for k in t})
    L += [f"- Balises du classement : {', '.join(tags_c)}", f"- Balises des rencontres : {', '.join(tags_t)}", ""]
    ok_c = tot_c = 0
    noms_inconnus = {}
    L.append("## Classements")
    for k, c in sorted(nouveau["classements"].items(), key=lambda kv: int(kv[0])):
        s = site["classements"].get(k, {"lignes": []})
        a_l, s_l = c["lignes"], s["lignes"]
        diff = []
        for i in range(max(len(a_l), len(s_l))):
            a = a_l[i] if i < len(a_l) else None
            b = s_l[i] if i < len(s_l) else None
            tot_c += 1
            if a == b:
                ok_c += 1
            elif a and b and a[1] != b[1] and a[2:] == b[2:] and a[0] == b[0]:
                brut_nom = next((propre(x.get("equipe")) for x in brut[int(k)]["classement"] if nom_affiche(x.get("equipe"), club) == a[1]), a[1])
                noms_inconnus[brut_nom] = b[1]
                diff.append(f"ligne {i + 1} : nom « {a[1]} » (API « {brut_nom} ») au lieu de « {b[1]} »")
            elif a and b and a[1] == b[1]:
                champs = [n for n, x, y in zip(("position", "nom", "joués", "points"), a, b) if x != y]
                diff.append(f"ligne {i + 1} ({b[1]}) : {', '.join(champs)} différent(s)")
            else:
                diff.append(f"ligne {i + 1} : équipe différente (API « {a[1] if a else '—'} », site « {b[1] if b else '—'} »)")
        L.append(f"- Équipe {k} : {'identique' if not diff else str(len(diff)) + ' différence(s)'}")
        L += [f"  - {d}" for d in diff]
    L.append("")
    L.append("## Rencontres de Rosenau")
    sm = {(m[0], m[1]): m for m in site["matchs"]}
    am = {(m[0], m[1]): m for m in nouveau["matchs"]}
    ok_m = 0
    for key in sorted(set(sm) | set(am)):
        a, b = am.get(key), sm.get(key)
        if a == b:
            ok_m += 1
            continue
        if not a or not b:
            L.append(f"- {key[0]} équipe {key[1]} : {'absent de l’API' if not a else 'absent du site'}")
            continue
        champs = []
        for n, i in (("adversaire", 2), ("lieu", 3), ("heure", 4), ("score", 5)):
            x = a[i] if i < len(a) else ""
            y = b[i] if i < len(b) else ""
            if x != y:
                champs.append(f"{n} : API « {x} » / site « {y} »" if n != "score" else "score différent")
        L.append(f"- {key[0]} équipe {key[1]} : " + " ; ".join(champs))
    # Diagnostic des dates et heures : appariement par (équipe, adversaire)
    L += ["", "## Dates et heures (appariement par équipe + adversaire)"]
    stats = {"site=prévue": 0, "site=réelle": 0, "heure site=heure réelle": 0, "apparies": 0, "non apparies": 0}
    exemples = []
    for num, b in sorted(brut.items()):
        for t in b["tours"]:
            na, nb = numero_rosenau(t.get("equa")), numero_rosenau(t.get("equb"))
            if num not in (na, nb):
                continue
            adv = nom_affiche(t.get("equb") if na == num else t.get("equa"), club)
            ms = [m for m in site["matchs"] if m[1] == num and m[2] == adv]
            if len(ms) != 1:
                stats["non apparies"] += 1
                continue
            m = ms[0]
            stats["apparies"] += 1
            dp, dr, hr = date_iso(t.get("dateprevue")), date_iso(t.get("datereelle")), t.get("heurereelle", "")
            stats["site=prévue"] += m[0] == dp
            stats["site=réelle"] += m[0] == dr
            h = re.sub(r"^0", "", hr.replace(":", "h")).replace("h00", "h") if hr else ""
            stats["heure site=heure réelle"] += m[4] == h
            if len(exemples) < 12 and (m[0] != dr or m[4] != h):
                exemples.append(f"- équipe {num} ({m[3]}) : site {m[0]} {m[4]} ; API prévue {dp} / réelle {dr} / heure réelle « {hr} »")
    L.append("- " + ", ".join(f"{k} : {v}" for k, v in stats.items()))
    L += exemples
    L.insert(4, f"- **Bilan** : classements {ok_c}/{tot_c} lignes identiques, rencontres {ok_m}/{len(set(sm) | set(am))} identiques.")
    L.insert(5, "")
    if noms_inconnus:
        L += ["", "## Noms d'affichage proposés (API → site)", "```json", json.dumps(noms_inconnus, ensure_ascii=False, indent=1), "```"]
    os.makedirs(os.path.dirname(rapport) or ".", exist_ok=True)
    open(rapport, "w", encoding="utf-8").write("\n".join(L) + "\n")
    print("\n".join(L))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--club", default="donnees/rencontres-club.json")
    ap.add_argument("--sortie")
    ap.add_argument("--comparer")
    ap.add_argument("--rapport", default="rapports/api-fftt-comparaison.md")
    a = ap.parse_args()
    club = charger_club(a.club)
    club["phase2"] = charger_club(os.path.join(os.path.dirname(a.club), "phase2.json"))
    brut, brut_jeunes = lire_api(charger_club(os.path.join(os.path.dirname(a.club), "poules.json")))
    nouveau = construire(brut, club)
    if brut_jeunes is not None:
        nouveau["jeunes"] = construire_jeunes(brut_jeunes, club)
    if getattr(lire_api, "licences", None):
        now = datetime.datetime.now(PARIS)
        nouveau["progressions"] = construire_progressions(lire_api.licences, now, getattr(lire_api, "parties", None), club)
        nouveau["progressions"]["mois_points"] = mois_des_points(nouveau["progressions"], fichier_en_ligne(), now)
    if a.sortie:
        json.dump(nouveau, open(a.sortie, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    if a.comparer:
        comparer(nouveau, json.load(open(a.comparer, encoding="utf-8")), brut.get(nouveau["phase"], {}), club, a.rapport)


if __name__ == "__main__":
    main()
