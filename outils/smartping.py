"""Client minimal de l'API Smartping (FFTT) — codes lus dans FFTT_ID / FFTT_MDP, jamais affichés."""
import datetime
import hashlib
import hmac
import os
import re
import string
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from zoneinfo import ZoneInfo

BASE = "https://apiv2.fftt.com/mobile/pxml/"
PARIS = ZoneInfo("Europe/Paris")
CLUB = "06680125"


def serie_fixe(ident):
    """Numéro de série stable de 15 caractères [A-Z0-9], toujours le même pour un même code appli."""
    n = int(hashlib.sha256(("ttrosenau.fr|" + ident).encode("utf-8")).hexdigest(), 16)
    alphabet = string.ascii_uppercase + string.digits
    return "".join(alphabet[(n // 36 ** i) % 36] for i in range(15))


class Smartping:
    def __init__(self, ident=None, mdp=None, base=BASE):
        self.id = (ident or os.environ.get("FFTT_ID", "")).strip()
        self.mdp = (mdp or os.environ.get("FFTT_MDP", "")).strip()
        self.base = base
        if not self.id or not self.mdp:
            raise SystemExit("Secrets FFTT_ID / FFTT_MDP absents.")
        # Documentation FFTT (Smartping 2.0, p. 2 et 5) : un numéro de série PERMANENT par utilisateur,
        # 15 caractères [A-Z0-9], initialisé une fois puis passé à chaque requête. Notre « utilisateur »
        # est la tâche de publication du site : numéro fixe, calculé à partir du code appli (ou FFTT_SERIE).
        self.serie = (os.environ.get("FFTT_SERIE") or serie_fixe(self.id)).strip().upper()

    def _signature(self):
        tm = datetime.datetime.now(PARIS).strftime("%Y%m%d%H%M%S%f")[:-3]
        cle = hashlib.md5(self.mdp.encode("utf-8")).hexdigest()
        tmc = hmac.new(cle.encode("utf-8"), tm.encode("utf-8"), hashlib.sha1).hexdigest()
        return {"serie": self.serie, "tm": tm, "tmc": tmc, "id": self.id}

    def appel(self, script, **params):
        q = dict(params)
        q.update(self._signature())
        url = self.base + script + "?" + urllib.parse.urlencode(q)
        req = urllib.request.Request(url, headers={"User-Agent": "TT-Rosenau-site/1.0 (ttrosenau.fr)"})
        with urllib.request.urlopen(req, timeout=30) as r:
            brut = r.read()
        texte = brut.decode("iso-8859-1", "replace")
        m = re.search(r'encoding="([^"]+)"', texte[:100])
        if m and m.group(1).lower() in ("utf-8", "utf8"):
            texte = brut.decode("utf-8", "replace")
        texte = re.sub(r"^<\?xml[^>]*\?>", "", texte.strip())
        return ET.fromstring(texte)

    def initialiser(self):
        x = self.appel("xml_initialisation.php")
        return (x.findtext("appli") or "").strip() == "1"


def propre(t):
    return re.sub(r"\s+", " ", (t or "")).strip()


def numero_rosenau(nom):
    m = re.match(r"ROSENAU TT\s+(\d+)\b", propre(nom), re.I)
    return int(m.group(1)) if m else None


def equipes_championnat(api):
    """Les équipes du championnat de France par équipes masculin : {num: (D1, cx_poule, libdivision)}."""
    x = api.appel("xml_equipe.php", numclu=CLUB, type="M")
    res = {}
    for e in x.findall("equipe"):
        num = numero_rosenau(e.findtext("libequipe"))
        if not num or "championnat de france par equipes" not in (e.findtext("libepr") or "").lower().replace("é", "e"):
            continue
        lien = urllib.parse.parse_qs(e.findtext("liendivision") or "")
        res.setdefault(num, ((lien.get("D1") or [""])[0], (lien.get("cx_poule") or [""])[0], propre(e.findtext("libdivision"))))
    return res


def poules_par_phase(api):
    """Championnat de France par équipes masculin : {phase: {num: (D1, cx_poule, libdivision)}}.
    L'API donne les deux phases dans la même liste, la phase 1 d'abord (vu le 29/12/2026). Une équipe déjà engagée
    dont la poule n'existe pas encore n'a pas de lien : elle est laissée de côté."""
    res = {}
    for e in api.appel("xml_equipe.php", numclu=CLUB, type="M").findall("equipe"):
        nom = propre(e.findtext("libequipe"))
        num = numero_rosenau(nom)
        if not num or "championnat de france par equipes" not in (e.findtext("libepr") or "").lower().replace("é", "e"):
            continue
        m = re.search(r"phase\s*(\d)", nom, re.I)
        lien = urllib.parse.parse_qs(e.findtext("liendivision") or "")
        d1, poule = (lien.get("D1") or [""])[0], (lien.get("cx_poule") or [""])[0]
        if d1 and poule:
            res.setdefault(int(m.group(1)) if m else 1, {}).setdefault(num, (d1, poule, propre(e.findtext("libdivision"))))
    return res
