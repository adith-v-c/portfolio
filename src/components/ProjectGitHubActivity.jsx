import { useEffect, useState } from 'react'

function repoApiUrl(repoUrl) {
  try {
    const parts = new URL(repoUrl).pathname.split('/').filter(Boolean)
    if (parts.length < 2) return null
    const [owner, repo] = parts
    return `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo.replace(/\.git$/, ''))}/commits?per_page=5`
  } catch {
    return null
  }
}

function formatDate(value) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(value))
}

export default function ProjectGitHubActivity({ repo, title }) {
  const [activity, setActivity] = useState({ status: 'loading', commits: [] })

  useEffect(() => {
    const controller = new AbortController()
    const endpoint = repoApiUrl(repo)

    if (!endpoint) {
      Promise.resolve().then(() => setActivity({ status: 'error', commits: [] }))
      return () => controller.abort()
    }

    fetch(endpoint, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error(`GitHub returned ${response.status}`)
        return response.json()
      })
      .then((commits) => {
        if (!Array.isArray(commits)) throw new Error('Unexpected GitHub response')
        const usableCommits = commits.filter((item) => {
          const date = item.commit?.author?.date || item.commit?.committer?.date
          return item.sha && item.html_url && item.commit?.message?.split('\n')[0]?.trim() && date && !Number.isNaN(Date.parse(date))
        })
        setActivity({ status: usableCommits.length ? 'ready' : 'empty', commits: usableCommits })
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setActivity({ status: 'error', commits: [] })
      })

    return () => controller.abort()
  }, [repo])

  if (activity.status !== 'ready') return null

  return (
    <section className="project-detail-section project-activity" aria-labelledby="project-activity-title">
      <div className="project-detail-section-heading">
        <span className="section-label">Repository pulse</span>
        <h2 id="project-activity-title">GitHub <span className="gradient-text">Activity</span></h2>
        <p>Recent commits for {title}</p>
      </div>

      <ol className="project-commit-list">
        {activity.commits.map((item) => {
          const message = item.commit.message.split('\n')[0]
          const author = item.author?.login || item.commit.author?.name
          const date = item.commit.author?.date || item.commit.committer?.date
          return (
            <li className="project-commit" key={item.sha}>
              <span className="project-commit-mark" aria-hidden="true" />
              <div className="project-commit-copy">
                <a href={item.html_url} target="_blank" rel="noopener noreferrer" className="project-commit-message">{message}</a>
                <p>{author && <span>{author}</span>}<time dateTime={date}>{formatDate(date)}</time></p>
              </div>
              <code>{item.sha.slice(0, 7)}</code>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
