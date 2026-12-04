# Guide de personnalisation du portfolio de Gwen Potet

## 1. Structure du dossier (site HTML simple : il n'y a pas de dossier `public`)

```
portfolio/
├── index.html              Accueil (présentation, formations, expériences)
├── certifications.html     Page Certifications
├── projets.html            Page Projets
├── gwencv.pdf              ← TON CV (à déposer toi-même)
├── projet-cablage.pdf      ← PDF DU PROJET DE CÂBLAGE (à déposer toi-même)
├── style.css               Couleurs et design
├── theme.js                Thème clair/sombre partagé entre les pages
├── app.js                  Construit les pages (en principe, rien à modifier)
├── data/content.js         ← TOUT TON CONTENU EST ICI
└── images/                 ← Tes photos et images
```

**Règle d'or : pour changer un texte, ouvre `data/content.js`.**
Garde les guillemets `"..."`, les virgules entre éléments et les crochets `[ ]` `{ }`. Pour un guillemet dans un texte : `\"`.
Une valeur `""` ou une liste `[]` vide masque l'élément.

## 2. Où déposer les PDF et comment vérifier

| Document | Où le déposer | Nom exact | Chemin dans le code |
|---|---|---|---|
| CV | à côté de `index.html` | `gwencv.pdf` | `cv.fichier: "gwencv.pdf"` |
| Projet de câblage | à côté de `index.html` | `projet-cablage.pdf` | `pdf: "projet-cablage.pdf"` (dans le projet) |

Si tu préfères un sous-dossier (ex. `documents/`), place-y les PDF et écris `"documents/gwencv.pdf"` et `"documents/projet-cablage.pdf"`. Le nom de fichier téléchargé reste celui du PDF.

**Vérifier les deux téléchargements** :
1. Place les deux PDF dans le dossier, ouvre `index.html` dans ton navigateur.
2. Clique sur « Télécharger mon CV » (accueil) : le fichier `gwencv.pdf` doit se télécharger.
3. Va sur la page Projets, clique sur « En savoir plus » : `projet-cablage.pdf` doit se télécharger.
4. Si tu obtiens « fichier introuvable », le nom ou l'emplacement du PDF ne correspond pas : vérifie les majuscules et l'extension `.pdf`.
5. Refais le test sur ton téléphone une fois le site en ligne.

## 3. Modifier le contenu (fichier `data/content.js`)

**3.1 Prénom et nom** — section `identite` :
```js
prenom: "Gwen",   →   prenom: "Gwen",
nom: "POTET",     →   nom: "POTET",
```
Change aussi `initiales: "GP"` (logo rond du menu) si besoin.

**3.2 Présentation** — section `presentation`. Remplace le second paragraphe « À compléter… » par ton texte :
```js
"À compléter : tes qualités…"  →  "Curieux et rigoureux, j’aime comprendre comment fonctionnent les systèmes."
```
(Cet exemple est seulement illustratif : écris ce qui te correspond.)

**3.3 Formations** — section `formations`, du plus récent au plus ancien. Chaque formation est un bloc `{ ... },` : modifie `periode`, `titre`, `lieu`, `description`, `points`. Pour ajouter, copie un bloc entier, colle-le à sa place chronologique, sans oublier la virgule. `enCours: true` affiche le badge rouge « En cours » (utile le jour où tu changes d'année).

**3.4 Expériences** — section `experiences`. Les dates sont vides car tu ne les as pas communiquées : ajoute-les avec `periode: "Été 2023"` par exemple. Ajoute des missions dans `missions: ["…", "…"]`.

**3.5 Compétences** — section `competences`, vide pour l'instant (la section n'apparaît donc pas). Pour l'activer :
```js
competences: [
  { categorie: "Réseaux", items: ["Compétence 1", "Compétence 2"] }
],
```

**3.6 Projet de câblage** — dans `projets`, bloc « Projet de câblage » : `description` (résumé), `objectifs`, `elementsTechniques`, `annee`, `outils`, `image`.
Exemple :
```js
objectifs: ["Objectif 1", "Objectif 2"],
elementsTechniques: ["Élément 1", "Élément 2"],
image: "images/cablage.jpg",
```
Le bouton « En savoir plus » vient de `pdf` et `pdfLibelle`. Je n'ai pas reçu ton PDF : le résumé reste donc à rédiger (envoie-moi le PDF et je le fais).

**3.7 Ajouter un nouveau projet** : copie le bloc `{ … }` du projet de câblage, ajoute une virgule entre les deux blocs, change les textes, mets `pdf: ""` si tu n'as pas de PDF (le bouton disparaît).

**3.8 Certifications** — section `certifications`, vide pour l'instant. Pour ajouter :
`{ annee: "2025", titre: "Nom", organisme: "Organisme", description: "…", lien: "" },`

**3.9 Contact** — `identite.email` et `identite.telephone` (vides = masqués) ; réseaux dans `liens`.

## 4. Images
1. Dépose tes fichiers dans `images/` (`.jpg`, `.png`, `.webp`, moins de 500 Ko).
2. Référence-les : `photo: "images/photo.jpg"` (dans `identite`) ou `image: "images/cablage.jpg"` (dans un projet).
3. Respecte exactement le nom, majuscules et extension compris.

## 5. Couleurs — fichier `style.css`, tout en haut
```css
:root{ --bg:#080808; --accent:#e50914; ... }          /* thème sombre */
[data-theme="light"]{ --bg:#f6f4f4; --accent:#d00812; ... }   /* thème clair */
```
Exemple : rouge plus foncé en sombre → `--accent:#b20710;`. Ne modifie que les valeurs après `:` et garde le `;`.

## 6. Ajouter ou supprimer une rubrique
- **Supprimer** : retire sa ligne dans `pages` (`data/content.js`) et supprime le fichier `.html`.
- **Ajouter** (ex. « Veille ») : duplique `projets.html` en `veille.html`, change `data-page="projets"` en `data-page="veille"`, ajoute `{ id: "veille", label: "Veille", href: "veille.html" },` dans `pages`, puis dans `app.js` ajoute une ligne dans `var views={ … }` (ex. `veille:projets,` pour réutiliser l'affichage des projets).

## 7. Textes fixes et titres
Titres de sections (« Qui suis-je ? », « Mon parcours de formation »…) : `app.js`, cherche le texte avec Ctrl+F et modifie-le entre les guillemets. Noms d'onglets : `pages` → `label`.

## 8. Thème clair / sombre
Bouton soleil/lune dans le menu de chaque page. Première visite : thème du système ; ensuite ton choix est mémorisé et suit la navigation (`?theme=` dans les liens, c'est normal). Ne supprime pas `<script src="theme.js">` dans les pages.

## 9. Récapitulatif des modifications de cette mise à jour
- Formations réelles ajoutées en timeline (BTS SIO 1re année, mise à niveau, certificat de cybersécurité, Bac pro Commerce), de la plus récente à la plus ancienne ; le certificat est présenté comme une formation suivie, pas comme un diplôme.
- Expériences ajoutées : stage au laboratoire Jean Leray (sans mission ni date inventée), job d'été E.Leclerc (mise en rayon).
- Carte « Projet de câblage » avec bouton « En savoir plus » qui télécharge `projet-cablage.pdf` (résumé à rédiger après lecture de ton PDF).
- Nom, formation et parcours intégrés à l'accueil ; ancien contenu d'exemple retiré (e-mail, ville, certifications, compétences vides plutôt qu'inventés).
- Le bouton « Télécharger mon CV », le thème, la navigation et l'affichage mobile sont conservés.
