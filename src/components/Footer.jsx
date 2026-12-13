const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/adith-v-c' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/adith-v-c-5ab4a1317/' },
  { label: 'Docker Hub', href: 'https://hub.docker.com/u/adithvc' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/ADITH_52/' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-links">
        {SOCIAL_LINKS.map(({ label, href }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        ))}
      </div>
      <p>
        Designed &amp; Built by <span className="gradient-text">ADITH V C</span>
      </p>
      <p className="footer-sub">© {new Date().getFullYear()} · All rights reserved</p>
    </footer>
  )
}
