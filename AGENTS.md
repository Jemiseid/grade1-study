# Project instructions

Static website: Grade 3 study and exam PWA. Main files: `index.html`, `js/`, `css/`, `data/`, `service-worker.js`.

## Hard rules

- Do not change or delete the study notes.
- Keep the day/night theme, the Amharic font, the responsive layout and the offline PWA behavior.
- Keep 22 questions per exam: 5 true/false, 9 multiple-choice, 3 short-answer, 5 matching.
- Do not put secrets or tokens in any file.

## Auto deploy (important)

The live site is https://technology-study.netlify.app (Netlify site id `2f20ca53-0f2f-43d8-87ff-2316b5387113`).

The source code lives on GitHub at `Jemiseid/grade3-study`, branch `main`.
Every push to `main` runs `.github/workflows/deploy.yml`, which publishes the repository to Netlify production. The workflow uses the GitHub Actions secret `NETLIFY_AUTH_TOKEN` (set in the repo settings, never in a file).

After ANY change to site files (`index.html`, `js/`, `css/`, `data/`, `service-worker.js`, icons, manifest):

1. Check syntax first: `node --check <changed .js file>`.
2. Commit and push the change to GitHub `Jemiseid/grade3-study` branch `main`. This triggers the GitHub Actions deploy. If the environment has `GH_TOKEN` (a GitHub token with write access to that repo, saved in Project Secrets), push from the terminal with `git push "https://x-access-token:${GH_TOKEN}@github.com/Jemiseid/grade3-study.git" HEAD:main`. In Freebuff, the connected GitHub app can also commit small text files directly.
3. Alternatively, or as a backup, run `bash deploy.sh` from the project root. It publishes the folder to Netlify production directly. `NETLIFY_AUTH_TOKEN` is set in the environment.
4. Check the live site (for example `curl -s https://technology-study.netlify.app/...`) and confirm the new content is there.

Do not wait for the user to ask for a deploy. Publish every content change right away.
