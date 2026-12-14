# Résultats du TT Rosenau (API FFTT)

Publie automatiquement, toutes les 2 heures, le fichier `donnees.json` lu par le site
[www.ttrosenau.fr](https://www.ttrosenau.fr) (calendrier, résultats, classements des 8 équipes) :

https://rossifiumi.github.io/ttrosenau-resultats/donnees.json

- Scores et classements : **API Smartping de la FFTT** (codes du club dans les secrets `FFTT_ID` et `FFTT_MDP`, jamais écrits ici).
- Informations propres au club (vraie date, lieu, heure des matchs, noms d'affichage, libellés des divisions) : `donnees/rencontres-club.json`.
- Aucun historique : le fichier est recalculé à chaque passage et rien n'est enregistré dans le dépôt (règle de la FFTT : pas de conservation au-delà de 24 h). Si l'API ne répond plus pendant plus de 20 heures, le fichier publié est vidé.
- Codes valables jusqu'au 25/12/2028 : recontacter la FFTT un mois avant.
