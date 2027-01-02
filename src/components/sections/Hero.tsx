import { ArrowIcon, LinkButton } from '@/components/ui/Icons'
import { HeroItem } from '@/components/ui/MotionPrimitives'

export function Hero() {
  return (
    <>
      <section className="hero section-wrap" id="accueil">
        <div className="hero-grid">
          <div className="hero-copy">
            <HeroItem delay={0}>
              <p className="eyebrow">
                Portfolio · 2027 <span>Orléans, France</span>
              </p>
            </HeroItem>
            <HeroItem delay={0.08}>
              <h1>Vivien Pain</h1>
            </HeroItem>
            <HeroItem delay={0.14}>
              <h2>Développeur Full-Stack & Data</h2>
            </HeroItem>
            <HeroItem delay={0.2}>
              <p className="hero-description">
                Je conçois des applications web complètes et j'exploite la donnée pour la rendre
                lisible et actionnable, avec une attention particulière portée à leur utilité et à
                la qualité du résultat.
              </p>
            </HeroItem>
            <HeroItem delay={0.26}>
              <div className="hero-actions">
                <LinkButton href="#projets" variant="primary">
                  Explorer les projets <ArrowIcon direction="down" />
                </LinkButton>
                <LinkButton href="#contact" variant="ghost">
                  Me contacter <ArrowIcon direction="diagonal" />
                </LinkButton>
              </div>
            </HeroItem>
          </div>
          <HeroItem className="hero-portrait" delay={0.18} y={20}>
            <img alt="Portrait de Vivien Pain" src="/assets/vivien-pain-portrait.jpeg" />
          </HeroItem>
        </div>
        <HeroItem className="hero-scroll" delay={0.35} y={8}>
          <span>Défiler pour explorer</span>
          <ArrowIcon direction="down" />
        </HeroItem>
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
