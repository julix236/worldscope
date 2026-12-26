# WorldScope — Global Affairs Monitor

Observatoire international : un globe 3D et une carte 2D reliés à un fil d'actualités recoupé, des dossiers pays sourcés, un espace Droit international et un espace pédagogique, WorldScope Academy.

Architecture, sources de données, principes éditoriaux et limites connues : **[CONTEXT.md](./CONTEXT.md)**.

## Fonctionnalités

**World Monitor**
- Monde : globe 3D ou carte 2D, filtres (catégorie, période 24 h / 7 j / 30 j, nombre de sources, texte), calques (actualités, aléas naturels, passages maritimes, densité par pays, pays suivis), chronologie et tendances.
- Dossiers pays en 9 onglets (Banque mondiale, Wikidata, Wikipédia, HCR, Frankfurter).
- Actualités : 53 flux RSS en français et en anglais, regroupés par événement, géolocalisés, avec niveau de recoupement.
- Briefing : revue de presse exportable en Markdown.
- Ma veille : suivis, événements enregistrés, notes, notifications, export et sauvegarde des données.
- Comparateur : jusqu'à 7 pays (saisie manuelle limitée à 5, le G7 en compte 7).

**International Law**
- 37 organisations et juridictions, avec comparaison de membres et recherche par pays.
- Bibliothèque de 47 textes sur 13 matières, avec frise chronologique, favoris et notes.

**Academy**
- Parcours, fiches, flashcards à répétition espacée, 133 QCM, examen, 24 études de cas, glossaire de 140 termes, lien événement et droit.

**Transverse** : recherche globale (`⌘K` / `Ctrl+K` ou `/`), raccourcis clavier (`?`), page Sources et état, installation comme application (PWA) avec consultation hors ligne des données en cache.

## Démarrage

Node.js 24.2 ou plus récent.

```bash
npm install
npm run dev
```

L'application et l'API sont servies sur `http://localhost:5173`. Aucune clé n'est nécessaire.

## Scripts

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur Vite avec l'API |
| `npm run build` | Vérification TypeScript puis build de production |
| `npm start` | Serveur de production (`dist/` et API) |
| `npm run preview` | Prévisualisation Vite du build, avec l'API |
| `npm run typecheck` | Vérification TypeScript |
| `npm test` | Tests Vitest |
| `npm run lint` | Oxlint |
| `npm run format` | Prettier |

La CI (`.github/workflows/ci.yml`) exécute lint, typecheck, tests et build.

## Production

```bash
npm run build
npm start          # http://127.0.0.1:8787
```

Avec Docker :

```bash
docker build -t worldscope .
docker run -p 8787:8787 worldscope
```

L'hébergement doit exécuter le serveur Node et lui permettre de joindre les sources externes : un hébergement statique seul ne suffit pas.

### Cloudflare Workers (offre gratuite)

Sans serveur permanent : le workflow `Données` exécute `server/` dans GitHub Actions (actualités et aléas toutes les 30 minutes, fiches pays chaque nuit) et publie les réponses dans la release `data`. Le Worker (`cloudflare/worker.ts`) sert le site et relaie ces fichiers.

```bash
gh workflow run data.yml -f task=countries   # première publication
gh workflow run data.yml -f task=live
npm run deploy                                # après chaque changement du site
```

`DATA_URL` dans `wrangler.jsonc` désigne le dépôt d'où viennent les données. GitHub suspend les tâches planifiées après 60 jours sans activité sur le dépôt.

## Variables d'environnement

| Variable | Défaut | Rôle |
| --- | --- | --- |
| `PORT` | `8787` | Port d'écoute |
| `HOST` | `127.0.0.1` (`0.0.0.0` dans l'image Docker) | Adresse d'écoute |
| `CONTACT_URL` | absent | Adresse de contact ajoutée au `User-Agent` (Wikimedia limite les clients sans contact à 10 requêtes par minute). Variable de dépôt pour le workflow `Données` |
| `TRUST_PROXY` | absent | À `1` derrière un proxy inverse : lit `X-Forwarded-For` et `X-Forwarded-Proto` |

## API

Lecture seule (`GET`, `HEAD`), sans authentification, limitée par adresse (rafale de 60 requêtes puis 4 par seconde). Les erreurs sont renvoyées en JSON `{ "error": "..." }`. Contrat de types : `src/api/types.ts`.

| Route | Réponse |
| --- | --- |
| `/api/news` | Événements regroupés et état des flux |
| `/api/hazards` | Aléas naturels (USGS, GDACS, NASA EONET) |
| `/api/countries` | Liste des pays et territoires |
| `/api/countries/:iso3` | Dossier d'un pays |
| `/api/compare?iso3=FRA,DEU` | Indicateurs de 1 à 7 pays |
| `/api/feed.xml?country=SDN&category=Humanitaire` | Flux RSS agrégé, paramètres facultatifs |
| `/api/health` | État des sources interrogées |
