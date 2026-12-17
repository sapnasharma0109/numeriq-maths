# Numeriq V2.5 — Financial Maths in real-life contexts

A free static K–10 mathematics website, created by Dr Sharma. No account, build step, backend or AI API is required. Every question is generated in the browser.

## Update your existing Render website
1. Download and extract Numeriq_V2_5.zip.
2. Open your existing Numeriq GitHub repository (not Daily Blessing).
3. Select Add file > Upload files. Upload the eleven extracted files directly into the repository root, replacing the existing files. Include the new financial.js file and keep think.js. Do not upload the ZIP itself or a containing folder.
4. Commit the changes to your usual deployment branch, normally main. Suggested commit message: "Numeriq V2.5 - contextual Financial Maths".
5. Open your existing Numeriq Static Site in Render. Wait for automatic deployment or select Manual Deploy > Deploy latest commit.
6. Open the existing public site address. Refresh with Ctrl+F5 (Windows) or Cmd+Shift+R (Mac).
7. Check the homepage, all navigation links, ThinkIQ topic and level selections, answer checking, Number of the Day, and A4 print preview. No new Render service or domain is required.

## V2.5: Financial Maths
- All three existing Financial Maths subtopics use original contextual word problems: Money and change, Simple interest, and Compound interest. Existing year-group availability is unchanged (Money and change from Year 1, Simple interest from Year 9, Compound interest from Year 10; the site indexes include Kindergarten and Pre-primary but not Financial Maths in those groups).
- Every focused 12-question set draws 12 distinct named settings from a 16-setting deck. Primary and secondary learners have separate age-appropriate shopping contexts. Questions vary in amounts, items, people, and reasoning structures.
- Levels 1–2 focus on direct purchases and simple totals; 3–4 combine purchases and quantities; 5–6 require reverse reasoning, refunds or missing information; 7–8 add budgets, comparisons and best-buy calculations; 9–10 include more involved decisions, multiple operations, shared costs and (for older students) discounts and fees. Simple and compound interest use analogous progression from direct calculation through inverse questions, comparisons, rate changes and withdrawals. Adjacent levels within a band can share structures, with changing numerical parameters.
- Money is calculated in cents; when needed, questions explicitly specify final rounding. Student answer inputs accept numeric dollars with an optional dollar sign, and rates with an optional percent sign. Only Correct / Try again feedback is displayed during practice. WorksheetIQ retains the optional teacher answer key.
- The same financial generator is used by Maths Practice, ThinkIQ, WorksheetIQ and financial problems selected in Mixed/DailyIQ. Regular practice remains 12 questions; ThinkIQ remains four. Financial problem cards are left-aligned for easier reading.
- All monetary examples and rates are fictional learning scenarios, not financial recommendations.

## Existing V2.4 features retained
- Compact purple homepage banner, light-blue surfaces, consistent purple navigation, tabs, cards and buttons. Green and red remain reserved for correct and incorrect feedback. Credit: Created by Dr Sharma.
- Formal prompts (Evaluate, Solve, Simplify, Calculate, Determine, Identify, Express, Convert and Round), with powers displayed as superscript characters instead of caret notation. A reduced fraction is required when a question explicitly asks for simplest form. Thousands separators and the mathematical minus glyph are accepted for numerical answers.
- ThinkIQ: four original contextual problems per difficulty level, ten difficulty levels, selected year and topic/subtopic, optional timer, check anytime, unlimited retries, rewards and progression. All 96 existing subtopics have an explicit contextual task generator, where available for the selected year. Five challenge bands (two adjacent levels per band) generally increase the number range, layers of reasoning and use of inverse problems/comparisons. Not every successive level introduces an entirely different skill or problem structure. Some early-year tasks are intentionally short and may use diagrams. Single-topic sets can share a context or problem structure while varying numbers.
- Number of the Day: three levels, centred purple number tile, ten questions, only a circular arrow per question. The arrow replaces that row with a different, currently unused question and generates its associated parameters automatically. Other rows and their responses remain intact. Main number can still be set manually, randomised, or restored to today's value; all questions may be randomised together. Print creates a blank A4 worksheet.
- The existing topic-first and year-first curriculum directories, 12-question ordinary practice, five Times Tables levels, 303-term Maths Vocabulary, DailyIQ and WorksheetIQ remain. Student practice checks never reveal solutions; optional worked keys remain in the teacher worksheet tool.
- Your original Numeriq Cloudflare Web Analytics token remains in index.html, as does the local achievement storage key and privacy notice.

## Files
index.html, style.css, topics.js, upgrade.js, financial.js (new), think.js, vocabulary.js, numberday.js, app.js, privacy.html, README.md. Keep all eleven files together. You can open index.html locally to preview the site.

## Testing and limitations
All JavaScript files passed syntax validation. A simulated DOM harness exercised all existing year/subtopic links, ordinary question generation, ThinkIQ, timers/answer marking routes, times tables, vocabulary, and Number of the Day. The financial tests covered all 130 available year/subtopic/difficulty combinations, 3,250 twelve-question sets (39,000 financial questions), named scenario variety, valid finite nonnegative expected answers, correct and incorrect answer marking, optional currency/percent symbols, 12/12 practice checking, 4/4 ThinkIQ checking, topic selection, and worksheet generation. These tests do not independently prove the mathematical correctness of every generated problem. Representative word problems and worked calculations were also manually inspected. Real-browser visual layout and actual A4 print pagination were not verified because the local Chromium executable was unavailable. This package has not been uploaded to GitHub or deployed to Render. The existing catalog is curriculum-informed, not a certified exhaustive alignment with the SCSA curriculum.

The original ThinkIQ contexts were written for Numeriq, inspired by the general problem-solving approach at https://meaningfulmaths.nt.edu.au/mmws/nz/problem-solving.html rather than copying its tasks.
