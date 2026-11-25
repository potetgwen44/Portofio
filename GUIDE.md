# Guide de personnalisation de ton portfolio

## 1. Structure du dossier

```
portfolio/
├── index.html            Page d'accueil (présentation, compétences, formations, expériences)
├── certifications.html   Page des certifications
├── projets.html          Page des projets
├── gwencv.pdf            ← TON CV (à ajouter toi-même, voir §4)
├── style.css             Couleurs et design
├── theme.js              Thème clair/sombre partagé entre les pages
├── app.js                Construit les pages (tu n'as pas à le modifier)
├── data/
│   └── content.js        ← TOUT TON CONTENU EST ICI
└── images/               ← Tes photos et images de projets
```

**Règle d'or : pour changer un texte, ouvre `data/content.js`. Pas besoin de toucher aux fichiers .html.**
Garde bien les guillemets `"..."`, les virgules entre éléments et les crochets `[ ]` `{ }`.
Pour un guillemet dans un texte : `\"`.

## 2. Modifier tes informations (`data/content.js`)

| Je veux changer… | Section du fichier | Exemple |
|---|---|---|
| Prénom, nom, sous-titre, phrase d'accroche, e-mail, téléphone, ville | `identite` | voir ci-dessous |
| LinkedIn, GitHub, autre lien | `liens` | idem |
| Texte du bouton ou nom du CV | `cv` | idem |
| Paragraphes « Qui suis-je ? » et petite carte | `presentation` | idem |
| Compétences | `competences` | idem |
| Formations (anciennes et actuelle) | `formations` | idem |
| Expériences pro | `experiences` | idem |
| Certifications | `certifications` | idem |
| Projets | `projets` | idem |

**Nom et sous-titre** — avant :
```js
prenom: "Gwen",
nom: "POTET",
titre: "Votre formation actuelle · Votre poste",
```
après :
```js
prenom: "Gwen",
nom: "POTET",
titre: "BTS SIO SISR · Alternant technicien systèmes",
```

**Ajouter une expérience** : copie un bloc `{ ... },` dans `experiences` et colle-le à la suite (n'oublie pas la virgule entre deux blocs) :
```js
{
  periode: "2024",
  type: "Stage",
  poste: "Technicien support",
  entreprise: "Société Exemple · Laval",
  missions: ["Support utilisateurs", "Installation de postes"],
  enCours: false
},
```
Même principe pour une formation, une certification, un projet ou une compétence.
**Supprimer** = effacer le bloc `{ ... },` entier. Mets `enCours: true` pour afficher le badge rouge « En cours » (une seule fois par liste, de préférence sur le premier élément).

**Masquer une information** : mets `""` (ex. `telephone: ""` ou `github: ""`). Elle disparaît du site.
**Masquer une section entière** (ex. compétences) : remplace son contenu par `[]` → `competences: [],`.

## 3. Images

1. Place tes fichiers dans le dossier `images/` (formats conseillés : `.jpg`, `.png`, `.webp`, moins de 500 Ko).
2. Référence-les dans `data/content.js` :
   - Photo de profil : `photo: "images/photo.jpg"` (dans `identite`). Format portrait 4/5 conseillé.
   - Image de projet : `image: "images/projet1.png"` (dans le projet concerné).
3. Respecte exactement le nom du fichier, majuscules et extension comprises.

## 4. Bouton « Télécharger mon CV »

1. Renomme ton CV en **`gwencv.pdf`** (exactement, en minuscules).
2. Place-le **dans le dossier `portfolio/`, à côté de `index.html`** (ce site est en HTML simple : il n'y a pas de dossier `public`).
3. Le bouton rouge de l'accueil et le lien « CV (PDF) » du pied de page le téléchargent sous ce nom.
4. Si tu utilises un autre nom de fichier, change `fichier: "gwencv.pdf"` dans la section `cv`.

> Tant que `gwencv.pdf` n'est pas dans le dossier, le bouton mène à une erreur « fichier introuvable ». Je n'ai pas ton CV, il faut donc l'ajouter toi-même.

## 5. Couleurs

Fichier : `style.css`, tout en haut.

```css
:root{            /* thème SOMBRE */
  --bg:#080808;   /* fond */
  --accent:#e50914; /* rouge */
  ...
}
[data-theme="light"]{   /* thème CLAIR */
  --bg:#f6f4f4;
  --accent:#d00812;
  ...
}
```
Exemple : pour un rouge plus foncé en mode sombre, remplace `#e50914` par `#b20710`
(et ajuste aussi `--accent-soft` et `--glow` si tu veux le même ton : mêmes nombres RGB).
Précaution : ne change que les valeurs après les `:`, garde le `;` à la fin de chaque ligne.

## 6. Changer les textes fixes et les titres

- Titres de sections (« Qui suis-je ? », « Mon parcours de formation »…), « Me découvrir », « Me contacter » : fichier `app.js`, cherche le texte avec Ctrl+F et modifie-le **entre les guillemets**.
- Nom de l'onglet (ex. « Projets ») : section `pages` de `data/content.js`, champ `label`.

## 7. Ajouter ou supprimer une rubrique (page)

**Supprimer** : retire sa ligne dans `pages` (`data/content.js`) et supprime le fichier `.html` correspondant.

**Ajouter** (ex. « Veille ») :
1. Duplique `projets.html` et renomme la copie `veille.html`.
2. Dans cette copie, change `data-page="projets"` en `data-page="veille"`.
3. Ajoute dans `pages` : `{ id: "veille", label: "Veille", href: "veille.html" },`
4. Dans `app.js`, trouve le bloc `var views={ ... }` et ajoute une ligne, par exemple `veille:projets` pour réutiliser l'affichage des projets, ou une nouvelle fonction si tu veux une présentation différente.

## 8. Thème clair / sombre

- Le bouton soleil/lune est dans la barre de navigation de toutes les pages.
- Première visite : le thème du système (clair ou sombre) est utilisé. Ensuite ton choix est mémorisé, et il est transmis de page en page (`?theme=dark` dans les liens, normal).
- Précaution : ne supprime pas `<script src="theme.js"></script>` dans le `<head>` des pages.

## 9. Mettre en ligne

Envoie tout le dossier `portfolio/` (avec `gwencv.pdf` et `images/`) sur un hébergeur de sites statiques : GitHub Pages, Netlify (glisser-déposer le dossier), Cloudflare Pages… La page d'entrée doit rester `index.html`.

## 10. Récapitulatif des modifications

- Nouvelle identité noir (#080808) et rouge (#E50914) avec halos rouges, sphère de points rouge, animations douces et effets au survol.
- Thème clair/sombre avec icône soleil/lune, détection du thème système, mémorisation et conservation entre les pages.
- Bouton « Télécharger mon CV » (accueil + pied de page) pointant vers `gwencv.pdf`.
- Menu identique sur toutes les pages, page active surlignée, menu burger sur mobile.
- Tout le contenu regroupé dans `data/content.js` ; ajout d'une section Compétences ; nom, liens LinkedIn et coordonnées centralisés.
- Pages construites à partir de ces données (`app.js`) au lieu de textes écrits dans chaque fichier HTML.
