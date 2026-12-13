# Adith V C — Portfolio

Personal portfolio for Adith V C, featuring full-stack, machine-learning, IoT, and cloud projects. The site is a React single-page application built with Vite. Its sections are selected through hash navigation (`#home`, `#projects`, and so on), so each section does not have a separate crawlable URL.

## What is included

- **Home:** introduction, featured project workflow, and profile links.
- **About, Activity, Skills, Experience:** profile information, public GitHub repositories/events, LeetCode stats, Docker Hub images, linked domains/deployments, and skills sourced from `src/data/portfolioData.js`. Activity metrics load from public profile endpoints; third-party stats are omitted when no data is returned.
- **Projects:** each teaser card opens a centered detail modal at a direct `/projects/<slug>` URL. The modal includes a small preview, project overview, technology tags, live/source/GitDiagram links, workflow diagrams, and recent repository commits when available.
- **Contact:** profile/contact links and an EmailJS contact form.
- **Shared UI:** responsive navigation, light/dark theme, entrance animation, page transition, footer, and reveal-on-scroll behavior.
- **GitHub activity:** the chart in `src/components/GitHubGraph.jsx` loads public contribution data from GitHub.
- **SEO:** canonical URL, search/social metadata, structured data, `public/robots.txt`, `public/sitemap.xml`, and `public/og-card.jpg`.
- **Standalone prototype:** `entrance-animation/index.html` is a separate static animation demo; it is not part of the Vite app entry point.

## Source layout

| Path | Purpose |
| --- | --- |
| `src/App.jsx`, `src/App.css` | Hash navigation, shared shell, theme, entrance, and page transition |
| `src/pages/` | The portfolio sections and individual project detail page |
| `src/components/` | Navigation, footer, icons, GitHub chart, and project workflow visualization |
| `src/data/portfolioData.js` | Navigation, skills, project content/links/workflows, and experience content |
| `src/hooks/useReveal.js` | Shared intersection-observer reveal behavior |
| `src/assets/` | Optimized WebP profile and project images (project images are kept for future use) |
| `public/` | Static SEO files, favicon, and social preview image |
| `PRODUCT.md` | Product and design notes |
| `used-links.txt` | Reference list of project, repository, profile, and service URLs |
| `Dockerfile` | Multi-stage Vite build served by Nginx |

## Run locally

Requires Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Available scripts:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production site in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Configuration

The contact form reads these optional Vite variables and currently has public fallback configuration in `src/pages/ContactPage.jsx`:

```dotenv
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

Place local values in `.env.local` (do not commit private credentials). Vite variables are included in browser code; only use the EmailJS **public** key here. The GitHub contribution chart uses the public GitHub API and does not require a token.

## Build and deploy

Run `npm run build`, then publish the contents of `dist/` to a static host. The included Dockerfile runs that build and serves `dist/` through Nginx. The six detail pages use `/projects/<slug>` paths and need a static-host fallback to `index.html`; rewrite configuration is included for Vercel and Netlify, and the Docker Nginx config already provides a fallback. Portfolio section navigation uses hash fragments. Point the custom domain to the deployment and retain the canonical URLs configured in `index.html`, `public/robots.txt`, and `public/sitemap.xml`.

## Content and SEO maintenance

Edit project links, descriptions, skills, and experience in `src/data/portfolioData.js`; edit section copy in the corresponding file under `src/pages/`. When the public domain changes, update the canonical URL, absolute Open Graph/Twitter URLs, structured data, `public/robots.txt`, and `public/sitemap.xml` together. Keep social preview artwork at 1200 × 630 pixels and update its alt text if the image changes.
