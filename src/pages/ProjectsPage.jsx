import { lazy, Suspense, useState } from 'react'
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData'
import { useReveal } from '../hooks/useReveal'
import ProjectWorkflow from '../components/ProjectWorkflow'

const GitHubGraph = lazy(() => import('../components/GitHubGraph'))

function ProjectCard({ title, desc, tags, color, delay, live, repo, gitdiagram, flows, img, idx }) {
  const [ref, visible] = useReveal(0.05)
  const [hovered, setHovered] = useState(false)
  const workflowsId = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-workflows`
  const driftClass = ['drift-card-a', 'drift-card-b', 'drift-card-c', 'drift-card-d'][idx % 4]
  const isEven = idx % 2 === 0

  return (
    <div
      ref={ref}
      className={`project-card ${visible ? 'revealed' : ''} ${hovered ? '' : driftClass} ${isEven ? 'row-normal' : 'row-reversed'}`}
      style={{ '--delay': `${delay}ms`, '--accent': color }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="card-glow" />
      <div className="card-accent-bar" style={{ background: color }} />

      <div className="project-card-image-col">
        <div className="project-img-wrapper">
          <img
            src={img}
            alt={`${title} project preview`}
            className="project-card-img"
            loading="lazy"
            decoding="async"
          />
          <div className="project-img-glow" style={{ background: color }} />
        </div>
      </div>

      <div className="project-card-info-col">
        <h3>{title}</h3>
        <p>{desc}</p>

        {flows && <ProjectWorkflow id={workflowsId} flows={flows} accentColor={color} />}

        <div className="tags">
          {tags.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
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
          {flows?.length > 0 && (
            <button
              type="button"
              className="card-btn card-btn-workflow"
              onClick={() => document.getElementById(workflowsId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            >
              Workflows <span className="btn-icon">↓</span>
            </button>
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

export default function ProjectsPage() {
  const [projectFilter, setProjectFilter] = useState('All')

  return (
    <>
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
              <ProjectCard key={p.title} {...p} idx={i} delay={i * 100} />
            ))}
        </div>
      </section>

      <Suspense fallback={<div className="section section-alt" aria-busy="true">Loading GitHub activity…</div>}>
        <GitHubGraph />
      </Suspense>
    </>
  )
}
