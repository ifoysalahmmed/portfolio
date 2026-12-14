# Portfolio

Personal site of Foysal Ahmmed Limon, software engineer in Dhaka: about, experience, selected work, skills and contact, on one page.

Live: **[foysals-portfolio.netlify.app](https://foysals-portfolio.netlify.app/)**

## Stack

- Vite, React 19, TypeScript (strict)
- Tailwind CSS v4 with its own design tokens in `src/styles/global.css`
- `motion` for animation (reduced motion respected), `react-icons` for icons
- Self-hosted variable fonts: Bricolage Grotesque and Atkinson Hyperlegible Next
- Hosted on Netlify

## Run it

Needs Node.js 24 or later.

```sh
npm install
npm run dev        # dev server at http://localhost:5173
npm run build      # type-check, then build to dist/
npm run preview    # serve the production build
npm run typecheck  # type-check only
npm run lint       # ESLint
```

## Layout

```
src/
  App.tsx       sections in order: Header, Hero, About, Experience, Work, Skills, Contact, Footer
  features/     one folder per section
  components/   parts shared by sections (header, footer, section frame, tech list)
  hooks/        shared hooks
  data/         content as typed arrays (projects, skills, experience, links)
  i18n/         every text on the site, read through t()
  styles/       Tailwind import, theme tokens, fonts
  assets/       images
public/         favicon and résumé PDF, served as-is
```
