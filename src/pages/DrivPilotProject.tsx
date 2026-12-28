import { ReactNode, useEffect } from 'react'
import { Link } from 'react-router'
import { BrandLogo } from '../components/Icons'

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg aria-hidden="true" className="icon" fill="none" viewBox="0 0 24 24">
      <path
        d={back ? 'M19 12H5m0 0 6-6m-6 6 6 6' : 'M7 17 17 7m0 0H8m9 0v9'}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  )
}

function GithubMark() {
  return (
    <svg aria-hidden="true" className="icon" fill="none" viewBox="0 0 24 24">
      <path d="M15 22v-3.9c.04-1-.35-1.96-1.1-2.61 3.6-.4 7.38-1.77 7.38-8A6.25 6.25 0 0 0 19.61 3.1 5.8 5.8 0 0 0 19.45.5S18.14.08 15 2.18a15 15 0 0 0-8 0C3.86.08 2.55.5 2.55.5a5.8 5.8 0 0 0-.16 2.6A6.25 6.25 0 0 0 .72 7.5c0 6.22 3.78 7.59 7.38 8A3.36 3.36 0 0 0 7 18.1V22m0-3c-3 .92-3-1.5-4.2-2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  )
}

function CaseIcon({ children }: { children: ReactNode }) {
  return <span className="case-icon">{children}</span>
}

function ImagePlaceholder({ number, label, large = false }: { number: string; label: string; large?: boolean }) {
  return (
    <figure className={`case-placeholder ${large ? 'case-placeholder--large' : ''}`}>
      <div className="placeholder-browser">
        <div className="placeholder-bar"><i /><i /><i /><span>drivpilot.app</span></div>
        <div className="placeholder-canvas">
          <span className="placeholder-side" />
          <div className="placeholder-content">
            <i /><i /><i />
            <span />
          </div>
        </div>
      </div>
      <figcaption><span>{number}</span>{label}<small>Remplacer par une capture du projet</small></figcaption>
    </figure>
  )
}

const features = [
  {
    number: '01',
    title: 'Gestion multi-rôles',
    text: 'Trois espaces adaptés au gérant, aux moniteurs et aux élèves.',
  },
  {
    number: '02',
    title: 'Planning & réservation',
    text: 'Créneaux, réservations, points de rendez-vous et annulations.',
  },
  {
    number: '03',
    title: 'Suivi pédagogique',
    text: 'Progression REMC, notes d’équipe et résultats d’examens blancs.',
  },
  {
    number: '04',
    title: 'Pilotage opérationnel',
    text: 'Flotte, facturation, messagerie et rappels automatiques.',
  },
]

const stack = [
  ['Frontend', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Zustand', 'React Router'],
  ['Backend', 'Node.js', 'Express 5', 'TypeScript', 'Zod', 'node-cron'],
  ['Data & sécurité', 'MySQL', 'JWT', 'bcrypt', 'mysql2', 'CORS'],
]

export default function DrivPilotProject() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="case-page">
      <header className="case-nav">
        <Link aria-label="Accueil — Vivien Pain" className="logo" to="/">
          <BrandLogo />
        </Link>
        <Link className="case-back" to="/#projets"><Arrow back /> Retour aux projets</Link>
        <a className="case-github" href="https://github.com/Vivien-Pain/DrivPilot" rel="noreferrer" target="_blank">
          <GithubMark /> Voir le code
        </a>
      </header>

      <main>
        <section className="case-hero">
          <div className="case-hero-top">
            <p className="eyebrow">Étude de cas · Full-Stack SaaS</p>
            <span className="context-badge context-badge--personnel">Projet personnel</span>
          </div>
          <div className="case-title-grid">
            <h1>DrivPilot</h1>
            <div>
              <p className="case-lead">Un outil métier centralisé pour simplifier la gestion quotidienne d’une auto-école.</p>
              <p className="case-summary">Une plateforme Full-Stack reliant planning, suivi pédagogique et gestion administrative.</p>
            </div>
          </div>
          <div className="case-facts">
            <div><span>Rôle</span><strong>Conception & développement Full-Stack</strong></div>
            <div><span>Type</span><strong>Application SaaS métier</strong></div>
            <div><span>Technologies</span><strong>React · Express · MySQL</strong></div>
            <div><span>Statut</span><strong>Prototype fonctionnel</strong></div>
          </div>
        </section>

        <section className="case-visual-wrap">
          <ImagePlaceholder large label="Vue d’ensemble du tableau de bord" number="IMAGE 01" />
        </section>

        <section className="case-section">
          <div className="case-section-title">
            <p className="eyebrow">01 · Fonctionnalités</p>
            <h2>Ce que permet l’application.</h2>
          </div>
          <div className="case-feature-grid">
            {features.map((feature) => (
              <article className="case-feature" key={feature.number}>
                <span>{feature.number}</span>
                <CaseIcon>
                  <svg fill="none" viewBox="0 0 24 24"><path d="M5 12h14M12 5v14" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" /></svg>
                </CaseIcon>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="case-gallery">
          <ImagePlaceholder label="Planning et réservation des leçons" number="IMAGE 02" />
          <ImagePlaceholder label="Livret pédagogique REMC" number="IMAGE 03" />
        </section>

        <section className="case-gallery case-gallery--after">
          <ImagePlaceholder label="Gestion de l’équipe et des véhicules" number="IMAGE 04" />
          <ImagePlaceholder label="Vue élève et progression" number="IMAGE 05" />
        </section>

        <section className="case-section case-stack-section">
          <div className="case-section-title">
            <p className="eyebrow">02 · Technologies</p>
            <h2>Les langages et outils utilisés.</h2>
          </div>
          <div className="case-stack">
            {stack.map(([title, ...items], index) => (
              <div key={title}>
                <span>0{index + 1} · {title}</span>
                <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="case-section case-learning">
          <div>
            <p className="eyebrow">03 · Ce que j’ai appris</p>
            <h2>Les principaux acquis du projet.</h2>
          </div>
          <div className="learning-list">
            <div><span>01</span><p>Gérer plusieurs rôles et niveaux d’autorisation.</p></div>
            <div><span>02</span><p>Structurer une API REST avec routes, contrôleurs et services.</p></div>
            <div><span>03</span><p>Synchroniser les états de l’interface avec les données métier.</p></div>
          </div>
        </section>

        <section className="case-next">
          <p className="eyebrow">Voir le projet</p>
          <h2>Le code est disponible<br />sur GitHub.</h2>
          <a href="https://github.com/Vivien-Pain/DrivPilot" rel="noreferrer" target="_blank">Explorer le dépôt <Arrow /></a>
        </section>
      </main>
      <footer className="case-footer">
        <span aria-label="Vivien Pain" className="logo">
          <BrandLogo />
        </span>
        <p>Étude de cas DrivPilot · Vivien Pain</p>
        <Link to="/">Retour au portfolio <Arrow /></Link>
      </footer>
    </div>
  )
}
