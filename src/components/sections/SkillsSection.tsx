import { skillGroups } from '@/data/skills'
import { SkillIcon, TechMark } from '@/components/ui/Icons'

export function SkillsSection() {
  return (
    <section className="skills section-wrap" id="competences">
      <div className="section-heading">
        <div>
          <p className="eyebrow">02 · Expertise</p>
          <h2>
            Architecture
            <br />
            & compétences
          </h2>
        </div>
        <p>Les outils et méthodes que j’utilise aujourd’hui dans mes projets.</p>
      </div>
      <div className="skills-atlas">
        {skillGroups.map((group, index) => (
          <article className={`skills-atlas-card skills-atlas-card--${index + 1}`} key={group.title}>
            <div className="skills-atlas-head">
              <span>{group.number}</span>
              <span className="skills-atlas-icon">
                <SkillIcon type={group.title} />
              </span>
            </div>
            <div className="skills-atlas-title">
              <small>{group.label}</small>
              <h3>
                {group.title === 'DevOps & Testing' ? (
                  <>
                    DevOps &<br />
                    Testing
                  </>
                ) : (
                  group.title
                )}
              </h3>
            </div>
            <p>{group.description}</p>
            <div className="skills-atlas-list">
              {group.items.map((item, itemIndex) => (
                <span
                  key={item}
                  title={
                    item === 'Excel'
                      ? 'Tableaux croisés dynamiques & formules avancées'
                      : undefined
                  }
                >
                  <TechMark index={itemIndex} name={item} />
                  {item}
                </span>
              ))}
            </div>
            <span className="skills-atlas-watermark">{group.number}</span>
          </article>
        ))}
      </div>
    </section>
  )
}
