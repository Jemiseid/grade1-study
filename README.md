# የዑበይዳ ሐሰን ኢብራሂም የ1ኛ ክፍል ጥናትና ፈተና (Grade 1 Study)

A static Grade 1 study and exam web app (PWA) in Amharic. It works offline after the first visit.

- **Student:** ዑበይዳ ሐሰን ኢብራሂም — **Grade 1 (የ1ኛ ክፍል)**
- **Subjects:** 6 — ሒሳብ (10), እንግሊዝኛ (8), አማርኛ (10), አካባቢ ሳይንስ (5), ጤናና ሰውነት ማጎልመሻ (6), ሥነ-ጥበባት (5)
- **Chapters:** 44 chapters, each with complete notes (ሙሉ ማብራሪያ) and a full chapter exam (የምዕራፉ ፈተና) — only these two options per chapter
- **Chapter order:** ሙሉ ማብራሪያ → የምዕራፍ ማጠቃለያ መልመጃዎች → ⭐ ወሳኝ የፈተና ነጥቦች (there is no “የምዕራፉ አላማዎች” or “ቁልፍ ቃላት እና ትርጉማቸው” section)
- **Hosting:** Vercel (build = syntax + data validation). No Netlify.
- **Dependencies:** none (plain HTML, CSS and JavaScript)

## Project layout

| Path | What it is |
| --- | --- |
| `index.html` | The single page the app runs on |
| `js/`, `css/` | App logic and styles |
| `data/` | Grade 1 study notes and questions (6 subject files) |
| `data/exam-focus.js` | ⭐ ወሳኝ የፈተና ነጥቦች for every chapter: exam traps (“X አይደለም — ሁልጊዜ Y”), definitions/formulas, key distinctions, examples and memory tips |
| `service-worker.js`, `manifest.json` | Offline support and install-to-home-screen |
| `scripts/check.js` | Syntax check + data validator (6 subjects / 44 chapters / 36 questions per exam / exam focus for every chapter, and no removed sections) |
| `vercel.json` | Vercel settings (build command, output folder, cache headers) |

## Run it on your computer

You need Node.js 18 or newer (`node --version` to check).

1. Install the code: `git clone https://github.com/Jemiseid/grade1-study.git`
2. Go into the folder: `cd grade1-study`
3. Check the build: `npm run build`
   You should see `OK:` lines for the syntax check and the data validation (6 subjects, 44 chapters, 1584 questions).
4. Open `index.html` in a browser, or serve the folder with any static server, for example `npx serve .`

## Features

- Left sidebar with the 6 subjects, search across all books (notes, exam points and exams), Day/Night toggle, font size (U- / U / U+), and **አትም / PDF** printing.
- **Collapsible desktop sidebar:** the ☰ / ◀ top-bar button or the ◀ button on the sidebar edge folds the menu away; `[` toggles it, `Esc` collapses/closes it, it folds automatically when a chapter opens, and the choice is remembered in `localStorage`. The mobile drawer and the bottom navigation are unchanged.
- **⭐ ወሳኝ የፈተና ነጥቦች** closes every chapter (after the notes and review exercises). The same block is printed in the Print/PDF output right before the chapter exam.
- Sequential progress tracker: tick chapters ✓ in order (a chapter unlocks when previous ones are done); scoring 75%+ on a chapter exam ticks it automatically.
- Exams in all directions per chapter: **8 True/False + 8 Matching + 12 Multiple Choice + 8 Fill-in / Short Answer = 36 questions**, with explanations.
- Works 100% offline as a PWA after the first visit; progress and exam history are stored on the device.

## Updating the site

1. Make your change on a branch.
2. Run `npm run build`. It must print `OK`.
3. Commit and push. Open a pull request into `main`.
4. Merge the pull request. Vercel publishes the new version automatically.

## Notes

- Keep the day/night theme, the Amharic font, the responsive layout and the offline behaviour working.
- Never put secrets or tokens in any file. Store them in Vercel's Environment Variables instead.
- Whenever site files change, bump `CACHE_NAME` in `service-worker.js` (currently `grade1-study-pwa-v7`) so installed PWAs pick up the new version.
