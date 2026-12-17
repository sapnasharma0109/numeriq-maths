# Numeriq V2.3 — Curriculum index and classroom tools

A static website. No server, build step, AI API keys or registration required. The existing V2.2 practice question catalogue, diagrams, level tabs, twelve-question sets, timed practice, local achievements, worksheet generator, ThinkIQ and DailyIQ are retained. Original Cloudflare Web Analytics token supplied by the site owner has been reinstated in index.html, and privacy.html discloses the service.

## Preview
Extract the ZIP, keep every file together, and open index.html in a browser. For best results use a local static server or deploy to your existing Render Static Site. Cloudflare reports actual traffic only once the deployed page can load the external script.

## Update the existing site (no new repository)
1. Download and extract the ZIP.
2. Open your existing Numeriq GitHub repository (not Daily Blessing).
3. Add file > Upload files. Upload all nine extracted files into the repository root, replacing same-name files. Do not upload the ZIP or a containing folder.
4. Commit directly to main with message "Numeriq V2.3 - curriculum index and classroom tools".
5. In Render open the existing numeriq-maths Static Site. Wait for automatic deployment, or choose Manual Deploy > Deploy latest commit.
6. Reload the deployed URL. Use Ctrl+F5 (Windows) or Cmd+Shift+R (Mac).
7. Test every navigation link, timer, a correct and incorrect answer, and Number of the Day print preview. Check Cloudflare dashboard for incoming traffic.

## New features
- Homepage has textbook-style topic and subtopic links and a separate year-by-year index. Both expose all 96 existing generator subtopics (where age-appropriate) directly. A topic-first link retains the saved year if appropriate or switches to the earliest available year. Year-first links open the selected year and subtopic. Deep links can be copied to share activities.
- Five times-table levels, exactly as provided: 1: 1,2,5,10; 2: 2,3,5,10,11; 3: 2–11; 4: 6,7,8,9,12,13,14,15; 5: 11–25. Mixed or individual table; multiplier choices 1–10, 1–12 (default), or 1–25. Twelve questions, timed or untimed, correct/try again, fresh sets, local rewards. Level 5 has 15 possible tables, so one 12-question set cannot include every table. Rotate through fresh sets.
- Searchable vocabulary: 303 original glossary entries in eight sections; definition and example for each. This is a substantial K–10 glossary, not an exhaustive list of every possible maths word.
- Number of the Day: ten questions, three levels (Foundation, Developing, Challenge). A date-seeded default number and default question set; random number, manual number 1–9999, per-row question selector and randomiser, editable extra operands where applicable, randomise all questions, clear answers, check at any time. Date defaults are based on the browser's local date. Words, comma-separated lists, numerical and fraction answers are accepted as applicable. The printed A4 student sheet is blank: no live answers, feedback, or controls. Use browser print preview to verify printer scaling and margins.
- Existing optional teacher worksheet answer keys remain. No student practice solutions are revealed.

## Files
index.html, style.css, app.js, topics.js, upgrade.js, vocabulary.js, numberday.js, privacy.html, README.md.

## Validation and limitations
JavaScript syntax checks plus a simulated DOM interaction harness verified all year/subtopic targets, all 5 times-table groupings, numeric answer checks, filtering, all Number of the Day templates across multiple values, and existing practice/worksheet routes. The local Chromium executable was unavailable, so real-browser layout and print pagination were not verified. Test those on the deployed site. Curriculum groupings are based on the existing curriculum-informed catalog, not certified comprehensive SCSA alignment. No changes have been deployed directly or live analytics verified. Keep any other changes made since V2.2 if your live repository differs. All original question templates carried over have not been independently audited for mathematical correctness.
