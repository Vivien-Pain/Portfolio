import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import {
  FALLBACK_PROJECTS,
  fetchProjectMarkdownDetails,
  normalizeSlug,
  Project,
  ProjectCategory,
} from '../data/projects'
import { ArrowIcon, GithubIcon } from './Icons'
import { ProjectModal } from './ProjectModal'
import { ProjectVisual } from './ProjectVisual'

type FilterOption = 'TOUS' | ProjectCategory
type ViewMode = 'grid' | 'list'

const FILTERS: FilterOption[] = ['TOUS', 'FULL-STACK & SAAS', '3D & INTERACTION', 'UI & WEB']
const INITIAL_VISIBLE_COUNT = 6

export function ProjectsSection() {
  const navigate = useNavigate()
  const [projects, setProjects] = useState<Project[]>(FALLBACK_PROJECTS)
  const [activeFilter, setActiveFilter] = useState<FilterOption>('TOUS')
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [showAll, setShowAll] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  useEffect(() => {
    let active = true
    fetchProjectMarkdownDetails().then((mdSections) => {
      if (!active) return
      const enriched = FALLBACK_PROJECTS.map((project) => {
        const mdKey = normalizeSlug(project.displayName)
        const fallbackKey = normalizeSlug(project.title)
        const details = mdSections[mdKey] || mdSections[fallbackKey] || mdSections[project.id]
        return details ? { ...project, markdownDetails: details } : project
      })
      setProjects(enriched)
    })
    return () => {
      active = false
    }
  }, [])

  const filteredProjects =
    activeFilter === 'TOUS'
      ? projects
      : projects.filter((project) => project.category === activeFilter)

  const shouldLimit =
    activeFilter === 'TOUS' && !showAll && filteredProjects.length > INITIAL_VISIBLE_COUNT
  const visibleProjects = shouldLimit
    ? filteredProjects.slice(0, INITIAL_VISIBLE_COUNT)
    : filteredProjects

  const hiddenCount = filteredProjects.length - INITIAL_VISIBLE_COUNT

  const handleFilterChange = (filter: FilterOption) => {
    setActiveFilter(filter)
    setShowAll(false)
  }

  const handleCardClick = (project: Project) => {
    if (project.route) {
      navigate(project.route)
      return
    }
    setSelectedProject(project)
  }

  return (
    <section className="projects section-wrap" id="projets">
      <div className="section-heading">
        <div>
          <p className="eyebrow">01 · Travaux récents</p>
          <h2>Mes projets</h2>
        </div>
        <p>Des projets réalisés en cours, en stage et sur mon temps personnel.</p>
      </div>

      {/* Barre d'outils : Filtres + Switch Grille / Liste */}
      <div className="projects-toolbar">
        <div aria-label="Filtrer les projets" className="filter-tabs" style={{ marginBottom: 0 }}>
          {FILTERS.map((filter) => (
            <button
              aria-pressed={activeFilter === filter}
              className={activeFilter === filter ? 'active' : ''}
              key={filter}
              onClick={() => handleFilterChange(filter)}
              type="button"
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="view-switch" role="group" aria-label="Mode d'affichage">
          <button
            type="button"
            className={viewMode === 'grid' ? 'active' : ''}
            onClick={() => setViewMode('grid')}
          >
            Grille
          </button>
          <button
            type="button"
            className={viewMode === 'list' ? 'active' : ''}
            onClick={() => setViewMode('list')}
          >
            Liste
          </button>
        </div>
      </div>

      {/* VUE 1 : Grille compacte 3 colonnes */}
      {viewMode === 'grid' ? (
        <div className="pgrid-3">
          {visibleProjects.map((project) => {
            const visibleTags = project.tags.slice(0, 3)
            const extraCount = project.tags.length - 3

            return (
              <article
                className="pcard"
                key={project.id}
                onClick={() => handleCardClick(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    handleCardClick(project)
                  }
                }}
                role="button"
                tabIndex={0}
              >
                <div className="pcard__media">
                  <ProjectVisual
                    alt={project.displayName}
                    coverImage={project.coverImage}
                    type={project.visual}
                  />
                </div>

                <div className="pcard__body">
                  <div className="pcard__meta">
                    <span className={`context-badge context-badge--${project.context}`}>
                      {project.context === 'personnel' ? 'Personnel' : 'Universitaire'}
                    </span>
                    <span className="pcard__cat">{project.category}</span>
                  </div>

                  <h3 className="pcard__title">{project.displayName}</h3>
                  <p className="pcard__desc">{project.description}</p>

                  <div className="pcard__footer">
                    <div className="pcard__tags">
                      {visibleTags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                      {extraCount > 0 && <span className="pcard__more">+{extraCount}</span>}
                    </div>

                    <div className="pcard__actions" onClick={(e) => e.stopPropagation()}>
                      <a
                        aria-label={`GitHub — ${project.displayName}`}
                        href={project.github}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <GithubIcon />
                      </a>
                      <button
                        aria-label={`Voir le détail de ${project.displayName}`}
                        onClick={() => handleCardClick(project)}
                        type="button"
                      >
                        <ArrowIcon />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        /* VUE 2 : Liste index éditoriale */
        <div className="plist">
          {visibleProjects.map((project, index) => (
            <article
              className="prow"
              key={project.id}
              onClick={() => handleCardClick(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  handleCardClick(project)
                }
              }}
              role="button"
              tabIndex={0}
            >
              <span className="prow__num">{String(index + 1).padStart(2, '0')}</span>

              <div className="prow__main">
                <div className="prow__title-line">
                  <h3>{project.displayName}</h3>
                  <span className={`context-badge context-badge--${project.context}`}>
                    {project.context === 'personnel' ? 'Personnel' : 'Universitaire'}
                  </span>
                </div>
                <p>{project.description}</p>
              </div>

              <div className="prow__tags">
                {project.tags.slice(0, 4).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="prow__thumb">
                <ProjectVisual
                  alt={project.displayName}
                  coverImage={project.coverImage}
                  type={project.visual}
                />
              </div>

              <div className="prow__actions" onClick={(e) => e.stopPropagation()}>
                <button
                  aria-label={`Voir le détail de ${project.displayName}`}
                  onClick={() => handleCardClick(project)}
                  type="button"
                >
                  <ArrowIcon />
                </button>
                <a
                  aria-label={`GitHub — ${project.displayName}`}
                  href={project.github}
                  rel="noreferrer"
                  target="_blank"
                >
                  <GithubIcon />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Bouton Voir plus / Réduire */}
      {activeFilter === 'TOUS' && filteredProjects.length > INITIAL_VISIBLE_COUNT && (
        <div className="projects-more-wrap">
          <button
            type="button"
            className="projects-more-btn"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? 'Afficher moins de projets ↑' : `Voir les ${hiddenCount} autres projets ↓`}
          </button>
        </div>
      )}

      <ProjectModal onClose={() => setSelectedProject(null)} project={selectedProject} />
    </section>
  )
}