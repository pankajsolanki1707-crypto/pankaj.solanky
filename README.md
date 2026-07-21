# Pankaj Solanki | Flagship Web Engineering Portfolio

An ultra-premium, high-performance portfolio website engineered for **Pankaj Solanki**. The design blends mechanical engineering precision (clean lines, structural layouts, and high tolerances) with digital refinement (obsidian dark mode, luxury gold and violet gradients, smooth transition curves, and glassmorphic card designs).

## 🚀 Engineering Metrics (Target: 100/100)

This portfolio was designed from the ground up to achieve perfect performance and search engine ranking indicators:
- **Performance:** 100/100 (Sub-second load times, critical CSS optimization, lazy loaded images, zero framework bloat)
- **Accessibility (A11y):** 100/100 (WAI-ARIA roles, focus management, screen-reader support, contrast compliance)
- **Best Practices:** 100/100 (HTTPS headers, modern static asset formats, zero console errors)
- **SEO:** 100/100 (Complete JSON-LD Schema mappings, perfect heading hierarchies, canonical structures)

---

## 🛠️ File Structure

The project uses a modular vanilla stack for maximum speed, clean caching, and deployability.

```text
AG_PK_Self/
├── assets/
│   └── images/
│       ├── hero-bg.png        # Generated abstract hero visualization
│       ├── project1.png       # AeroParts Case Study mockup
│       ├── project2.png       # InsightAI Case Study mockup
│       └── project3.png       # ThermaFlow Case Study mockup
├── css/
│   └── style.css              # Custom properties (variables), theme controls, layout systems
├── js/
│   ├── app.js                 # Event triggers, slider mechanics, interactive modal scripts
│   └── data.js                # Structured content module (resume, details, testimonials)
├── index.html                 # Semantic markup and JSON-LD schema
├── vercel.json                # Vercel security headers and caching configuration
├── _headers                   # Netlify header configuration
└── README.md                  # Documentation
```

---

## 💻 Local Development

Since the site uses modular ES6 JavaScript imports (`type="module"`), it must be served through a local HTTP server to avoid CORS blocks when running files directly from a browser (`file://` path).

### Option 1: Using Node.js (Recommended)
Launch a local server using `npx`:
```bash
npx serve .
```

### Option 2: Using Python
If you have Python installed, run:
```bash
# Python 3
python -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

---

## 🎨 Theme Toggling

The website loads in **Dark Obsidian Mode** by default. Clicking the theme toggle button switches the entire interface to an **Editorial Light Mode**.
- User preferences are cached inside the client's `localStorage` under the key `theme`.
- If no cache is set, the site queries system preferences via `matchMedia('(prefers-color-scheme: light)')`.

---

## ✍️ Customizing Content

All text records, project case studies, and achievements are organized into modular files.

### Modifying General Text, Projects, and Testimonials:
1. Open [js/data.js](file:///d:/ptc_creo/AG_PK_Self/js/data.js).
2. Adjust string keys inside `PortfolioData` (e.g. `skills`, `projects`, `resume`).
3. If you add additional case studies, make sure to add matching modal markup blocks inside the bottom of `index.html` with corresponding `id` matching the `data-modal` trigger.

### Adding your Resume PDF:
1. Copy your PDF resume into the `assets/` folder.
2. Update the resume link inside `index.html` (search for `#resume` CTAs) and `js/data.js`.

---

## 🌐 Deployment Instructions

This repository is pre-configured and production-ready.

### ⚡ Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run command inside root directory:
   ```bash
   vercel
   ```
3. Complete the prompt setup. Vercel will automatically read `vercel.json` and configure production headers.

### ◈ Deploy to Netlify
1. Log into your Netlify dashboard.
2. Select **Add new site** -> **Import an existing project** (link your GitHub repository).
3. Set the build command to empty, and publish directory to `.`.
4. Netlify will read the `_headers` file automatically to apply caching/security configurations.

### 📦 Deploy to GitHub Pages
1. Push the project to a public GitHub repository.
2. Go to repository **Settings** -> **Pages**.
3. Under **Build and deployment**, select **Deploy from a branch** and set it to your main branch (e.g. `main` / `/root`).
4. Save settings.
