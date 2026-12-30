# Project instructions

Static website: **Grade 1** study and exam PWA for ዑበይዳ ሐሰን ኢብራሂም (የዑበይዳ ሐሰን ኢብራሂም የ1ኛ ክፍል ጥናትና ፈተና). Main files: `index.html`, `js/`, `css/`, `data/`, `service-worker.js`.

## Hard rules

- This is a **Grade 1** app — do not reintroduce previous-grade branding or content.
- Keep exactly **6 subjects / 44 chapters**: ሒሳብ (10), እንግሊዝኛ (8), አማርኛ (10), አካባቢ ሳይንስ (5), ጤናና ሰውነት ማጎልመሻ (6), ሥነ-ጥበባት (5).
- Keep complete notes per chapter with only two chapter options (ሙሉ ማብራሪያ and የምዕራፉ ፈተና — there is no summary tab) and **36 questions per exam in all directions**: 8 true/false, 8 matching, 12 multiple-choice, 8 fill-in/short-answer.
- Never reintroduce the removed “የምዕራፉ አላማዎች” or “ቁልፍ ቃላት እና ትርጉማቸው” sections (UI, search, print/PDF, CSS, data). Chapters go straight to ሙሉ ማብራሪያ.
- Every chapter keeps a **⭐ ለፈተና መያዝ ያለባቸው ወሳኝ ቁልፍ ነጥቦች** block in `data/exam-focus.js` (traps, definitions, distinctions, examples, memory tips) rendered at the very end of the note tab and, in Print/PDF, right before the chapter exam.
- Keep the day/night theme, the Amharic font, the responsive layout, the sequential ✓ progress tracker, the collapsible desktop sidebar (☰/◀ topbar toggle, sidebar-edge ◀, `[`, `Esc`, `localStorage`), the mobile drawer with bottom navigation, and the offline PWA behavior.
- Do not use Netlify. Hosting stays GitHub Actions (CI) + Vercel / GitHub Pages as configured.
- Do not put secrets or tokens in any file.

## Deploy (Vercel)

The live site is hosted on Vercel. The source lives on GitHub at `Jemiseid/grade1-study`.

- Vercel is connected to the GitHub repository. Every push or merge to `main` is published to Vercel production automatically. Pull requests get preview links.
- Do not add another hosting provider or deploy workflow unless the user asks.
- Settings are in `vercel.json`: build command `npm run build`, output directory `.`, no rewrites (the app is a set of static files).
- Vercel environment variables go in the Vercel dashboard only. Never put them in a file.

After ANY change to site files (`index.html`, `js/`, `css/`, `data/`, `service-worker.js`, icons, manifest):

1. Run `npm run build`. It must print `OK`. (This runs `node --check` on every script and validates the Grade 1 data: 6 subjects / 44 chapters / 36 questions per chapter / exam focus for all 44 chapters, and that the removed sections did not come back. Bump `CACHE_NAME` in `service-worker.js` too.)
2. Commit, push, and open a pull request into `main`. Merge it to publish.
3. Check the live Vercel URL and confirm the new content is there.
