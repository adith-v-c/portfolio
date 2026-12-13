import { useState, useEffect, useRef, useCallback } from 'react'
import './App.css'
import { NAV_LINKS, PROJECTS } from './data/portfolioData'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ActivityPage from './pages/ActivityPage'
import SkillsPage from './pages/SkillsPage'
import ProjectsPage from './pages/ProjectsPage'
import ExperiencePage from './pages/ExperiencePage'
import ContactPage from './pages/ContactPage'
import ProjectDetailPage from './pages/ProjectDetailPage'

function useParallax(targetRef) {
  useEffect(() => {
    let rafId = null
    let scroll = window.scrollY
    let mx = 0
    let my = 0

    const apply = () => {
      rafId = null
      const el = targetRef.current
      if (!el) return
      el.style.setProperty('--px-scroll', `${scroll}px`)
      el.style.setProperty('--px-mx', `${mx}px`)
      el.style.setProperty('--px-my', `${my}px`)
    }

    const schedule = () => {
      if (rafId === null) rafId = requestAnimationFrame(apply)
    }

    const onScroll = () => {
      scroll = window.scrollY
      schedule()
    }
    const onMouse = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 30
      my = (e.clientY / window.innerHeight - 0.5) * 20
      schedule()
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('mousemove', onMouse, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('mousemove', onMouse)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [targetRef])
}

function EntranceAnimation({ onComplete }) {
  return (
    <div
      className="entrance-screen"
      role="status"
      aria-label="Welcome to Adith V C's portfolio"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget && event.animationName === 'entrance-grow') onComplete()
      }}
    >
      <svg className="entrance-logo" viewBox="0 0 440 340" role="img" aria-labelledby="entrance-title">
        <title id="entrance-title">A gold letter A inside a portal arch, with Adith V C below</title>
        <defs><linearGradient id="entrance-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#ffe7a3" /><stop offset="100%" stopColor="#d49b42" /></linearGradient></defs>
        <path className="entrance-portal-frame" d="M148 192V120C148 80.235 180.235 48 220 48C259.765 48 292 80.235 292 120V192" />
        <path className="entrance-portal-inner" d="M166 181V123C166 93.177 190.177 69 220 69C249.823 69 274 93.177 274 123V181" />
        <path className="entrance-orbit-path" id="entrance-orbit" d="M119 151C136 88 187 45 244 49C283 52 315 75 330 110" />
        <circle className="entrance-orbiting-accent" r="4" fill="url(#entrance-gold)"><animateMotion dur="5s" repeatCount="indefinite" rotate="auto"><mpath href="#entrance-orbit" /></animateMotion></circle>
        <text className="entrance-initial" x="220" y="145" textAnchor="middle">A</text>
        <path className="entrance-accent" d="M187 159h66" />
        <text className="entrance-name" x="220" y="273" textAnchor="middle">{'ADITH V C'.split('').map((letter, i) => <tspan key={i} style={{ animationDelay: `${0.65 + i * 0.06}s` }}>{letter === ' ' ? '\u00a0' : letter}</tspan>)}</text>
      </svg>
      <button type="button" className="entrance-skip" onClick={onComplete} aria-label="Skip intro animation">
        Skip →
      </button>
    </div>
  )
}

function getProjectSlugFromPathname() {
  const match = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/)
  const slug = match ? decodeURIComponent(match[1]) : null
  return PROJECTS.some((project) => project.slug === slug) ? slug : null
}

function getPageFromHash() {
  if (getProjectSlugFromPathname()) return 'Projects'
  const hash = window.location.hash.replace('#', '').toLowerCase()
  const matched = NAV_LINKS.find((link) => link.toLowerCase() === hash)
  return matched || 'Home'
}

const PAGES = {
  Home: HomePage,
  About: AboutPage,
  Activity: ActivityPage,
  Skills: SkillsPage,
  Projects: ProjectsPage,
  Experience: ExperiencePage,
  Contact: ContactPage,
}

export default function App() {
  const [entranceComplete, setEntranceComplete] = useState(() => {
    try {
      return sessionStorage.getItem('portfolio_entrance_seen') === '1'
    } catch {
      return false
    }
  })
  const handleEntranceComplete = () => {
    try {
      sessionStorage.setItem('portfolio_entrance_seen', '1')
    } catch {
      // Ignore storage errors in restricted environments
    }
    setEntranceComplete(true)
  }

  const [activePage, setActivePage] = useState(getPageFromHash)
  const [projectSlug, setProjectSlug] = useState(getProjectSlugFromPathname)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [transitionPage, setTransitionPage] = useState(null)
  const [transitionOutgoingPage, setTransitionOutgoingPage] = useState(null)
  const [transitionTheme, setTransitionTheme] = useState(null)
  const [transitionScroll, setTransitionScroll] = useState(0)
  const [transitionOutgoingProjectSlug, setTransitionOutgoingProjectSlug] = useState(null)
  const activePageRef = useRef(activePage)
  const projectSlugRef = useRef(projectSlug)
  const pendingPageRef = useRef(activePage)
  const transitionPhaseRef = useRef(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
  }, [dark])

  const beginPageTransition = (page, nextProjectSlug = null) => {
    pendingPageRef.current = page
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      activePageRef.current = page
      projectSlugRef.current = nextProjectSlug
      setProjectSlug(nextProjectSlug)
      transitionPhaseRef.current = null
      setActivePage(page)
      setTransitionPage(null)
      setTransitionOutgoingPage(null)
      setTransitionScroll(0)
      setTransitionTheme(null)
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }

    if (transitionPhaseRef.current) return

    setTransitionOutgoingPage(activePageRef.current)
    setTransitionOutgoingProjectSlug(projectSlugRef.current)
    setTransitionScroll(window.scrollY)
    setTransitionPage(page)
    transitionPhaseRef.current = 'crumpling'
    setTransitionTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
    window.scrollTo({ top: 0, behavior: 'instant' })
    activePageRef.current = page
    projectSlugRef.current = nextProjectSlug
    setProjectSlug(nextProjectSlug)
    setActivePage(page)
  }

  const handlePageTransitionEnd = (event) => {
    if (
      event.target !== event.currentTarget ||
      transitionPhaseRef.current !== 'crumpling' ||
      event.animationName !== 'page-crumple'
    ) return

    const nextPage = pendingPageRef.current
    transitionPhaseRef.current = null
    setTransitionPage(null)
    setTransitionOutgoingPage(null)
    setTransitionScroll(0)
    setTransitionTheme(null)
    setTransitionOutgoingProjectSlug(null)
    if (nextPage !== activePageRef.current) beginPageTransition(nextPage)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    const onHashChange = () => {
      const nextPage = getPageFromHash()
      setMenuOpen(false)
      if (nextPage !== activePageRef.current || transitionPhaseRef.current) {
        beginPageTransition(nextPage, null)
      }
    }
    const onPopState = () => {
      const nextSlug = getProjectSlugFromPathname()
      const nextPage = nextSlug ? 'Projects' : getPageFromHash()
      setMenuOpen(false)
      if (nextPage === 'Projects' && activePageRef.current === 'Projects' && nextSlug !== projectSlugRef.current && !transitionPhaseRef.current) {
        projectSlugRef.current = nextSlug
        setProjectSlug(nextSlug)
        return
      }
      if (nextPage !== activePageRef.current || nextSlug !== projectSlugRef.current || transitionPhaseRef.current) {
        beginPageTransition(nextPage, nextSlug)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('hashchange', onHashChange)
    window.addEventListener('popstate', onPopState)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('hashchange', onHashChange)
      window.removeEventListener('popstate', onPopState)
    }
  }, [])

  const navigateTo = (page) => {
    const targetHash = `#${page.toLowerCase()}`
    if (page === activePageRef.current && !projectSlugRef.current && !transitionPhaseRef.current) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    if (window.location.pathname !== '/' && window.location.pathname !== '/index.html') {
      window.history.pushState({}, '', `/${targetHash}`)
    } else if (window.location.hash !== targetHash) {
      window.location.hash = targetHash
    }
    beginPageTransition(page, null)
    setMenuOpen(false)
  }

  const navigateToProject = (slug) => {
    if (projectSlugRef.current === slug) {
      return
    }
    window.history.pushState({}, '', `/projects/${slug}`)
    projectSlugRef.current = slug
    setProjectSlug(slug)
    setMenuOpen(false)
  }

  const closeProject = useCallback(() => {
    window.history.replaceState({}, '', '/#projects')
    projectSlugRef.current = null
    setProjectSlug(null)
    requestAnimationFrame(() => document.querySelector('.project-card-open[href^="/projects/"]')?.focus())
  }, [])

  const bgRef = useRef(null)
  useParallax(bgRef)

  const ActivePageComponent = PAGES[activePage] || HomePage
  const OutgoingPageComponent = transitionOutgoingPage ? PAGES[transitionOutgoingPage] || HomePage : null
  const currentProject = PROJECTS.find((project) => project.slug === projectSlug)
  const outgoingProject = PROJECTS.find((project) => project.slug === transitionOutgoingProjectSlug)

  return (
    <div className={`portfolio ${entranceComplete ? 'entry-ready' : ''}`}>
      {!entranceComplete && <EntranceAnimation onComplete={handleEntranceComplete} />}
      <div className="bg-scene" ref={bgRef}>
        <div className="bg-orb bg-orb1" />
        <div className="bg-orb bg-orb2" />
        <div className="bg-grid" />
      </div>

      <Navbar
        navLinks={NAV_LINKS}
        activePage={activePage}
        onNavigate={navigateTo}
        dark={dark}
        onToggleTheme={() => setDark((d) => !d)}
        scrolled={scrolled}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((m) => !m)}
        inert={Boolean(transitionPage) || Boolean(projectSlug)}
      />

      {OutgoingPageComponent && transitionTheme && (
        <div
          className={`page-crumple page-crumple--${transitionTheme}`}
          aria-hidden="true"
          inert
          style={{ '--page-scroll-offset': `${-transitionScroll}px` }}
        >
          <div className="page-crumple__sheet" onAnimationEnd={handlePageTransitionEnd}>
            <Navbar
              navLinks={NAV_LINKS}
              activePage={transitionOutgoingPage}
              onNavigate={navigateTo}
              dark={dark}
              onToggleTheme={() => {}}
              scrolled={scrolled}
              menuOpen={false}
              onToggleMenu={() => {}}
              inert
            />
            <main className="page-view page-crumple__page">
              {outgoingProject ? (
                <ProjectDetailPage project={outgoingProject} index={PROJECTS.indexOf(outgoingProject) + 1} onBack={() => {}} />
              ) : (
                <OutgoingPageComponent onNavigate={navigateTo} onOpenProject={navigateToProject} />
              )}
            </main>
            <div className="page-crumple__footer">
              <Footer />
            </div>
          </div>
        </div>
      )}

      <main className="page-view" key={activePage} inert={Boolean(transitionPage) || Boolean(projectSlug)}>
        <ActivePageComponent onNavigate={navigateTo} onOpenProject={navigateToProject} />
      </main>

      {currentProject && <ProjectDetailPage project={currentProject} index={PROJECTS.indexOf(currentProject) + 1} onBack={closeProject} />}

      <div inert={Boolean(transitionPage) || Boolean(projectSlug)}><Footer /></div>
    </div>
  )
}
