# Sara — Expérience 2027

Un parcours romantique en React et Vite, avec dix chapitres, un film de 14 photos et une invitation finale.

## Démarrer

Installer Node.js 22.18 ou supérieur, puis lancer depuis ce dossier.

~~~sh
npm install
npm run dev
~~~

Ouvrir l’adresse affichée par Vite. Pour produire et prévisualiser une version de production.

~~~sh
npm run build
npm run preview
~~~

## Parcours

Après le portail, les scènes se succèdent automatiquement. La célébration, les compliments, les vœux, le cœur, le cadeau et la lettre se révèlent au fil du récit. Le film final fait défiler les 14 photos et le message avant l’invitation pour demain.

Une commande permet de mettre le film en pause et de le reprendre. Bent Nass d’Ahmed Soultan accompagne uniquement le film final. Si le navigateur bloque la lecture automatique, la commande musique permet de la lancer. Avec la préférence de mouvement réduit, le texte avance par étapes et les transitions sont atténuées.

## Personnaliser

- `src/config/saraConfig.ts` regroupe la date, les couleurs et les durées.
- `src/data/saraPhotos.ts` contient les chemins et les descriptions des photos.
- `src/data/saraMessages.ts` contient les messages, le générique et l’invitation.
- `src/data/scenes.ts` définit l’ordre des chapitres.

Pour un aperçu direct, le film est disponible avec `/?preview=1&scene=final` et l’invitation avec `/?preview=1&scene=invitation`.

## Vérifications

~~~sh
npm test
npm run build
npm run smoke
node scripts/check-webgl.mjs
~~~

Les tests navigateur utilisent Chrome ou Edge. Définir `CHROME_PATH` si nécessaire. Les captures sont enregistrées dans `artifacts/`.

## Déploiement

Le projet peut être importé dans Vercel avec le preset Vite, la commande `npm run build` et le dossier de sortie `dist`. Les photographies personnelles sont incluses dans le projet et deviennent accessibles aux visiteurs si le site est publié publiquement.
