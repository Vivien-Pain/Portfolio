import { ModelItem, StackedLayer } from '@/components/projects/ModelViewer3D'

export interface FeatureCard {
  number: string
  title: string
  text: string
}

export const TOWER_DEFENSE_MODELS: ModelItem[] = [
  {
    id: 'turret',
    label: 'Tour Normale',
    role: 'Dégâts constants',
    url: '/assets/models/tower-defense/Turret.glb',
  },
  {
    id: 'lighting-turret',
    label: 'Tour Électrique',
    role: 'Stun & contrôle',
    url: '/assets/models/tower-defense/LightingTurret.glb',
  },
  {
    id: 'shield-turret',
    label: 'Tour Bouclier',
    role: 'Tank & protection',
    url: '/assets/models/tower-defense/ShieldTurret.glb',
  },
  {
    id: 'demon',
    label: 'Démon',
    role: 'Ennemi',
    url: '/assets/models/tower-defense/Demon.glb',
  },
  {
    id: 'dragon',
    label: 'Dragon',
    role: 'Ennemi volant',
    url: '/assets/models/tower-defense/Dragon.glb',
  },
  {
    id: 'orc',
    label: 'Orc',
    role: 'Ennemi robuste',
    url: '/assets/models/tower-defense/Orc.glb',
  },
  {
    id: 'skeleton',
    label: 'Squelette',
    role: 'Ennemi rapide',
    url: '/assets/models/tower-defense/Skeleton.glb',
  },
]

export const MAKE_BURGER_LAYERS: StackedLayer[] = [
  {
    id: 'plate',
    label: 'Assiette',
    url: '/assets/models/make-burger/Plate.glb',
    targetScale: 2.4,
    gap: 0.7,
  },
  {
    id: 'bun-bottom',
    label: 'Pain bas',
    url: '/assets/models/make-burger/bunBottom.glb',
    targetScale: 1.75,
    gap: 0.85,
  },
  {
    id: 'patty',
    label: 'Steak',
    url: '/assets/models/make-burger/patty.glb',
    targetScale: 1.65,
    gap: 0.85,
  },
  {
    id: 'cheese',
    label: 'Fromage',
    url: '/assets/models/make-burger/cheese.glb',
    targetScale: 1.72,
    gap: 0.8,
  },
  {
    id: 'tomato',
    label: 'Tomate',
    url: '/assets/models/make-burger/tomato.glb',
    targetScale: 1.55,
    gap: 0.8,
  },
  {
    id: 'onion',
    label: 'Oignon',
    url: '/assets/models/make-burger/onion.glb',
    targetScale: 1.45,
    gap: 0.8,
  },
  {
    id: 'bun-top',
    label: 'Pain haut',
    url: '/assets/models/make-burger/bunTop.glb',
    targetScale: 1.78,
    gap: 1.0,
  },
]

export const PROJECT_FEATURES: Record<string, FeatureCard[]> = {
  saasbat: [
    {
      number: '01',
      title: 'Chantiers, zones, photos & prises de cotes',
      text: 'Gestion complète des clients et dossiers chantier (statuts, zones intérieures/extérieures), upload de photos sécurisé (PhotoSanitizer) et saisie des dimensions avec calcul automatique des surfaces par zone.',
    },
    {
      number: '02',
      title: "Catalogue d'ouvrages, devis & export PDF",
      text: 'Administration des kits, matériaux et temps de pose (avec unités normalisées via UnitCatalog), agrégation des besoins (QuoteMaterialAggregator), suivi des devis (Quote / QuoteLine) et génération de vues/exports PDF pour les devis et bons de commande.',
    },
    {
      number: '03',
      title: 'Architecture Symfony 8.1, sécurité & i18n',
      text: 'Authentification par session rattachée à une entreprise (Company), cloisonnement des accès par Voters Symfony (ClientVoter, ProjectVoter, QuoteVoter, KitVoter, MaterialVoter), back-office EasyAdmin 5 (/admin) et interface traduite en français, anglais et espagnol (LocaleListener).',
    },
    {
      number: '04',
      title: 'Infrastructure FrankenPHP, Docker & qualité',
      text: 'Environnement conteneurisé multi-stage (FrankenPHP / Caddy, MySQL 8, Docker Compose), migrations Doctrine ORM 3.7, analyse statique PHPStan, formatage PHP-CS-Fixer et tests fonctionnels/unitaires PHPUnit sur base SQLite isolée.',
    },
  ],
  drivpilot: [
    {
      number: '01',
      title: 'Planning multi-rôles & points de prise en charge',
      text: 'Réservation de créneaux de conduite par les élèves avec choix du point de rendez-vous, suivi des créneaux disponibles/réservés, annulation encadrée côté gérant et rappels automatisés (cron).',
    },
    {
      number: '02',
      title: 'Suivi pédagogique REMC & bilans IPCSR',
      text: "Livret numérique complet (compétences À faire / En cours / Acquises), barre de progression globale, notes d'équipe internes (invisibles pour l'élève) et historique des examens blancs (IPCSR).",
    },
    {
      number: '03',
      title: "Facturation, wallet & packs d'heures",
      text: 'Création et configuration des forfaits (Pack Découverte 5h, Classique 10h, Intensif 20h) côté gérant et rechargement du portefeuille virtuel côté élève pour débloquer la réservation sur le planning.',
    },
    {
      number: '04',
      title: "Gestion d'équipe, parc automobile & messagerie",
      text: 'Administration des moniteurs et élèves (ajout, suppression, import CSV), suivi de la flotte de véhicules (statuts Actif / Maintenance, suivi des problèmes) et messagerie interne sécurisée.',
    },
  ],
  aurado: [
    {
      number: '01',
      title: 'Architecture SPA & API sécurisée (JWT)',
      text: 'Front-end découplé en React/TypeScript connecté à une API REST Symfony avec modélisation SQL, inscription/connexion sécurisées par tokens JWT et déploiement conteneurisé sous Docker.',
    },
    {
      number: '02',
      title: 'Expérience sociale & médias',
      text: "Fil d'actualité interactif avec publication d'images/vidéos, réponses, modifications, republications (re-tweet), posts épinglés, personnalisation de profil (avatar, bannière, bio), abonnements et blocage d'utilisateurs.",
    },
    {
      number: '03',
      title: 'Recherche avancée, confidentialité & notifications',
      text: 'Moteur de recherche par mots-clés, #hashtags et @mentions (filtres par personnes suivies, lieu et date), gestion des comptes privés avec approbation des abonnés, limitation des réponses et alertes en direct.',
    },
    {
      number: '04',
      title: 'Back-office de modération & cadre juridique',
      text: "Interface d'administration dédiée permettant la gestion et le bannissement de comptes, la censure de publications (remplacement par un avertissement légal) et la suppression définitive en cascade (AC25.08).",
    },
  ],
  feytasso: [
    {
      number: '01',
      title: 'Architecture découplée & conteneurisation unique',
      text: 'Front-end Next.js 16 exporté en statique (TypeScript, Tailwind CSS) et back-end Symfony 8.1 / API Platform servis sur un même domaine par FrankenPHP (Caddy), dans une image Docker multi-stage sans root. Le déploiement continu repose sur GitHub Actions (CI/CD), avec tests E2E Playwright et workers Symfony Messenger.',
    },
    {
      number: '02',
      title: 'Réservations, inventaire dynamique & PDF certifiés',
      text: "Catalogue de salles géolocalisées via l'API Adresse avec détection SQL anti-chevauchement, gestion du matériel communal et calcul du stock résiduel par période. Génération côté serveur de bons d'emprunt PDF et de plannings municipaux.",
    },
    {
      number: '03',
      title: 'Campagnes annuelles, subventions & coffre-fort numérique',
      text: "Dépôt de vœux de créneaux et instruction de dossiers de subventions avec brouillons persistants, contrôle de l'équilibre budgétaire et piste d'audit des décisions. Le coffre-fort numérique (VaultDocument) permet de réutiliser statuts, RIB et assurances.",
    },
    {
      number: '04',
      title: 'Sécurité avancée, portail citoyen & Chatbot IA (RAG)',
      text: 'Authentification par cookies HttpOnly JWT et protection X-CSRF-Token, habilitations fines par Voters Symfony (ModuleVoter, VaultDocumentVoter) et scan antivirus des uploads privés. Annuaire et agenda publics modérés, avec assistant conversationnel Groq LLM guidé par la FAQ et le contexte du compte.',
    },
  ],
  gestionabsence: [
    {
      number: '01',
      title: "Feuille d'appel rapide & suivi des statuts",
      text: 'Interface listant les étudiants, tous présents par défaut, avec recherche instantanée, bascule en un clic entre Absent et Retard et enregistrement automatique à chaque changement.',
    },
    {
      number: '02',
      title: 'Historique & modification encadrée',
      text: "Un appel reste modifiable librement jusqu'au soir ; passé ce délai, il est verrouillé et toute modification exige la saisie d'un motif pour assurer la traçabilité.",
    },
    {
      number: '03',
      title: "Remplacement d'un collègue",
      text: "Module dédié permettant de rechercher un cours en cours par groupe, salle ou matière (ex. BUT2-G3, R04, R3.12...) afin de prendre le relais pour effectuer l'appel à la place d'un enseignant.",
    },
    {
      number: '04',
      title: "Tableau de bord d'administration",
      text: 'Vue analytique filtrable par année universitaire, semestre (S1 à S6) et statut (Justifiées, En attente, Non justifiées après 48 h), avec classement des étudiants les plus absents et des cours les plus impactés.',
    },
  ],
  maplycee: [
    {
      number: '01',
      title: 'Cartographie dynamique avec Leaflet',
      text: "Affichage interactif des lycées d'origine des néo-bacheliers et des villes des candidats post-bac, avec popups détaillant le nom de l'établissement, le nombre de candidats et leur filière (STI2D, Générale).",
    },
    {
      number: '02',
      title: 'Filtres & Clustering intelligent',
      text: 'Boutons de filtrage (Néo-Bacheliers, Post-Bac, Tous) et curseur de seuil de regroupement dynamique pour fusionner les marqueurs au dézoom et garder une lecture fluide.',
    },
    {
      number: '03',
      title: 'Visualisation de données intégrée',
      text: 'Graphique comparatif des candidatures par département placé en parallèle de la carte pour identifier rapidement les principaux bassins de recrutement (notamment 87000).',
    },
    {
      number: '04',
      title: 'Démarche itérative & SEO',
      text: 'Développement structuré en 12 itérations fonctionnelles sur 14 prévues, validation des compétences AC25.02 / AC24.01 / AC14.03 et optimisation du référencement naturel (SEO).',
    },
  ],
  hermestunneldachat: [
    {
      number: '01',
      title: 'Catalogue dynamique & fiches produits',
      text: 'Affichage des articles directement depuis la base MySQL via PHP, avec gestion des détails produits et mise en forme responsive soignée sous Tailwind CSS (AC14.03, AC24.01).',
    },
    {
      number: '02',
      title: 'Filtrage par catégories',
      text: "Navigation fluide à travers l'univers de la marque (Maroquinerie, Horlogerie, Parfumerie) permettant de trier instantanément l'offre et de reproduire l'ergonomie d'un site e-commerce de luxe (AC25.02).",
    },
    {
      number: '03',
      title: 'Espace compte & sessions clients',
      text: "Module d'inscription, de connexion et d'édition de profil en PHP/SQL pour lier chaque utilisateur à son panier et sécuriser le suivi des sessions en temps réel.",
    },
    {
      number: '04',
      title: "Panier dynamique & tunnel d'achat",
      text: 'Gestion multi-articles avec mise à jour dynamique des quantités et du montant total en JavaScript / PHP, menant vers la validation de la commande, avec une attention portée à l’optimisation SEO et à la sécurité des données.',
    },
  ],
  sitedestreaming: [
    {
      number: '01',
      title: 'Catalogue dynamique & filtres multi-critères',
      text: 'Affichage des films depuis la base SQL avec filtrage par genre (Science-Fiction, Action, Animation, Comédie, Drame, Fantastique, Guerre, Western, Policier), gestion des profils utilisateurs et système de Playlist personnelle pour ajouter ou retirer des films.',
    },
    {
      number: '02',
      title: 'Lecteur de bandes-annonces intégré',
      text: 'Au clic sur une fiche film, chargement dynamique du composant trailer avec lecteur vidéo YouTube intégré, affichage des métadonnées (réalisateur, année) et bouton de gestion de liste.',
    },
    {
      number: '03',
      title: 'Architecture client / back-office / serveur (PHP & SQL)',
      text: "Découpage propre entre l'interface client/ en composants réutilisables (film, film_avant, profil, playlist, trailer), le backoffice/ d'administration (ajout et suppression de films, profils et mises en avant) et le server/ (model.php, script.php, base pain11.sql).",
    },
    {
      number: '04',
      title: 'Démarche itérative & itération surprise (Docubay)',
      text: "Réalisation de 8 itérations fonctionnelles sur 12 prévues, suivie d'une itération surprise d'adaptation responsive complète de l'interface sur le modèle du site Docubay, avec validation des compétences AC14.01 / AC14.02 / AC14.03 et optimisation SEO (poids des médias, structure du code).",
    },
  ],
  towerdefenseunity: [
    {
      number: '01',
      title: 'Univers & Direction artistique',
      text: 'Plateau de jeu basé sur un tapis de route pour enfant, peuplé de jouets détournés en tours et ennemis (canon, avion en papier, poupée russe, figurine Lego).',
    },
    {
      number: '02',
      title: 'Mécaniques Tower Defense (Unity / C#)',
      text: 'Gestion des vagues d’ennemis, placement des défenses, ciblage et effets de zone (flaque ralentissante).',
    },
    {
      number: '03',
      title: 'Reconstitution Web Three.js',
      text: 'Intégration directe dans le portfolio via GLTFLoader et FBXLoader pour offrir un aperçu 3D interactif sans Unity ni build WebGL volumineux.',
    },
    {
      number: '04',
      title: 'Optimisation des assets',
      text: 'Normalisation automatique des échelles (THREE.Box3), chargement asynchrone et éclairage studio léger.',
    },
  ],
  towerdefensevr: [
    {
      number: '01',
      title: 'Détection de surface WebXR',
      text: 'Ancrage du terrain de jeu directement dans l’environnement réel en réalité mixte.',
    },
    {
      number: '02',
      title: 'Placement au pointeur laser',
      text: 'Positionnement intuitif du cristal à défendre et des tours via le contrôleur VR.',
    },
    {
      number: '03',
      title: '3 types de tours',
      text: 'Tour Normale (dégâts constants), Tour Électrique (stun) et Tour Bouclier (tank).',
    },
    {
      number: '04',
      title: '4 ennemis & audio 3D',
      text: 'Vagues composées de Goblin, Skeleton, Orc et Dragon volant avec audio spatial positionnel.',
    },
  ],
  makeburgervr: [
    {
      number: '01',
      title: '9 ingrédients structurés',
      text: 'Données centralisées pour chaque ingrédient (scale, offsetY et chemin du modèle 3D).',
    },
    {
      number: '02',
      title: 'Scanner d’assiette THREE.Box3',
      text: 'Détection et validation de l’empilement des ingrédients par bounding box Three.js.',
    },
    {
      number: '03',
      title: 'Recettes aléatoires',
      text: 'Génération dynamique de commandes : 1 à 2 steaks avec fromage, tomate et oignon.',
    },
    {
      number: '04',
      title: 'Immersion réalité mixte',
      text: 'Expérience de cuisine rapide conçue avec A-Frame, Three.js et WebXR.',
    },
  ],
  featurecss: [
    {
      number: '01',
      title: '12 fiches CSS modernes',
      text: 'attr() avancé, interpolate-size, text-box-trim, field-sizing, :user-invalid, progress(), zoom et text-wrap.',
    },
    {
      number: '02',
      title: 'Positionnement & Animations',
      text: 'Exploration d’Anchor Positioning, @starting-style et animation-timeline sans JavaScript lourd.',
    },
    {
      number: '03',
      title: 'API CSS Houdini',
      text: 'Typage et animation de variables personnalisées grâce à @property.',
    },
    {
      number: '04',
      title: 'Interface & Mode Clair/Sombre',
      text: 'Sommaire clair, navigation directe vers chaque démonstration et bascule de thème intégrée.',
    },
  ],
  treeskill: [
    {
      number: '01',
      title: 'Schéma SVG conçu sur Figma',
      text: "Architecture visuelle en circuit imprimé centrée sur le profil étudiant (You), reliant les nœuds d'Apprentissages Critiques (AC) par couleur selon les 5 compétences MMI.",
    },
    {
      number: '02',
      title: 'Animations fluides avec GSAP',
      text: "Écran d'initialisation, transitions dynamiques des tracés, mise en surbrillance des nœuds actifs et animations des barres de progression.",
    },
    {
      number: '03',
      title: 'Édition, Justification & Export JSON',
      text: "Panneau latéral MODULE INFO affichant l'ID de l'AC, l'année (BUT1/BUT2), les composantes essentielles, un slider de maîtrise (0–100mV), un champ de justification et l'export des données en JSON.",
    },
    {
      number: '04',
      title: 'Suivi en temps réel & System Logs',
      text: 'Recalcul instantané des pourcentages (Comprendre, Concevoir, Exprimer, Développer, Entreprendre), du taux global et journalisation horodatée dans SYSTEM LOGS.',
    },
  ],
  totalenergieslemans: [
    {
      number: '01',
      title: 'Architecture full-JS temps réel (Master / Slave)',
      text: "Conception complète de l'application sous Vue.js, Node.js / Express et MariaDB, articulée autour d'un serveur central (serverMaster) et de 4 serveurs locaux (serverSlave sur Raspberry Pi) synchronisés en continu via WebSockets pour l'affichage client et le pilotage animateur.",
    },
    {
      number: '02',
      title: 'Interfaçage matériel, calibration & immersion',
      text: "Développement de la logique logicielle embarquée autour du matériel déjà assemblé : lecture analogique du potentiomètre de la gâchette (ADS1115), conversion en paliers de débit (0% à 100%), calibration par pistolet, pilotage du vibreur haptique et d'un ruban LED proportionnel à l'objectif de la manche.",
    },
    {
      number: '03',
      title: 'Gameplay multijoueur, bonus & scoring équitable',
      text: "Gestion des parties à 4 joueurs simultanés : objectif de litres aléatoire, arrêt immédiat en cas de relâchement de la gâchette, sélection de cartes bonus (boost de débit, droit à l'erreur/ralentissement…), calcul de score pondéré et génération automatique du Top 10 journalier.",
    },
    {
      number: '04',
      title: 'Back-office animateur & acquisition de données',
      text: "Interface d'administration complète en temps réel : lancement/arrêt des sessions, édition des pseudos en direct, paramétrage de la fourchette de litres et du barème de points, formulaire à champs dynamiques et export CSV / XLSX pour la carte fidélité Club TotalEnergies.",
    },
  ],
}
