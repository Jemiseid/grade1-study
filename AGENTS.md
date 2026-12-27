# Project instructions

Static website: Grade 3 study and exam PWA. Main files: `index.html`, `js/`, `css/`, `data/`, `service-worker.js`.

## Hard rules

- Do not change or delete the study notes.
- Keep the day/night theme, the Amharic font, the responsive layout and the offline PWA behavior.
- Keep 22 questions per exam: 5 true/false, 9 multiple-choice, 3 short-answer, 5 matching.
- Do not put secrets or tokens in any file.

## Deploy (Vercel)

The live site is hosted on Vercel. The source lives on GitHub at `Jemiseid/grade1-study`.

- Vercel is connected to the GitHub repository. Every push or merge to `main` is published to Vercel production automatically. Pull requests get preview links.
- Do not add another hosting provider or deploy workflow unless the user asks.
- Settings are in `vercel.json`: build command `npm run build`, output directory `.`, no rewrites (the app is a set of static files).
- Vercel environment variables go in the Vercel dashboard only. Never put them in a file.

After ANY change to site files (`index.html`, `js/`, `css/`, `data/`, `service-worker.js`, icons, manifest):

1. Run `npm run build`. It must print `OK`. (This runs `node --check` on every script.)
2. Commit, push, and open a pull request into `main`. Merge it to publish.
3. Check the live Vercel URL and confirm the new content is there.
