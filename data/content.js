/* ==========================================================================
   FICHIER UNIQUE À MODIFIER : tout le contenu de ton portfolio est ici.
   Remplace les textes entre guillemets "..." par les tiens.
   Attention : garde les guillemets, les virgules et les crochets [ ] { }.
   Pour afficher un guillemet dans un texte, écris \" (ex : "Il a dit \"bonjour\"").
   ========================================================================== */
window.PORTFOLIO = {

  /* ---------- 1. IDENTITÉ (nom, titre, coordonnées) ---------- */
  identite: {
    prenom: "Gwen",                      // Prénom (affiché en gras)
    nom: "POTET",                        // Nom (affiché en rouge, italique)
    initiales: "GP",                     // Logo rond de la barre de navigation
    titre: "Votre formation actuelle · Votre poste",   // Sous-titre en rouge
    accroche: "Une phrase d’accroche : qui tu es et ce que tu recherches.",
    ville: "Nantes, France",
    email: "vous@exemple.fr",
    telephone: "",                       // Laisse "" pour ne pas l’afficher
    photo: ""                            // Ex : "images/photo.jpg" (voir GUIDE.md). "" = pas de photo
  },

  /* ---------- 2. LIENS & RÉSEAUX SOCIAUX ---------- */
  liens: {
    linkedin: "https://www.linkedin.com/in/gwen-potet-6a98a33b1/",
    github: "",                          // Ex : "https://github.com/ton-pseudo". "" = masqué
    autre: { libelle: "", url: "" }      // Un lien libre (site, Malt, etc.). libelle "" = masqué
  },

  /* ---------- 3. CV (bouton « Télécharger mon CV ») ---------- */
  cv: {
    fichier: "gwencv.pdf",               // Le PDF doit être placé à côté de index.html
    libelle: "Télécharger mon CV"
  },

  /* ---------- 4. NAVIGATION (onglets du menu) ---------- */
  // id = valeur de data-page dans la page HTML ; href = nom du fichier.
  pages: [
    { id: "accueil",        label: "Accueil",        href: "index.html" },
    { id: "certifications", label: "Certifications", href: "certifications.html" },
    { id: "projets",        label: "Projets",        href: "projets.html" }
  ],

  /* ---------- 5. PRÉSENTATION (page d’accueil : « Qui suis-je ? ») ---------- */
  presentation: {
    paragraphes: [
      "Premier paragraphe : ton prénom, ce qui te passionne et ce qui t’a mené vers ton domaine.",
      "Second paragraphe : tes qualités, ta façon de travailler et ton projet professionnel."
    ],
    // Petite carte à côté du texte : libellé + valeur (ajoute ou supprime des lignes)
    faits: [
      { label: "Ville",             valeur: "Nantes, France" },
      { label: "Formation",         valeur: "Ta formation actuelle" },
      { label: "Poste",             valeur: "Ton poste · Entreprise" },
      { label: "Centres d’intérêt", valeur: "Tes passions, tes loisirs" }
    ]
  },

  /* ---------- 6. COMPÉTENCES (page d’accueil) ---------- */
  competences: [
    { categorie: "Catégorie 1", items: ["Compétence A", "Compétence B", "Compétence C"] },
    { categorie: "Catégorie 2", items: ["Compétence D", "Compétence E"] },
    { categorie: "Outils",      items: ["Outil 1", "Outil 2", "Outil 3"] }
  ],

  /* ---------- 7. FORMATIONS (du plus récent au plus ancien) ---------- */
  formations: [
    {
      periode: "2026 – 2028",
      titre: "Intitulé de ta formation actuelle",
      lieu: "École ou centre de formation · Ville",
      description: "Une phrase sur la formation (alternance, spécialité…).",
      points: ["Matière ou domaine principal", "Compétence développée"],
      enCours: true                      // true = badge « En cours » ; false = pas de badge
    },
    {
      periode: "2024 – 2026",
      titre: "Formation précédente",
      lieu: "Établissement · Ville",
      description: "Diplôme obtenu ou mention.",
      points: [],
      enCours: false
    },
    {
      periode: "2021 – 2024",
      titre: "Formation plus ancienne",
      lieu: "Établissement · Ville",
      description: "Baccalauréat ou autre diplôme, spécialité.",
      points: [],
      enCours: false
    }
  ],

  /* ---------- 8. EXPÉRIENCES PROFESSIONNELLES (du plus récent au plus ancien) ---------- */
  experiences: [
    {
      periode: "2026 – 2028",
      type: "Alternance",                // Alternance, Stage, CDD, Job d’été…
      poste: "Intitulé du poste",
      entreprise: "Nom de l’entreprise · Ville",
      missions: ["Mission principale", "Outils et technologies utilisés", "Résultat ou apprentissage clé"],
      enCours: true
    },
    {
      periode: "2025",
      type: "Stage",
      poste: "Intitulé du poste",
      entreprise: "Nom de l’entreprise · Ville",
      missions: ["Mission principale", "Outils utilisés"],
      enCours: false
    }
  ],

  /* ---------- 9. CERTIFICATIONS (page « Certifications ») ---------- */
  certifications: [
    { annee: "2026", titre: "Nom de la certification", organisme: "Organisme",
      description: "Ce qu’elle atteste, en une phrase.", lien: "" },   // lien : URL du certificat, ou ""
    { annee: "2025", titre: "Nom de la certification", organisme: "Organisme",
      description: "Ce qu’elle atteste, en une phrase.", lien: "" },
    { annee: "2024", titre: "Nom de la certification", organisme: "Organisme",
      description: "Ce qu’elle atteste, en une phrase.", lien: "" }
  ],

  /* ---------- 10. PROJETS (page « Projets ») ---------- */
  projets: [
    { annee: "2026", titre: "Titre du projet", outils: "Outils utilisés",
      description: "Le problème, ton rôle, le résultat.",
      lien: "",                          // URL du projet (GitHub, démo…), ou ""
      image: "" },                       // Ex : "images/projet1.png", ou ""
    { annee: "2025", titre: "Titre du projet", outils: "Outils utilisés",
      description: "Le problème, ton rôle, le résultat.", lien: "", image: "" }
  ]
};
