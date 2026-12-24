#!/usr/bin/env python3
"""Construit les données « calendrier, résultats, classements » du site à partir de l'API Smartping.

Format produit = celui du JSON `ttr-donnees` du site :
  {"maj": "...", "classements": {"1": {"div", "poule", "lignes": [[pos, nom, joués, points], …]}, …},
   "matchs": [["AAAA-MM-JJ", équipe, "adversaire", "dom"|"salle"|"ext", "heure", "score Rosenau d'abord"], …]}

Informations propres au club (pas dans l'API) : donnees/rencontres-club.json
  - noms d'affichage des équipes adverses, libellés des divisions, heures et lieux des matchs à domicile,
    exceptions (match inversé, salle des sports, horaire particulier).

Usage :
  resultats.py --sortie fichier.json          → écrit les données (à ne pas conserver plus de 24 h)
  resultats.py --comparer donnees/calendrier.json --rapport rapports/api-fftt-comparaison.md
                                               → compare avec le site, sans rien conserver de l'API
"""
import argparse
import datetime
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from smartping import CLUB, PARIS, Smartping, equipes_championnat, numero_rosenau, propre  # noqa: E402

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


def lire_api():
    api = Smartping()
    if not api.initialiser():
        raise SystemExit("Connexion refusée par l'API.")
    brut = {}
    for num, (d1, poule, libdiv) in sorted(equipes_championnat(api).items()):
        clt = [enfants(c) for c in api.appel("xml_result_equ.php", action="classement", auto="1", D1=d1, cx_poule=poule).findall("classement")]
        tours = [enfants(t) for t in api.appel("xml_result_equ.php", auto="1", D1=d1, cx_poule=poule).findall("tour")]
        brut[num] = {"division": libdiv, "classement": clt, "tours": tours}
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
        for i, c in enumerate(sorted(b["classement"], key=lambda c: int(c.get("clt") or 99)), 1):
            lignes.append([int(c.get("clt") or i), nom_jeune(c.get("equipe"), club), int(c.get("joue") or 0), int(c.get("pts") or 0)])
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
    phase = 2 if maintenant.month <= 7 else 1
    debut_phase = debut_saison if phase == 1 else datetime.date(aujourd.year, 1, 1)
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
        return [[j["nom"], j["pts"], j[cle]] + (j["b_" + cle] or []) for j in l]
    def perf_club(cle):
        l = [j for j in joueurs if j[cle]]
        if not l:
            return None
        j = max(l, key=lambda j: (j[cle][0], j[cle][1]))
        return [j["nom"]] + j[cle]
    return {"phase": phase, "mois_points": MOIS[maintenant.month - 1], "mois": top("mois"), "saison": top("saison"),
            "perf_phase": perf_club("perf_phase"), "perf_saison": perf_club("perf_saison")}


def ajouter_phase2(matchs, p2):
    """Calendrier de la phase 2 (donnees/phase2.json) : complète la liste tant que l'API ne donne pas ces matchs,
    puis fixe l'adversaire, la date, le lieu et l'heure ; le score vient toujours de l'API. 7e valeur = division."""
    if not p2:
        return matchs
    jour = datetime.date.fromisoformat
    div = lambda e: p2["divisions"][str(e)]["div"]
    anciens = [m for m in matchs if m[0] < "2027-01-01"]
    api = [m for m in matchs if m[0] >= "2027-01-01"]
    out = []
    for c in p2["matchs"]:
        proche = [m for m in api if m[1] == c[1] and abs((jour(m[0]) - jour(c[0])).days) <= 6]
        m = min(proche, key=lambda x: abs((jour(x[0]) - jour(c[0])).days)) if proche else None
        if m:
            api.remove(m)
        out.append(c[:5] + [m[5] if m and len(m) > 5 else "", div(c[1])])
    reste = [m for m in api if "exempt" not in m[2].lower()]
    return anciens + out + [(m + [""])[:6] + [div(m[1])] for m in reste]


def construire(brut, club):
    divs = club.get("divisions", {})
    heures = club.get("heures_domicile", {})
    exc = club.get("exceptions", {})
    classements, matchs = {}, []
    for num, b in sorted(brut.items()):
        lignes = []
        for i, c in enumerate(sorted(b["classement"], key=lambda c: int(c.get("clt") or 99)), 1):
            lignes.append([int(c.get("clt") or i), nom_affiche(c.get("equipe"), club), int(c.get("joue") or 0), int(c.get("pts") or 0)])
        d = divs.get(str(num), {})
        classements[str(num)] = {"div": d.get("div", b["division"]), "poule": d.get("poule", ""), "lignes": lignes}
        for t in b["tours"]:
            na, nb = numero_rosenau(t.get("equa")), numero_rosenau(t.get("equb"))
            if num not in (na, nb):
                continue
            date = date_iso(t.get("datereelle")) or date_iso(t.get("dateprevue"))
            domicile = na == num
            adv = t.get("equb") if domicile else t.get("equa")
            sa, sb = t.get("scorea", ""), t.get("scoreb", "")
            score = ""
            if sa not in ("", "-") and sb not in ("", "-"):
                score = f"{sa}-{sb}" if domicile else f"{sb}-{sa}"
            nom_adv = nom_affiche(adv, club)
            prevue = date_iso(t.get("dateprevue"))
            phase = 1 if prevue[5:7] >= "08" else 2
            # Calendrier du club (vraie date, lieu, heure) : prioritaire sur la date officielle de la journée
            cal = club.get("calendrier", {}).get(f"{num}|{nom_adv}|{phase}")
            e = exc.get(f"{date}|{num}", {})
            if cal:
                date, lieu, heure = cal
            else:
                if "domicile" in e:
                    domicile = e["domicile"]
                lieu = e.get("lieu", "dom" if domicile else "ext")
                hr = t.get("heurereelle", "")
                hr = re.sub(r"^0", "", hr.replace(":", "h")).replace("h00", "h") if hr else ""
                heure = e.get("heure", hr or (heures.get(str(num), "") if domicile else ""))
            m = [date, num, nom_adv, lieu, heure]
            if score:
                m.append(score)
            matchs.append(m)
    matchs = ajouter_phase2(matchs, club.get("phase2"))
    matchs.sort(key=lambda m: (m[0], m[1]))
    now = datetime.datetime.now(PARIS)
    return {"maj": f"mis à jour le {now.day} {MOIS[now.month - 1]} à {now:%H}h{now:%M}", "genere": now.isoformat(timespec="seconds"),
            "source": "API Smartping FFTT", "classements": classements, "matchs": matchs}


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
    brut, brut_jeunes = lire_api()
    nouveau = construire(brut, club)
    if brut_jeunes is not None:
        nouveau["jeunes"] = construire_jeunes(brut_jeunes, club)
    if getattr(lire_api, "licences", None):
        nouveau["progressions"] = construire_progressions(lire_api.licences, datetime.datetime.now(PARIS), getattr(lire_api, "parties", None), club)
    if a.sortie:
        json.dump(nouveau, open(a.sortie, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    if a.comparer:
        comparer(nouveau, json.load(open(a.comparer, encoding="utf-8")), brut, club, a.rapport)


if __name__ == "__main__":
    main()
