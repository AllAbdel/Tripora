# Les chemins par la terre et par la mer

Les tables vivent dans `packages/core/src/catalog/mers.ts`, le calcul dans
`packages/core/src/chemins.ts`. Elles évitent de proposer le car de Paris à
Tunis, et font passer une voiture par le tunnel, un car par le ferry.

## Comment un chemin se trouve

1. `TERRES` dit sur quelle île sans pont se trouve un point ; tout le reste est
   « le continent ».
2. Deux points d'une même terre se rejoignent tout droit, sauf si la ligne coupe
   une des `MERS` — ou une frontière fermée, tracée de la même façon.
3. Sinon, on passe de relais en relais (`RELAIS`), et d'une terre à l'autre par
   les seuls `PASSAGES` qu'empruntent les cars et les trains.
4. Une ligne de `LIGNES_DE_FERRY` s'ajoute quand elle raccourcit franchement le
   chemin, ou quand il n'y en a pas d'autre.

## Vérifier après un changement

Les tracés sont grossiers, au milieu de l'eau. Ils ont été comparés, pour les
66 570 couples « départ, destination » à moins de 1 600 km, au plus court chemin
sur une grille de terre :

- contours : [Natural Earth](https://www.naturalearthdata.com/), terres au
  1:10 000 000 (domaine public), telles que les distribue le paquet
  `world-atlas` (`land-10m.json`) ;
- grille au dixième de degré, une case étant de la terre si son centre y est ;
- à la main, sur la grille : les ponts et tunnels que le dixième de degré efface
  (Øresund, Grand Belt, Bosphore, Djerba, Bahreïn, Penang…), et les frontières
  fermées effacées de la terre.

Au 1er janvier 2027, les deux sont d'accord sur l'existence d'un chemin dans
64 417 cas (97 %), et l'écart de longueur dépasse 30 % dans 64 cas. Ce qui reste
s'explique : le ferry Tarifa–Tanger, que la grille ne connaît pas ; Ischia et
Roatán, qu'elle colle à la côte ; la Syrie, que nos chemins évitent exprès ; des
baies de quelques kilomètres.

`chemins.test.ts` garde les cas connus (Nice–Ajaccio, Paris–Hammamet, Fès–Oran,
Bari–Dubrovnik) et vérifie que chaque ligne de ferry relie bien deux rives.

## Les prix

Un ferry à pied coûte 30 €, plus 40 centimes par kilomètre jusqu'à 250 km, puis
15 centimes, aller et retour, sans cabine. C'est un ordre de grandeur, calé sur
les lignes citées dans `docs/SOURCES.md` : l'écran dit « estimation ». Les
passages ont chacun leur prix, relevé à la main.
