# Shah Vipul · personal site

Personal site. React + Vite + Tailwind.

## 🚀 Live Demo & Deployment
- **GitHub Pages:** [https://sv96.github.io/vipul-dev/](https://sv96.github.io/vipul-dev/)
- **Repository:** [https://github.com/SV96/vipul-dev](https://github.com/SV96/vipul-dev)

## Tech Stack
- React 19, Vite, Tailwind CSS v4
- EmailJS for the contact form
- GitHub Pages via GitHub Actions

All site copy lives in `src/data/content.js`.

## 📦 Local Development

### Prerequisites
- Node.js >= 18 (Recommended: Node 20 or 22)
- npm >= 9

### Getting Started
```bash
# Clone the repository
git clone git@github.com:SV96/vipul-dev.git
cd vipul-dev

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 GitHub Pages Setup
This repository uses **GitHub Actions** for automatic deployment to GitHub Pages.

1. Go to repository **Settings** > **Pages**.
2. Under **Build and deployment** > **Source**, select **GitHub Actions**.
3. Every push to the `main` branch will automatically trigger the deployment workflow located in `.github/workflows/deploy.yml`.
