# Daniel Felipe Urbina Sierra - Portfolio

This is a modern, animated portfolio built with Next.js, Tailwind CSS, and Framer Motion.

## Setup

1. Clone the repository or copy the files to your local machine.
2. Install dependencies:
   ```bash
   npm ci
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000/NextJSCursor](http://localhost:3000/NextJSCursor) to view the portfolio. The `/NextJSCursor` base path is required locally as well as on GitHub Pages.

## Build and deployment

Run `npm run build` to produce the static site in `out/`. A successful build checks both portfolio pages and generates their HTML and assets.

Pushing to `main` starts the GitHub Actions workflow in `.github/workflows`. It installs the locked dependencies, builds the static export, and deploys it to [GitHub Pages](https://urbinadan.github.io/NextJSCursor/).

The design gallery is available at `/NextJSCursor/graphic-design` during development and `/NextJSCursor/graphic-design.html` in the static export. Keep the `basePath` in `next.config.js` and asset URLs aligned with the repository name.

## Features
- Modern, vibrant design
- Responsive and mobile-friendly
- Smooth animations
- Sections: About, Experience, Projects, Education, Contact

---

Feel free to customize the content and styles!
