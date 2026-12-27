<<<<<<< HEAD
# Aqilah's Portfolio (MVP)

React + Vite single-page portfolio.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs /dist
```

## Edit your content
All text, links, projects and stack live in `src/data/site.js`.

- Replace the LinkedIn and GitHub URLs (marked TODO).
- Add project screenshots to `public/projects/` and set `image` and `link` per project.
- Replace `src/assets/profile.png` with a higher-resolution version of your photo.
  (The current one is cropped from the design mockup, so it is small.)
- Optional: export the 3D shapes from Canva as transparent PNGs and swap them in
  for the CSS shapes (`.shape-cylinder`, `.shape-ring` in `src/index.css`).

## Deploy (free)
1. Create a GitHub repo and push this folder.
2. Go to vercel.com (or netlify.com), choose "Import project", select the repo.
   Defaults work: build `npm run build`, output `dist`.
3. Every `git push` to `main` redeploys automatically.

GitHub Pages instead: set `base: "/<repo-name>/"` in `vite.config.js` (not needed
for a repo named `<username>.github.io`) and deploy the `dist` folder with a
GitHub Actions workflow.
=======
# my-portofolio
This is my portofolio website
>>>>>>> 3601b781cf8e8c0d7e05152e71a7677d27617777
