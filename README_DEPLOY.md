# GitHub Pages deployment notes

- Ensure repository name is `typing-game` (or change base in vite.config.ts)
- Push code to `main` branch
- GitHub Actions (included) will build and publish `dist` to gh-pages
- Alternatively, build locally with `npm run build` and upload `dist` to GitHub Pages
