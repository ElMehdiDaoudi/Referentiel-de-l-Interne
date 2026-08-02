# Référentiel de l'Interne — mini-site (HTML/CSS/JS statique)

Site 100% statique (aucun serveur/backend requis) prêt à héberger sur **GitHub Pages**.

## Contenu
- `index.html` — accueil, grille des spécialités
- `pathologies.html` — base des pathologies (par spécialité)
- `ordonnances.html` — ordonnances types en **DCI**, organisées par spécialité puis pathologie
- `medicaments.html` — fiche par DCI : mécanisme d'action, indications, contre-indications, remarques, noms/prix/présentations au Maroc (indicatif)
- `css/style.css` — thème sombre violet, mobile-first
- `js/data-medicaments.js` — base de données des médicaments (à éditer/enrichir)
- `js/data-ordonnances.js` — spécialités, pathologies, ordonnances (à éditer/enrichir)
- `js/app.js` — recherche + rendu des pages (vanilla JS, aucune dépendance)

## Héberger sur GitHub Pages
1. Créez un repo GitHub (ex. `mes-ordonnances`) et poussez tout le contenu de ce dossier à la racine.
2. Dans **Settings → Pages**, choisissez la branche `main` et le dossier `/root`.
3. Votre site sera disponible à `https://<votre-utilisateur>.github.io/mes-ordonnances/`.

Aucune build step n'est nécessaire : tout tourne en JS pur dans le navigateur.

## Enrichir les données
- Ajoutez un médicament dans `MEDICAMENTS` (`js/data-medicaments.js`) avec un `id` unique.
- Ajoutez une pathologie dans `PATHOLOGIES` (`js/data-ordonnances.js`) avec une `specialite` existante.
- Ajoutez une ordonnance dans `ORDONNANCES` en référençant `pathologie` (id) et chaque ligne via `med` (id du médicament).

## ⚠️ Avertissement
Contenu compilé à partir d'un support de cours et de connaissances générales, à des fins **pédagogiques**. Les DCI, mécanismes, indications, contre-indications, noms de marques et prix (Maroc) sont donnés à titre indicatif et doivent être vérifiés (RCP/notice officielle, Vidal Maroc, référentiels nationaux, pharmacien) avant toute utilisation clinique réelle.
