# Alex Morgan — Online CV / Developer Portfolio

A modern, data-driven developer portfolio built with **React (Vite)**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**. Ready for deployment on **Netlify**.

## ✨ Features

- **Data-driven content** — update projects, skills, events, and certificates in one file: `src/data/portfolioData.js`
- **Modern UI/UX** — dark-mode-first aesthetic with light mode toggle, glassmorphism navbar, and smooth animations
- **Interactive projects** — category filters + project modal with demo/video embed and links
- **Events & badges gallery** — hover details and lightbox view
- **Verified certifications** — certificate cards with lightbox/verification links
- **Skills matrix** — animated proficiency bars grouped by Backend / Frontend / Tools
- **Netlify Forms** — contact form works out of the box (no backend)
- **Responsive** — mobile-first layout

## 🧱 Tech Stack

- React 18 + Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## 📁 Project Structure

```text
online-cv/
├── public/
│   ├── _redirects          # Netlify SPA fallback
│   ├── favicon.svg
│   └── cv.pdf              # (add your real CV PDF here)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectModal.jsx
│   │   ├── Events.jsx
│   │   ├── Certificates.jsx
│   │   ├── Skills.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolioData.js  # <-- EDIT THIS to update content
│   ├── hooks/
│   │   └── useTheme.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── netlify.toml
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## 🚀 Getting Started (Local)

### 1) Install dependencies
```bash
npm install
```

### 2) Run the dev server
```bash
npm run dev
```
Vite will print a local URL (usually `http://localhost:5173`).

### 3) Build for production
```bash
npm run build
```

### 4) Preview the production build
```bash
npm run preview
```

## ✏️ Customizing Content

All portfolio content is centralized in:

- `src/data/portfolioData.js`

Update these exports:
- `profile` — name, role, bio, social links, CV URL
- `skills` — categorized as `backend`, `frontend`, `tools` (each with `name`, `level`, `note`)
- `projects` — `title`, `description`, `longDescription`, `techStack`, `category`, `liveDemoUrl`, `githubUrl`, `videoDemoUrl`, `thumbnail`
- `events` — `eventName`, `role`, `date`, `location`, `badgeImageUrl`, `summary`
- `certificates` — `courseTitle`, `issuer`, `date`, `credentialUrl`, `certificateImageUrl`
- `experience` — timeline entries shown in the Skills/Experience section

### Add your CV PDF
Place your PDF at:
```text
public/cv.pdf
```
The "Download PDF CV" button points to `/cv.pdf` (configured in `profile.cvUrl`).

## 🌐 Deploy to Netlify

### Option A — GitHub CI/CD (recommended)

1. Push this project to a GitHub repository.
2. Log in to [Netlify](https://app.netlify.com/) and click **"Add new site" → "Import an existing project"**.
3. Connect your GitHub account and select the repository.
4. Netlify will detect the settings (also defined in `netlify.toml`):
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy site**.
6. After deploy, every push to your main branch will auto-deploy.

**Netlify Forms:** The contact form is preconfigured (`data-netlify="true"` + hidden form in `index.html`). After the first deploy, submissions will appear in **Netlify Dashboard → Forms**.

### Option B — Manual Drag & Drop

1. Install dependencies and build locally:
   ```bash
   npm install
   npm run build
   ```
2. This creates a `dist/` folder.
3. Go to [Netlify Drop](https://app.netlify.com/drop).
4. Drag and drop the **`dist`** folder onto the page.
5. Netlify will publish your site instantly and give you a live URL.

> Tip: For form submissions and continuous deploys, the GitHub CI/CD option is best.

## 📝 Notes

- Replace placeholder URLs/images in `src/data/portfolioData.js` with your real project links, demo videos, badge images, and certificate images.
- For YouTube demos, use an embed URL like `https://www.youtube.com/embed/VIDEO_ID`.
- The site includes a SPA redirect (`netlify.toml` + `public/_redirects`) so refresh/deep links work on Netlify.

## License

Personal portfolio project. Customize and use for your own CV/portfolio.
