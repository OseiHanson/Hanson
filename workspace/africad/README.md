# AfriCAD Website

A fully responsive, animated, professional marketing + learning site for AfriCAD, built with React + Vite, TailwindCSS, and Framer Motion.

## Tech
- React + Vite
- TailwindCSS
- Framer Motion
- React Router

## Getting Started

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal.

## Project Structure

- `src/components`: Reusable UI (Navbar, Footer)
- `src/pages`: Route pages (Home, About, Services, Learning, FAQ, Contact)
- `src/assets`: Images and icons (placeholders; replace as needed)
- `src/index.css`: TailwindCSS directives and global base

## Customization

- Colors: `tailwind.config.js` -> `theme.extend.colors` (primary = #4BBEFF)
- Text and images: Edit files inside `src/pages` and `src/components`
- Logo: Replace the logo div in `src/components/Navbar.jsx` with an `<img>`

## SEO Basics
- `index.html` contains meta title/description and Open Graph tags

## Accessibility
- Semantic HTML
- ARIA attributes on interactive components (accordion, dropdown, menu)

## Deploy
- Static hosting:
  ```bash
  npm run build
  ```
  Deploy the generated `dist/` directory to Netlify, Vercel (static), or any static host.

## Notes
- Dummy text and placeholders are provided; replace freely
- All animations use Framer Motion and are intentionally subtle
