# Jitendra Kumar Ghadei - Portfolio

My portfolio presents my backend and full-stack development experience, skills, education, and selected projects.

Live site: https://jitendra4545.github.io/

## Run locally

This repository uses its existing Create React App (React 18) setup.

```bash
npm ci --legacy-peer-deps
npm start
```

Open http://localhost:3000. No API keys or backend service are needed.

## Build and test

```bash
npm test -- --watchAll=false
npm run build
```

The production files are generated in `build/`.

## Deploy to GitHub Pages

The original `homepage`, `predeploy` and `deploy` values have been retained. Keep your existing GitHub Pages publishing source and Git remote. This update does not introduce a new GitHub Actions workflow or require changing the Pages settings.

From your existing Git clone, copy the contents of the updated project directory into the repository (keep its `.git` directory), review the changes with `git status` and run the local checks above. Commit and push to the source branch you already use. The uploaded repository's local branch was `master`.

If you already publish using the existing `gh-pages` script, deploy in the same way:

```bash
npm run deploy
```

`predeploy` automatically builds the site, and `deploy` publishes `build/` using `gh-pages`.

The uploaded `package.json` and lockfile did not declare the `gh-pages` package. If your current local deployment command already works, nothing needs to change. If it fails because `gh-pages` is unavailable, install it in your repository first:

```bash
npm install --save-dev gh-pages --legacy-peer-deps
npm run deploy
```

Commit the dependency and lockfile changes if you install that package. Do not switch your Pages source just to use this update. If your repository is published by an existing workflow or other process, continue using that process rather than deploying a second way.

The landing page uses the original section IDs and root-site fragment links, which do not require a server-side rewrite. The original BrowserRouter configuration and standalone route declarations remain intact; GitHub Pages does not automatically support direct requests for arbitrary SPA routes. Use the root page and its section links on the published site.

## Update content

- `src/content.js`: contact details, experience, skills, selected projects and education.
- `src/Resume/Jitendra-Kumar-Ghadei-Resume.pdf`: downloadable resume used by both resume buttons.
- `src/AllRouter/Navbar.jsx`: navigation, mobile menu and scroll progress.
- `src/components/`: homepage and content sections.
- `src/components/PortfolioUI.jsx`: reusable icons, links, cards and background artwork.
- `src/App.css`, `src/index.css`: layout, themes, animation and responsive styling.

The site includes light/dark themes, subtle animated backgrounds and reduced-motion support. Project links open in new tabs. Each resume link opens the bundled PDF in a new tab and requests a separate download; the browser's PDF and download settings may affect how it handles the two actions.
