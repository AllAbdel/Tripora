# La température de la mer

La table vit dans `packages/core/src/catalog/mer.ts` : douze normales
mensuelles par destination de bord de mer, en °C, arrondies au degré.

## Source

NOAA OISST v2.1 (« OI SST V2 High Resolution Dataset »), normales 1991–2020 à
maille de 0,25°, fournies par le NOAA PSL, Boulder, Colorado
(<https://psl.noaa.gov/data/gridded/data.noaa.oisst.v2.highres.html>). Domaine
public ; la NOAA demande seulement à être citée, ce que font les mentions
légales et le pied des pages publiques.

Écartée avant elle : NOAA ERSSTv5, maille de 2°. Elle donne la mer au large, et
22 °C à Lisbonne en août quand ses plages sont à 19 °C.

## Refaire la table

1. Télécharger `sst.mon.ltm.1991-2020.nc` (46 Mo) depuis
   `https://downloads.psl.noaa.gov/Datasets/noaa.oisst.v2.highres/`. Il se lit
   avec `h5py`.
2. Pour chaque destination qui a une activité de catégorie `plage`, prendre la
   maille de mer la plus proche de cette plage, à 35 km au plus ; pour une ville
   de bord de mer sans plage au carnet, la plus proche du centre, à 28 km au
   plus. Une maille compte si ses douze mois sont renseignés.
3. Arrondir au degré. Un lac n'est pas la mer : Toronto est retiré à la main.

`packages/core/src/catalog/mer.test.ts` vérifie les saisons et quelques valeurs
connues.
