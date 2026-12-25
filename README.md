# Portfolio

Personal site of Faiazur Rahman. Static HTML built with Astro and TypeScript, with no client framework and no paid services.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type check, then build to dist/
npm run preview  # serve the production build
```

Node 22 or newer.

## Edit it

- All text, dates, projects and links: `src/data/site.ts`
- Pages: `src/pages/` (home, about, experience, projects, résumé, 404). The menu is the `pages` list in `src/data/site.ts`
- Photo: `public/faiazur-rahman-320.webp` and `-800.webp`, square crops of the same image
- Résumé: replace `public/Faiazur_Rahman_Resume.pdf`, then export page 1 again as `public/resume-900.webp` and `public/resume-1800.webp` (900 and 1800 px wide)
- Email button: copy `.env.example` to `.env` and set `PUBLIC_CONTACT_EMAIL`. For the live site, add a repository variable with the same name.

## Cursor interactions

| Where | What it does | File |
| --- | --- | --- |
| Hero | The cursor is a worker that splits a queue into parallel lanes | `src/scripts/stream.ts` |
| Results | Sweeping the chart moves the clock from 0 to 90 minutes | `src/scripts/main.ts` |
| Pocket Retro | Sweeping the console changes its colour | `src/scripts/main.ts` |
| Footer, every page | Bass, perch and bluegill follow the lure, and one bites if you hold it still | `src/scripts/lake.ts` |

Animation stops off screen, in hidden tabs, when paused, and when the visitor prefers reduced motion. All content is readable without JavaScript.

## Themes and snow

Dark is the default. The button in the menu switches to light, and the choice is kept in the visitor's browser. Colours for both themes are at the top of `src/styles/global.css`.

Snow stops on March 1, 2027. The date is `ENDS` in `src/scripts/snow.ts`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`. In the repository settings, set Pages > Source to GitHub Actions once. The site expects to be served from the root of `siam63.github.io`; for any other address, change `site` (and add `base` for a subfolder) in `astro.config.mjs`.
