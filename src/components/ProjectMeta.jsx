// Small pieces shared by the project cards, rows and project pages

// "SOLO" or "PARTNER · IN PROGRESS"
export function ProjectLabel({ project, className = '' }) {
  return (
    <p className={`text-xs font-semibold uppercase tracking-[0.08em] text-muted ${className}`}>
      {project.team}
      {project.status && ' · In progress'}
    </p>
  )
}

export function TagList({ tags, className = '' }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => (
        <li key={tag} className="rounded-full bg-surface px-3 py-1 text-sm text-body">
          {tag}
        </li>
      ))}
    </ul>
  )
}

// GitHub and live demo links. They sit above the card's stretched link (z-10) so they work on their own.
export function ProjectLinks({ project, className = '' }) {
  if (!project.github && !project.liveDemo) return null
  return (
    <span className={`relative z-10 flex flex-wrap gap-x-5 gap-y-1 ${className}`}>
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="font-medium text-muted underline-offset-4 transition-colors hover:text-heading hover:underline">
          GitHub
        </a>
      )}
      {project.liveDemo && (
        <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="font-medium text-muted underline-offset-4 transition-colors hover:text-heading hover:underline">
          Live demo
        </a>
      )}
    </span>
  )
}
