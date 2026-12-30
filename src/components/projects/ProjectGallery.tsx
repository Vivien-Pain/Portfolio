import { LightboxImage } from '@/components/ui/ImageLightbox'

interface ProjectGalleryProps {
  sectionNumber: string
  projectId: string
  images: LightboxImage[]
  onSelectImage: (image: LightboxImage) => void
}

export function ProjectGallery({
  sectionNumber,
  projectId,
  images,
  onSelectImage,
}: ProjectGalleryProps) {
  if (images.length === 0) return null

  const isMobileProject = projectId === 'aurado'
  const count = images.length

  // Grille adaptative : chaque ligne est 100% remplie selon le nombre d'images
  const getGridClass = () => {
    if (isMobileProject) return 'grid-cols-2 md:grid-cols-4'
    if (count === 1) return 'grid-cols-1 max-w-4xl mx-auto'
    if (count === 2 || count === 3 || count === 4) return 'grid-cols-1 md:grid-cols-2'
    if (count === 5) return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
    if (count === 6) return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
    if (count === 7) return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-6' // 2 lignes 100% pleines
    return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-6' // 8 images : 100% plein
  }

  // Span exact de chaque carte pour éviter tout trou ou orphelin
  const getItemSpanClass = (index: number) => {
    // Aurado : 4 mobiles en haut + la 5e image (BDD) en pleine largeur en bas
    if (isMobileProject) {
      if (count === 5 && index === 4) return 'col-span-2 md:col-span-4'
      return ''
    }

    if (count === 3 && index === 0) return 'md:col-span-2'
    if ((count === 5 || count === 6) && index === 0) return 'md:col-span-2 md:row-span-2'

    // 7 images : Hero (4 cols x 2 rows) + 2 petites à droite (2 cols chacune) | puis 4 en bas ?
    // Plus équilibré sur 6 cols : Hero (4 cols x 2 rows) + 2 à droite (2 cols), puis 3 en bas (2 cols chacune) + dernière pleine?
    // Non -> pour 7 : Hero (3 cols x 2 rows) + 2 à droite? On reste sur 4+2 en haut (3 images) + 4 en bas :
    if (count === 7) {
      if (index === 0) return 'lg:col-span-4 lg:row-span-2'
      if (index === 1 || index === 2) return 'lg:col-span-2'
      // 4 dernières (index 3, 4, 5, 6) -> 2 paires larges sur 2 lignes de 3+3
      return 'lg:col-span-3'
    }

    // 8 images (Feyt'Asso) : Hero (4 cols x 2 rows) + 2 à droite (2 cols) | puis 3+2 ?
    // Sur 6 cols : Hero (4x2) + 2 droite (2) = 3 imgs en haut. Reste 5 imgs : 3 (col-span-2) puis 2 (col-span-3)
    if (count === 8) {
      if (index === 0) return 'lg:col-span-4 lg:row-span-2'
      if (index === 1 || index === 2) return 'lg:col-span-2'
      if (index >= 3 && index <= 5) return 'lg:col-span-2' // Ligne de 3
      return 'lg:col-span-3' // Ligne de 2 (50% / 50%)
    }

    return ''
  }

  return (
    <section className="case-section">
      <div className="case-section-title flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">{sectionNumber} · Galerie</p>
          <h2>Captures du projet.</h2>
        </div>
        <span className="text-sm font-medium text-neutral-500">
          {count} capture{count > 1 ? 's' : ''}
        </span>
      </div>

      <div className={`grid gap-4 items-stretch ${getGridClass()}`}>
        {images.map((item, index) => {
          const isHero = !isMobileProject && index === 0 && (count === 3 || count >= 5)
          const isAuradoDb = isMobileProject && count === 5 && index === 4

          return (
            <button
              key={item.src}
              type="button"
              onClick={() => onSelectImage(item)}
              className={`group flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200/80 bg-[var(--paper)] text-left transition-all duration-300 hover:border-neutral-400 hover:shadow-md ${getItemSpanClass(index)}`}
            >
              {/* Barre supérieure type "fenêtre" */}
              {!isMobileProject && (
                <div className="flex shrink-0 items-center gap-1.5 border-b border-neutral-200/60 bg-neutral-100/80 px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-neutral-300" />
                  <span className="h-2 w-2 rounded-full bg-neutral-300" />
                  <span className="h-2 w-2 rounded-full bg-neutral-300" />
                  <span className="ml-2 truncate text-[11px] font-medium text-neutral-500">
                    {String(index + 1).padStart(2, '0')} · {item.alt}
                  </span>
                </div>
              )}

              {/* Conteneur image */}
              <div
                className={`relative w-full overflow-hidden ${
                  isMobileProject
                    ? isAuradoDb
                      ? 'flex items-center justify-center bg-neutral-950 p-2 aspect-[21/9]'
                      : 'flex flex-1 items-center justify-center bg-neutral-100/50 p-4'
                    : isHero && count >= 5
                      ? `flex-1 min-h-[280px] ${projectId === 'treeskill' ? 'bg-black' : 'bg-[var(--paper)]'}`
                      : 'aspect-[16/10] w-full'
                }`}
              >
                <img
                  alt={item.alt}
                  src={item.src}
                  className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.02] ${
                    isMobileProject
                      ? isAuradoDb
                        ? 'object-contain'
                        : 'max-h-[30rem] w-auto rounded-lg object-contain shadow-sm'
                      : isHero
                        ? 'object-contain' // Ne coupe plus jamais le texte à gauche (TreeSkill, etc.)
                        : 'object-cover object-top'
                  }`}
                />

                {/* Overlay au survol */}
                <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/60 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="line-clamp-1 text-xs font-medium text-white">
                    {item.alt}
                  </span>
                  <span className="shrink-0 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-neutral-900">
                    Agrandir
                  </span>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}