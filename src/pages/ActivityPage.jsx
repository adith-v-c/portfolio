import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { PROJECTS } from '../data/portfolioData'

const GitHubGraph = lazy(() => import('../components/GitHubGraph'))

const GITHUB_USER = 'adith-v-c'
const DOCKER_USER = 'adithvc'
const LEETCODE_USER = 'ADITH_52'

async function getJson(url, signal) {
  const response = await fetch(url, { signal, headers: { Accept: 'application/json' } })
  if (!response.ok) throw new Error(`Request failed (${response.status})`)
  return response.json()
}

async function loadRepositories(signal) {
  const repositories = []
  let page = 1
  let hasNextPage = true

  while (hasNextPage) {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated&page=${page}`, {
      signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`)
    const nextPage = response.headers.get('Link')?.match(/<[^>]+>;\s*rel="next"/)
    const pageRepos = await response.json()
    if (!Array.isArray(pageRepos)) throw new Error('Unexpected GitHub repository response')
    repositories.push(...pageRepos)
    hasNextPage = Boolean(nextPage)
    page += 1
  }

  return repositories
}

async function loadAllProjectRepositories(signal) {
  const repositories = await loadRepositories(signal)
  const knownUrls = new Set(repositories.map((repo) => repo.html_url?.replace(/\/$/, '').toLowerCase()))
  const additionalUrls = PROJECTS
    .map((project) => project.repo)
    .filter((repoUrl) => repoUrl && !knownUrls.has(repoUrl.replace(/\/$/, '').toLowerCase()))
  const additional = await Promise.allSettled(additionalUrls.map((repoUrl) => {
    const parts = new URL(repoUrl).pathname.split('/').filter(Boolean)
    return getJson(`https://api.github.com/repos/${encodeURIComponent(parts[0])}/${encodeURIComponent(parts[1])}`, signal)
  }))
  repositories.push(...additional.filter((result) => result.status === 'fulfilled').map((result) => result.value))
  return repositories
}

function useGitHubOverview() {
  const [data, setData] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    Promise.allSettled([
      getJson(`https://api.github.com/users/${GITHUB_USER}`, controller.signal),
      loadAllProjectRepositories(controller.signal),
      getJson(`https://api.github.com/users/${GITHUB_USER}/events/public?per_page=100`, controller.signal),
    ]).then(([profile, repositories, events]) => {
      if (controller.signal.aborted) return
      setData({
        profile: profile.status === 'fulfilled' ? profile.value : null,
        repositories: repositories.status === 'fulfilled' ? repositories.value : null,
        events: events.status === 'fulfilled' && Array.isArray(events.value) ? events.value : null,
      })
    })
    return () => controller.abort()
  }, [])

  return data
}

function useLeetCodeStats() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    getJson(`https://leetcode-stats.tashif.codes/${LEETCODE_USER}`, controller.signal)
      .then((response) => {
        const result = response?.data ?? response
        if (!controller.signal.aborted && response?.status === 'success' && Number.isFinite(result?.totalSolved)) setStats(result)
      })
      .catch(() => {})
    return () => controller.abort()
  }, [])

  return stats
}

function useDockerHubRepositories() {
  const [data, setData] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const repositories = []
    const load = async () => {
      let nextUrl = `https://hub.docker.com/v2/namespaces/${DOCKER_USER}/repositories?page_size=100&ordering=-last_updated`
      let total = null
      while (nextUrl) {
        const response = await getJson(nextUrl, controller.signal)
        if (!Array.isArray(response?.results)) throw new Error('Unexpected Docker Hub response')
        repositories.push(...response.results)
        total = response.count ?? total
        nextUrl = response.next
      }
      return { repositories, total }
    }

    load().then((result) => {
      if (!controller.signal.aborted && result.repositories.length) setData(result)
    }).catch(() => {})
    return () => controller.abort()
  }, [])

  return data
}

function formatCount(value) {
  return new Intl.NumberFormat().format(value)
}

function formatDate(value) {
  if (!value || Number.isNaN(Date.parse(value))) return null
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(value))
}

function SummaryMetric({ value, label }) {
  if (value === null || value === undefined) return null
  return <div className="activity-metric"><strong>{formatCount(value)}</strong><span>{label}</span></div>
}

function eventSummary(event) {
  const repo = event.repo?.name
  const count = event.payload?.size || event.payload?.commits?.length || 1
  const details = {
    PushEvent: `${count} commit${count === 1 ? '' : 's'} pushed`,
    PullRequestEvent: `Pull request ${event.payload?.action || 'updated'}`,
    IssuesEvent: `Issue ${event.payload?.action || 'updated'}`,
    CreateEvent: `Created ${event.payload?.ref_type || 'repository'}`,
    ReleaseEvent: 'Published a release',
    ForkEvent: 'Forked a repository',
    WatchEvent: 'Starred a repository',
    PublicEvent: 'Made a repository public',
  }[event.type]
  if (!repo || !details) return null
  return { repo, details, date: formatDate(event.created_at), href: `https://github.com/${repo}` }
}

function GitHubSection({ data }) {
  const profile = data?.profile
  const repositories = data?.repositories
  const events = (data?.events || []).map(eventSummary).filter(Boolean).slice(0, 8)
  const [search, setSearch] = useState('')
  const filteredRepositories = useMemo(() => {
    const query = search.trim().toLowerCase()
    return (repositories || []).filter((repo) => !query || `${repo.name} ${repo.description || ''} ${repo.language || ''}`.toLowerCase().includes(query))
  }, [repositories, search])

  if (!profile && !repositories?.length && !events.length) return null

  const stars = repositories?.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0)
  const forks = repositories?.reduce((sum, repo) => sum + (repo.forks_count || 0), 0)

  return (
    <section className="activity-panel" aria-labelledby="activity-github-title">
      <div className="activity-panel-heading">
        <div><span className="section-label">Open source</span><h2 id="activity-github-title">GitHub <span className="gradient-text">Activity</span></h2><p>Public repositories and recent work across the account.</p></div>
        <a className="activity-profile-link" href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer">Open GitHub ↗</a>
      </div>

      <div className="activity-metrics">
        <SummaryMetric value={profile?.public_repos ?? repositories?.length} label="Public GitHub repos" />
        <SummaryMetric value={stars} label="Stars across repositories" />
        <SummaryMetric value={forks} label="Forks across repositories" />
        <SummaryMetric value={profile?.followers} label="GitHub followers" />
      </div>

      {events.length > 0 && (
        <div className="activity-subsection">
          <div className="activity-subsection-heading"><h3>Recent public activity</h3><span>Latest events</span></div>
          <ol className="activity-event-list">
            {events.map((event, index) => (
              <li className="activity-event" key={`${event.repo}-${event.details}-${index}`}>
                <span className="activity-event-mark" aria-hidden="true" />
                <div><a href={event.href} target="_blank" rel="noopener noreferrer">{event.repo}</a><p>{event.details}</p></div>
                {event.date && <time>{event.date}</time>}
              </li>
            ))}
          </ol>
        </div>
      )}

      {repositories?.length > 0 && (
        <div className="activity-subsection">
          <div className="activity-subsection-heading"><h3>All repositories &amp; linked projects</h3><span>{repositories.length} listed</span></div>
          <label className="activity-search-label">
            <span className="sr-only">Filter repositories</span>
            <input value={search} onChange={(event) => setSearch(event.target.value)} type="search" placeholder="Find a repository or language" />
          </label>
          <div className="activity-repository-grid">
            {filteredRepositories.map((repo) => (
              <a className="activity-repository" key={repo.id} href={repo.html_url} target="_blank" rel="noopener noreferrer">
                <div className="activity-repository-title"><h4>{repo.name}</h4><div>{repo.owner?.login !== GITHUB_USER && <span>Organization</span>}{repo.fork && <span>Fork</span>}</div></div>
                {repo.description && <p>{repo.description}</p>}
                <div className="activity-repository-meta">
                  {repo.language && <span>{repo.language}</span>}
                  <span>★ {formatCount(repo.stargazers_count || 0)}</span>
                  <span>⑂ {formatCount(repo.forks_count || 0)}</span>
                  {formatDate(repo.pushed_at) && <time dateTime={repo.pushed_at}>Updated {formatDate(repo.pushed_at)}</time>}
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

function LeetCodeSection({ stats }) {
  if (!stats) return null
  const metrics = [
    ['totalSolved', 'Problems solved'], ['totalActiveDays', 'Active days'],
    ['totalContests', 'Contests'], ['currentRating', 'Contest rating'],
  ].filter(([key]) => Number.isFinite(stats[key]))

  return (
    <section className="activity-platform-card activity-leetcode" aria-labelledby="activity-leetcode-title">
      <div className="activity-platform-heading">
        <span className="activity-platform-mark">LC</span>
        <div><span className="section-label">Problem solving</span><h2 id="activity-leetcode-title">LeetCode</h2></div>
        <a href={`https://leetcode.com/u/${LEETCODE_USER}/`} target="_blank" rel="noopener noreferrer" aria-label="Open LeetCode profile">↗</a>
      </div>
      <div className="activity-platform-metrics">{metrics.map(([key, label]) => <SummaryMetric key={key} value={stats[key]} label={label} />)}</div>
      {stats.byDifficulty && (
        <div className="leetcode-difficulty">
          {['easy', 'medium', 'hard'].filter((level) => Number.isFinite(stats.byDifficulty[level])).map((level) => <div key={level}><span>{level}</span><strong>{formatCount(stats.byDifficulty[level])}</strong></div>)}
        </div>
      )}
      <a className="activity-data-source" href="https://leetcode-stats.tashif.codes/" target="_blank" rel="noopener noreferrer">Live public profile stats · API source ↗</a>
    </section>
  )
}

function DockerSection({ data }) {
  if (!data?.repositories?.length) return null
  const totalPulls = data.repositories.reduce((sum, repo) => sum + (repo.pull_count || 0), 0)

  return (
    <section className="activity-platform-card activity-docker" aria-labelledby="activity-docker-title">
      <div className="activity-platform-heading">
        <span className="activity-platform-mark">DK</span>
        <div><span className="section-label">Container images</span><h2 id="activity-docker-title">Docker Hub</h2></div>
        <a href={`https://hub.docker.com/u/${DOCKER_USER}`} target="_blank" rel="noopener noreferrer" aria-label="Open Docker Hub profile">↗</a>
      </div>
      <div className="activity-platform-metrics"><SummaryMetric value={data.total ?? data.repositories.length} label="Image repositories" /><SummaryMetric value={totalPulls} label="Total pulls" /></div>
      <ul className="docker-repository-list">
        {data.repositories.map((repo) => <li key={repo.name}><a href={`https://hub.docker.com/r/${DOCKER_USER}/${repo.name}`} target="_blank" rel="noopener noreferrer">{repo.name}</a><span>{formatCount(repo.pull_count || 0)} pulls</span></li>)}
      </ul>
    </section>
  )
}

function DeploymentSection() {
  const domains = [...new Set(['portfolio.adithvc.online', ...PROJECTS.filter((project) => project.live && project.live !== '#').map((project) => new URL(project.live).hostname)])]

  return (
    <section className="activity-panel activity-deployments" aria-labelledby="activity-deployments-title">
      <div className="activity-panel-heading"><div><span className="section-label">In the wild</span><h2 id="activity-deployments-title">Deployments &amp; <span className="gradient-text">Domains</span></h2><p>Project demos and the portfolio domain linked from this site.</p></div></div>
      <div className="deployment-grid">
        <a className="deployment-card deployment-card--portfolio" href="https://portfolio.adithvc.online" target="_blank" rel="noopener noreferrer"><span>Portfolio</span><strong>portfolio.adithvc.online</strong><span>Personal site</span></a>
        {PROJECTS.filter((project) => project.live && project.live !== '#').map((project) => {
          const host = new URL(project.live).hostname
          return <a className="deployment-card" key={project.slug} href={project.live} target="_blank" rel="noopener noreferrer"><span>Project deployment</span><strong>{project.title}</strong><span>{host} ↗</span></a>
        })}
      </div>
      <div className="activity-domain-list" aria-label="Linked domains"><span>Linked domains</span>{domains.map((domain) => <a key={domain} href={`https://${domain}`} target="_blank" rel="noopener noreferrer">{domain} ↗</a>)}</div>
    </section>
  )
}

export default function ActivityPage() {
  const github = useGitHubOverview()
  const leetcode = useLeetCodeStats()
  const docker = useDockerHubRepositories()

  return (
    <div className="activity-page page-section">
      <header className="activity-page-header"><span className="section-label">Work in public</span><h1>Activity <span className="gradient-text">&amp; Footprint</span></h1><p>Project activity, engineering profiles, published containers, and live deployments.</p></header>
      <GitHubSection data={github} />
      {(leetcode || docker) && <div className="activity-platform-grid"><LeetCodeSection stats={leetcode} /><DockerSection data={docker} /></div>}
      <DeploymentSection />
      <Suspense fallback={null}><GitHubGraph /></Suspense>
    </div>
  )
}
