# Krishn Patel - Personal Portfolio

Modern dark-mode portfolio for **Krishn Patel** (M.Sc. Mathematics, IIT Bombay), built as a static site for GitHub Pages.

**Live target:** [workkrishnpatel.github.io](https://workkrishnpatel.github.io)

## Features

- Neural-network + floating math-glyph canvas background (`js/canvas-bg.js`)
- Animated portrait with conic aura, orbital particles, levitation, and 3D tilt (`js/photo-3d.js`)
- Skills matrix and curated featured projects from GitHub
- Live GitHub repos feed via the public API
- Sticky glassmorphic navbar, smooth scroll, mobile menu
- Copy-email toast in the contact hub
- `prefers-reduced-motion` support throughout

## Stack

Clean HTML5, CSS3, and Vanilla JavaScript - no build step, no server runtime.

```
.
??? index.html
??? .nojekyll
??? css/style.css
??? js/
?   ??? canvas-bg.js
?   ??? photo-3d.js
?   ??? main.js
??? assets/
    ??? profile.jpg
    ??? resume.pdf
```

## Local preview

Any static file server works:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Then open `http://127.0.0.1:4173`.

## Deploy to GitHub Pages

1. Push this repository to `workkrishnpatel/workkrishnpatel.github.io` (or enable Pages on the branch that holds these files).
2. In **Settings ? Pages**, set the source to the branch root.
3. The empty `.nojekyll` file ensures GitHub Pages serves assets without Jekyll processing.

All asset paths are relative (`./assets/...`) so the site works at the domain root.

## Customize

- Replace `assets/profile.jpg` and `assets/resume.pdf` anytime.
- Featured project copy lives in `js/main.js` (`FEATURED` array).
- The live feed always pulls from `https://api.github.com/users/workkrishnpatel/repos?sort=updated&per_page=6`.
