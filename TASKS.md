# Build plan

Give the agent one task at a time: "Do task N from TASKS.md." Check the result, commit, then move on.

- [ ] **1. Scaffold.** `index.html` with the header, pill navigation (Workbench, Evidence, Lots, Exit memo, Method), synthetic banner and footer from `designs/Main.dc.html`. Hash routing (`#workbench` etc.), no framework. `src/styles.css` with the tokens in `.clinerules`. Done when: each nav item shows an empty section and the page works at 390px wide.
- [ ] **2. Engine wiring.** `src/app.js` imports `src/core/exitclock-core.js` (convert its export to an ES module export or load it with a script tag; do not change any function). Done when `npm test` still passes 56/56.
- [ ] **3. Workbench.** Rebuild `designs/Main.dc.html`: verdict headline, months dial, sliders (buyer probability, unsold value, months, discount rate), 0→100 / 75→100 toggle, flat-price bars, cost of waiting, memo line, clickable sensitivity grid. All numbers from `compare()`. Done when the defaults show V0 $809,600 and break-even $1,113,665 (+11.4%), and p = 100% shows $868,199.
- [ ] **4. Lots.** Rebuild `designs/Lots.dc.html` using `lotChoice()`. Done when $1M shows +$48,907 for selling E first, $3M shows N first by $264,071, the flip is $1,312,525, and "Different funds" or "Unknown" shows "Not ranked".
- [ ] **5. Evidence.** Rebuild `designs/Evidence.dc.html`, reading `data/companies/*.json`. Company tabs switch the board. Done when a missing field renders "insufficient evidence", never a guess.
- [ ] **6. Exit memo.** Rebuild `designs/Memo.dc.html`. Decision buttons with nothing preselected. "Copy as text" copies the memo with the synthetic and unreviewed notices. Print stylesheet so the browser's Save as PDF gives a clean page.
- [ ] **7. Method.** Render the methodology, assumptions and limits from PRD sections 5–6 and 13, plus the golden test table (section 12).
- [ ] **8. Accessibility pass.** Labels on every input, keyboard reachable, visible focus, contrast ≥ 4.5:1, works at 390px.
- [ ] **9. Ship.** GitHub Pages deploy; README screenshots.

The maintainer (not the agent) fills in `data/companies/` from cited sources, before task 5.
