import { useState } from 'react'
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData'
import { useReveal } from '../hooks/useReveal'

function ProjectCard({ title, slug, desc, color, delay, live, repo, gitdiagram, idx, onOpenProject }) {
  const [ref, visible] = useReveal(0.05)
  const [hovered, setHovered] = useState(false)
  const driftClass = ['drift-card-a', 'drift-card-b', 'drift-card-c', 'drift-card-d'][idx % 4]
  return (
    <div
      ref={ref}
      className={`project-card ${visible ? 'revealed' : ''} ${hovered ? '' : driftClass}`}
      style={{ '--delay': `${delay}ms`, '--accent': color }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <a
        href={`/projects/${slug}`}
        className="project-card-open"
        aria-label={`Open ${title} project details`}
        onClick={(event) => {
          if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
            event.preventDefault()
            onOpenProject(slug)
          }
        }}
      />
      <div className="card-glow" />
      <div className="card-accent-bar" style={{ background: color }} />

      <div className="project-card-info-col">
        <h3>{title}</h3>
        <p className="project-teaser">{desc}</p>

        <p className="project-action-hint">Select a card to explore its workflow and activity <span aria-hidden="true">↗</span></p>
        <div className="card-links">
          {live && live !== '#' && (
            <a href={live} target="_blank" rel="noopener noreferrer" className="card-btn card-btn-live">
              Live Demo <span className="btn-icon">↗</span>
            </a>
          )}
          {repo && repo !== '#' && (
            <a href={repo} target="_blank" rel="noopener noreferrer" className="card-btn card-btn-repo">
              GitHub <span className="btn-icon">↗</span>
            </a>
          )}
          {gitdiagram && (
            <a href={gitdiagram} target="_blank" rel="noopener noreferrer" className="card-btn card-btn-gitdiagram">
              GitDiagram <span className="btn-icon">↗</span>
            </a>
          )}
          {(!live || live === '#') && (!repo || repo === '#') && (
            <button type="button" className="card-btn card-btn-plain">
              View Project <span className="btn-icon">→</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ProjectsPage({ onOpenProject }) {
  const [projectFilter, setProjectFilter] = useState('All')

  return (
    <section id="projects" className="section page-section">
        <div className="section-header">
          <span className="section-label">My Work</span>
          <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
          <p className="section-sub">Real-world applications built and deployed end-to-end</p>
        </div>
        <div className="project-filters" role="group" aria-label="Filter projects by category">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`project-filter-btn ${projectFilter === category ? 'active' : ''}`}
              onClick={() => setProjectFilter(category)}
              aria-pressed={projectFilter === category}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="projects-grid">
          {PROJECTS
            .filter((p) => projectFilter === 'All' || p.categories.includes(projectFilter))
            .map((p, i) => (
              <ProjectCard key={p.title} {...p} idx={i} delay={i * 100} onOpenProject={onOpenProject} />
            ))}
        </div>
    </section>
  )
}
