export type ProjectCategory = "FULL-STACK & SAAS" | "3D & INTERACTION" | "UI & WEB"
export type ProjectContext = "personnel" | "universitaire" | "stage"
export type ProjectVisualType = "dashboard" | "realtime" | "commerce" | "tree" | "aurado" | "map" | "unity" | "attendance" | "saasbat" | "civic" | "burger" | "css"

export interface Project {
  id: string
  index: string
  title: string
  displayName: string
  category: ProjectCategory
  context: ProjectContext
  description: string
  tags: string[]
  github?: string
  demoUrl?: string
  figmaUrl?: string
  homepage?: string
  language?: string
  visual: ProjectVisualType
  route?: string
  videoUrl?: string
  videos?: { label: string; url: string }[]
  modelUrl?: string
  coverImage?: string
  heroImage?: string
  architectureImage?: string
  role?: string
  roleShort?: string
  year?: string
  team?: string
  status?: string
  gallery?: Array<{ src: string, alt: string }>
  markdownDetails?: string
}

/**
 * Normalise un nom de dépôt ou de projet en slug comparable :
 * minuscules, sans accents, tirets/espaces/underscores/ponctuation ignorés.
 */
export function normalizeSlug(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
}

/**
 * Liste blanche stricte des projets autorisés.
 * DrivPilot et SaaSBat ont context: 'personnel'.
 */
export const FALLBACK_PROJECTS: Project[] = [
  {
    id: "drivpilot",
    index: "01",
    title: "DrivPilot",
    displayName: "DrivPilot",
    category: "FULL-STACK & SAAS",
    context: "personnel",
    description:
      "SaaS full-stack dédié à la gestion complète d'une auto-école. Il centralise les plannings, le suivi pédagogique (livret numérique REMC et examens blancs IPCSR), la vente de packs d'heures, la messagerie interne et la gestion du parc automobile, avec des espaces dédiés Élève, Moniteur et Gérant.",
    tags: ["React", "TypeScript", "Vite", "Node.js", "API REST", "JWT", "SQL", "Cron"],
    github: "https://github.com/Vivien-Pain/DrivPilot",
    visual: "dashboard",
    route: "/projets/drivpilot",
    role: "SaaS de gestion pour auto-école",
    roleShort: "Full-stack",
    year: "Depuis mars 2026",
    team: "Solo",
    status: "En cours",
    coverImage: "/assets/fond/DrivPilot.jpeg",
    architectureImage: "/assets/shemas/DrivPilot.jpeg",
    videos: [
      { label: "Espace Gérant", url: "/assets/video/DrivPilot-gerant.mp4" },
      { label: "Espace Élève", url: "/assets/video/DrivPilot-eleve.mp4" },
    ],
    gallery: [
      {
        src: "/assets/gallery/driv_eleve_dash.jpeg",
        alt: "Tableau de bord élève de DrivPilot",
      },
      {
        src: "/assets/gallery/driv_eleve_remc.jpeg",
        alt: "Livret pédagogique numérique REMC côté élève",
      },
      {
        src: "/assets/gallery/driv_eleve_wallet.jpeg",
        alt: "Portefeuille d'heures et achats côté élève",
      },
      {
        src: "/assets/gallery/driv_gerant_dash.jpeg",
        alt: "Tableau de bord gérant de DrivPilot",
      },
      {
        src: "/assets/gallery/driv_gerant_parc.jpeg",
        alt: "Gestion du parc automobile côté gérant",
      },
      {
        src: "/assets/gallery/driv_gerant_remc.jpeg",
        alt: "Suivi REMC côté gérant",
      },
      {
        src: "/assets/gallery/driv_gerant_team.jpeg",
        alt: "Gestion de l'équipe et des moniteurs côté gérant",
      },
    ],
  },
  {
    id: "feytasso",
    index: "02",
    title: "Feyt'Asso",
    displayName: "Feyt'Asso",
    category: "FULL-STACK & SAAS",
    context: "universitaire",
    description:
      "Plateforme web full-stack réalisée dans le cadre de la SAÉ 501 pour la Ville de Feytiat, dématérialisant les démarches entre associations et services municipaux : réservation de salles et de matériel, campagnes annuelles, subventions avec coffre-fort numérique et portail citoyen avec assistant IA.",
    tags: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS",
      "Symfony 8.1",
      "API Platform",
      "MySQL 8.4",
      "Docker",
      "FrankenPHP",
    ],
    github: "https://github.com/Vivien-Pain/Feyt-Asso",
    demoUrl: "https://feytiat.wahelgader.fr/",
    figmaUrl: "https://www.figma.com/design/m1Jw9nRrfmrkV2AKIcqyj6/SAE501--Copy-?node-id=155-660&t=imbwL0Wxi4HwSCQ6-1",
    visual: "civic",
    role: "Portail Vie Associative (Ville de Feytiat)",
    roleShort: "Full-stack & responsable front",
    year: "Sept. – déc. 2026",
    team: "Équipe de 4",
    status: "Terminé",
    route: "/projets/feytasso",
    coverImage: "/assets/fond/feytAsso.jpeg",
    architectureImage: "/assets/shemas/Feyt'Asso.jpeg",
    videos: [
      {
        label: "Interface Client",
        url: "/assets/video/feytasso-client.mp4",
      },
      {
        label: "Back-office Admin",
        url: "/assets/video/feytasso-admin.mp4",
      },
    ],
    gallery: [
      {
        src: "/assets/gallery/feyt_landing.jpeg",
        alt: "Page d'accueil du portail Feyt'Asso",
      },
      {
        src: "/assets/gallery/feyt_asso_dash.jpeg",
        alt: "Tableau de bord de l'espace association",
      },
      {
        src: "/assets/gallery/feyt_asso_detail.jpeg",
        alt: "Détail d'une demande côté association",
      },
      {
        src: "/assets/gallery/feyt_asso_histo.jpeg",
        alt: "Historique des demandes côté association",
      },
      {
        src: "/assets/gallery/feyt_asso_materiel.jpeg",
        alt: "Catalogue et réservation de matériel",
      },
      {
        src: "/assets/gallery/feyt_admin_dash.png",
        alt: "Tableau de bord du back-office administrateur",
      },
      {
        src: "/assets/gallery/feyt_admin_campagne.jpeg",
        alt: "Gestion des campagnes annuelles côté admin",
      },
      {
        src: "/assets/gallery/feyt_admin_salles.jpeg",
        alt: "Gestion des salles municipales côté admin",
      },
    ],
  },
  {
    id: "saasbat",
    index: "03",
    title: "SaaSBat",
    displayName: "SaaSBat",
    category: "FULL-STACK & SAAS",
    context: "personnel",
    description:
      "Application web full-stack destinée aux artisans du bâtiment pour centraliser la gestion de l'entreprise, des clients, des chantiers, des zones, des photos et des prises de cotes jusqu'à la génération de devis et de bons de commande en PDF avec une interface multilingue (FR/EN/ES) et un back-office EasyAdmin 5.",
    tags: [
      "PHP 8.5",
      "Symfony 8.1",
      "Doctrine ORM",
      "MySQL 8",
      "Twig",
      "EasyAdmin 5",
      "FrankenPHP",
      "Docker",
    ],
    github: "https://github.com/Vivien-Pain/SaaSBat",
    visual: "saasbat",
    route: "/projets/saasbat",
    role: "SaaS de gestion de chantiers & devis BTP",
    roleShort: "Full-stack",
    year: "Septembre 2026",
    team: "Solo",
    status: "Terminé",
    coverImage: "/assets/fond/SaasBat.jpeg",
    architectureImage: "/assets/shemas/SaasBat.jpeg",
    videoUrl: "/assets/video/SaasBat.mp4",
    gallery: [
      {
        src: "/assets/gallery/speedbat_chantiers.jpeg",
        alt: "Suivi des chantiers dans SaaSBat (SpeedBat)",
      },
      {
        src: "/assets/gallery/speedbat_cotes.jpeg",
        alt: "Prise de cotes sur chantier dans SaaSBat (SpeedBat)",
      },
      {
        src: "/assets/gallery/speedbat_kits.jpeg",
        alt: "Gestion des kits et fournitures dans SaaSBat (SpeedBat)",
      },
      {
        src: "/assets/gallery/speedbat_login.jpeg",
        alt: "Écran de connexion de SaaSBat (SpeedBat)",
      },
    ],
  },
  {
    id: "gestionabsence",
    index: "04",
    title: "Gestion Absence",
    displayName: "Gestion Absence",
    category: "FULL-STACK & SAAS",
    context: "universitaire",
    description:
      "Application web de gestion des présences, absences et retards destinée aux enseignants et à l'administration d'un IUT (BUT MMI). Elle permet de faire l'appel rapidement par séance, d'enregistrer un remplacement de collègue et de suivre les statistiques d'absences par semestre.",
    tags: ["PHP", "SQL", "JavaScript", "HTML5", "CSS3"],
    github: "https://github.com/Vivien-Pain/Gestion-Absence",
    route: "/projets/gestion-absence",
    visual: "attendance",
    role: "Application de gestion des présences en IUT",
    roleShort: "Full-stack",
    year: "Novembre 2026",
    team: "Duo",
    status: "Terminé",
    coverImage: "/assets/fond/Gestion-absence.jpeg",
    architectureImage: "/assets/shemas/Gestion-Absence.jpeg",
    videoUrl: "/assets/video/Gestion-absence.mp4",
    gallery: [
      {
        src: "/assets/gallery/abs_appel.jpeg",
        alt: "Feuille d'appel pour enregistrer les présences et absences",
      },
      {
        src: "/assets/gallery/abs_cours.jpeg",
        alt: "Vue des cours et séances pour le suivi des absences",
      },
      {
        src: "/assets/gallery/abs_login.jpeg",
        alt: "Écran de connexion de l'application Gestion Absence",
      },
      {
        src: "/assets/gallery/Cour.png",
        alt: "Feuille d'appel pour le suivi des présences en cours",
      },
      {
        src: "/assets/gallery/AdminDashboard.png",
        alt: "Tableau de bord administratif des absences",
      },
    ],
  },
  {
    id: "aurado",
    index: "05",
    title: "Aurado",
    displayName: "Aurado",
    category: "FULL-STACK & SAAS",
    context: "universitaire",
    description:
      "Application de micro-blogging full-stack développée sur 1 mois (SAÉ 401, mars-avril 2025) en méthodologie agile par cycles (A à E). Elle combine une SPA réactive en React/TypeScript et une API REST sécurisée sous Symfony (authentification JWT), le tout conteneurisé avec Docker.",
    tags: ["React", "TypeScript", "Symfony", "PHP", "SQL", "JWT", "Docker", "Git"],
    github: "https://github.com/Vivien-Pain/Aurado",
    figmaUrl: "https://www.figma.com/design/WWCyvNVOqshJx0r9ruk5Ov/SAE401_Vivien-Pain?node-id=35-2&t=imbwL0Wxi4HwSCQ6-1",
    visual: "aurado",
    route: "/projets/aurado",
    role: "Application de micro-blog",
    roleShort: "Full-stack",
    year: "Mars – avril 2025",
    team: "Solo",
    status: "Terminé",
    coverImage: "/assets/fond/Aurado.jpeg",
    architectureImage: "/assets/shemas/Aurado.jpeg",
    videoUrl: "/assets/video/Aurado.mp4",
    gallery: [
      {
        src: "/assets/gallery/aurado_mobile_feed.jpeg",
        alt: "Fil d'actualité Aurado affiché sur mobile",
      },
      {
        src: "/assets/gallery/aurado_mobile_login.jpeg",
        alt: "Écran de connexion Aurado affiché sur mobile",
      },
      {
        src: "/assets/gallery/aurado_mobile_post.jpeg",
        alt: "Publication Aurado affichée sur mobile",
      },
      {
        src: "/assets/gallery/Aurado-profil.png",
        alt: "Profil utilisateur Aurado",
      },
      {
        src: "/assets/gallery/Aurado-backoffice.png",
        alt: "Back-office de modération Aurado",
      },
    ],
  },
  {
    id: "hermestunneldachat",
    index: "06",
    title: "E-commerce Hermès ",
    displayName: "E-commerce Hermès",
    category: "FULL-STACK & SAAS",
    context: "universitaire",
    description:
      "Site marchand en 'Click and Collect' inspiré de l'univers de luxe d'Hermès, réalisé en 2 semaines (SAÉ 301) selon une démarche itérative (18 itérations). L'application combine une interface responsive soignée, un back-end gérant le catalogue, les sessions clients et le tunnel de commande.",
    tags: ["HTML5", "Tailwind CSS", "JavaScript", "PHP", "MySQL", "SEO"],
    github: "https://github.com/Vivien-Pain/Hermes-Tunnel-d-achat",
    route: "/projets/hermes-tunnel-d-achat",
    visual: "commerce",
    role: "Site e-commerce Click & Collect",
    roleShort: "Full-stack",
    year: "13 – 24 oct. 2024",
    team: "Solo",
    status: "Terminé",
    coverImage: "/assets/fond/Hermes.jpeg",
    architectureImage: "/assets/shemas/Hermes.jpeg",
    videoUrl: "/assets/video/Hermes.mp4",
    gallery: [
      {
        src: "/assets/gallery/hermes_fiche.jpeg",
        alt: "Fiche produit du tunnel d'achat Hermès",
      },
      {
        src: "/assets/gallery/hermes_home.jpeg",
        alt: "Page d'accueil du site Hermès",
      },
      {
        src: "/assets/gallery/hermes_horlogerie.jpeg",
        alt: "Sélection de produits de la catégorie horlogerie Hermès",
      },
      {
        src: "/assets/gallery/hermes_panier.jpeg",
        alt: "Panier du tunnel d'achat Hermès",
      },
      {
        src: "/assets/gallery/hermes-produit.webp",
        alt: "Vue détaillée d'un produit Hermès",
      },
      {
        src: "/assets/gallery/hermes-profil.webp",
        alt: "Espace profil client Hermès",
      },
    ],
  },
  {
    id: "sitedestreaming",
    index: "07",
    title: "Site de Streaming — PrimeFlix",
    displayName: "Site de Streaming — PrimeFlix",
    category: "FULL-STACK & SAAS",
    context: "universitaire",
    description:
      "Plateforme de streaming de films (PrimeFlix) développée en 2 semaines et demie (SAE 203, mars-avril 2024) en suivant une démarche itérative. L'application repose sur un front-end modulaire (composants HTML/CSS/JS), une API serveur en PHP/SQL et un back-office complet permettant de gérer le catalogue, les profils utilisateurs et la mise en avant des films.",
    tags: ["HTML5", "CSS3", "JavaScript", "PHP", "SQL", "Architecture MVC", "SEO"],
    github: "https://github.com/Vivien-Pain/Site_de_Streaming",
    visual: "civic",
    role: "Plateforme de streaming de films",
    roleShort: "Full-stack",
    year: "Mars – avril 2024",
    team: "Solo",
    status: "Terminé",
    coverImage: "/assets/fond/Site_Streaming.jpeg",
    architectureImage: "/assets/shemas/Site-Streaming.jpeg",
    route: "/projets/site-de-streaming",
    videoUrl: "/assets/video/Site_Streaming.mp4",
    gallery: [
      {
        src: "/assets/gallery/flix_home.jpeg",
        alt: "Page d'accueil du site de streaming PrimeFlix",
      },
    ],
  },
  {
    id: "towerdefenseunity",
    index: "08",
    title: "Tower Defense Unity",
    displayName: "Tower Defense Unity",
    category: "3D & INTERACTION",
    context: "universitaire",
    description:
      "Jeu de Tower Defense 3D développé sous Unity sur le thème des jouets d'une chambre d'enfant. Ne nécessitant pas de build WebGL lourd, cette page présente une reconstitution interactive de la scène directement en Three.js à partir des assets d'origine.",
    tags: ["Unity", "C#", "Three.js", "3D", "Game Design"],
    github: "https://github.com/Vivien-Pain/Tower-defense-unity",
    visual: "unity",
    role: "Jeu de Tower Defense 3D sous Unity",
    roleShort: "Conception & dev (Unity / C#)",
    year: "Octobre 2026",
    team: "Solo",
    status: "Terminé",
    route: "/projets/tower-defense-unity",
    coverImage: "/assets/fond/unity.jpeg",
  },
  {
    id: "makeburgervr",
    index: "09",
    title: "MakeBurger_VR",
    displayName: "MakeBurger_VR",
    category: "3D & INTERACTION",
    context: "universitaire",
    description:
      "Jeu de cuisine en réalité mixte : des recettes aléatoires, un scanner de zone d’assiette et 9 ingrédients à assembler pour créer le burger parfait.",
    tags: ["A-Frame", "Three.js", "JavaScript", "WebXR", "HTML/CSS"],
    github: "https://github.com/Vivien-Pain/MakeBurger_VR",
    demoUrl: "https://reichmalo.github.io/SAE402/",
    visual: "burger",
    role: "Jeu de cuisine en réalité mixte (WebXR)",
    roleShort: "Développement WebXR",
    year: "19 janv. – 9 févr. 2025",
    team: "Équipe de 3",
    status: "Terminé",
    route: "/projets/makeburger-vr",
    videoUrl: "/assets/video/makeburger-vr.mp4",
    modelUrl: "/assets/models/makeburger-vr.glb",
    coverImage: "/assets/fond/makeBurger.jpeg",
    gallery: [
      {
        src: "/assets/gallery/burger_final.jpeg",
        alt: "Burger final assemblé dans MakeBurger VR",
      },
      {
        src: "/assets/gallery/burger_screen.jpeg",
        alt: "Interface de jeu de MakeBurger VR",
      },
      {
        src: "/assets/gallery/burger_start.jpeg",
        alt: "Écran de démarrage de MakeBurger VR",
      },
    ],
    markdownDetails:
      "Jeu de cuisine en réalité mixte développé avec A-Frame, Three.js et WebXR.\n\n• 9 ingrédients gérés dans une structure de données dédiée (scale, offsetY, modèle 3D).\n• Scanner de zone d’assiette par bounding box Three.js (THREE.Box3) pour valider le montage.\n• Génération aléatoire de recettes (1 à 2 steaks + fromage, tomate, oignon).\n• Interface et interactions pensées pour une prise en main rapide en réalité mixte.",
  },
  {
    id: "towerdefensevr",
    index: "10",
    title: "Tower_Defense_VR",
    displayName: "Tower_Defense_VR",
    category: "3D & INTERACTION",
    context: "universitaire",
    description:
      "Tower Defense en réalité mixte avec détection de surface WebXR, placement du cristal et des tours au pointeur laser, 3 types de tours, 4 ennemis et audio 3D positionnel.",
    tags: ["A-Frame", "Three.js", "JavaScript", "WebXR", "HTML/CSS"],
    github: "https://github.com/Vivien-Pain/SAE402_TowerDefense",
    demoUrl: "https://vivien-pain.github.io/TowerDefense_VR/",
    visual: "realtime",
    role: "Tower Defense en réalité mixte (WebXR)",
    roleShort: "Conception & dev WebXR",
    year: "10 – 27 févr. 2025",
    team: "Solo",
    status: "Terminé",
    route: "/projets/tower-defense-vr",
    videoUrl: "/assets/video/towerdefense-vr.mp4",
    modelUrl: "/assets/models/towerdefense-vr.glb",
    coverImage: "/assets/fond/towerDefense.jpeg",
    gallery: [
      {
        src: "/assets/gallery/td_boss.jpeg",
        alt: "Combat contre le boss dans Tower Defense VR",
      },
      {
        src: "/assets/gallery/td_combat.jpeg",
        alt: "Scène de combat dans Tower Defense VR",
      },
      {
        src: "/assets/gallery/td_tower.jpeg",
        alt: "Tours défensives placées sur le terrain",
      },
    ],
    markdownDetails:
      "Expérience Tower Defense en réalité mixte conçue avec A-Frame, Three.js et WebXR.\n\n• Détection de surface WebXR pour ancrer le terrain dans l’environnement réel.\n• Placement du cristal et des tours au pointeur laser.\n• 3 types de tours : Normal (dégâts), Électrique (stun) et Bouclier (tank).\n• 4 types d’ennemis : Goblin, Skeleton, Orc et Dragon volant.\n• Audio 3D positionnel renforçant l’immersion spatiale.",
  },
  {
    id: "maplycee",
    index: "11",
    title: "Map_lycée",
    displayName: "Map_lycée",
    category: "3D & INTERACTION",
    context: "universitaire",
    description:
      "Carte interactive réalisée dans le cadre de la SAE 301 permettant de visualiser et d'analyser la provenance des candidats (néo-bacheliers et post-bac) au BUT MMI de l'IUT du Limousin. Intègre le regroupement dynamique des marqueurs (clustering) et un graphique des candidatures par département.",
    tags: ["JavaScript", "Leaflet", "HTML5", "CSS3", "Data Visualisation", "SEO"],
    github: "https://github.com/Vivien-Pain/Map_Lycee",
    demoUrl: "https://vivien-pain.github.io/Map_Lycee/",
    route: "/projets/map-lycee",
    role: "Carte interactive des candidatures BUT MMI",
    roleShort: "Full-stack",
    year: "16 – 20 déc. 2024",
    team: "Solo",
    status: "Terminé",
    videoUrl: "/assets/video/map-lycee.mp4",
    coverImage: "/assets/fond/mapLycee.jpeg",
    architectureImage: "/assets/shemas/Map-Lycee.jpeg",
    visual: "map",
    gallery: [
      {
        src: "/assets/gallery/map_france.png",
        alt: "Carte de France des lycées et candidatures",
      },
      {
        src: "/assets/gallery/map_orleans.jpeg",
        alt: "Carte des établissements autour d'Orléans",
      },
      {
        src: "/assets/gallery/map_popup.jpeg",
        alt: "Informations d'un établissement affichées sur la carte",
      },
    ],
  },
  {
    id: "featurecss",
    index: "12",
    title: "Feature-CSS",
    displayName: "Feature-CSS",
    category: "UI & WEB",
    context: "universitaire",
    description:
      "Guide pratique interactif présentant 12 fonctionnalités CSS modernes utiles dans le développement web, avec un style scolaire, un mode clair/sombre et un accès direct à chaque fiche.",
    tags: ["HTML5", "CSS3", "JavaScript", "CSS Houdini"],
    github: "https://github.com/Vivien-Pain/feature-CSS",
    demoUrl: "https://vivien-pain.github.io/feature-CSS/",
    coverImage: "/assets/fond/featureCSS.jpeg",
    route: "/projets/feature-css",
    role: "Guide interactif de 12 fonctionnalités CSS",
    roleShort: "Front-end & UI",
    year: "2026",
    team: "Solo",
    status: "Terminé",
    visual: "css",
    videoUrl: "/assets/video/Feature-CSS.mp4",
    gallery: [
      {
        src: "/assets/fond/featureCSS.png",
        alt: "Aperçu principal de Feature-CSS",
      },
      {
        src: "/assets/gallery/css_demo_progress.jpeg",
        alt: "Démonstration interactive de la propriété CSS progress",
      },
      {
        src: "/assets/gallery/css_demo_zoom.jpeg",
        alt: "Démonstration de la propriété CSS zoom",
      },
      {
        src: "/assets/gallery/css_home_dark.jpeg",
        alt: "Page d'accueil de Feature-CSS en mode sombre",
      },
      {
        src: "/assets/gallery/css_home_light.jpeg",
        alt: "Page d'accueil de Feature-CSS en mode clair",
      },
    ],
  },
  {
    id: "treeskill",
    index: "13",
    title: "TreeSkill",
    displayName: "TreeSkill",
    category: "UI & WEB",
    context: "universitaire",
    description:
      "Arbre de compétences interactif inspiré d'un circuit imprimé pour les étudiants en BUT MMI. Permet de suivre, d'éditer et de justifier sa progression sur l'ensemble des Apprentissages Critiques (AC), avec calcul des 5 grandes compétences.",
    tags: ["HTML5", "CSS3", "JavaScript", "GSAP", "SVG", "Figma"],
    github: "https://github.com/Vivien-Pain/TreeSkill",
    demoUrl: "https://vivien-pain.github.io/TreeSkill/",
    figmaUrl: "https://www.figma.com/design/V9tfKf1fE8FkNRGOGugxsp/SkillTree?m=auto&t=imbwL0Wxi4HwSCQ6-6",
    coverImage: "/assets/fond/treeSkill.jpeg",
    videoUrl: "/assets/video/treeskill.mp4",
    route: "/projets/treeskill",
    role: "Arbre de compétences interactif BUT MMI",
    roleShort: "Conception & front-end",
    year: "8 – 19 déc. 2024",
    team: "Solo",
    status: "Terminé",
    gallery: [
      {
        src: "/assets/gallery/treeskill_boot.jpeg",
        alt: "Écran de démarrage de TreeSkill",
      },
      {
        src: "/assets/gallery/treeskill_node_detail.jpeg",
        alt: "Détail d'un nœud de compétence TreeSkill",
      },
      {
        src: "/assets/gallery/treeskill_saved.jpeg",
        alt: "État de progression enregistré dans TreeSkill",
      },
      {
        src: "/assets/gallery/treeskill-ac-but1.png",
        alt: "Visualisation des composantes essentielles et jauges de compétences pour AC13.01",
      },
      {
        src: "/assets/gallery/treeskill-module-info.png",
        alt: "Informations détaillées sur un module TreeSkill",
      },
      {
        src: "/assets/gallery/treeskill-system-logs.png",
        alt: "Journal System Logs affichant la progression en mV et son horodatage",
      },
    ],
    visual: "tree",
  },
  {
    id: "totalenergieslemans",
    index: "14",
    title: "Jok'Race — TotalEnergies (24 Heures du Mans)",
    displayName: "TotalEnergies — 24h du Mans",
    category: "FULL-STACK & SAAS",
    context: "stage",
    role: "Animation interactive",
    roleShort: "Dev logiciel & matériel",
    year: "Avril – mai 2026",
    team: "Solo (supervisé)",
    status: "Terminé (évolutif)",
    description:
      "Développement complet (software et hardware) d'une animation interactive pour TotalEnergies pour l'édition 2026 des 24 Heures du Mans, réalisée en stage chez Boréal Business. Quatre bornes équipées d'écrans tactiles, de vrais pistolets à essence instrumentés et de rubans LED permettent à 4 joueurs d'atteindre un objectif de litres le plus vite et précisément possible sans relâcher la gâchette, avec des cartes bonus et un classement journalier.",
    tags: [
      "Vue.js",
      "Node.js",
      "Express.js",
      "WebSockets",
      "MariaDB",
      "Raspberry Pi",
      "GPIO / ADS1115",
      "LED",
    ],
    visual: "realtime",
    route: "/projets/totalenergies-lemans",
    coverImage: "/assets/fond/total-energies-lemans.jpeg",
    heroImage: "/assets/gallery/lemans-bornes.jpeg",
    architectureImage: "/assets/shemas/Total.jpeg",
    gallery: [
      {
        src: "/assets/gallery/lemans-pistolet.jpg",
        alt: "Pistolet de ravitaillement instrumenté du jeu TotalEnergies",
      },
      {
        src: "/assets/gallery/lemans-stand.jpg",
        alt: "Stand TotalEnergies aux 24 Heures du Mans 2026",
      },
    ],
  },
]

/**
 * Parse un fichier Markdown structuré avec des sections `## [Nom du projet]`
 * et retourne un dictionnaire { slugNormalisé: contenuMarkdown }.
 */
export function parseProjectMarkdown(markdown: string): Record<string, string> {
  const sections: Record<string, string> = {}
  const lines = markdown.split(/\r?\n/)
  let currentSlug: string | null = null
  let buffer: string[] = []

  const flush = () => {
    if (currentSlug && buffer.length > 0) {
      sections[currentSlug] = buffer.join("\n").trim()
    }
    buffer = []
  }

  for (const line of lines) {
    const headingMatch = line.match(/^##\s+(.+)$/)
    if (headingMatch) {
      flush()
      currentSlug = normalizeSlug(headingMatch[1].trim())
    } else if (currentSlug) {
      buffer.push(line)
    }
  }
  flush()

  return sections
}

/**
 * Charge `/assets/projects-details.md` si présent et parse ses sections.
 * Fallback silencieux (retourne `{}`) si le fichier n'existe pas encore.
 */
export async function fetchProjectMarkdownDetails(): Promise<Record<string, string>> {
  try {
    const response = await fetch("/assets/projects-details.md")
    if (!response.ok) return {}
    const contentType = response.headers.get("content-type") || ""
    if (contentType.includes("text/html")) return {}
    const markdown = await response.text()
    return parseProjectMarkdown(markdown)
  } catch {
    return {}
  }
}
