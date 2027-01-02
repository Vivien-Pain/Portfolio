export interface JourneyItem {
  date: string
  title: string
  place: string
  text: string
}

export interface JourneyTrack {
  label: string
  description: string
  items: JourneyItem[]
}

export const journeyTracks: Record<'pro' | 'student', JourneyTrack> = {
  pro: {
    label: 'Parcours développeur',
    description:
      'Formation, stages et expériences directement liées à la conception de produits numériques.',
    items: [
      {
        date: '2023 — Aujourd’hui',
        title: 'BUT Métiers du Multimédia et de l’Internet',
        place: 'IUT du Limousin',
        text: 'Parcours développement web et dispositifs interactifs : développement full-stack (front-end, back-end, bases de données, API REST), intégration responsive, conception UX/UI, expériences 3D/WebXR et gestion de projet en équipe (SAÉ).',
      },
      {
        date: 'Avril — fin juin 2025',
        title: 'Stage développeur web (1re année)',
        place: 'Boréal Business · Bourges',
        text: 'Développement de WebSockets et intégration de visuels de classement en temps réel pour un simulateur Assetto Corsa, retransmis aux 24 Heures du Mans 2025 avec Jok’Race. Création de visuels d’offres promotionnelles pour Planet’Motoculture (outillage, jardinerie, bricolage) et amélioration de l’expérience utilisateur (UX) d’un parcours client pour Moviiu.',
      },
      {
        date: 'Avril — fin mai 2026',
        title: 'Stage développeur web (2e année)',
        place: 'Boréal Business · Bourges',
        text: 'Développement complet (software et hardware) d’une animation interactive TotalEnergies pour les 24 Heures du Mans : 4 bornes tactiles avec pistolets à essence instrumentés, rubans LED et classement journalier en temps réel (Vue.js, Node.js, Express.js, WebSockets, MariaDB, Raspberry Pi, GPIO / ADS1115).',
      },
      {
        date: 'Février — mai 2027 · 16 semaines',
        title: 'Stage développeur web (3e année)',
        place: 'COGEP · Bourges',
        text: 'Une immersion longue qui m’a permis de consolider mon expertise full-stack et de contribuer à des produits en conditions réelles.',
      },
    ],
  },
  student: {
    label: 'Jobs étudiants',
    description:
      'Des expériences saisonnières qui ont renforcé mon autonomie, ma rigueur et mon sens du collectif.',
    items: [
      {
        date: 'Juillet — août 2023',
        title: 'Employé saisonnier · Fruits & légumes',
        place: 'E.Leclerc',
        text: 'Mise en rayon, contrôle de la fraîcheur et rotation des produits (DLC/FIFO), réassort régulier, balisage prix et maintien d’un espace de vente propre, organisé et accueillant.',
      },
      {
        date: 'Juillet — août 2024',
        title: 'Employé saisonnier · Fromagerie',
        place: 'E.Leclerc',
        text: 'Mise en rayon du fromage, contrôle des dates et de la chaîne du froid, réassort et facing des produits, ainsi que respect strict des règles d’hygiène et de sécurité alimentaire.',
      },
      {
        date: 'Été 2025',
        title: 'Équipier polyvalent saisonnier',
        place: 'McDonald’s',
        text: 'Préparation des commandes et service client en caisse/drive, travail d’équipe sous rythme soutenu, gestion des flux et maintien de la qualité et des normes d’hygiène en période de forte affluence.',
      },
      {
        date: 'Depuis septembre 2025 · Aujourd’hui',
        title: 'Équipier polyvalent · Job étudiant',
        place: 'Lidl',
        text: 'Tenue de caisse, accueil et conseil client, mise en rayon et facing, réception et rangement des livraisons, ainsi que maintien de la propreté du magasin. Activité exercée les week-ends en parallèle de mes études, avec régularité, autonomie et sens du collectif.',
      },
    ],
  },
}
