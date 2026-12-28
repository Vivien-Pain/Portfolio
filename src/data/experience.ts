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
        text: 'Parcours développement web et dispositifs interactifs : conception, données et expérience utilisateur.',
      },
      {
        date: 'Avril — fin juin 2024',
        title: 'Stage développeur web',
        place: 'Boréal Business · Bourges',
        text: 'Mise en pratique de mes compétences en développement web au sein d’un environnement professionnel.',
      },
      {
        date: 'Avril — fin mai 2025',
        title: 'Stage développeur web',
        place: 'Boréal Business · Bourges',
        text: 'Approfondissement de mes compétences techniques et participation à des projets web concrets.',
      },
      {
        date: 'Février — mai 2026 · 16 semaines',
        title: 'Stage développeur web',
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
        text: 'Mise en rayon, rotation des produits et maintien d’un espace de vente organisé et accueillant.',
      },
      {
        date: 'Juillet — août 2024',
        title: 'Employé saisonnier · Fromagerie',
        place: 'E.Leclerc',
        text: 'Mise en rayon du fromage, suivi des produits et respect des exigences du rayon.',
      },
      {
        date: 'Été 2025',
        title: 'Équipier polyvalent saisonnier',
        place: 'McDonald’s',
        text: 'Travail en équipe, gestion des flux et maintien de la qualité pendant les périodes de forte affluence.',
      },
      {
        date: 'Depuis septembre 2025 · Aujourd’hui',
        title: 'Équipier polyvalent · Job étudiant',
        place: 'McDonald’s',
        text: 'Activité exercée les week-ends en parallèle de mes études, avec régularité, autonomie et sens du collectif.',
      },
    ],
  },
}
