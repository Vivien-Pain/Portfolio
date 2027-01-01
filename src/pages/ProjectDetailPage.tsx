import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import { ArrowIcon, BrandLogo, GithubIcon } from "@/components/ui/Icons"
import { ImageLightbox, LightboxImage } from "@/components/ui/ImageLightbox"
import { ModelViewer3D } from "@/components/projects/ModelViewer3D"
import { ProjectGallery } from "@/components/projects/ProjectGallery"
import { ProjectVideo } from "@/components/projects/ProjectVideo"
import {
  MAKE_BURGER_LAYERS,
  PROJECT_FEATURES,
  PROJECT_STORIES,
  TOWER_DEFENSE_MODELS,
} from "../data/projectDetails"
import {
  FALLBACK_PROJECTS,
  fetchProjectMarkdownDetails,
  normalizeSlug,
  Project,
} from "../data/projects"

function findProjectBySlug(
  projects: Project[],
  slug: string | undefined,
): Project | undefined {
  if (!slug) return undefined
  const target = normalizeSlug(slug)
  return projects.find(
    (project) =>
      normalizeSlug(project.displayName) === target ||
      normalizeSlug(project.title) === target ||
      normalizeSlug(project.id) === target,
  )
}

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const [project, setProject] = useState<Project | undefined>(() =>
    findProjectBySlug(FALLBACK_PROJECTS, slug),
  )
  const [activeVideoIndex, setActiveVideoIndex] = useState(0)
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    setActiveVideoIndex(0)
  }, [slug])

  useEffect(() => {
    let active = true
    fetchProjectMarkdownDetails().then((mdSections) => {
      if (!active) return
      const found = findProjectBySlug(FALLBACK_PROJECTS, slug)
      if (!found) return
      const mdKey = normalizeSlug(found.displayName)
      const details =
        mdSections[mdKey] ||
        mdSections[normalizeSlug(found.title)] ||
        mdSections[found.id]
      setProject(details ? { ...found, markdownDetails: details } : found)
    })
    return () => {
      active = false
    }
  }, [slug])

  if (!project) {
    return (
      <div className="case-page">
        <header className="case-nav">
          <Link aria-label="Accueil — Vivien Pain" className="logo" to="/">
            <BrandLogo />
          </Link>
          <Link className="case-back" to="/#projets">
            <ArrowIcon direction="left" /> Retour aux projets
          </Link>
        </header>
        <main className="case-hero">
          <h1>Projet introuvable</h1>
          <p className="case-lead">
            Ce projet n’existe pas dans la sélection du portfolio.
          </p>
          <div className="modal-actions">
            <Link className="button button--primary" to="/#projets">
              Retour aux projets
            </Link>
          </div>
        </main>
      </div>
    )
  }

  const isTowerDefense = project.id === "towerdefensevr"
  const isUnityTowerDefense = project.id === "towerdefenseunity"
  const isMakeBurger = project.id === "makeburgervr"
  const has3DViewer =
    isTowerDefense ||
    isUnityTowerDefense ||
    isMakeBurger ||
    Boolean(project.modelUrl)
  const videos = project.videos ?? []
  const hasProjectVideos = videos.length > 0
  const selectedVideo = hasProjectVideos ? videos[activeVideoIndex] : undefined
  const hasVideo = hasProjectVideos || Boolean(project.videoUrl)
  const featureCards = PROJECT_FEATURES[project.id]
  const story = PROJECT_STORIES[project.id]
  const contextText = story?.[0]
  const learningsText = story?.[1]

  let sectionStep = 0
  const nextSectionNumber = () => String(++sectionStep).padStart(2, "0")
  const contextSectionNumber = contextText ? nextSectionNumber() : ""
  const videoSectionNumber = hasVideo ? nextSectionNumber() : ""
  const viewerSectionNumber = has3DViewer ? nextSectionNumber() : ""
  const featuresSectionNumber =
    featureCards || project.markdownDetails ? nextSectionNumber() : ""
  const gallerySectionNumber =
    project.gallery && project.gallery.length > 0 ? nextSectionNumber() : ""
  const learningsSectionNumber = learningsText ? nextSectionNumber() : ""

  return (
    <div className="case-page">
      <header className="case-nav">
        <Link aria-label="Accueil — Vivien Pain" className="logo" to="/">
          <BrandLogo />
        </Link>
        <Link className="case-back" to="/#projets">
          <ArrowIcon direction="left" /> Retour aux projets
        </Link>
        {project.github && (
          <a
            className="case-github"
            href={project.github}
            rel="noreferrer"
            target="_blank"
          >
            <GithubIcon /> Voir le code
          </a>
        )}
      </header>

      <main>
        <section className="case-hero project-detail-hero">
          <div className="project-hero-layout">
            <div className="project-hero-main">
              <p className="eyebrow project-hero-eyebrow">{project.category}</p>
              <div className="project-detail-heading">
                <h1>{project.displayName}</h1>
                {project.badge && (
                  <span className="project-laureate-badge">{project.badge}</span>
                )}
              </div>
              {project.role && (
                <p className="project-detail-subtitle">{project.role}</p>
              )}
              <p className="case-lead project-detail-lead">{project.description}</p>
              {(project.github || project.demoUrl || project.homepage || project.figmaUrl) && (
                <div className="project-hero-actions">
                  {project.github && (
                    <a
                      className="button button--primary"
                      href={project.github}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <GithubIcon /> Dépôt GitHub
                    </a>
                  )}
                  {(project.demoUrl || project.homepage) && (
                    <a
                      className="button button--outline"
                      href={project.demoUrl || project.homepage}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      Démo live <ArrowIcon />
                    </a>
                  )}
                  {project.figmaUrl && (
                    <a
                      className="button button--outline"
                      href={project.figmaUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      Maquette Figma <ArrowIcon />
                    </a>
                  )}
                </div>
              )}
              {project.tags.length > 0 && (
                <div className="project-hero-stack">
                  <span className="project-hero-stack-label">Stack technique</span>
                  <div className="project-hero-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside
              aria-label="Fiche projet"
              className="project-facts-card"
            >
              <p className="project-facts-card-title">Fiche projet</p>
              <dl className="project-facts-list">
                <div className="project-facts-row">
                  <dt>
                    <svg aria-hidden="true" fill="none" height="16" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" viewBox="0 0 24 24" width="16">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                      <path d="M6 12v5c3 3 9 3 12 0v-5" />
                    </svg>
                    Type
                  </dt>
                  <dd>
                    {project.context === "personnel"
                      ? "Personnel"
                      : project.context === "stage"
                        ? "Stage"
                        : "Universitaire"}
                  </dd>
                </div>
                {project.roleShort && (
                  <div className="project-facts-row">
                    <dt>
                      <svg aria-hidden="true" fill="none" height="16" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" viewBox="0 0 24 24" width="16">
                        <rect height="14" rx="2" width="20" x="2" y="7" />
                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                      </svg>
                      Rôle
                    </dt>
                    <dd>{project.roleShort}</dd>
                  </div>
                )}
                {project.year && (
                  <div className="project-facts-row">
                    <dt>
                      <svg aria-hidden="true" fill="none" height="16" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" viewBox="0 0 24 24" width="16">
                        <rect height="18" rx="2" width="18" x="3" y="4" />
                        <path d="M16 2v4M8 2v4M3 10h18" />
                      </svg>
                      Période
                    </dt>
                    <dd>{project.year}</dd>
                  </div>
                )}
                {project.team && (
                  <div className="project-facts-row">
                    <dt>
                      <svg aria-hidden="true" fill="none" height="16" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" viewBox="0 0 24 24" width="16">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                      </svg>
                      Équipe
                    </dt>
                    <dd>{project.team}</dd>
                  </div>
                )}
                {project.status && (
                  <div className="project-facts-row">
                    <dt>
                      <svg aria-hidden="true" fill="none" height="16" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" viewBox="0 0 24 24" width="16">
                        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                        <line x1="4" x2="4" y1="22" y2="15" />
                      </svg>
                      Statut
                    </dt>
                    <dd>
                      <span
                        className={`project-status-pill${
                          project.status.toLowerCase().includes("en cours")
                            ? " project-status-pill--wip"
                            : ""
                        }`}
                      >
                        <i aria-hidden="true" />
                        {project.status}
                      </span>
                    </dd>
                  </div>
                )}
              </dl>
            </aside>
          </div>
        </section>

        {contextText && (
          <section className="case-section case-editorial">
            <div className="case-editorial-grid">
              <div className="case-editorial-head">
                <p className="eyebrow">{contextSectionNumber} · Genèse</p>
                <h2>Contexte.</h2>
              </div>
              <p className="case-editorial-text">{contextText}</p>
            </div>
          </section>
        )}

        {!hasVideo && (project.heroImage || project.coverImage) && !isUnityTowerDefense && (
          <section className="case-section">
            <div className="project-video-wrap">
              <img
                alt={`Aperçu de ${project.displayName}`}
                className="cursor-zoom-in"
                onClick={() =>
                  setLightboxImage({
                    src: (project.heroImage || project.coverImage)!,
                    alt: `Aperçu de ${project.displayName}`,
                  })
                }
                src={project.heroImage || project.coverImage}
                style={{
                  width: "100%",
                  maxHeight: "32rem",
                  objectFit: "contain",
                  display: "block",
                }}
              />
            </div>
          </section>
        )}

        {hasVideo && (
          <section className="case-section">
            <div className="case-section-title">
              <p className="eyebrow">{videoSectionNumber} · Démonstration vidéo</p>
              <h2 className="text-3xl md:text-4xl">Aperçu en vidéo.</h2>
            </div>
            {hasProjectVideos ? (
              <div className="model-viewer-block">
                <div
                  aria-label={`Choisir une vidéo pour ${project.displayName}`}
                  className="model-switcher-pills"
                  role="tablist"
                >
                  {videos.map((video, index) => (
                    <button
                      aria-controls="project-video-panel"
                      aria-selected={index === activeVideoIndex}
                      className={`model-pill ${index === activeVideoIndex ? "active" : ""}`}
                      id={`project-video-tab-${index}`}
                      key={video.url}
                      onClick={() => setActiveVideoIndex(index)}
                      role="tab"
                      type="button"
                    >
                      {video.label}
                    </button>
                  ))}
                </div>
                {selectedVideo && (
                  <div
                    aria-labelledby={`project-video-tab-${activeVideoIndex}`}
                    className="project-video-wrap project-video-frame"
                    id="project-video-panel"
                    role="tabpanel"
                  >
                    <div className="project-video-chrome">
                      <div aria-hidden="true" className="project-video-dots">
                        <span />
                        <span />
                        <span />
                      </div>
                      <span className="project-video-title">
                        {project.title} — {selectedVideo.label}
                      </span>
                      <span className="project-video-badge">Vidéo</span>
                    </div>
                    <div className="project-video-stage">
                      <video
                        controls
                        key={selectedVideo.url}
                        playsInline
                        preload="metadata"
                        src={selectedVideo.url}
                      >
                        Votre navigateur ne prend pas en charge la lecture vidéo
                        HTML5.
                      </video>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              project.videoUrl && (
                <ProjectVideo
                  mobile={project.id === "aurado"}
                  src={project.videoUrl}
                  title={project.title}
                />
              )
            )}
          </section>
        )}

        {has3DViewer && (
          <section className="case-section">
            <div className="case-section-title">
              <p className="eyebrow">
                {isUnityTowerDefense
                  ? `${viewerSectionNumber} · Scène diorama`
                  : `${viewerSectionNumber} · Modèles 3D`}
              </p>
              <h2>
                {isUnityTowerDefense
                  ? "Diorama 3D interactif."
                  : isMakeBurger
                    ? "Burger 3D assemblé."
                    : "Aperçu 3D interactif."}
              </h2>
            </div>
            {isTowerDefense ? (
              <ModelViewer3D
                models={TOWER_DEFENSE_MODELS}
                title={project.displayName}
              />
            ) : isUnityTowerDefense ? (
              <ModelViewer3D diorama title={project.displayName} />
            ) : isMakeBurger ? (
              <ModelViewer3D
                stackedLayers={MAKE_BURGER_LAYERS}
                title={project.displayName}
              />
            ) : (
              <ModelViewer3D
                modelUrl={project.modelUrl}
                title={project.displayName}
              />
            )}
          </section>
        )}

        {(featureCards || project.markdownDetails) && (
          <section className="case-section">
            <div className="case-section-title">
              <p className="eyebrow">
                {featuresSectionNumber} · Détails techniques
              </p>
              <h2 className="text-3xl md:text-4xl">Architecture &amp; fonctionnalités.</h2>
            </div>

            {featureCards ? (
              project.architectureImage ? (
                <div className="case-arch-layout">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {featureCards.map((feature) => (
                      <article className="case-feature" key={feature.number}>
                        <span>{feature.number}</span>
                        <h3>{feature.title}</h3>
                        {feature.bullets && feature.bullets.length > 0 ? (
                          <ul className="case-feature-bullets">
                            {feature.bullets.map((bullet) => (
                              <li key={bullet.label}>
                                <strong>{bullet.label} :</strong> {bullet.text}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p>{feature.text}</p>
                        )}
                      </article>
                    ))}
                  </div>

                  <figure className="case-schema project-video-frame case-schema--side">
                    <div className="project-video-chrome">
                      <div aria-hidden="true" className="project-video-dots">
                        <span />
                        <span />
                        <span />
                      </div>
                      <span className="project-video-title">
                        {project.id === "feytasso"
                          ? "Schéma d'infrastructure · Docker & FrankenPHP"
                          : `Schéma d'architecture — ${project.displayName}`}
                      </span>
                      <span className="project-video-badge">Schéma</span>
                    </div>
                    <div className="case-schema-body">
                      <img
                        alt={`Schéma d'architecture de ${project.displayName}`}
                        className="cursor-zoom-in"
                        loading="lazy"
                        onClick={() =>
                          setLightboxImage({
                            src: project.architectureImage!,
                            alt: `Schéma d'architecture de ${project.displayName}`,
                          })
                        }
                        src={project.architectureImage}
                      />
                    </div>
                    <figcaption>
                      <button
                        className="case-schema-zoom"
                        onClick={() =>
                          setLightboxImage({
                            src: project.architectureImage!,
                            alt: `Schéma d'architecture de ${project.displayName}`,
                          })
                        }
                        type="button"
                      >
                        Cliquer pour agrandir
                      </button>
                    </figcaption>
                  </figure>
                </div>
              ) : (
                <div className="case-feature-grid">
                  {featureCards.map((feature) => (
                    <article className="case-feature" key={feature.number}>
                      <span>{feature.number}</span>
                      <h3>{feature.title}</h3>
                      {feature.bullets && feature.bullets.length > 0 ? (
                        <ul className="case-feature-bullets">
                          {feature.bullets.map((bullet) => (
                            <li key={bullet.label}>
                              <strong>{bullet.label} :</strong> {bullet.text}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p>{feature.text}</p>
                      )}
                    </article>
                  ))}
                </div>
              )
            ) : (
              <>
                <div className="modal-markdown project-detail-markdown">
                  {project.markdownDetails?.replace(/\*\*/g, "")}
                </div>
                {project.architectureImage && (
                  <figure className="case-schema project-video-frame max-w-5xl mx-auto">
                    <div className="project-video-chrome">
                      <div aria-hidden="true" className="project-video-dots">
                        <span />
                        <span />
                        <span />
                      </div>
                      <span className="project-video-title">
                        {`Schéma d'architecture — ${project.displayName}`}
                      </span>
                      <span className="project-video-badge">Schéma</span>
                    </div>
                    <div className="case-schema-body">
                      <img
                        alt={`Schéma d'architecture de ${project.displayName}`}
                        className="cursor-zoom-in"
                        loading="lazy"
                        onClick={() =>
                          setLightboxImage({
                            src: project.architectureImage!,
                            alt: `Schéma d'architecture de ${project.displayName}`,
                          })
                        }
                        src={project.architectureImage}
                      />
                    </div>
                    <figcaption>
                      <button
                        className="case-schema-zoom"
                        onClick={() =>
                          setLightboxImage({
                            src: project.architectureImage!,
                            alt: `Schéma d'architecture de ${project.displayName}`,
                          })
                        }
                        type="button"
                      >
                        Cliquer pour agrandir
                      </button>
                    </figcaption>
                  </figure>
                )}
              </>
            )}
          </section>
        )}

        {project.gallery && project.gallery.length > 0 && (
          <ProjectGallery
            images={project.gallery}
            onSelectImage={setLightboxImage}
            projectId={project.id}
            sectionNumber={gallerySectionNumber}
          />
        )}

        {learningsText && (
          <section className="case-section case-editorial">
            <div className="case-editorial-grid">
              <div className="case-editorial-head">
                <p className="eyebrow">{learningsSectionNumber} · Bilan</p>
                <h2>Ce que j&apos;ai appris.</h2>
              </div>
              <p className="case-editorial-text">{learningsText}</p>
            </div>
          </section>
        )}
      </main>

      <footer className="case-footer">
        <span aria-label="Vivien Pain" className="logo">
          <BrandLogo />
        </span>
        <p>{project.displayName} · Vivien Pain</p>
        <Link to="/#projets">
          Retour au portfolio <ArrowIcon />
        </Link>
      </footer>

      <ImageLightbox
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  )
}
