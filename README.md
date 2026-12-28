# Developer Portfolio

A dashboard-style portfolio site: live clock, terminal intro, KPI counters, charts, skills matrix,
career Gantt chart, flip-card projects, light/dark mode. Plain HTML/CSS/JS, so no build step is needed.

## Customize
Edit **`data.js`** only: your name, bio, skills, projects, timeline and contact details.
Put your resume PDF in this folder as `Aditya_Kshirsagar_CV.pdf` (or change `resume` in `data.js`).

## Run locally
```
python -m http.server 5500
```
Then open http://localhost:5500

## Deploy on GitHub Pages
1. Create a public repo named `aditya-ksh.github.io`.
2. Upload `index.html`, `style.css`, `script.js`, `data.js` and `Aditya_Kshirsagar_CV.pdf`.
3. Repo **Settings → Pages → Source: Deploy from a branch → `main` / root → Save**.
4. After about a minute it's live at `https://aditya-ksh.github.io/`.
