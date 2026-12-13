import { useState } from 'react'
import heroImg from '../assets/adith-v-c.webp'
import { PROJECTS } from '../data/portfolioData'

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/adith-v-c' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/adith-v-c-5ab4a1317/' },
  { label: 'Docker Hub', href: 'https://hub.docker.com/u/adithvc' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/ADITH_52/' },
]

const FLOW_TYPE_LABELS = {
  user: 'Input',
  ui: 'Interface',
  api: 'API',
  server: 'Logic',
  db: 'Data',
  ml: 'Model',
  external: 'Service',
}

function ProjectFlowPreview({ project }) {
  const flow = project.flows?.[0]
  const steps = flow?.steps.slice(0, 5) ?? []

  return (
    <aside className="home-project-map" aria-label={`${project.title} system flow preview`}>
      <div className="home-project-map-header">
        <span>System map</span>
        <span>{String(project.flows.length).padStart(2, '0')} flows</span>
      </div>
      <h4>{flow?.name ?? 'Project architecture'}</h4>
      <div className="home-project-map-steps">
        <span className="home-project-map-track" aria-hidden="true" />
        {steps.map((step, index) => (
          <div className={`home-project-map-step home-project-map-step--${step.type}`} key={`${step.label}-${index}`}>
            <span className="home-project-map-node">{String(index + 1).padStart(2, '0')}</span>
            <span className="home-project-map-copy">
              <small>{FLOW_TYPE_LABELS[step.type] ?? 'Step'}</small>
              <strong>{step.label}</strong>
            </span>
          </div>
        ))}
        {flow && flow.steps.length > steps.length && (
          <span className="home-project-map-more">+{flow.steps.length - steps.length} more steps</span>
        )}
      </div>
      <div className="home-project-map-footer">
        <span>{steps.length} shown</span>
        <span>{project.tags.slice(0, 2).join(' · ')}</span>
      </div>
    </aside>
  )
}

export default function HomePage({ onNavigate }) {
  const [selectedProject, setSelectedProject] = useState(PROJECTS[0])

  return (
    <div className="home-page">
      <section id="home" className="home-profile" aria-labelledby="home-title">
        <div className="home-profile-copy">
          <h1 className="home-title" id="home-title">Adith <span>V C</span></h1>
          <p className="home-role">Full-stack developer · machine learning · IoT</p>
          <p className="home-intro">
            Most of my work lives between software and the physical world: full-stack products,
            machine-learning tools, and connected systems built to solve practical problems.
          </p>
          <div className="home-actions">
            <button type="button" className="home-action-primary" onClick={() => onNavigate('Projects')}>
              Explore projects
            </button>
            <button type="button" className="home-action-secondary" onClick={() => onNavigate('Contact')}>
              Get in touch
            </button>
          </div>
          <p className="home-availability">
            <span aria-hidden="true" />
            Open to engineering opportunities
          </p>
          <nav className="home-social-links" aria-label="Professional profiles">
            {SOCIAL_LINKS.map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
            ))}
          </nav>
        </div>

        <figure className="home-portrait">
          <div className="home-portrait-image">
            <img src={heroImg} alt="Adith V C" fetchPriority="high" />
          </div>
          <figcaption>
            <span>Adith V C</span>
            <span>Software / ML / IoT</span>
          </figcaption>
        </figure>
      </section>

      <section className="home-projects" aria-labelledby="home-projects-title">
        <header className="home-projects-header">
          <h2 id="home-projects-title">Selected work</h2>
          <button type="button" onClick={() => onNavigate('Projects')}>Browse all projects</button>
        </header>

        <div className="home-project-desk">
          <nav className="home-project-index" aria-label="Select a featured project">
            {PROJECTS.map((project, index) => (
              <button
                type="button"
                key={project.title}
                className={selectedProject.title === project.title ? 'selected' : ''}
                onClick={() => setSelectedProject(project)}
                aria-pressed={selectedProject.title === project.title}
              >
                <span className="home-project-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="home-project-index-copy">
                  <strong>{project.title}</strong>
                  <small>{project.categories[0]}</small>
                </span>
              </button>
            ))}
          </nav>

          <article
            className="home-project-sheet"
            style={{ '--home-project-accent': selectedProject.color }}
            aria-labelledby="selected-project-title"
          >
            <ProjectFlowPreview project={selectedProject} />
            <div className="home-project-details">
              <p className="home-project-category">{selectedProject.categories.join(' / ')}</p>
              <h3 id="selected-project-title">{selectedProject.title}</h3>
              <p className="home-project-description">{selectedProject.desc}</p>
              <ul className="home-project-tags" aria-label="Technologies used">
                {selectedProject.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              <div className="home-project-links">
                <a href={selectedProject.live} target="_blank" rel="noopener noreferrer">
                  Live project
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" /></svg>
                </a>
                <a href={selectedProject.repo} target="_blank" rel="noopener noreferrer">
                  Source code
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" /></svg>
                </a>
                <a href={selectedProject.gitdiagram} target="_blank" rel="noopener noreferrer">
                  GitDiagram
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" /></svg>
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  )
}
