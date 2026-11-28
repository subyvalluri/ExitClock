# ExitClock: rules for the coding agent

Read this before every task. These rules override anything else you infer.

## What this is
ExitClock is a static, open-source research prototype. Given a bid for venture shares near a QSBS (26 U.S.C. § 1202) holding-period milestone, it compares selling now with waiting, using synthetic numbers. Spec: `docs/PRD_v1.2.md`. Designs: `designs/*.dc.html`.

## Hard rules
1. **Never change the maths.** All calculations live in `src/core/exitclock-core.js`. Import it and call its functions (`compare`, `breakEven`, `partialSales`, `lotChoice`, `saleValues`, `federalTax`, `validate`, `eligibleGainLimit`). Never reimplement, simplify or "fix" a formula in UI code. If the engine seems wrong, stop and say so.
2. **Run the tests after every change:** `npm test` (56 engine tests) and `python3 tests/oracle.py`. Never edit a test to make it pass.
3. **Never invent facts.** Company data in `data/companies/*.json` comes only from cited public sources and is reviewed by the maintainer. Do not add or change any fact without a source. Unknown stays `null`. Do not fill in funding rounds, dates, amounts or QSBS status.
4. **Scope is frozen** (PRD section 10). Build: Workbench, Evidence, Lots, Exit memo, Method. Do not add: databases, auth, live data feeds, AI extraction, integrations, or analytics.
5. **Stack:** plain HTML, CSS and ES modules, no framework, no build step, no runtime dependencies. Deploys as static files.
6. **Every screen shows** the banner "Synthetic numbers · Rules unreviewed" and the footer disclaimer: not tax, legal or investment advice; ExitClock does not determine QSBS status or recommend a sale, hold or price.
7. **Never recommend a decision.** The memo records a committee decision; nothing is preselected.
8. **No affiliation claims.** Do not use any firm's logo or imply endorsement.

## Designs
`designs/*.dc.html` are reference mockups written in a canvas format (`<x-dc>`, `{{holes}}`, `<sc-for>`, a `class Component` script). They do not run on their own. Treat them as the visual spec: copy layout, colours, type and copy; rebuild them as plain HTML/JS wired to the engine. Their inline maths is a simplified preview: the engine is the source of truth.

Design tokens:
- Background #0A0D12, surface #12161D, line #1E242E, text #F2F4F7, muted #9AA4B2
- Signal lime #D4FF3A (waiting survives / positive), coral #FF7A59 (price must rise / cost), amber #FFB547 (potential concern)
- Memo paper #F7F6F1, ink #14171C
- Fonts (Google Fonts): Bricolage Grotesque (headlines, big numbers), Geist (body), Geist Mono (figures, labels)
- Radius 20–28px cards, 999px pills; touch targets ≥ 44px; text contrast ≥ 4.5:1

## Working style
- One task from `TASKS.md` at a time. Small commits. Explain what you changed.
- Ask before adding any file outside `src/`, `data/`, `tests/` or `index.html`.
