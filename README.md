# Grade 1 Study (ሰዓድ ጥናት)

A static study and exam web app (PWA) in Amharic. It works offline after the first visit.

- **Source code:** GitHub, `Jemiseid/grade1-study`
- **Hosting:** Vercel (no build step beyond a syntax check)
- **Dependencies:** none (plain HTML, CSS and JavaScript)

## Project layout

| Path | What it is |
| --- | --- |
| `index.html` | The single page the app runs on |
| `js/`, `css/` | App logic and styles |
| `data/` | Study notes and questions (do not change notes casually) |
| `service-worker.js`, `manifest.json` | Offline support and install-to-home-screen |
| `scripts/check.js` | Checks every JavaScript file for syntax errors |
| `vercel.json` | Vercel settings (build command, output folder, cache headers) |

## Run it on your computer

You need Node.js 18 or newer (`node --version` to check).

1. Install the code: `git clone https://github.com/Jemiseid/grade1-study.git`
2. Go into the folder: `cd grade1-study`
3. Check the build: `npm run build`
   You should see `OK: 17 files passed the syntax check.`
4. Open `index.html` in a browser, or serve the folder with any static server, for example `npx serve .`

## Put it on Vercel (first time)

1. Go to https://vercel.com and sign in with GitHub.
2. Click **Add New… → Project**.
3. Find `grade1-study` in the list and click **Import**.
   If it is not listed, click **Adjust GitHub App Permissions** and allow access to this repository.
4. On the setup screen, check these values:
   - **Framework Preset:** `Other`
   - **Root Directory:** leave empty (the project is at the top level)
   - **Build Command:** `npm run build` (already set by `vercel.json`)
   - **Output Directory:** `.` (already set by `vercel.json`)
   - **Install Command:** leave empty
5. **Environment Variables:** none are needed right now. See `.env.example`.
6. Click **Deploy** and wait about a minute.
7. Open the address Vercel shows (ends in `.vercel.app`) and test it.

After this, every push to `main` on GitHub deploys to Vercel automatically. Pull requests get their own preview link.

## Updating the site

1. Make your change on a branch.
2. Run `npm run build`. It must print `OK`.
3. Commit and push. Open a pull request into `main`.
4. Merge the pull request. Vercel publishes the new version automatically.

## Notes

- Each exam must have 22 questions: 5 true/false, 9 multiple-choice, 3 short-answer, 5 matching.
- Keep the day/night theme, the Amharic font, the responsive layout and the offline behaviour working.
- Never put secrets or tokens in any file. Store them in Vercel's Environment Variables instead.
