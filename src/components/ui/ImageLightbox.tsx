import { useEffect } from 'react'

export interface LightboxImage {
  src: string
  alt: string
}

interface ImageLightboxProps {
  image: LightboxImage | null
  onClose: () => void
}

export function ImageLightbox({ image, onClose }: ImageLightboxProps) {
  useEffect(() => {
    if (!image) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [image, onClose])

  if (!image) return null

  return (
    <div
      aria-label="Aperçu plein écran"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
      role="dialog"
    >
      <button
        aria-label="Fermer l'aperçu plein écran"
        className="fixed right-5 top-5 z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition hover:border-[#6d1527] hover:bg-[#6d1527]"
        onClick={onClose}
        type="button"
      >
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>

      <div
        className="flex max-h-full max-w-6xl flex-col items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          alt={image.alt}
          className="max-h-[85vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
          src={image.src}
        />
        {image.alt && (
          <p className="text-center text-sm text-white/85">{image.alt}</p>
        )}
      </div>
    </div>
  )
}
