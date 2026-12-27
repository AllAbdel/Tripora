# Les photos du site

Une photo par destination, servie par Tripora sur les pages publiques et
l'accueil. Elles vivent dans `apps/web/photos/`, **hors de `public/`** : le
build du site les copie, celui de l'application mobile non (60 Mo pour rien).

| Dossier | Taille | Usage |
|---|---|---|
| `photos/480/<id>.webp` | 480 × 360 | cartes |
| `photos/1200/<id>.webp` | 1200 × 750 | bandeau de la page de destination, image de partage |
| `photos/site/` | 960 et 1920 px, captures | accueil |

Les crédits sont dans `src/seo/photos.donnees.ts` (fichier Commons, auteur,
licence, adresse de la licence). Ils s'affichent sur la page de la destination
et sur `/credits-photos`. `photos.test.ts` vérifie que fichiers et crédits se
répondent.

## Changer ou ajouter une photo

1. La choisir sur Wikimedia Commons, sous licence libre : en largeur, sans
   montage ni carte, sans personne reconnaissable au premier plan, et qui
   montre le lieu lui-même.
2. Télécharger une taille de 1280 px ou plus, puis :

   ```sh
   for t in 480:360:46 1200:750:26; do IFS=: read -r l h q <<< "$t"
     ffmpeg -y -i original.jpg \
       -vf "scale=$l:$h:force_original_aspect_ratio=increase:flags=lanczos,crop=$l:$h,hqdn3d=1.5:1.5:0:0" \
       -c:v libwebp -preset photo -compression_level 6 -quality "$q" -map_metadata -1 \
       "photos/$l/<id>.webp"
   done
   ```

   (`convert` d'ImageMagick ignore souvent `-quality` en WebP : vérifier le
   poids, autour de 25 et 80 Ko.)
3. Écrire la ligne du crédit dans `photos.donnees.ts`, dans l'ordre
   alphabétique des identifiants.

L'accueil reprend Dubrovnik (`accueil-*`) et les Lofoten (`depart-*`) : s'ils
changent, corriger aussi la phrase de la page des crédits
(`creditsPhotos`, `pagesPubliques.ts`).

## Refaire les captures de l'accueil

`node scripts/captures-du-site.mjs` (mode d'emploi en tête du script), puis
réduire chaque PNG :

```sh
ffmpeg -y -i captures/voyage.png -vf scale=1440:960:flags=lanczos \
  -c:v libwebp -preset text -quality 78 photos/site/capture-voyage.webp
# programme, carte et valise : scale=960:720
```
