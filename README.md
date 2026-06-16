# Owen Johnson — Cybersecurity Portfolio

A sleek, animated cybersecurity portfolio with a black theme, matrix-style background, and clickable project modals.

## Features

- **Black cyber aesthetic** — Matrix rain, scanlines, neon green accents
- **Smooth animations** — Scroll reveals, counter stats, floating terminal
- **12 sample projects** — Offensive, defensive, and research categories
- **Click-to-expand** — Each project opens a detailed modal (overview, approach, outcomes)
- **Filterable projects** — Filter by All, Offensive, Defensive, or Research
- **Fully responsive** — Mobile navigation and layouts

## Quick Start

Open the site locally:

```bash
cd ~/Projects/owen-cybersec-portfolio
open index.html
```

Or serve with a local server:

```bash
npx serve .
# Visit http://localhost:3000
```

## Customize

1. **Projects** — Edit `projects.js` to add your real projects, GitHub links, and demos
2. **Contact** — Update email, GitHub, and LinkedIn in `index.html` (Contact section)
3. **Stats** — Change `data-count` values in the hero stats

## File Structure

```
owen-cybersec-portfolio/
├── index.html      # Main page
├── styles.css      # All styling
├── script.js       # Animations, modal, filters
├── projects.js     # Project data (easy to edit)
└── README.md
```

## Deploy

Upload the folder to GitHub Pages, Netlify, or Vercel — no build step required.
