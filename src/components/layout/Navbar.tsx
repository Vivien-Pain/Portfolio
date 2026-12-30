import { useState } from 'react'
import { ArrowIcon, BrandLogo, LinkButton } from '@/components/ui/Icons'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 grid h-[4.5rem] grid-cols-[1fr_auto] items-center border-b border-taupe bg-paper/88 px-5 backdrop-blur-[18px] lg:h-[5.25rem] lg:grid-cols-[1fr_auto_1fr] lg:px-[max(2.5rem,calc((100vw-1400px)/2))]">
      <a
        aria-label="Accueil — Vivien Pain"
        className="inline-flex w-fit items-center font-mono text-[1.35rem] font-bold tracking-[-0.08em] text-wine"
        href="#accueil"
        onClick={closeMenu}
      >
        <BrandLogo />
      </a>

      <nav
        aria-label="Navigation principale"
        className={`${
          menuOpen ? 'flex' : 'hidden'
        } absolute inset-x-0 top-full flex-col gap-4 border-b border-taupe-dark bg-paper px-5 py-6 lg:static lg:flex lg:flex-row lg:gap-[2.35rem] lg:border-0 lg:bg-transparent lg:p-0`}
      >
        <a
          className="relative text-[0.78rem] font-semibold text-[#4e4844] transition-colors hover:text-wine"
          href="#projets"
          onClick={closeMenu}
        >
          Projets
        </a>
        <a
          className="relative text-[0.78rem] font-semibold text-[#4e4844] transition-colors hover:text-wine"
          href="#competences"
          onClick={closeMenu}
        >
          Compétences
        </a>
        <a
          className="relative text-[0.78rem] font-semibold text-[#4e4844] transition-colors hover:text-wine"
          href="#parcours"
          onClick={closeMenu}
        >
          Parcours
        </a>
        <a
          className="relative text-[0.78rem] font-semibold text-[#4e4844] transition-colors hover:text-wine"
          href="#contact"
          onClick={closeMenu}
        >
          Contact
        </a>
        <a
          className="inline-flex items-center gap-2 text-[0.78rem] font-semibold text-wine lg:hidden"
          download
          href="/assets/cv-vivien-pain.pdf"
          onClick={closeMenu}
        >
          Télécharger CV <ArrowIcon direction="down" />
        </a>
      </nav>

      <div className="flex items-center justify-end gap-3 justify-self-end">
        <LinkButton
          className="hidden lg:inline-flex"
          download
          href="/assets/cv-vivien-pain.pdf"
        >
          Télécharger CV <ArrowIcon direction="down" />
        </LinkButton>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-md border border-taupe-dark bg-paper lg:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          type="button"
        >
          <span
            className={`block h-[1.5px] w-5 bg-ink transition-transform ${
              menuOpen ? 'translate-y-[3.75px] rotate-45' : ''
            }`}
          />
          <span
            className={`block h-[1.5px] w-5 bg-ink transition-transform ${
              menuOpen ? '-translate-y-[3.75px] -rotate-45' : ''
            }`}
          />
        </button>
      </div>
    </header>
  )
}
