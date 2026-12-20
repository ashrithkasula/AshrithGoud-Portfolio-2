# Ashrith Goud — React + 3D Portfolio

A Vite + React portfolio upgrade with a Three.js hero scene, Framer Motion scroll reveals, animated gradient name, rotating developer roles, interactive tilt cards, pointer-reactive hero, colorful ambient background, scroll progress, responsive navigation, and reduced-motion support.

## 1. Requirements
- Node.js 20.19+ or 22.12+
- npm

## 2. Install and run
Open this folder in VS Code, open Terminal, and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## 3. Add your CV
Copy your existing `Resume.pdf` into the `public` folder. The Download CV button expects `/Resume.pdf`.

## 4. Update project links
Open `src/App.jsx`, find the `projects` array near the top, and replace placeholder GitHub/demo URLs with the actual project URLs. The RetinaAI demo is prefilled with the existing public demo address.

## 5. Build for deployment
```bash
npm run build
```
Vite creates the production site in `dist/`.

## 6. Deploy to Vercel
1. Push this React project to a GitHub repository (you can replace the old repository contents after making a backup).
2. In Vercel, import the repository.
3. Framework Preset: **Vite**.
4. Build Command: `npm run build`.
5. Output Directory: `dist`.
6. Deploy.

Vercel will redeploy after each push to the connected branch.

## Important
This is a React migration, not a patch to the old static HTML files. Keep a backup branch before replacing your current site. Copy `Resume.pdf` into `public/` so the download link works.
