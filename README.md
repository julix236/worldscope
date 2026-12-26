# WorldScope — Global Affairs Monitor

Observatoire international interactif associant un **globe 3D**, un **fil d'actualités géolocalisées**, des **dossiers pays sourcés**, un espace **Droit international** et **WorldScope Academy**.

Pour la documentation complète (architecture, direction artistique, sources de données, état d'avancement et pistes d'évolution), consulter **[CONTEXT.md](./CONTEXT.md)**.

## Espaces principaux

- **WORLD MONITOR** : globe 3D interactif avec filtres/calques/périodes, flux de veille et tendances (7j), dossiers pays (Banque mondiale & Wikidata), actualités (RSS France 24) et espace *Ma veille*.
- **INTERNATIONAL LAW** : répertoire de 13 organisations internationales et bibliothèque juridique de 15 textes et instruments majeurs reliés aux juridictions et aux événements.
- **ACADEMY** : fiches de révision, flashcards à répétition espacée, QCM sourcés, études de cas et parcours *Événement & droit*.

## Lancer le projet en local

```bash
npm install
npm run dev
```

L'application est ensuite accessible sur `http://localhost:5173`.

## Commandes utiles

```bash
npm run build    # Compilation TypeScript + build de production Vite
npm run preview  # Prévisualisation du build avec le proxy RSS
npm run lint     # Vérification Oxlint
```
