/* ==========================================================================
   FICHIER UNIQUE À MODIFIER : tout le contenu de ton portfolio est ici.
   Remplace les textes entre guillemets "..." par les tiens.
   Attention : garde les guillemets, les virgules et les crochets [ ] { }.
   Pour afficher un guillemet dans un texte, écris \" (ex : "Il a dit \"bonjour\"").
   Une valeur "" (vide) ou une liste [] (vide) = l'élément n'est pas affiché.
   ========================================================================== */
window.PORTFOLIO = {

  /* ---------- 1. IDENTITÉ (nom, titre, coordonnées) ---------- */
  identite: {
    prenom: "Gwen",                      // Prénom (affiché en gras)
    nom: "POTET",                        // Nom (affiché en rouge, italique)
    initiales: "GP",                     // Logo rond de la barre de navigation
    titre: "BTS Services Informatiques aux Organisations",   // Sous-titre en rouge
    accroche: "Bienvenue sur mon portfolio.",
    email: "",                           // Ex : "gwen@exemple.fr". "" = bouton « Me contacter » masqué
    telephone: "",                       // Ex : "06 00 00 00 00". "" = masqué
    photo: ""                            // Ex : "images/photo.jpg" (voir GUIDE.md). "" = pas de photo
  },

  /* ---------- 2. LIENS & RÉSEAUX SOCIAUX ---------- */
  liens: {
    linkedin: "https://www.linkedin.com/in/gwen-potet-6a98a33b1/",
    github: "",                          // Ex : "https://github.com/ton-pseudo". "" = masqué
    autre: { libelle: "", url: "" }      // Un lien libre (site, etc.). libelle "" = masqué
  },

  /* ---------- 3. CV (bouton « Télécharger mon CV ») ---------- */
  cv: {
    fichier: "gwencv.pdf",               // À déposer à côté de index.html (voir GUIDE.md)
    libelle: "Télécharger mon CV"
  },

  /* ---------- 4. NAVIGATION (onglets du menu) ---------- */
  // id = valeur de data-page dans la page HTML ; href = nom du fichier.
  pages: [
    { id: "accueil",        label: "Accueil",        href: "index.html" },
    { id: "certifications", label: "Certifications", href: "certifications.html" },
    { id: "projets",        label: "Projets",        href: "projets.html" }
  ],

  /* ---------- 5. PRÉSENTATION (accueil : « Qui suis-je ? ») ---------- */
  presentation: {
    paragraphes: [
      "Je m’appelle Gwen Potet. Mon parcours m’a conduit d’un baccalauréat professionnel Commerce au BTS Services Informatiques aux Organisations (SIO), en passant par une mise à niveau et un certificat de cybersécurité.",
      "À compléter : tes qualités, ce qui te passionne dans l’informatique et ton projet professionnel."
    ],
    // Petite carte à côté du texte : libellé + valeur (ajoute ou supprime des lignes)
    faits: [
      { label: "Formation",     valeur: "BTS SIO (Services Informatiques aux Organisations)" },
      { label: "Établissement", valeur: "Lycée Carcouët, Nantes" },
      { label: "Parcours",      valeur: "Bac pro Commerce, mise à niveau BTS, certificat de cybersécurité" }
    ]
  },

  /* ---------- 6. COMPÉTENCES (accueil) ---------- */
  // Liste vide = la section n'apparaît pas. Pour l'activer, remplace [] par par exemple :
  //   [ { categorie: "Réseaux", items: ["Compétence 1", "Compétence 2"] } ]
  competences: [],

  /* ---------- 7. FORMATIONS (du plus récent au plus ancien) ---------- */
  formations: [
    {
      periode: "2025 – 2026",
      titre: "BTS SIO – 1re année",
      lieu: "Lycée Carcouët · Nantes",
      description: "Première année du BTS Services Informatiques aux Organisations.",
      points: [],
      enCours: false                     // true = badge « En cours »
    },
    {
      periode: "2024 – 2025",
      titre: "Mise à niveau BTS",
      lieu: "Lycée Nicolas Appert",
      description: "Année de mise à niveau pour préparer l’entrée en BTS.",
      points: ["Durée : 1 an"],
      enCours: false
    },
    {
      periode: "2024 – 2025",
      titre: "Certificat de cybersécurité",
      lieu: "Lycée Nicolas Appert",
      description: "Formation en cybersécurité suivie en parallèle de la mise à niveau.",
      points: ["Durée : 1 an"],
      enCours: false
    },
    {
      periode: "2021 – 2024",
      titre: "Baccalauréat professionnel Commerce",
      lieu: "Lycée Brossaud-Blancho · Saint-Nazaire",
      description: "Baccalauréat professionnel Commerce.",
      points: ["Durée : 3 ans"],
      enCours: false
    }
  ],

  /* ---------- 8. EXPÉRIENCES PROFESSIONNELLES ---------- */
  // periode: "" = aucune date affichée. Ajoute des missions dans la liste quand tu veux.
  experiences: [
    {
      periode: "",
      type: "Stage",
      poste: "Stagiaire",
      entreprise: "Laboratoire de mathématiques Jean Leray",
      missions: [],
      enCours: false
    },
    {
      periode: "",
      type: "Job d’été",
      poste: "Mise en rayon",
      entreprise: "E.Leclerc",
      missions: ["Participation à la mise en place et au rangement des produits en magasin"],
      enCours: false
    }
  ],

  /* ---------- 9. CERTIFICATIONS (page « Certifications ») ---------- */
  // annee : "" = pas d'année affichée.
  // logo  : chemin d'une image placée dans le dossier images/ (ex : "images/unity.png"),
  //         OU un SVG complet écrit directement ("<svg ...>...</svg>"). "" = pas de logo.
  //         Si le fichier image est introuvable, le logo est simplement masqué.
  // lien  : URL du certificat / de l'attestation, ou "" (pas de lien).
  certifications: [
    {
      annee: "",
      titre: "Unity – Bases du moteur et développement de jeu",
      organisme: "Unity",
      description: "Acquisition des bases du logiciel Unity, gestion de la physique et des collisions, et assemblage d’éléments pour concevoir un petit jeu fonctionnel.",
      logo: "images/unity.png",
      lien: ""
    },
    {
      annee: "",
      titre: "SecNumacadémie – MOOC Cybersécurité",
      organisme: "ANSSI (SecNumacadémie)",
      description: "Apprentissage des fondamentaux de la cybersécurité et des bonnes pratiques de protection : création et gestion de mots de passe uniques et complexes, sécurisation des accès et des données.",
      logo: "images/secnumacademie.png",
      lien: ""
    }
  ],

  /* ---------- 10. PROJETS (page « Projets ») ---------- */
  projets: [
    {
      annee: "",                         // Ex : "2025", ou "" si tu ne veux pas d'année
      titre: "Projet de câblage",
      outils: "",                        // Ex : "Câblage réseau" (affiché à côté de l'année)
      description: "Résumé du projet à rédiger à partir de ton PDF (envoie-le-moi dans la conversation).",
      objectifs: [],                     // Ex : ["Premier objectif", "Second objectif"]
      elementsTechniques: [],            // Ex : ["Élément technique 1", "Élément technique 2"]
      image: "",                         // Ex : "images/cablage.jpg", ou ""
      lien: "",                          // Lien externe optionnel (GitHub, démo), ou ""
      pdf: "projet-cablage.pdf",         // PDF complet téléchargé par le bouton. "" = pas de bouton
      pdfLibelle: "En savoir plus"
    }
  ]
};
