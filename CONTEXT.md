# Contexte du projet — WorldScope (Global Affairs Monitor)

Ce document rassemble le contexte fonctionnel, technique, éditorial et visuel de **WorldScope**, afin de permettre à toute personne ou tout assistant de reprendre le développement efficacement.

---

## 1. Vision et positionnement

**WorldScope** est une application web d'observatoire international combinant :
- un **globe 3D interactif** centré sur l'exploration géopolitique ;
- une **veille d'actualités internationales** reliée à la cartographie ;
- des **dossiers pays** alimentés par des sources publiques institutionnelles ;
- un espace **Droit international** (organisations internationales et bibliothèque juridique sourcée) ;
- un espace pédagogique universitaire, **WorldScope Academy**.

### Principes éditoriaux et méthodologiques
- **Transparence des sources** : distinguer systématiquement les données issues de sources externes réelles (France 24 RSS, Banque mondiale, Wikidata, textes officiels) des éléments de démonstration (`demoCountries`, cas pratiques fictifs).
- **Prudence juridique** : les rapprochements entre événements d'actualité et textes juridiques sont strictement thématiques ou pédagogiques ; ils ne constituent ni une vérification des faits ni une qualification juridique.
- **Zéro service payant / pas de backend requis** : les données utilisateur (favoris, préférences de veille, progression et répétition espacée Academy) sont persistées localement dans `localStorage`.

---

## 2. Architecture fonctionnelle

L'application s'articule autour d'une navigation principale divisée en **trois grands espaces** et d'une **recherche globale** accessible via la barre latérale ou **`⌘K` / `Ctrl+K`** :

### 2.1 WORLD MONITOR
- **Monde (`GlobeExplorer`)** :
  - Globe 3D interactif (`react-globe.gl`) avec frontières GeoJSON Natural Earth (`ne_110m_admin_0_countries.geojson`) tracées sur une couche de lignes indépendante (pour éviter le clignotement des contours lors du recentrage).
  - Barre supérieure de filtres : `Tout afficher`, `Conflits armés`, `Droit & Sanctions`, `Humanitaire`, `Territoires & Détroits`.
  - Menu `Calques` (filtrage par mots-clés sur le flux chargé : Enquêtes CPI/CIJ, Détroits maritimes, Frontières contestées, Climat & Ressources) et sélecteur de période (`7j` / `30j` / `Année`).
  - Colonne latérale droite **Flux de veille & Tendances** (largeur 260 px sur grand écran), synchronisée avec les filtres actifs du globe, avec comptage descriptif des publications géolocalisées sur 7 jours.
  - Clic sur un pays : ouverture du **Dossier pays (`CountryDossier`)** dans la colonne droite sans masquer le pays sélectionné sur le globe.
- **Dossier pays (`CountryDossier`)** :
  - 9 onglets : `Présentation`, `Institutions`, `Économie`, `Diplomatie`, `Actualités`, `Histoire`, `Organisations`, `Traités`, `Sources`.
  - Données temps réel issues de l'API **Banque mondiale** (profil pays + 7 indicateurs économiques/démographiques + superficie) et de **Wikidata SPARQL** (institutions, langues, monnaies, relations diplomatiques, organisations, chronologie).
  - Comparateur multi-pays sur les séries Banque mondiale.
  - Titres sans emojis de drapeau dans la fiche pays.
- **Actualités (`NewsWorkspace`)** :
  - Fil international issu du flux RSS France 24, avec recherche, filtres (pays, région, catégorie, favoris), tri chronologique et fiches détaillées reliées au globe.
  - Sur grand écran, le panneau d'actualités s'affiche sur la droite en laissant le globe visible.
- **Ma veille (`WatchWorkspace`)** :
  - Suivi personnalisé par pays, régions, thèmes et organisations, enregistrement d'événements, historique d'actions et préférences de notifications (stockés dans `localStorage` sous `worldscope-watch-preferences-v1`).

### 2.2 INTERNATIONAL LAW
- **Organisations (`OrganizationsWorkspace` + `organizations.ts`)** :
  - 13 fiches institutionnelles (ONU, UE, UA, OTAN, OMC, CIJ, CPI, Conseil de l'Europe, ASEAN, OEA, OMS, UNESCO, OSCE) avec 8 onglets (`Présentation`, `Missions`, `Membres`, `Institutions`, `Textes fondateurs`, `Publications`, `Décisions`, `Actualités`) et liens vers les registres officiels.
- **Bibliothèque juridique (`LegalLibraryWorkspace` + `legalLibrary.ts`)** :
  - 15 textes et instruments majeurs répartis sur 8 matières du droit international (Charte de l'ONU, Statut de la CIJ, Conventions de Vienne 1969 et 1986, Conventions de Genève 1949 et Protocoles I & II, PIDCP, PIDESC, CNUDM, Statut de Rome, Convention sur le génocide, Articles de la CDI sur la responsabilité de l'État, Déclaration de Manille, Convention de La Haye de 1907).
  - Recherche avancée (matière, institution, nature/statut, plage d'années, tri), articles clés, décisions de justice associées (CIJ, CPI, TIDM) et ponts vers les pays, organisations et événements du flux.

### 2.3 ACADEMY
- **WorldScope Academy (`AcademyWorkspace` + `academyData.ts`)** :
  - Espace universitaire comprenant : accueil, fiches juridiques par matière, flashcards avec répétition espacée, 10 QCM corrigés et sourcés, 3 études de cas (1 affaire réelle + 2 hypothèses pédagogiques fictives), questions de réflexion, parcours « Événement & droit », bibliothèque personnelle de favoris et suivi de progression local (`worldscope-academy-v1`).

---

## 3. Direction artistique et système UI/CSS

L'interface adopte une esthétique **« Revue d'analyse / Think Tank éditorial »** (inspiration *Foreign Affairs* / *Le Grand Continent*), claire, calme et structurée par des filets fins de `1px` — sans thème sombre, néons décoratifs, glassmorphism ni ombres lourdes.

### Variables principales (`src/EditorialShell.css`)
- **Fond principal (papier ivoire)** : `--paper: #f8f7f4`
- **Surfaces (sidebars, cartes, panneaux)** : `--surface: #fff`
- **Bordures / filets 1px** : `--line: #e5e2dc`
- **Texte principal (encre)** : `--ink: #141413`
- **Texte secondaire (ardoise)** : `--secondary: #64615c`
- **Accents cartographiques** :
  - Sécurité / Conflits : `--safety: #c83e37`
  - Droit & Sanctions : `#1B365D`
  - Humanitaire : `--humanitarian: #d9822b`
  - Environnement / Territoires & Détroits : `--environment: #3a7d8c`
  - Neutre : `--neutral: #787570`
- **Typographie** :
  - Titres éditoriaux & wordmark : `--editorial-serif` (`Newsreader`, `Source Serif 4`, Georgia, serif)
  - Navigation & corps de texte : `--interface-sans` (`IBM Plex Sans`, Inter, DM Sans, sans-serif)
  - Chiffres, compteurs, dates & raccourcis : `--data-mono` (`IBM Plex Mono`, JetBrains Mono, monospace)

### Mise en page
- Grille à 3 colonnes sur grand écran :
  1. **Sidebar gauche** (252 px, repliable via une poignée latérale).
  2. **Zone centrale** : barre supérieure de filtres/calques/période + globe 3D réaliste sur fond papier `#f8f7f4`.
  3. **Colonne droite** : Flux de veille & Tendances (260 px), Dossier pays (260 px) ou panneau Actualités (306 px).
- Responsive tablette/mobile : tiroir de navigation mobile, barre de filtres défilante sur une ligne, flux/dossier affiché sous le globe sur les écrans étroits.

---

## 4. Stack technique et structure du dépôt

### Technologies
- **Framework** : React 19 + TypeScript (`~7.1.2`)
- **Bundler** : Vite 8 (`vite.config.ts`)
- **Visualisation 3D & cartographie** : `react-globe.gl`, `leaflet` / `react-leaflet`, `recharts`
- **Icônes** : `lucide-react`
- **Linting** : `oxlint`

### Scripts npm
```bash
npm install      # Installer les dépendances
npm run dev      # Serveur de développement Vite (http://localhost:5173)
npm run build    # Vérification TypeScript (tsc -b) + build production (vite build)
npm run preview  # Prévisualisation du build avec proxy RSS actif
npm run lint     # Analyse statique avec oxlint
```

### Arborescence des fichiers clés
```text
.
├── index.html
├── package.json
├── vite.config.ts                 # Proxy /api/news/france24 -> https://www.france24.com/fr/rss
├── CONTEXT.md                     # Ce document de contexte
├── README.md                      # Présentation rapide et démarrage
└── src/
    ├── main.tsx                   # Point d'entrée React
    ├── index.css                  # Base CSS globale
    ├── App.tsx                    # Shell principal, navigation 3 espaces, recherche globale ⌘K, colonne veille
    ├── App.css / AppShell.css     # Styles historiques et socle commun
    ├── EditorialShell.css         # Direction artistique éditoriale, grille 3 colonnes, responsive
    ├── GlobeExplorer.tsx          # Globe 3D, GeoJSON frontières, filtres, calques, caméra et zoom
    ├── CountryDossier.tsx         # Fiche pays (9 onglets), API Banque mondiale, Wikidata SPARQL, comparateur
    ├── data.ts                    # Pays suivis de démonstration et données de démo
    ├── NewsWorkspace.tsx / .css   # Espace Actualités (flux France 24, favoris, fiche article)
    ├── WatchWorkspace.tsx / .css  # Espace Ma veille (suivis personnalisés, localStorage)
    ├── OrganizationsWorkspace.tsx / .css + organizations.ts   # Répertoire de 13 organisations internationales
    ├── LegalLibraryWorkspace.tsx / .css + legalLibrary.ts     # Bibliothèque de 15 textes juridiques
    ├── AcademyWorkspace.tsx / .css + academyData.ts           # WorldScope Academy (fiches, flashcards, QCM, cas)
    └── news/
        ├── types.ts               # Types NewsEvent / NewsProvider
        ├── france24Provider.ts    # Lecteur RSS France 24 + géolocalisation + catégorisation
        └── demoProvider.ts        # Fournisseur de démonstration
```

---

## 5. Sources de données externes et proxy

| Source | Usage | Mécanisme |
| --- | --- | --- |
| **France 24 RSS** (`https://www.france24.com/fr/rss`) | Flux d'actualités internationales, marqueurs du globe, tendances 7j | Proxy Vite `/api/news/france24` défini dans `vite.config.ts` (actif en `dev` et `preview`) |
| **Natural Earth GeoJSON** (`ne_110m_admin_0_countries.geojson`) | Polygones de sélection et couche de lignes des frontières | `fetch` direct côté client dans `GlobeExplorer.tsx` |
| **World Bank API v2** (`api.worldbank.org/v2`) | Liste mondiale des pays, capitale, région, revenu, indicateurs économiques et population | `fetch` direct côté client dans `CountryDossier.tsx` et `france24Provider.ts` |
| **Wikidata SPARQL** (`query.wikidata.org/sparql`) | Institutions, langues, monnaies, relations diplomatiques, organisations et chronologie | `fetch` direct côté client dans `CountryDossier.tsx` |
| **Textes juridiques & organisations** | Corpus de droit international et répertoire institutionnel | Données locales curées (`src/legalLibrary.ts`, `src/organizations.ts`) avec liens vers les sites officiels |

---

## 6. État actuel, correctifs récents et points d'attention

### Correctifs récents déjà appliqués
- Refonte complète en direction artistique éditoriale 3 colonnes (`EditorialShell.css`).
- Réduction de la colonne droite de veille à `260px` (`244px` sous `1180px`) et synchronisation du flux de veille avec les filtres actifs du globe (catégorie, période, calques).
- Déplacement de la fiche pays (`CountryDossier`) dans la colonne droite afin de ne pas recouvrir le pays cliqué sur le globe ; suppression des emojis de drapeau dans les titres de fiches pays.
- Séparation des frontières des pays sur une couche de lignes GeoJSON indépendante (`boundaryPaths`) pour éviter les artefacts visuels au clic.
- Correction de la barre supérieure responsive sur mobile et tablette.
- Renforcement de la limite de zoom rapproché sur le globe (`controls.minDistance = radius * 2.55` dans `src/GlobeExplorer.tsx`).

### Points d'attention / pistes d'amélioration futures
1. **Déploiement en production du proxy RSS** : le proxy `/api/news/france24` fonctionne avec `vite dev` et `vite preview`. Pour un déploiement statique (ex. GitHub Pages, Vercel, Netlify), il faudra une petite route proxy serverless ou un reverse-proxy pour éviter les restrictions CORS sur le flux RSS France 24.
2. **Taille du bundle JavaScript** : `npm run build` passe sans erreur mais Vite émet un avertissement (`> 500 kB`, bundle actuel ~2,48 Mo non gzippé / ~703 Ko gzippé principalement à cause de Three.js / `react-globe.gl`). Un découpage par chargement paresseux (`React.lazy` / `manualChunks`) des espaces secondaires (Academy, Bibliothèque juridique, Organisations, Recharts) réduira le chargement initial.
3. **Vérification visuelle du zoom du globe** : le dernier ajustement (`minDistance = radius * 2.55` dans `src/GlobeExplorer.tsx`) a été compilé avec succès ; il convient de confirmer le confort de zoom à la souris/trackpad dans le navigateur selon l'écran cible.
4. **Métadonnées du projet** : `package.json` (`name`) et `index.html` (`<title>`) portent encore l'identifiant technique du dossier scratch initial (`2026-12-26-presente-toi-et-explique-brievement-f98a5b62`) et pourront être renommés en `worldscope` / `WorldScope — Global Affairs Monitor`.
5. **Couverture de la recherche globale** : la recherche globale (`⌘K`) indexe actuellement les 5 fiches pays de démonstration (`demoCountries`) pour la catégorie « Pays », ainsi que l'ensemble du flux chargé, des organisations, des documents juridiques et des ressources Academy.
