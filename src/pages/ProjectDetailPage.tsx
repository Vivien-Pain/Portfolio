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
  const learningsSectionNumber = learningsText ? nextSectionNumber() : ""
  const gallerySectionNumber =
    project.gallery && project.gallery.length > 0 ? nextSectionNumber() : ""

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
          <div className="case-title-grid project-detail-title-grid">
            <div>
              <p className="eyebrow" style={{ marginBottom: ".5rem" }}>
                {project.category}
              </p>
              <div className="project-detail-heading">
                <h1>{project.displayName}</h1>
                {project.role && (
                  <span className="project-detail-subtitle">{project.role}</span>
                )}
              </div>
            </div>
            <div
              aria-label="Informations clés du projet"
              className="case-facts project-facts"
            >
              <div>
                <span>Type</span>
                <strong>
                  {project.context === "personnel"
                    ? "Personnel"
                    : project.context === "stage"
                      ? "Stage"
                      : "Universitaire"}
                </strong>
              </div>
              {project.roleShort && (
                <div>
                  <span>Rôle</span>
                  <strong>{project.roleShort}</strong>
                </div>
              )}
              {project.year && (
                <div>
                  <span>Période</span>
                  <strong>{project.year}</strong>
                </div>
              )}
              {project.team && (
                <div>
                  <span>Équipe</span>
                  <strong>{project.team}</strong>
                </div>
              )}
              {project.status && (
                <div>
                  <span>Statut</span>
                  <strong>{project.status}</strong>
                </div>
              )}
            </div>
            <div className="project-detail-hero-info">
              <p className="case-lead">{project.description}</p>
              <div className="tags" style={{ marginTop: "1rem" }}>
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              {(project.github || project.demoUrl || project.homepage || project.figmaUrl) && (
                <div className="modal-actions" style={{ marginTop: "1.15rem" }}>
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
            </div>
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
              <h2>Aperçu en vidéo.</h2>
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
              <h2>Architecture & fonctionnalités.</h2>
            </div>

            {featureCards ? (
              <div className="case-feature-grid">
                {featureCards.map((feature) => (
                  <article className="case-feature" key={feature.number}>
                    <span>{feature.number}</span>
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </article>
                ))}
              </div>
            ) : (
              <div className="modal-markdown project-detail-markdown">
                {project.markdownDetails?.replace(/\*\*/g, "")}
              </div>
            )}

            {project.architectureImage && (
              <figure className="case-schema">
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
                <figcaption>
                  Schéma d&apos;architecture — cliquer pour agrandir.
                </figcaption>
              </figure>
            )}
          </section>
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

        {project.gallery && project.gallery.length > 0 && (
          <ProjectGallery
            images={project.gallery}
            onSelectImage={setLightboxImage}
            projectId={project.id}
            sectionNumber={gallerySectionNumber}
          />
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
