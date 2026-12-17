# Numeriq V2.4 — Formal mathematical language and ThinkIQ

A free static K–10 mathematics website, created by Dr Sharma. No account, build step, backend or AI API is required. Every question is generated in the browser.

## Update your existing Render website
1. Download and extract Numeriq_V2_4.zip.
2. Open your existing Numeriq GitHub repository (not Daily Blessing).
3. Select Add file > Upload files. Upload the ten extracted files directly into the repository root, replacing the existing files. Include the new think.js file. Do not upload the ZIP itself or a containing folder.
4. Commit the changes to your usual deployment branch, normally main. Suggested commit message: "Numeriq V2.4 - purple design and contextual ThinkIQ".
5. Open your existing Numeriq Static Site in Render. Wait for automatic deployment or select Manual Deploy > Deploy latest commit.
6. Open the existing public site address. Refresh with Ctrl+F5 (Windows) or Cmd+Shift+R (Mac).
7. Check the homepage, all navigation links, ThinkIQ topic and level selections, answer checking, Number of the Day, and A4 print preview. No new Render service or domain is required.

## What changed
- Compact purple homepage banner, light-blue surfaces, consistent purple navigation, tabs, cards and buttons. Green and red remain reserved for correct and incorrect feedback. Credit: Created by Dr Sharma.
- Formal prompts (Evaluate, Solve, Simplify, Calculate, Determine, Identify, Express, Convert and Round), with powers displayed as superscript characters instead of caret notation. A reduced fraction is required when a question explicitly asks for simplest form. Thousands separators and the mathematical minus glyph are accepted for numerical answers.
- ThinkIQ: four original contextual problems per difficulty level, ten difficulty levels, selected year and topic/subtopic, optional timer, check anytime, unlimited retries, rewards and progression. All 96 existing subtopics have an explicit contextual task generator, where available for the selected year. Five challenge bands (two adjacent levels per band) generally increase the number range, layers of reasoning and use of inverse problems/comparisons. Not every successive level introduces an entirely different skill or problem structure. Some early-year tasks are intentionally short and may use diagrams. Single-topic sets can share a context or problem structure while varying numbers.
- Number of the Day: three levels, centred purple number tile, ten questions, only a circular arrow per question. The arrow replaces that row with a different, currently unused question and generates its associated parameters automatically. Other rows and their responses remain intact. Main number can still be set manually, randomised, or restored to today's value; all questions may be randomised together. Print creates a blank A4 worksheet.
- The existing topic-first and year-first curriculum directories, 12-question ordinary practice, five Times Tables levels, 303-term Maths Vocabulary, DailyIQ and WorksheetIQ remain. Student practice checks never reveal solutions; optional worked keys remain in the teacher worksheet tool.
- Your original Numeriq Cloudflare Web Analytics token remains in index.html, as does the local achievement storage key and privacy notice.

## Files
index.html, style.css, topics.js, upgrade.js, think.js (new), vocabulary.js, numberday.js, app.js, privacy.html, README.md. Keep all ten files together. You can open index.html locally to preview the site.

## Testing and limitations
Node.js syntax checks and a simulated DOM harness passed. Checks covered all 584 year/subtopic combinations, all 10 ThinkIQ difficulty levels (5,840 combinations; 23,360 generated prompts checked for finite expected answers and absence of caret notation), 12-question practice links, Times Tables levels, vocabulary filtering, three Number of the Day levels and template marking, individual question replacement, ThinkIQ 4/4 checking and progression, and legacy worksheets and daily activity. These generator tests check answer representation and interface wiring, not independent mathematical proofs of every generated problem. The available local browser executable could not be launched; real-browser visual layout and actual A4 PDF pagination still require a check on the deployed site. This package has not been uploaded to GitHub or deployed to Render. The existing catalog is curriculum-informed, not a certified exhaustive alignment with the SCSA curriculum.

The original ThinkIQ contexts were written for Numeriq, inspired by the general problem-solving approach at https://meaningfulmaths.nt.edu.au/mmws/nz/problem-solving.html rather than copying its tasks.
