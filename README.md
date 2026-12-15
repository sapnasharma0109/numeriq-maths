# Numeriq V1
Open index.html in a modern browser to preview. No build, dependencies, server or API keys required.

## Deploy on Render
1. Unzip the download. Sign into GitHub and create a new repository named numeriq.
2. Upload the contents of this folder (index.html, style.css, app.js, privacy.html, README.md) to the repository root and commit.
3. In Render dashboard choose New > Static Site. Connect GitHub and select numeriq.
4. Name the site (e.g. numeriq-maths), select main branch, leave Root Directory blank, use `echo Ready` as Build Command and `.` as Publish Directory.
5. Create Static Site. Once deployed, open the onrender.com URL provided by Render. Check current hosting limits and terms.
6. Test on a phone and desktop. A custom domain can be added later in site settings.

## Scope
Starter question generators for K–10; not a complete curriculum. Levels adjust number ranges and may be manually selected. Ten independently correct answers clear a game level. Daily challenge has ten questions, deterministic by local date and year. Progress is browser-local. Worksheets print through the browser, including worked answers if selected. No ads, analytics, accounts or backend. Before school-wide use, review mathematical pedagogy, accessibility, curriculum coverage and hosting privacy. Domain/trademark not checked.

Version 1.1: ten-question practice pages, repeatable batch checks, per-question hints and solutions, optional stopwatch/countdown. Countdown expiry does not lock practice. Replace existing index.html, app.js and style.css in GitHub to update.

Version 1.2: upload all six files including new topics.js to the existing repository root. Topic and subtopic selection is available in game and worksheets. Version 1.3: online practice shows only Correct or Try again for attempted questions; no answers or explanations are displayed. Worksheet answer keys remain optional.

## V2 curriculum-informed preview
Adds upgrade.js, original SVG diagrams and additional question templates. Based on selected content from SCSA Western Australian Curriculum Mathematics Scope and sequence P–6 and 7–10 (2025, implementation 2026). Not endorsed by SCSA; not comprehensive curriculum mapping. Kindergarten is separate. Ten difficulty settings vary number ranges and some templates, not a fully validated progression. ThinkIQ currently uses mixed practice generators. Online answers remain hidden; worksheet keys remain optional. Upload all seven files at repository root. No external libraries required.

Version 2.1: topic headings, ten level tabs, compact responsive question cards and navy missing-value squares. Upload all files to existing repository.

V2.2: 12 questions per practice page; tiered arithmetic, linear equations and picture graphs. Other skills retain existing difficulty generators.
