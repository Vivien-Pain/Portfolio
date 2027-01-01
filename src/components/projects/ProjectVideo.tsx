import { useEffect, useRef, useState } from 'react'

interface ProjectVideoProps {
  src: string
  title?: string
  mobile?: boolean
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export function ProjectVideo({ src, title, mobile = false }: ProjectVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }
    document.addEventListener('fullscreenchange', onFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange)
  }, [])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused || video.ended) {
      void video.play()
    } else {
      video.pause()
    }
  }

  const toggleMute = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setIsMuted(video.muted)
  }

  const toggleFullscreen = () => {
    const el = containerRef.current
    const video = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null
    if (!el && !video) return
    if (document.fullscreenElement) {
      void document.exitFullscreen()
    } else if (el?.requestFullscreen) {
      void el.requestFullscreen()
    } else if (video?.webkitEnterFullscreen) {
      video.webkitEnterFullscreen()
    }
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current
    if (!video || !duration) return
    const nextTime = Number(e.target.value)
    video.currentTime = nextTime
    setCurrentTime(nextTime)
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <div
      className={`project-video-wrap project-video-frame${mobile ? ' project-video-frame--mobile' : ''}${isPlaying ? ' is-playing' : ''}`}
      ref={containerRef}
    >
      {mobile ? (
        <div aria-hidden="true" className="project-video-phone-notch">
          <span />
        </div>
      ) : (
        <div className="project-video-chrome">
          <div aria-hidden="true" className="project-video-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="project-video-title">{title || 'Démonstration vidéo'}</span>
          <span className="project-video-badge">Vidéo</span>
        </div>
      )}

      <div className="project-video-stage">
        <video
          onClick={togglePlay}
          onEnded={() => setIsPlaying(false)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onPause={() => setIsPlaying(false)}
          onPlay={() => setIsPlaying(true)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          playsInline
          preload="metadata"
          ref={videoRef}
          src={src}
        >
          Votre navigateur ne prend pas en charge la lecture vidéo HTML5.
        </video>

        {!isPlaying && (
          <button
            aria-label="Lire la vidéo"
            className="project-video-overlay-play"
            onClick={togglePlay}
            type="button"
          >
            <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.8-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
            </svg>
          </button>
        )}

        <div className="project-video-controls">
          <button
            aria-label={isPlaying ? 'Mettre en pause' : 'Lire la vidéo'}
            className="project-video-btn"
            onClick={togglePlay}
            type="button"
          >
            {isPlaying ? (
              <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                <rect height="14" rx="1.5" width="4" x="6" y="5" />
                <rect height="14" rx="1.5" width="4" x="14" y="5" />
              </svg>
            ) : (
              <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.8-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
              </svg>
            )}
          </button>

          <span className="project-video-time">{formatTime(currentTime)}</span>

          <div className="project-video-seek-wrap">
            <div className="project-video-seek-fill" style={{ width: `${progress}%` }} />
            <input
              aria-label="Position dans la vidéo"
              className="project-video-seek"
              max={duration || 0}
              min={0}
              onChange={handleSeek}
              step={0.1}
              type="range"
              value={currentTime}
            />
          </div>

          <span className="project-video-time project-video-time--duration">{formatTime(duration)}</span>

          <button
            aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
            className="project-video-btn"
            onClick={toggleMute}
            type="button"
          >
            {isMuted ? (
              <svg
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                <path d="m22 9-6 6m0-6 6 6" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            )}
          </button>

          <button
            aria-label={isFullscreen ? 'Quitter le plein écran' : 'Plein écran'}
            className="project-video-btn"
            onClick={toggleFullscreen}
            type="button"
          >
            {isFullscreen ? (
              <svg
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
