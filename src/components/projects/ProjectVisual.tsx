import { ProjectVisualType } from '@/data/projects'
import { ArrowIcon } from '@/components/ui/Icons'

export function ProjectVisual({
  type,
  coverImage,
  alt = '',
}: {
  type: ProjectVisualType
  coverImage?: string
  alt?: string
}) {
  if (coverImage) {
    return (
      <div className="mockup mockup--cover">
        <img alt={alt} src={coverImage} style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
      </div>
    )
  }

  if (type === 'civic') {
    return (
      <div className="mockup mockup--civic">
        <div className="civic-nav">
          <b>Stream</b>
          <span>Catalogue&nbsp;&nbsp; Films&nbsp;&nbsp; Séries</span>
          <i>Mon espace</i>
        </div>
        <div className="civic-copy">
          <small>STREAMING WEB</small>
          <b>
            Regarder
            <br />
            sans limite.
          </b>
          <p>Un catalogue fluide avec lecture vidéo et comptes utilisateurs.</p>
        </div>
        <div className="civic-panel">
          <span>
            <small>DERNIER AJOUT</small>
            <b>Sélection du mois</b>
            <i>HD</i>
          </span>
          <span>
            <small>TITRES</small>
            <b>24</b>
          </span>
        </div>
      </div>
    )
  }

  if (type === 'unity') {
    return (
      <div className="mockup mockup--unity">
        <div className="unity-hud">
          <span>WAVE 08</span>
          <b>TOY DEFENSE</b>
          <small>1 240 PTS</small>
        </div>
        <span className="unity-track" />
        <span className="unity-castle">
          <i />
          <i />
          <i />
        </span>
        <span className="unity-spinner" />
        <span className="unity-tower unity-tower--one" />
        <span className="unity-tower unity-tower--two" />
        <div className="unity-tools">
          <i>1</i>
          <i>2</i>
          <i>3</i>
          <i>4</i>
          <i>5</i>
        </div>
      </div>
    )
  }

  if (type === 'burger') {
    return (
      <div className="mockup mockup--realtime">
        <div className="live-header">
          <span>
            <i /> VR READY
          </span>
          <b>MAKEBURGER VR</b>
          <small>3D SCENE</small>
        </div>
        <div className="podium">
          <div className="rank">
            <i>01</i>
            <b>PAIN</b>
            <small>Base</small>
          </div>
          <div className="rank rank--1">
            <i>02</i>
            <b>GRILL</b>
            <small>Cuisson</small>
          </div>
          <div className="rank">
            <i>03</i>
            <b>SERV</b>
            <small>Service</small>
          </div>
        </div>
        <div className="live-feed">
          <span>OBJETS 3D</span>
          <b>COMMANDE #12</b>
          <small>Réalité virtuelle</small>
        </div>
      </div>
    )
  }

  if (type === 'css') {
    return (
      <div className="mockup mockup--tree">
        <div className="tree-title">
          <small>UI & CSS</small>
          <b>Feature-CSS</b>
        </div>
        <div className="tree-lines">
          <span className="tree-node tree-node--center">CSS</span>
          <span className="tree-node tree-node--one">GRID</span>
          <span className="tree-node tree-node--two">FLEX</span>
          <span className="tree-node tree-node--three">ANIM</span>
          <span className="tree-node tree-node--four">VAR</span>
          <svg aria-hidden="true" viewBox="0 0 500 190">
            <path d="M250 95 145 40M250 95 355 40M250 95 135 155M250 95l120 60" />
          </svg>
        </div>
      </div>
    )
  }

  if (type === 'attendance') {
    return (
      <div className="mockup mockup--attendance">
        <div className="attendance-top">
          <b>Présences</b>
          <span>Mardi · 10:30</span>
        </div>
        <div className="attendance-course">
          <small>COURS EN COURS</small>
          <b>R5.DWeb-DI.05</b>
          <span>BUT3 — Groupe 3 · Salle 105</span>
        </div>
        <div className="attendance-list">
          {['AD', 'CM', 'EL', 'JM'].map((initials, index) => (
            <span key={initials}>
              <i>{initials}</i>
              <b>Étudiant {index + 1}</b>
              <small className={index === 2 ? 'late' : ''}>{index === 2 ? 'Retard' : 'Présent'}</small>
            </span>
          ))}
        </div>
      </div>
    )
  }

  if (type === 'saasbat') {
    return (
      <div className="mockup mockup--saasbat">
        <div className="saasbat-nav">
          <b>SB.</b>
          <span>Chantiers&nbsp;&nbsp; Clients&nbsp;&nbsp; Catalogue</span>
          <i>VP</i>
        </div>
        <div className="saasbat-title">
          <small>VUE D’ENSEMBLE</small>
          <b>Bonjour Vivien.</b>
        </div>
        <div className="saasbat-stats">
          <span>
            <small>EN COURS</small>
            <b>12</b>
          </span>
          <span>
            <small>DEVIS</small>
            <b>08</b>
          </span>
          <span>
            <small>CLIENTS</small>
            <b>31</b>
          </span>
        </div>
        <div className="saasbat-project">
          <i />
          <span>
            <small>CHANTIER ACTIF</small>
            <b>Rénovation · Orléans</b>
          </span>
          <strong>72%</strong>
        </div>
      </div>
    )
  }

  if (type === 'dashboard') {
    return (
      <div className="mockup mockup--dashboard">
        <div className="mock-sidebar">
          <span className="mock-logo">A.</span>
          {[1, 2, 3, 4].map((item) => (
            <span className={item === 1 ? 'active' : ''} key={item} />
          ))}
        </div>
        <div className="mock-main">
          <div className="mock-topline">
            <b>Bonjour, Vivien</b>
            <i />
          </div>
          <div className="mock-stats">
            <span>
              <small>ÉLÈVES</small>
              <b>128</b>
            </span>
            <span>
              <small>HEURES</small>
              <b>842</b>
            </span>
            <span>
              <small>RÉUSSITE</small>
              <b>89%</b>
            </span>
          </div>
          <div className="mock-chart">
            {[42, 68, 50, 84, 62, 91, 74, 96].map((height, index) => (
              <i key={index} style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (type === 'realtime') {
    return (
      <div className="mockup mockup--realtime">
        <div className="live-header">
          <span>
            <i /> VR READY
          </span>
          <b>CRYSTAL DEFENSE</b>
          <small>WAVE 08</small>
        </div>
        <div className="vr-scene">
          <span className="vr-crystal">
            <i />
          </span>
          <span className="vr-tower vr-tower--one">
            <i />
          </span>
          <span className="vr-tower vr-tower--two">
            <i />
          </span>
          <span className="vr-enemy vr-enemy--one" />
          <span className="vr-enemy vr-enemy--two" />
          <span className="vr-path" />
        </div>
        <div className="live-feed">
          <span>HP 20</span>
          <b>GOLD 150</b>
          <small>3 tours actives</small>
        </div>
      </div>
    )
  }

  if (type === 'commerce') {
    return (
      <div className="mockup mockup--commerce">
        <div className="shop-nav">
          <b>ATELIER</b>
          <span>Collections &nbsp; Maison &nbsp; Journal</span>
          <i>Panier (1)</i>
        </div>
        <div className="product-copy">
          <small>NOUVELLE COLLECTION</small>
          <b>
            L’objet,
            <br />
            réinventé.
          </b>
          <span>
            Découvrir <ArrowIcon direction="right" />
          </span>
        </div>
        <div className="product-image">
          <span />
          <i />
        </div>
      </div>
    )
  }

  if (type === 'aurado') {
    return (
      <div className="mockup mockup--aurado">
        <div className="aurado-nav">
          <b>AURADO</b>
          <span>Explorer &nbsp; Collection &nbsp; Profil</span>
          <i />
        </div>
        <div className="aurado-copy">
          <small>PLATEFORME DIGITALE</small>
          <b>
            Créer.
            <br />
            Partager.
            <br />
            Découvrir.
          </b>
          <span>
            Découvrir la sélection <ArrowIcon direction="right" />
          </span>
        </div>
        <div className="aurado-cards">
          <i />
          <i />
          <i />
        </div>
      </div>
    )
  }

  if (type === 'map') {
    return (
      <div className="mockup mockup--map">
        <div className="map-search">
          <b>Où souhaitez-vous aller ?</b>
          <span>Rechercher un bâtiment ou une salle</span>
        </div>
        <div className="map-roads">
          <i />
          <i />
          <i />
          <i />
        </div>
        <span className="map-pin map-pin--one">A</span>
        <span className="map-pin map-pin--two">B</span>
        <span className="map-pin map-pin--three">12</span>
        <div className="map-card">
          <small>BÂTIMENT A</small>
          <b>Pôle général</b>
          <span>12 salles · Ouvert</span>
        </div>
      </div>
    )
  }

  return (
    <div className="mockup mockup--tree">
      <div className="tree-title">
        <small>PARCOURS MMI</small>
        <b>Explorez vos compétences</b>
      </div>
      <div className="tree-lines">
        <span className="tree-node tree-node--center">MMI</span>
        <span className="tree-node tree-node--one">DEV</span>
        <span className="tree-node tree-node--two">UX</span>
        <span className="tree-node tree-node--three">DATA</span>
        <span className="tree-node tree-node--four">CRÉA</span>
        <svg aria-hidden="true" viewBox="0 0 500 190">
          <path d="M250 95 145 40M250 95 355 40M250 95 135 155M250 95l120 60" />
        </svg>
      </div>
    </div>
  )
}
