export interface SkillGroup {
  number: string
  title: string
  label: string
  description: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    number: '01',
    title: 'Backend & Data',
    label: 'Systèmes & données',
    description:
      'Concevoir des API, structurer la logique métier et transformer les données en services fiables.',
    items: ['PHP', 'Laravel', 'Symfony', 'Python', 'SQL', 'MariaDB', 'Node.js', 'Express.js'],
  },
  {
    number: '02',
    title: 'Frontend & UI',
    label: 'Interfaces, motion & 3D',
    description:
      'Créer des interfaces rapides, accessibles et expressives, du composant fonctionnel à l’expérience animée.',
    items: ['React', 'Vue.js', 'Tailwind CSS', 'Sass', 'Three.js', 'GSAP', 'Motion', 'Unity 6'],
  },
  {
    number: '03',
    title: 'DevOps & Testing',
    label: 'Qualité & livraison',
    description:
      'Fiabiliser le développement avec des environnements reproductibles, des tests et des outils de contrôle.',
    items: ['Docker', 'Git', 'Cypress', 'Playwright', 'Postman', 'WebSockets'],
  },
  {
    number: '04',
    title: 'Méthodes & Design',
    label: 'Stratégie & conception',
    description:
      'Relier les besoins utilisateurs, les objectifs produit et les contraintes techniques dans une vision cohérente.',
    items: ['Agile / Scrum', 'Audit SEO', 'Figma', 'Photoshop', 'Illustrator', 'Trello'],
  },
  {
    number: '05',
    title: 'IA & Automatisation',
    label: 'Augmentation & workflow',
    description:
      'Utiliser l’IA comme un outil d’analyse, de prototypage et d’accélération sans renoncer au regard critique.',
    items: ['GitHub Copilot', 'Claude', 'Gemini', 'Prompt engineering', 'Agents IA', 'Automatisation'],
  },
]

export const techIcons: Record<string, string> = {
  PHP: '/assets/tech/php.svg',
  Laravel: '/assets/tech/laravel.png',
  Symfony: '/assets/tech/symfony-clean.png',
  Python: '/assets/tech/python.svg',
  SQL: '/assets/tech/mysql.svg',
  MariaDB: '/assets/tech/mariadb.svg',
  'Node.js': '/assets/tech/node-clean.png',
  'Express.js': '/assets/tech/express-clean.png',
  React: '/assets/tech/react.svg',
  'Vue.js': '/assets/tech/vue.svg',
  'Tailwind CSS': '/assets/tech/tailwind.svg',
  Sass: '/assets/tech/sass.png',
  'Three.js': '/assets/tech/threejs.svg',
  GSAP: '/assets/tech/gsap-clean.png',
  Motion: '/assets/tech/motion-clean.png',
  'Unity 6': '/assets/tech/unity.svg',
  Docker: '/assets/tech/docker.svg',
  Git: '/assets/tech/git.svg',
  Cypress: '/assets/tech/cypress.png',
  Playwright: '/assets/tech/playwright.png',
  Postman: '/assets/tech/postman-clean.png',
  WebSockets: '/assets/tech/websockets-clean.png',
  Figma: '/assets/tech/figma.svg',
  Photoshop: '/assets/tech/photoshop.png',
  Illustrator: '/assets/tech/illustrator-clean.png',
  Trello: '/assets/tech/trello.png',
  'GitHub Copilot': '/assets/tech/copilot.png',
  Claude: '/assets/tech/claude.png',
  Gemini: '/assets/tech/gemini.png',
}
