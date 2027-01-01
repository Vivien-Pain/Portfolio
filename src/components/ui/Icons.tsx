import { CSSProperties, ReactNode } from 'react'
import { techIcons } from '@/data/skills'

export function BrandLogo({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`brand-logo ${className}`.trim()}
      fill="none"
      viewBox="0 0 88 52"
    >
      <path
        d="M6 9C8.5 21 13.5 29.5 21.5 34.5C27.5 29.5 31 21 33 9"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4.2"
      />
      <path
        d="M29.5 19.5C35.5 15 43.5 15 49.5 19.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="4.2"
      />
      <path
        d="M49.5 19.5V45"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="4.2"
      />
      <circle cx="63.5" cy="19.5" r="14" stroke="currentColor" strokeWidth="4.2" />
    </svg>
  )
}

export function ArrowIcon({
  direction = 'diagonal',
}: {
  direction?: 'diagonal' | 'right' | 'down' | 'up' | 'left'
}) {
  const path =
    direction === 'down'
      ? 'M12 5v14m0 0 6-6m-6 6-6-6'
      : direction === 'up'
        ? 'M12 19V5m0 0 6 6m-6-6-6 6'
        : direction === 'right'
          ? 'M5 12h14m0 0-6-6m6 6-6 6'
          : direction === 'left'
            ? 'M19 12H5m0 0 6-6m-6 6 6 6'
            : 'M7 17 17 7m0 0H8m9 0v9'

  return (
    <svg aria-hidden="true" className="icon" fill="none" viewBox="0 0 24 24">
      <path
        d={path}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  )
}

export function GithubIcon() {
  return (
    <svg aria-hidden="true" className="icon" fill="none" viewBox="0 0 24 24">
      <path
        d="M15 22v-3.9c.04-1-.35-1.96-1.1-2.61 3.6-.4 7.38-1.77 7.38-8A6.25 6.25 0 0 0 19.61 3.1 5.8 5.8 0 0 0 19.45.5S18.14.08 15 2.18a15 15 0 0 0-8 0C3.86.08 2.55.5 2.55.5a5.8 5.8 0 0 0-.16 2.6A6.25 6.25 0 0 0 .72 7.5c0 6.22 3.78 7.59 7.38 8A3.36 3.36 0 0 0 7 18.1V22m0-3c-3 .92-3-1.5-4.2-2"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

export function SkillIcon({ type }: { type: string }) {
  const paths: Record<string, ReactNode> = {
    'Backend & Data': (
      <>
        <ellipse cx="12" cy="5" rx="7" ry="3" />
        <path d="M5 5v7c0 1.7 3.1 3 7 3s7-1.3 7-3V5M5 12v7c0 1.7 3.1 3 7 3s7-1.3 7-3v-7" />
      </>
    ),
    'Frontend & UI': (
      <>
        <rect height="15" rx="2" width="18" x="3" y="4.5" />
        <path d="m8 10-2.5 2L8 14m8-4 2.5 2-2.5 2m-5.5 2 3-8" />
      </>
    ),
    'DevOps & Testing': (
      <>
        <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z" />
        <path d="m4.5 7.3 7.5 4.3 7.5-4.3M12 21v-9.4M8.5 5l7.5 4.3" />
      </>
    ),
    'Méthodes & Design': (
      <>
        <path d="M12 3a9 9 0 1 0 0 18h1.5a1.8 1.8 0 0 0 .4-3.6l-.5-.1a1.7 1.7 0 0 1 .4-3.4H16a5 5 0 0 0 5-5C21 5.3 17 3 12 3Z" />
        <circle cx="7.5" cy="10" r=".8" />
        <circle cx="10" cy="6.8" r=".8" />
        <circle cx="14" cy="6.5" r=".8" />
      </>
    ),
    'IA & Automatisation': (
      <>
        <path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1" />
        <circle cx="12" cy="12" r="4.5" />
        <path d="M10.2 12h3.6M12 10.2v3.6" />
      </>
    ),
  }

  return (
    <svg aria-hidden="true" className="skill-icon" fill="none" viewBox="0 0 24 24">
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4">
        {paths[type]}
      </g>
    </svg>
  )
}

export function TechMark({ index, name }: { index: number; name: string }) {
  const icon = techIcons[name]
  const isCopilot = name === 'GitHub Copilot'
  const isAdobe = name === 'Illustrator' || name === 'Photoshop'
  const backendLetterMarks: Record<string, string> = {
    PHP: 'php',
  }
  const backendLetterMark = backendLetterMarks[name]
  const conceptIcons: Record<string, ReactNode> = {
    'Audit SEO': (
      <>
        <circle cx="10" cy="10" r="5" />
        <path d="m14 14 4 4M8 11l1.5-2 1.5 1 2-3" />
      </>
    ),
    'Agile / Scrum': (
      <>
        <path d="M6 8a6 6 0 0 1 10-2l2 2M18 16a6 6 0 0 1-10 2l-2-2" />
        <path d="M18 4v4h-4M6 20v-4h4" />
      </>
    ),
    Automatisation: (
      <>
        <circle cx="7" cy="12" r="2.5" />
        <circle cx="17" cy="7" r="2.5" />
        <circle cx="17" cy="17" r="2.5" />
        <path d="m9.3 11 5.2-3m-5.2 5 5.2 3" />
      </>
    ),
    'Prompt engineering': (
      <>
        <rect height="14" rx="2" width="18" x="3" y="5" />
        <path d="m7 10 2 2-2 2m5 1h4" />
      </>
    ),
    'Agents IA': (
      <>
        <circle cx="12" cy="6" r="2.5" />
        <circle cx="6" cy="17" r="2.5" />
        <circle cx="18" cy="17" r="2.5" />
        <path d="m10.7 8.2-3.4 6.6m6-6.6 3.4 6.6M8.5 17h7" />
      </>
    ),
    MongoDB: (
      <>
        <path d="M12 3c4 4.2 5.5 7.5 5.5 10.6 0 3.2-2.2 5.6-5.5 6.9-3.3-1.3-5.5-3.7-5.5-6.9C6.5 10.5 8 7.2 12 3Z" />
        <path d="M12 8v12.5" />
      </>
    ),
    Pandas: (
      <>
        <rect height="16" rx="2" width="16" x="4" y="4" />
        <path d="M4 9.5h16M4 14.5h16M9.5 4v16" />
      </>
    ),
    Prisma: (
      <>
        <path d="m12 3 7.5 13-7.5 5-7.5-5L12 3Z" />
        <path d="M12 3v18" />
      </>
    ),
    Doctrine: (
      <>
        <path d="M6 5h6a7 7 0 0 1 0 14H6V5Z" />
        <path d="M10 12h6m-2.5-2.5L16 12l-2.5 2.5" />
      </>
    ),
    'Apache / Nginx': (
      <>
        <rect height="6" rx="1.5" width="16" x="4" y="4.5" />
        <rect height="6" rx="1.5" width="16" x="4" y="13.5" />
        <path d="M8 7.5h.01M8 16.5h.01M11.5 7.5h4.5M11.5 16.5h4.5" />
      </>
    ),
    Excel: (
      <>
        <rect height="16" rx="2" width="16" x="4" y="4" />
        <path d="M9 9l6 6m0-6-6 6" />
      </>
    ),
    TypeScript: (
      <>
        <rect height="16" rx="2.5" width="16" x="4" y="4" />
        <path d="M7.5 10h4.5m-2.25 0v6.5" />
        <path d="M16.5 10.6c-.4-.4-.9-.6-1.5-.6-1 0-1.7.6-1.7 1.4 0 .8.6 1.2 1.7 1.5 1.1.3 1.7.7 1.7 1.6 0 1-.8 1.6-1.9 1.6-.7 0-1.3-.2-1.8-.7" />
      </>
    ),
    'Next.js': (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M9 16V8l7 9.5" />
        <path d="M15 8v4" />
      </>
    ),
    Vite: (
      <>
        <path d="M13.5 3 5.5 13h5.5l-1 8 8.5-10H13l.5-8Z" />
      </>
    ),
    WebGL: (
      <>
        <path d="m12 3 7.5 4.2v9.6L12 21l-7.5-4.2V7.2L12 3Z" />
        <path d="m4.5 7.2 7.5 4.3 7.5-4.3M12 11.5V21" />
      </>
    ),
    Accessibilité: (
      <>
        <circle cx="12" cy="5.5" r="1.8" />
        <path d="M5 9.5h14M12 9.5V15m0 0-3 5m3-5 3 5" />
      </>
    ),
    'GitHub Actions': (
      <>
        <circle cx="6.5" cy="7" r="2.2" />
        <circle cx="17.5" cy="7" r="2.2" />
        <circle cx="12" cy="17.5" r="2.2" />
        <path d="M8.7 7h6.6M7.6 8.9l3.3 6.7m5.5-6.7-3.3 6.7" />
      </>
    ),
    'Docker Compose': (
      <>
        <path d="m12 3.5 8 4-8 4-8-4 8-4Z" />
        <path d="m4 12 8 4 8-4M4 16.5l8 4 8-4" />
      </>
    ),
    PHPUnit: (
      <>
        <path d="M9.5 4h5M10.5 4v5.2L5.5 18a1.5 1.5 0 0 0 1.3 2.2h10.4a1.5 1.5 0 0 0 1.3-2.2l-5-8.8V4" />
        <path d="m9.5 15.5 1.8 1.8 3.2-3.5" />
      </>
    ),
    ESLint: (
      <>
        <path d="M12 3 19.5 7.3v9.4L12 21l-7.5-4.3V7.3L12 3Z" />
        <path d="m12 7.5 4 2.3v4.4L12 16.5l-4-2.3V9.8L12 7.5Z" />
      </>
    ),
    SSH: (
      <>
        <rect height="15" rx="2" width="18" x="3" y="4.5" />
        <path d="m7 10 2.5 2L7 14m4.5 1h4.5" />
      </>
    ),
    Wireframing: (
      <>
        <rect height="16" rx="2" width="18" x="3" y="4" />
        <path d="M3 9h18M9 9v11" />
      </>
    ),
    Maquettage: (
      <>
        <path d="m12 19 7-7-3-3-7 7-1 4 4-1Z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18" />
        <circle cx="11" cy="11" r="1.5" />
      </>
    ),
    'Design System': (
      <>
        <path d="m12 3.5 8 4.2-8 4.2-8-4.2 8-4.2Z" />
        <path d="m4 12 8 4.2 8-4.2M4 16.3l8 4.2 8-4.2" />
      </>
    ),
    'UI/UX Design': (
      <>
        <path d="m12 3.5 1.8 5.2 5.2 1.8-5.2 1.8-1.8 5.2-1.8-5.2L5 10.5l5.2-1.8L12 3.5Z" />
        <path d="M18.5 16.5v3m-1.5-1.5h3" />
      </>
    ),
    'After Effects': (
      <>
        <rect height="16" rx="2.5" width="16" x="4" y="4" />
        <path d="M7.5 15.5 9.8 8.5l2.2 7m-3.6-2.2h2.8" />
        <path d="M13.5 13.3h3.2c0-1.6-.7-2.6-1.6-2.6s-1.7 1-1.7 2.5c0 1.5.7 2.4 1.9 2.4.6 0 1-.2 1.3-.5" />
      </>
    ),
    Kanban: (
      <>
        <rect height="16" rx="2" width="18" x="3" y="4" />
        <path d="M9 4v16M15 4v16M6 8h1m4 0h2m4 0h1M6 12h1m4 0h2" />
      </>
    ),
  }
  const brandColors: Record<string, string> = {
    MongoDB: '#47A248',
    Pandas: '#150458',
    Prisma: '#2D3748',
    Doctrine: '#FC6A31',
    'Apache / Nginx': '#009639',
    Excel: '#217346',
    TypeScript: '#3178C6',
    'Next.js': '#111111',
    Vite: '#646CFF',
    WebGL: '#990000',
    Accessibilité: '#005A9C',
    'GitHub Actions': '#2088FF',
    'Docker Compose': '#2496ED',
    PHPUnit: '#3C9CD7',
    ESLint: '#4B32C3',
    SSH: '#4D4D4D',
    Wireframing: '#6D1527',
    Maquettage: '#A259FF',
    'Design System': '#F24E1E',
    'UI/UX Design': '#E11D48',
    'After Effects': '#9999FF',
    Kanban: '#0079BF',
    'Audit SEO': '#4285F4',
    'Agile / Scrum': '#009688',
    Automatisation: '#FF6D00',
    'Prompt engineering': '#7C3AED',
    'Agents IA': '#0EA5E9',
  }
  const conceptIcon = conceptIcons[name]
  const brandColor = brandColors[name]
  const markClass = icon
    ? `tech-mark tech-mark--logo${isAdobe ? ` tech-mark--adobe tech-mark--${name.toLowerCase()}` : ''}${isCopilot ? ' tech-mark--copilot' : ''}${backendLetterMark ? ` tech-mark--letter tech-mark--${name.split('.')[0].toLowerCase()}` : ''}`
    : conceptIcon
      ? 'tech-mark tech-mark--concept'
      : 'tech-mark'

  return (
    <i
      className={markClass}
      style={
        brandColor
          ? ({ '--brand-color': brandColor } as CSSProperties)
          : undefined
      }
    >
      {icon ? (
        backendLetterMark ? (
          <span aria-hidden="true" className="tech-letter">
            {backendLetterMark}
          </span>
        ) : (
          <img alt={name} src={icon} />
        )
      ) : conceptIcon ? (
        <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
          <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
            {conceptIcon}
          </g>
        </svg>
      ) : (
        String(index + 1).padStart(2, '0')
      )}
    </i>
  )
}

export function JourneyIcon({ type }: { type: 'study' | 'code' | 'store' | 'service' }) {
  const paths: Record<typeof type, ReactNode> = {
    study: (
      <>
        <path d="m3 9 9-4 9 4-9 4-9-4Z" />
        <path d="M7 11.2v4.3c2.8 2 7.2 2 10 0v-4.3M21 9v6" />
      </>
    ),
    code: (
      <>
        <rect height="14" rx="2" width="18" x="3" y="5" />
        <path d="m9 10-2 2 2 2m6-4 2 2-2 2m-4 2 2-8" />
      </>
    ),
    store: (
      <>
        <path d="M5 9v11h14V9M4 9l2-5h12l2 5" />
        <path d="M4 9c0 1.4 2 2.1 3.3.8C8.6 11.1 11 10.4 12 9c1 1.4 3.4 2.1 4.7.8C18 11.1 20 10.4 20 9" />
      </>
    ),
    service: (
      <>
        <path d="M7 4h10l1 16H6L7 4Z" />
        <path d="M9 8a3 3 0 0 0 6 0M9 14h6" />
      </>
    ),
  }

  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
        {paths[type]}
      </g>
    </svg>
  )
}

export function LinkButton({
  href,
  children,
  variant = 'outline',
  className = '',
  download,
}: {
  href: string
  children: ReactNode
  variant?: 'primary' | 'outline' | 'ghost' | 'light'
  className?: string
  download?: boolean
}) {
  return (
    <a className={`button button--${variant} ${className}`} download={download} href={href}>
      {children}
    </a>
  )
}
