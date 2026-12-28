import { useEffect } from 'react'
import { Link } from 'react-router'
import { Project } from '../data/projects'
import { ArrowIcon, GithubIcon } from './Icons'
import { ProjectVisual } from './ProjectVisual'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      aria-labelledby="project-modal-title"
      aria-modal="true"
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button aria-label="Fermer la fenêtre" className="modal-close" onClick={onClose} type="button">
          ×
        </button>

        <div className="modal-visual">
          <ProjectVisual alt={project.displayName} coverImage={project.coverImage} type={project.visual} />
        </div>

        <div className="modal-body">
          <div className="modal-meta">
            <span className={`context-badge context-badge--${project.context}`}>
              {project.context === 'personnel' ? 'Personnel' : 'Universitaire'}
            </span>
            <span className="modal-category">{project.category}</span>
          </div>

          <h2 id="project-modal-title">{project.displayName}</h2>
          <p className="modal-description">{project.description}</p>

          {project.markdownDetails && (
            <div className="modal-markdown">
              <p>{project.markdownDetails}</p>
            </div>
          )}

          <div className="tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
            {project.language && <span>{project.language}</span>}
          </div>

          <div className="modal-actions">
            <a className="button button--primary" href={project.github} rel="noreferrer" target="_blank">
              <GithubIcon /> Voir sur GitHub
            </a>
            {project.homepage && (
              <a className="button button--outline" href={project.homepage} rel="noreferrer" target="_blank">
                Démo en ligne <ArrowIcon />
              </a>
            )}
            {project.route && (
              <Link className="button button--outline" onClick={onClose} to={project.route}>
                Étude de cas <ArrowIcon />
              </Link>
            )}
            <button className="button button--ghost" onClick={onClose} type="button">
              <ArrowIcon direction="left" /> Retour
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
