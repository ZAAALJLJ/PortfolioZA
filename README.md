# Zyrach Agres, Portfolio

React + Vite.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Adding your content

- **Photo:** `public/images/zyrach.jpg` (already in place; replace the file to change it).
- **Project screenshots:** one image per project, saved as
  `public/images/projects/clashcards.png`, `codease.png`, `chavatar.png`.
  Until a file exists, a placeholder frame is shown.
- **Text, links, skills, projects:** all in `src/data.js`.
- **Colors:** CSS variables at the top of `src/index.css`
  (`--cream #F4F1EA`, `--ink #14151A`, `--accent #2F4BFF`, `--light #9AA8FF`).

## Structure

```
src/
  App.jsx               page layout + shared state (selected project / experience row)
  data.js               all content
  index.css             all styles (responsive at 760 / 520 / 380px)
  hooks/useScrollTicker.js   scroll-reactive marquee
  components/           Nav, Hero, Ticker, Achievements, About, Projects,
                        Experience, Highlights, Skills, Contact
```
