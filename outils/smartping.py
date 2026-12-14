"""Client minimal de l'API Smartping (FFTT) — codes lus dans FFTT_ID / FFTT_MDP, jamais affichés."""
import datetime
import hashlib
import hmac
import os
import random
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


class Smartping:
    def __init__(self, ident=None, mdp=None, base=BASE):
        self.id = (ident or os.environ.get("FFTT_ID", "")).strip()
        self.mdp = (mdp or os.environ.get("FFTT_MDP", "")).strip()
        self.base = base
        self.serie = "".join(random.choice(string.ascii_uppercase + string.digits) for _ in range(15))
        if not self.id or not self.mdp:
            raise SystemExit("Secrets FFTT_ID / FFTT_MDP absents.")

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
