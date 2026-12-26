# Contexte du projet — WorldScope (Global Affairs Monitor)

Ce document rassemble le contexte fonctionnel, technique, éditorial et visuel de **WorldScope**, afin de permettre à toute personne de reprendre le développement efficacement.

---

## 1. Vision et positionnement

**WorldScope** est une application web d'observatoire international combinant :
- une **carte mondiale** (globe 3D ou plan 2D) centrée sur l'exploration géopolitique ;
- une **veille d'actualités internationales** multi-sources reliée à la cartographie ;
- des **dossiers pays** alimentés par des sources publiques ;
- un espace **Droit international** (organisations et bibliothèque juridique sourcée) ;
- un espace pédagogique universitaire, **WorldScope Academy**.

### Principes éditoriaux et méthodologiques
- **Transparence des sources** : chaque donnée est reliée à sa source ; les éléments pédagogiques fictifs (études de cas hypothétiques) sont signalés comme tels.
- **Prudence sur le recoupement** : le regroupement d'articles est automatique ; « repris par plusieurs éditeurs » n'est pas une vérification des faits.
- **Prudence juridique** : les rapprochements entre événements d'actualité et textes juridiques sont strictement thématiques ou pédagogiques ; ils ne constituent ni une vérification des faits ni une qualification juridique.
- **Zéro service payant, aucune clé** : un petit serveur Node agrège des sources publiques, sans base de données ni compte. Les données utilisateur restent dans le `localStorage` du navigateur.

---

## 2. Architecture

### 2.1 Vue d'ensemble
```text
sources publiques -> server/ (collecte, normalisation, cache mémoire) -> /api/* -> src/ (React)
```
- Le même gestionnaire `handleApi` sert l'API en développement et en prévisualisation (middleware Vite) et en production (`server/index.ts`, qui sert aussi `dist/` avec en-têtes de sécurité, CSP et compression).
- Le serveur exécute directement le TypeScript avec Node et n'importe du front que les types (`src/api/types.ts`, contrat entre les deux).
- Cache mémoire avec service de la valeur périmée pendant le rafraîchissement : actualités 5 min, aléas 10 min, données pays 24 h, taux de change 6 h.
- Côté client : routage par fragment (`#/page/id`), pages chargées à la demande, réponses d'API partagées (`src/api/client.ts`), état local (`src/lib/storage.ts`).
- PWA : `public/sw.js` met en cache l'interface, les fonds géographiques et les dernières réponses d'API (production uniquement).

### 2.2 Pipeline d'actualités
1. Lecture de 53 flux (35 titres de presse, 13 institutions, 5 ONG ; `server/sources.ts`).
2. Géolocalisation par un gazetteer local de 203 pays et territoires (noms, gentilés, villes, zones, acteurs).
3. Catégorisation par mots-clés : Diplomatie, Humanitaire, Sécurité, Politique, Économie, Environnement, Autre.
4. Regroupement des articles par événement, y compris entre français et anglais.
5. Niveau de recoupement : source unique, source institutionnelle ou plusieurs éditeurs indépendants (les flux d'un même groupe ne se corroborent pas).

Conservation en mémoire : 7 jours pour la presse, 21 jours pour les institutions et ONG.

### 2.3 Espaces
Navigation : **World Monitor**, **International Law**, **Academy** et **Système** ; recherche globale (`⌘K` / `Ctrl+K` ou `/`), raccourcis `g` puis une lettre, aide `?`.

| Page | Contenu |
| --- | --- |
| Monde | Globe 3D (`react-globe.gl`) ou carte 2D (Leaflet), filtres catégorie / texte / période / nombre de sources, 5 calques, chronologie, tendances, fiche de sélection. 10 passages maritimes documentés |
| Dossier pays | Onglets Vue d'ensemble, Institutions, Économie & société, Déplacements, Actualités, Diplomatie & organisations, Histoire, Droit, Sources |
| Actualités | Liste filtrable, fiche événement (articles, chronologie, pays, repères juridiques, événements similaires) |
| Briefing | Revue de presse (à la une, suivis, aléas majeurs, par région et par thème), export Markdown |
| Ma veille | Suivis (pays, régions, organisations, mots-clés), enregistrements et notes, historique, notifications, export CSV / Markdown, sauvegarde et restauration JSON |
| Comparateur | Jusqu'à 7 pays sur 19 indicateurs de la Banque mondiale |
| Organisations | 37 fiches, comparaison de deux organisations, appartenances par pays |
| Bibliothèque | 47 textes, 13 matières, articles clés, décisions (CIJ, CPI, Cour européenne des droits de l'homme, TIDM), frise, favoris, notes, export JSON |
| Academy | 10 onglets : tableau de bord, 13 parcours, fiches, flashcards (variante SM-2), 133 QCM, examen, 24 études de cas (18 affaires réelles, 6 hypothèses fictives), glossaire de 140 termes, événement & droit, ma bibliothèque |
| Sources & état | Méthodologie, état de chaque source, construction d'un flux RSS filtré |

---

## 3. Direction artistique et système UI/CSS

L'interface est un **poste de veille** : base neutre froide, surfaces blanches, barre latérale bleu nuit, filets fins de `1px`, un seul accent. La couleur n'apparaît que lorsqu'elle porte une information (catégorie, gravité, recoupement, densité par pays). Pas d'ornement, pas d'ombres lourdes ; le globe 3D reste une vue satellite réaliste sur fond étoilé.

### Variables principales (`src/EditorialShell.css`)
- **Fond** : `--paper: #f4f5f7` ; **surfaces** : `--surface: #fff` ; **filets** : `--line: #dce0e6`
- **Texte** : `--ink: #101828`, secondaire `--secondary: #505a6b`
- **Navigation** : `--nav: #101a29`
- **Accent unique** (actions, sélection, liens) : `--accent: #14539c`, `--accent-soft: #eaf1f9`, `--accent-line: #b9cde6`
- **Sens** : `--safety: #b3261e`, `--humanitarian: #a85d0c`, `--environment: #23707f`, `--neutral: #737c8c`, pays suivi `--country: #27704a`
- **Catégories d'événements** : `CATEGORY_COLORS` dans `src/features/world/worldData.ts`, affichées par `.ws-tag` (carré de couleur et libellé)
- **Focus clavier** : `--focus: #2b7de0`
- **Typographie** : IBM Plex Sans seule, hébergée dans `public/fonts/` (licence OFL), chiffres tabulaires
- **En-têtes de page** : titre de 20 px sur surface blanche, commun à toutes les pages (fin de `EditorialShell.css`)

### Mise en page
- Grand écran :
  1. **Barre latérale gauche** (244 px, repliable à 61 px).
  2. **Zone centrale** : page active ; sur Monde, barre de filtres et carte.
  3. **Colonne droite** (Monde) : tendances, pays ou dossier (304 px, 268 px sous 1120 px, élargie pour un dossier).
- Mobile : barre d'onglets en bas, menu en tiroir, colonne droite sous la carte.

---

## 4. Stack technique et structure du dépôt

### Technologies
- **Front** : React 19, TypeScript (`~7.1.2`), Vite 8, CSS sans framework
- **Cartographie et graphiques** : `react-globe.gl`, `leaflet` / `react-leaflet`, `recharts`
- **Serveur** : Node.js 24.2+ (`node:http`), `fast-xml-parser`
- **Icônes** : `lucide-react`
- **Qualité** : Vitest (logique serveur et front), Oxlint, Prettier, GitHub Actions
- **Déploiement** : `Dockerfile` en deux étapes, image `node:24-alpine`, contrôle de santé sur `/api/health`
- **Cloudflare** : variante sans serveur permanent ; `cloudflare/snapshot.ts` précalcule l'API dans GitHub Actions (`.github/workflows/data.yml`, release `data`), `cloudflare/worker.ts` la sert par plages d'octets

Les scripts, variables d'environnement et endpoints sont décrits dans le [README](./README.md).

### Arborescence des fichiers clés
```text
.
├── index.html
├── vite.config.ts            # Branche l'API sur Vite (dev et preview)
├── Dockerfile
├── .github/workflows/ci.yml
├── public/                   # Manifeste, service worker, icônes, fonts/, geo/ (frontières, textures, ciel)
├── server/
│   ├── index.ts              # Serveur de production (statique + API)
│   ├── api.ts                # Routes, limitation de débit, compression, ETag
│   ├── http.ts               # Requêtes sortantes, cache, état des sources
│   ├── sources.ts            # Liste des flux
│   ├── news.ts / parse.ts    # Collecte et lecture des flux, événements, RSS de sortie
│   ├── cluster.ts / lexicon.ts / categorize.ts / text.ts
│   ├── geo.ts / gazetteer.ts # Géolocalisation
│   ├── countries.ts          # Dossiers pays et comparaison
│   └── hazards.ts            # Aléas naturels
└── src/
    ├── main.tsx / App.tsx    # Entrée, shell, service worker
    ├── api/                  # Types partagés et client
    ├── lib/                  # Routage, stockage, veille, formats
    ├── shell/                # Barre latérale, recherche globale, raccourcis, mobile
    └── features/
        ├── world/            # Globe, carte 2D, filtres, tendances
        ├── country/          # Dossier pays et comparateur
        ├── news/             # Actualités, briefing, veille, sources
        ├── law/              # Organisations et bibliothèque juridique
        └── academy/          # Academy et ses contenus
```

---

## 5. Sources de données externes

| Source | Usage | Accès |
| --- | --- | --- |
| Flux RSS de 53 sources (France 24, RFI, Le Monde, BBC, ONU, UE, CICR, etc.) et API des actualités de l'OMS | Actualités | Serveur |
| USGS, GDACS, NASA EONET | Séismes, alertes et aléas naturels | Serveur |
| Banque mondiale (API v2) | Liste des pays, 19 indicateurs | Serveur |
| Wikidata (SPARQL) | Institutions, langues, monnaies, relations, organisations, chronologie | Serveur |
| Wikipédia (résumés en français) | Présentation du pays | Serveur |
| HCR (statistiques) | Réfugiés, demandeurs d'asile, déplacés internes | Serveur |
| Frankfurter | Taux de change | Serveur |
| Natural Earth, textures du globe, ciel étoilé | Frontières et fond 3D | Fichiers locaux (`public/geo/`) |
| Tuiles CARTO / OpenStreetMap | Fond de la carte 2D | Navigateur |
| IBM Plex Sans | Typographie | Fichiers locaux (`public/fonts/`) |
| Textes, organisations, contenus Academy, passages maritimes | Corpus curé avec liens officiels | Données locales (`src/features/`) |

Les images d'articles sont chargées par le navigateur depuis les sites des éditeurs.

---

## 6. Limites connues et pistes

### Limites
- Le classement automatique peut se tromper : regroupement abusif, pays manqué, catégorie discutable.
- La couverture dépend des flux disponibles (français et anglais seulement) ; ce n'est pas une archive.
- Cache et historique des événements sont en mémoire : ils repartent de zéro au redémarrage, et la limitation de débit vaut par instance.
- Les données utilisateur ne sont pas synchronisées entre appareils (sauvegarde JSON manuelle depuis Ma veille).
- Les notifications ne partent que lorsque l'application est ouverte (pas de push).
- Les contenus juridiques, institutionnels et pédagogiques sont saisis à la main et doivent être revérifiés périodiquement.
- Le paquet de la page Monde reste lourd (environ 2,1 Mo, 590 Ko gzippé, surtout Three.js) et déclenche l'avertissement de taille de Vite.
- Les tests couvrent la logique, pas l'interface.

### Pistes
1. Persister l'archive des événements (fichier ou SQLite).
2. Alléger le chargement de la page Monde (différer le globe 3D).
3. Héberger les polices localement.
4. Ajouter des tests d'interface sur les parcours principaux.
5. Élargir les langues des flux et la couverture des régions peu représentées.
