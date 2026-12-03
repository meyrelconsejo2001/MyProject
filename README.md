# Your Name | Web Portfolio

Capstone portfolio for CIT 240: Open Source Programming.

**Live site:** https://USERNAME.github.io/portfolio/

## Features
- Semantic HTML5 with a skip link and ARIA states
- Mobile-first responsive layout using Flexbox, Grid and media queries
- Mobile navigation menu, smooth scrolling, light/dark theme and project filter
- No frameworks or build step

## Structure
```
index.html    Page content and section anchors
style.css     CSS variables, layout and media queries
script.js     Menu, theme and project filter
assets/       Profile photo and project screenshots
```

## Run locally
```bash
git clone https://github.com/USERNAME/portfolio.git
cd portfolio
python3 -m http.server 8000
```
Then open http://localhost:8000.

## Deploy with GitHub Pages
1. Create a public repository named `portfolio`.
2. In the project folder:
   ```bash
   git init
   git add .
   git commit -m "feat: initial portfolio build"
   git remote add origin https://github.com/USERNAME/portfolio.git
   git branch -M main
   git push -u origin main
   ```
3. Go to Settings → Pages. Under "Build and deployment", choose **Deploy from a branch**, then `main` and `/ (root)`, and click **Save**.
4. Wait a few minutes, then visit the live URL.

## Screenshots
![Desktop view](assets/screenshot.png)

## Author
Your Name · you@example.com