import { ArrowIcon, LinkButton } from '@/components/ui/Icons'

export function Hero() {
  return (
    <>
      <section className="hero section-wrap" id="accueil">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              Portfolio · 2026 <span>Orléans, France</span>
            </p>
            <h1>Vivien Pain</h1>
            <h2>Développeur Full-Stack</h2>
            <p className="hero-description">
              Je développe des applications web complètes, de la base de données à l’interface, avec
              une attention particulière portée à leur utilité et à la qualité du résultat.
            </p>
            <div className="hero-actions">
              <LinkButton href="#projets" variant="primary">
                Explorer les projets <ArrowIcon direction="down" />
              </LinkButton>
              <LinkButton href="#contact" variant="ghost">
                Me contacter <ArrowIcon direction="diagonal" />
              </LinkButton>
            </div>
          </div>
          <div className="hero-portrait">
            <img alt="Portrait de Vivien Pain" src="/assets/vivien-pain-portrait.jpg" />
          </div>
        </div>
        <div className="hero-scroll">
          <span>Défiler pour explorer</span>
          <ArrowIcon direction="down" />
        </div>
      </section>

      <div className="manifesto-strip" aria-label="Technologies et domaines d’expertise">
        <div className="manifesto-track">
          {[0, 1].map((copy) => (
            <div aria-hidden={copy === 1} className="manifesto-group" key={copy}>
              <span>Full-Stack</span>
              <i>—</i>
              <span>React</span>
              <i>—</i>
              <span>Symfony</span>
              <i>—</i>
              <span>TypeScript</span>
              <i>—</i>
              <span>IA & automatisation</span>
              <i>—</i>
              <span>Unity 3D</span>
              <i>—</i>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
