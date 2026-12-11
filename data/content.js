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
    initiales: "GP",                     // Initiales du logo de la barre de navigation (si logoNav est vide)
    logoNav: "images/gwen.png",          // Image du logo de la barre de navigation. "" = afficher les initiales
    titre: "BTS Services Informatiques aux Organisations",   // Sous-titre en rouge
    accroche: "Bienvenue sur mon portfolio.",
    email: "",                           // Ex : "gwen@exemple.fr". "" = bouton « Me contacter » masqué
    telephone: "",                       // Ex : "06 00 00 00 00". "" = masqué
    photo: "images/gwen.png",            // Photo affichée en haut de « Qui suis-je ? ». "" = pas de photo
    legendePhoto: "C’est moi"            // Texte sous la photo. "" = pas de légende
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
  // Ordre d'affichage = ordre de la liste (ici : deuxième année puis première année).
  // Chaque carte est cliquable et ouvre une fenêtre de détail (modale).
  // annee         : badge affiché sur la carte, ex : "Première année" ou "Deuxième année".
  // periode       : ex : "2026" ou "2026 – 2027" (affiché dans la fenêtre de détail). "" = masqué.
  // enCours       : true = badge rouge « En cours » ; false = pas de badge.
  // titre, organisme : titre complet et organisme.
  // logo          : image dans images/ (ex : "images/unity.png") OU un SVG complet
  //                 ("<svg ...>...</svg>"). "" = pas de logo. Image introuvable = logo masqué.
  // tags          : petits badges de mots-clés (fenêtre de détail). [] = masqués.
  // images        : galerie d'aperçus, [] = galerie masquée. Plusieurs images s'affichent côte à côte.
  //                 Deux formes possibles pour chaque image :
  //                 • adaptée au thème : { srcClair: "images/xxxC.png", srcSombre: "images/xxxS.png", legende: "…" }
  //                   (C = thème clair, S = thème sombre ; la bonne version s'affiche selon le thème actif)
  //                 • image unique : { src: "images/xxx.png", legende: "…" }
  // description   : résumé court affiché sur la carte et dans la fenêtre.
  // presentation  : paragraphe « Présentation ».
  // contenu       : liste « Contenu de la certification ».
  // appris        : liste « Ce que j'ai appris ».
  // difficultes, bilan : textes du bloc « Difficultés rencontrées et bilan »
  //                 Chaque rubrique vide ("" ou []) est simplement masquée.
  // lien          : URL du certificat / de l'attestation, ou "" (pas de lien).
  certifications: [
    {
      annee: "Deuxième année",
      periode: "2026 – 2027",
      enCours: true,
      titre: "TryHackMe — Pratique de la cybersécurité",
      organisme: "TryHackMe",
      logo: "images/tryhackme.png",
      tags: ["TryHackMe", "Cybersécurité", "Réseaux", "Linux & Windows", "Web Hacking", "Defensive Security"],
      images: [
        { srcClair: "images/tryhackmeC.jpg", srcSombre: "images/tryhackmeS.jpg", legende: "Modules validés à 100 % sur mon profil TryHackMe" }
      ],
      description: "Entraînement pratique à la cybersécurité en deuxième année (7 modules validés à 100 %) : fondamentaux réseaux, systèmes d’exploitation, sécurité défensive et web hacking.",
      presentation: "Dans le cadre de ma deuxième année de BTS SIO (SISR), j’utilise la plateforme TryHackMe pour compléter mes cours par de la pratique intensive sur des environnements virtuels interactifs. L’avantage majeur de ces formations est l’apprentissage par la pratique (« hands-on ») : chaque notion théorique est immédiatement testée sur des machines réelles et des scénarios guidés, permettant de comprendre concrètement comment fonctionne une attaque et comment sécuriser un système.",
      contenu: [
        "Computer Fundamentals et Operating Systems Basics : architecture matérielle et fonctionnement des systèmes d’exploitation",
        "Network Fundamentals : modèles réseaux, adressage, protocoles et circulation des données",
        "Defensive Security : détection d’intrusions, analyse d’incidents et protection des infrastructures",
        "Web Hacking : découverte des mécanismes web et des vulnérabilités courantes",
        "Start Your Cyber Security Journey et Build Your Cyber Security Career : méthodologie, métiers et bonnes pratiques de la cybersécurité"
      ],
      appris: [
        "Faire le lien direct entre l’administration systèmes/réseaux et la sécurité opérationnelle (vision offensive et défensive)",
        "Manipuler des environnements virtuels en autonomie et diagnostiquer le comportement d’un réseau ou d’un OS face à une menace",
        "Acquérir une méthodologie structurée d’analyse, de recherche d’indices et de résolution de problèmes techniques",
        "Progresser à mon rythme grâce à des parcours progressifs qui valident chaque compétence par la pratique",
        "Comprendre le fonctionnement des requêtes web et des vulnérabilités courantes (Web Hacking), ainsi que les bases de la surveillance et réponse aux incidents (Defensive Security)"
      ],
      difficultes: "Certains labs demandent de croiser plusieurs compétences techniques simultanément (réseau, systèmes, logique web) et de chercher la bonne approche en autonomie lorsque les indications deviennent plus légères.",
      bilan: "7 modules déjà complétés à 100 % et un entraînement continu tout au long de ma deuxième année, offrant un vrai plus concret pour mes futures missions d’administrateur systèmes et réseaux.",
      lien: ""
    },
    {
      annee: "Première année",
      periode: "2026",
      enCours: false,
      titre: "OpenClassrooms — Développement Web & Sécurité Numérique",
      organisme: "OpenClassrooms",
      logo: "images/openclassrooms.png",
      tags: ["WordPress 6", "CMS", "Développement Web", "Sécurité numérique"],
      images: [
        { srcClair: "images/sitewordpressC.png", srcSombre: "images/sitewordpressS.png", legende: "Cours terminé : Créez votre premier site avec WordPress 6 (démarré le 20 janv. 2026)" },
        { srcClair: "images/basesecnumC.png", srcSombre: "images/basesecnumS.png", legende: "Cours terminé : Découvrez les bases de la sécurité numérique (démarré le 8 janv. 2026)" }
      ],
      description: "Validation de deux cours certifiants en première année : création d’un site complet sous WordPress 6 et maîtrise des bases de la sécurité numérique.",
      presentation: "Réalisation de deux formations en ligne sur OpenClassrooms durant ma première année pour acquérir des compétences pratiques en création de site web avec un CMS et consolider mes bases en sécurité informatique.",
      contenu: [
        "Cours terminé : « Créez votre premier site avec WordPress 6 » (Développement — démarré le 20 janv. 2026)",
        "Cours terminé : « Découvrez les bases de la sécurité numérique » (Cybersécurité — démarré le 8 janv. 2026)",
        "Installation, configuration et personnalisation d’un site sous WordPress 6",
        "Bonnes pratiques de protection des comptes, appareils et données personnelles"
      ],
      appris: [
        "Concevoir, structurer et administrer un site web complet sous WordPress 6 (thèmes, pages, extensions)",
        "Mettre en place les réflexes essentiels d’hygiène numérique pour sécuriser ses usages en ligne"
      ],
      difficultes: "Prendre en main l’organisation des réglages et de la mise en page sous WordPress 6 lors de la première configuration.",
      bilan: "Deux cours validés à 100 % en première année avec mise en pratique directe sur la création de site et la sécurisation numérique.",
      lien: ""
    },
    {
      annee: "Première année",
      periode: "2025 – 2026",
      enCours: false,
      titre: "Unity — Découverte du moteur de jeu",
      organisme: "Unity",
      logo: "images/unity.png",
      tags: ["Unity", "Moteur 3D", "Collisions", "Level Design", "Assets"],
      images: [],
      description: "Découverte du moteur Unity en première année sans programmation : compréhension de la physique, gestion des collisions et assemblage d’assets pour créer une base de jeu.",
      presentation: "J’ai découvert le fonctionnement du moteur de jeu Unity en construisant un début de jeu sans écrire de code. L’objectif était de prendre en main l’éditeur, de comprendre comment les objets interagissent entre eux et d’assembler des éléments visuels pour créer un environnement jouable.",
      contenu: [
        "Prise en main de l’interface et de l’éditeur Unity (scènes, hiérarchie, inspecteur d’objets)",
        "Compréhension de la physique dans les jeux vidéo (gravité, corps rigides)",
        "Gestion des collisions et des zones de contact entre les éléments",
        "Importation, placement et assemblage d’assets pour construire un niveau"
      ],
      appris: [
        "Comprendre la logique spatiale d’un moteur de jeu et l’organisation d’une scène",
        "Configurer les boîtes de collision (Colliders) pour empêcher le joueur de traverser le décor ou déclencher des interactions",
        "Assembler et agencer des assets cohérents pour donner forme à un début de jeu fonctionnel sans coder"
      ],
      difficultes: "La principale difficulté est apparue dès que j’ai voulu aller plus loin et ajouter des mécaniques plus complexes : cela nécessitait d’utiliser le langage C#, que je ne maîtrise pas, ce qui m’a bloqué sur les interactions avancées.",
      bilan: "J’ai réussi à poser les bases d’un jeu en assemblant des assets et en paramétrant correctement les collisions. Cette expérience m’a permis de bien comprendre l’envers du décor d’un jeu vidéo et la frontière entre la conception visuelle/physique et la logique programmée.",
      lien: ""
    },
    {
      annee: "Première année",
      periode: "2025 – 2026",
      enCours: false,
      titre: "SecNumacadémie — MOOC Cybersécurité de l’ANSSI",
      organisme: "ANSSI · SecNumacadémie",
      logo: "images/secnumacademie.png",
      tags: ["Cybersécurité", "ANSSI", "Authentification", "Hygiène numérique", "Protection des données"],
      images: [],
      description: "Acquisition des fondamentaux de la cybersécurité en première année : gestion des mots de passe, sécurisation des postes et bonnes pratiques de protection numérique.",
      presentation: "Suivi du MOOC officiel de l’ANSSI (SecNumacadémie) afin d’acquérir les bases indispensables de la sécurité des systèmes d’information et d’adopter les bons réflexes de protection au quotidien comme en entreprise.",
      contenu: [
        "Panorama de la sécurité des systèmes d’information (menaces, acteurs, enjeux)",
        "Sécurité de l’authentification (mots de passe uniques et complexes, gestionnaires, double authentification)",
        "Sécurité sur Internet (navigation, messagerie, hameçonnage / phishing)",
        "Sécurité du poste de travail et du nomadisme (mises à jour, sauvegardes, supports amovibles)"
      ],
      appris: [
        "Créer et gérer des mots de passe robustes, uniques et complexes pour chaque service",
        "Identifier les principales attaques courantes (ingénierie sociale, phishing) et appliquer les contre-mesures adaptées",
        "Sécuriser un poste de travail et protéger les données sensibles"
      ],
      difficultes: "Assimiler l’ensemble des bonnes pratiques et du vocabulaire technique propre à la sécurité des systèmes d’information sur l’ensemble des modules.",
      bilan: "Validation des fondamentaux de la cybersécurité recommandés par l’ANSSI, directement applicables dans mon parcours d’administration systèmes et réseaux.",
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
