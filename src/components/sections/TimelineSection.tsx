import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { journeyTracks } from '@/data/experience'
import { JourneyIcon } from '@/components/ui/Icons'
import { EASE_OUT, Reveal } from '@/components/ui/MotionPrimitives'

export function TimelineSection() {
  const [activeJourney, setActiveJourney] = useState<keyof typeof journeyTracks>('pro')

  return (
    <section className="journey section-wrap" id="parcours">
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow">03 · Parcours</p>
          <h2>
            Une trajectoire
            <br />
            en construction
          </h2>
        </div>
        <p>Mon parcours dans le développement et les expériences menées en parallèle de mes études.</p>
      </Reveal>
      <div className="journey-layout">
        <div className="journey-tabs" role="tablist" aria-label="Choisir un parcours">
          {(Object.keys(journeyTracks) as Array<keyof typeof journeyTracks>).map((track, index) => (
            <button
              aria-controls="journey-panel"
              aria-selected={activeJourney === track}
              className={activeJourney === track ? 'active' : ''}
              key={track}
              onClick={() => setActiveJourney(track)}
              role="tab"
              type="button"
            >
              <span>0{index + 1}</span>
              {journeyTracks[track].label}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className={`timeline timeline--${activeJourney}`}
            exit={{ opacity: 0, y: -8 }}
            id="journey-panel"
            initial={{ opacity: 0, y: 12 }}
            key={activeJourney}
            role="tabpanel"
            transition={{ duration: 0.28, ease: EASE_OUT }}
          >
            {journeyTracks[activeJourney].items.map((item, index) => (
              <motion.article
                animate={{ opacity: 1, y: 0 }}
                className="timeline-item"
                initial={{ opacity: 0, y: 12 }}
                key={`${item.date}-${item.title}`}
                transition={{ duration: 0.32, delay: index * 0.05, ease: EASE_OUT }}
              >
                <div className="timeline-topline">
                  <span className="timeline-marker">
                    <JourneyIcon
                      type={
                        activeJourney === 'pro'
                          ? index === 0
                            ? 'study'
                            : 'code'
                          : index < 2
                            ? 'store'
                            : 'service'
                      }
                    />
                  </span>
                  <p className="timeline-date">{item.date}</p>
                </div>
                <div className="timeline-main">
                  <h3>{item.title}</h3>
                  <p className="timeline-place">{item.place}</p>
                  <p className="timeline-text">{item.text}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
