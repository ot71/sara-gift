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

Le portail, le compte à rebours, la célébration, la fleur, les vœux, le cœur, le cadeau et la lettre précèdent le film. Les photos du film défilent automatiquement avec des fondus et un léger mouvement. Le message défile à son propre rythme. Une dernière page présente l’invitation pour demain.

Le lecteur propose une pause, une reprise, un curseur et une lecture intégrale. Avec la préférence de mouvement réduit, les photos changent sans animation et le texte défile par étapes. La lecture peut être mise en pause pour lire à son rythme. La piste Bent Nass d’Ahmed Soultan accompagne uniquement le film final. Elle démarre à son ouverture lorsque le navigateur autorise la lecture. Un bouton permet de la lancer si nécessaire. Le lecteur permet de régler le volume et de mettre la musique en pause.

## Personnaliser

- `src/config/saraConfig.ts` regroupe la date, les couleurs et les durées.
- `src/data/saraPhotos.ts` contient les chemins et les descriptions des photos.
- `src/data/saraMessages.ts` contient les messages, le générique et l’invitation.
- `src/data/scenes.ts` définit l’ordre des chapitres.

Ouvrir `/?preview=1` pour accéder aux outils d’aperçu. Le film est disponible avec `/?preview=1&scene=final` et l’invitation avec `/?preview=1&scene=invitation`.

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
