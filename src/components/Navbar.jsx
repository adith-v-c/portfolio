import { MoonIcon, SunIcon } from './Icons'

export default function Navbar({
  navLinks,
  activePage,
  onNavigate,
  dark,
  onToggleTheme,
  scrolled,
  menuOpen,
  onToggleMenu,
  inert,
}) {
  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} inert={inert}>
      <button type="button" className="nav-logo" onClick={() => onNavigate('Home')}>
        Adith V C<span>.com</span>
      </button>
      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {navLinks.map((link) => (
          <li key={link}>
            <button
              type="button"
              className={activePage === link ? 'active' : ''}
              onClick={() => onNavigate(link)}
              aria-current={activePage === link ? 'page' : undefined}
            >
              {link}
            </button>
          </li>
        ))}
      </ul>
      <div className="nav-right">
        <button type="button" className="theme-toggle" onClick={onToggleTheme} aria-label="Toggle theme">
          {dark ? <SunIcon size={18} /> : <MoonIcon size={18} />}
        </button>
        <button
          type="button"
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={onToggleMenu}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
