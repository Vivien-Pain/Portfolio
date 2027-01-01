# Portfolio — Vivien Pain

Portfolio personnel de Vivien Pain, développeur full-stack basé à Orléans. Le site présente mon parcours, mes compétences et une sélection de projets web, SaaS, 3D et interactifs.

[Voir le portfolio](https://portfolio-vivien6.vercel.app) · [GitHub](https://github.com/Vivien-Pain) · [LinkedIn](https://www.linkedin.com/in/vivien-pain) · [CV](https://portfolio-vivien6.vercel.app/assets/cv-vivien-pain.pdf)

## Aperçu

- Présentation, parcours professionnel et parcours étudiant
- Galerie de compétences avec technologies maîtrisées
- Liste et fiches détaillées des projets
- Visualisations 3D interactives avec Three.js
- Démonstrations vidéo, galeries et modèles 3D
- Formulaire de contact connecté à Web3Forms
- Interface responsive et navigation animée

## Technologies

- **Frontend :** React 19, TypeScript, React Router, Tailwind CSS
- **Animations :** Motion / Framer Motion
- **3D :** Three.js
- **Build :** Vite 8
- **Déploiement :** Vercel
- **Outils :** pnpm, GitHub Actions, Git LFS

## Projets

Le portfolio contient notamment :

- [DrivPilot](https://portfolio-vivien6.vercel.app/projets/drivpilot)
- [Feyt'Asso](https://portfolio-vivien6.vercel.app/projets/feytasso)
- [SaaSBat](https://portfolio-vivien6.vercel.app/projets/saasbat)
- [Gestion Absence](https://portfolio-vivien6.vercel.app/projets/gestion-absence)
- [Aurado](https://portfolio-vivien6.vercel.app/projets/aurado)
- [E-commerce Hermès](https://portfolio-vivien6.vercel.app/projets/hermes-tunnel-d-achat)
- [PrimeFlix](https://portfolio-vivien6.vercel.app/projets/site-de-streaming)
- [Tower Defense Unity](https://portfolio-vivien6.vercel.app/projets/tower-defense-unity)
- [MakeBurger VR](https://portfolio-vivien6.vercel.app/projets/makeburger-vr)
- [Tower Defense VR](https://portfolio-vivien6.vercel.app/projets/tower-defense-vr)
- [Map Lycée](https://portfolio-vivien6.vercel.app/projets/map-lycee)
- [Feature CSS](https://portfolio-vivien6.vercel.app/projets/feature-css)
- [TreeSkill](https://portfolio-vivien6.vercel.app/projets/treeskill)
- [TotalEnergies — 24 Heures du Mans](https://portfolio-vivien6.vercel.app/projets/totalenergies-lemans)

## Installation locale

### Prérequis

- Node.js
- pnpm

### Démarrage

```bash
git clone https://github.com/Vivien-Pain/Portfolio.git
cd Portfolio
pnpm install
pnpm dev
```

Le serveur local est accessible sur <http://localhost:8443>.

### Commandes disponibles

| Commande | Description |
| --- | --- |
| `pnpm dev` | Lance le serveur de développement sur le port 8443 |
| `pnpm build` | Génère la version de production dans `dist/` |
| `pnpm preview` | Prévisualise le build de production sur le port 8443 |
| `pnpm format` | Formate les fichiers avec oxfmt |

## Structure du projet

```text
src/
├── components/       Composants React et éléments d'interface
├── data/             Projets, parcours et compétences
├── pages/            Pages d'accueil et de détail des projets
├── styles/           Feuilles de style thématiques
├── App.tsx           Racine de l'application
├── routes.tsx        Configuration des routes
└── main.tsx          Point d'entrée React
public/
├── assets/           Images, vidéos, PDF et modèles 3D
└── favicon.svg       Icône du site
```

## Routes

| Route | Contenu |
| --- | --- |
| `/` | Accueil du portfolio |
| `/projets/:slug` | Fiche détaillée d'un projet |
| `/projects/:slug` | Alias anglais des fiches projet |

## Contact

- Email : [vivienpain@gmail.com](mailto:vivienpain@gmail.com)
- GitHub : [Vivien-Pain](https://github.com/Vivien-Pain)
- LinkedIn : [vivien-pain](https://www.linkedin.com/in/vivien-pain)

## Déploiement

Le site est déployé automatiquement sur Vercel depuis la branche `main`.

- **Production :** <https://portfolio-vivien6.vercel.app>
- **Dépôt :** <https://github.com/Vivien-Pain/Portfolio>
