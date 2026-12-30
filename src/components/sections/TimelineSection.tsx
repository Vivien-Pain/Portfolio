import { useState } from 'react'
import { journeyTracks } from '@/data/experience'
import { JourneyIcon } from '@/components/ui/Icons'

export function TimelineSection() {
  const [activeJourney, setActiveJourney] = useState<keyof typeof journeyTracks>('pro')

  return (
    <section className="journey section-wrap" id="parcours">
      <div className="section-heading">
        <div>
          <p className="eyebrow">03 · Parcours</p>
          <h2>
            Une trajectoire
            <br />
            en construction
          </h2>
        </div>
        <p>Mon parcours dans le développement et les expériences menées en parallèle de mes études.</p>
      </div>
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
        <div className={`timeline timeline--${activeJourney}`} id="journey-panel" role="tabpanel">
          {journeyTracks[activeJourney].items.map((item, index) => (
            <article className="timeline-item" key={`${item.date}-${item.title}`}>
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
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
