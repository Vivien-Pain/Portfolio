import { motion } from 'motion/react'
import { skillGroups } from '@/data/skills'
import { SkillIcon, TechMark } from '@/components/ui/Icons'
import { DEFAULT_VIEWPORT, EASE_OUT, Reveal } from '@/components/ui/MotionPrimitives'

export function SkillsSection() {
  return (
    <section className="skills section-wrap" id="competences">
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow">02 · Expertise</p>
          <h2>
            Architecture
            <br />
            & compétences
          </h2>
        </div>
        <p>Les outils et méthodes que j’utilise aujourd’hui dans mes projets.</p>
      </Reveal>
      <div className="skills-atlas">
        {skillGroups.map((group, index) => (
          <motion.article
            className={`skills-atlas-card skills-atlas-card--${index + 1}`}
            initial={{ opacity: 0, y: 18 }}
            key={group.title}
            transition={{ duration: 0.45, delay: index * 0.06, ease: EASE_OUT }}
            viewport={DEFAULT_VIEWPORT}
            whileInView={{ opacity: 1, y: 0 }}
          >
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
          </motion.article>
        ))}
      </div>
    </section>
  )
}
