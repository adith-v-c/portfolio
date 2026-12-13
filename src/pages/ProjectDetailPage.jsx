import { useEffect, useRef } from 'react'
import ProjectWorkflow from '../components/ProjectWorkflow'
import ProjectGitHubActivity from '../components/ProjectGitHubActivity'

const PORTFOLIO_URL = 'https://portfolio.adithvc.online'

function useProjectMetadata(project) {
  useEffect(() => {
    const title = `${project.title} | Adith V C — Engineering Portfolio`
    const description = project.overview
    const url = `${PORTFOLIO_URL}/projects/${project.slug}`
    const image = new URL(project.img, PORTFOLIO_URL).href
    const oldTitle = document.title
    const descriptionTag = document.querySelector('meta[name="description"]')
    const canonicalTag = document.querySelector('link[rel="canonical"]')
    const ogTitleTag = document.querySelector('meta[property="og:title"]')
    const ogDescriptionTag = document.querySelector('meta[property="og:description"]')
    const ogUrlTag = document.querySelector('meta[property="og:url"]')
    const ogImageTag = document.querySelector('meta[property="og:image"]')
    const twitterTitleTag = document.querySelector('meta[name="twitter:title"]')
    const twitterDescriptionTag = document.querySelector('meta[name="twitter:description"]')
    const twitterUrlTag = document.querySelector('meta[name="twitter:url"]')
    const twitterImageTag = document.querySelector('meta[name="twitter:image"]')
    const tags = [descriptionTag, canonicalTag, ogTitleTag, ogDescriptionTag, ogUrlTag, ogImageTag, twitterTitleTag, twitterDescriptionTag, twitterUrlTag, twitterImageTag]
    const oldValues = tags.map((tag) => tag?.content ?? tag?.href)

    document.title = title
    if (descriptionTag) descriptionTag.content = description
    if (canonicalTag) canonicalTag.href = url
    if (ogTitleTag) ogTitleTag.content = title
    if (ogDescriptionTag) ogDescriptionTag.content = description
    if (ogUrlTag) ogUrlTag.content = url
    if (ogImageTag) ogImageTag.content = image
    if (twitterTitleTag) twitterTitleTag.content = title
    if (twitterDescriptionTag) twitterDescriptionTag.content = description
    if (twitterUrlTag) twitterUrlTag.content = url
    if (twitterImageTag) twitterImageTag.content = image

    return () => {
      document.title = oldTitle
      if (descriptionTag) descriptionTag.content = oldValues[0]
      if (canonicalTag) canonicalTag.href = oldValues[1]
      if (ogTitleTag) ogTitleTag.content = oldValues[2]
      if (ogDescriptionTag) ogDescriptionTag.content = oldValues[3]
      if (ogUrlTag) ogUrlTag.content = oldValues[4]
      if (ogImageTag) ogImageTag.content = oldValues[5]
      if (twitterTitleTag) twitterTitleTag.content = oldValues[6]
      if (twitterDescriptionTag) twitterDescriptionTag.content = oldValues[7]
      if (twitterUrlTag) twitterUrlTag.content = oldValues[8]
      if (twitterImageTag) twitterImageTag.content = oldValues[9]
    }
  }, [project])
}

function ProjectLinks({ project }) {
  const links = [
    { label: 'Live Demo', href: project.live, kind: 'primary' },
    { label: 'Source Code', href: project.repo, kind: 'outline' },
    { label: 'GitDiagram', href: project.gitdiagram, kind: 'soft' },
  ].filter((link) => link.href && link.href !== '#')

  return (
    <div className="project-detail-links" aria-label={`${project.title} links`}>
      {links.map(({ label, href, kind }) => (
        <a key={label} className={`project-detail-link project-detail-link--${kind}`} href={href} target="_blank" rel="noopener noreferrer">
          {label}<span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  )
}

export default function ProjectDetailPage({ project, index, onBack }) {
  const closeButtonRef = useRef(null)
  useProjectMetadata(project)
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.overview,
    url: `${PORTFOLIO_URL}/projects/${project.slug}`,
    image: new URL(project.img, PORTFOLIO_URL).href,
    creator: { '@type': 'Person', name: 'Adith V C', url: `${PORTFOLIO_URL}/` },
    sameAs: [project.live, project.repo, project.gitdiagram].filter(Boolean),
  }
  const handleDialogKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      onBack()
      return
    }
    if (event.key !== 'Tab') return

    const focusable = [...event.currentTarget.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')]
      .filter((element) => element.getClientRects().length > 0)
    if (!focusable.length) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && (document.activeElement === first || !event.currentTarget.contains(document.activeElement))) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && (document.activeElement === last || !event.currentTarget.contains(document.activeElement))) {
      event.preventDefault()
      first.focus()
    }
  }

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()
    return () => { document.body.style.overflow = previousOverflow }
  }, [])

  return (
    <div className="project-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onBack() }}>
      <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" onKeyDown={handleDialogKeyDown}>
        <button ref={closeButtonRef} type="button" className="project-modal-close" onClick={onBack} aria-label="Close project details">
          <span aria-hidden="true">×</span>
        </button>
        <article className="project-detail page-section">
          <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
          <div className="project-detail-topline">
            <span className="project-detail-count">Selected work / {String(index).padStart(2, '0')}</span>
          </div>

          <header className="project-detail-hero">
            <div className="project-detail-intro">
              <span className="section-label">{project.categories.join(' · ')}</span>
              <h1 id="project-modal-title">{project.title}</h1>
              <p>{project.overview}</p>
              <ProjectLinks project={project} />
              <ul className="project-detail-tags" aria-label="Technologies used">
                {project.tags.map((tag) => <li className="tag" key={tag}>{tag}</li>)}
              </ul>
            </div>
            <figure className="project-detail-preview">
              <img src={project.img} alt={`${project.title} project preview`} loading="eager" decoding="async" />
              <figcaption>{project.title} · Project preview</figcaption>
            </figure>
          </header>

          <section className="project-detail-section" aria-labelledby={`${project.slug}-workflow-title`}>
            <div className="project-detail-section-heading">
              <span className="section-label">Inside the system</span>
              <h2 id={`${project.slug}-workflow-title`}>Project <span className="gradient-text">Workflow</span></h2>
              <p>Follow the main paths through the project.</p>
            </div>
            <ProjectWorkflow id={`${project.slug}-workflow`} flows={project.flows} accentColor={project.color} />
          </section>

          <ProjectGitHubActivity repo={project.repo} title={project.title} />

          <div className="project-detail-endcap">
            <p>Curious to explore further?</p>
            <ProjectLinks project={project} />
            <button type="button" className="project-back-link" onClick={onBack}>← Back to all projects</button>
          </div>
        </article>
      </section>
    </div>
  )
}
