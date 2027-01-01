import { useState } from 'react'
import { ArrowIcon, BrandLogo, LinkButton } from '@/components/ui/Icons'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <a
        aria-label="Accueil — Vivien Pain"
        className="logo"
        href="#accueil"
        onClick={closeMenu}
      >
        <BrandLogo />
      </a>

      <nav
        aria-label="Navigation principale"
        className={`site-nav${menuOpen ? ' open' : ''}`}
      >
        <a href="#projets" onClick={closeMenu}>
          Projets
        </a>
        <a href="#competences" onClick={closeMenu}>
          Compétences
        </a>
        <a href="#parcours" onClick={closeMenu}>
          Parcours
        </a>
        <a href="#contact" onClick={closeMenu}>
          Contact
        </a>
        <a
          className="mobile-cv-link"
          download
          href="/assets/cv-vivien-pain.pdf"
          onClick={closeMenu}
        >
          Télécharger CV <ArrowIcon direction="down" />
        </a>
      </nav>

      <div className="header-actions">
        <LinkButton
          className="desktop-cv-btn"
          download
          href="/assets/cv-vivien-pain.pdf"
        >
          Télécharger CV <ArrowIcon direction="down" />
        </LinkButton>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          className={`mobile-menu-toggle${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
