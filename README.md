# ExitClock

**When a bid arrives for venture shares near a QSBS holding-period date, what does waiting cost?**

ExitClock is an open-source research prototype. It compares selling now with waiting for a 26 U.S.C. § 1202 milestone, including the risk that the buyer disappears, and shows the break-even price.

> **Not tax, legal or investment advice.** All dollar figures are synthetic. The statutory rules have not been reviewed by a tax professional. ExitClock does not determine whether any stock is QSBS and does not recommend a sale, hold or price. Not affiliated with or endorsed by any venture firm.

**Live demo:** https://subyvalluri.github.io/ExitClock/

## Screenshots
All figures are synthetic. Captured at 1280px wide (the last at 390px) with the default inputs.

**Workbench:** sell now versus wait, with the break-even price and a clickable sensitivity grid.

![Workbench at 1280px: waiting only pays if the price rises 11.4%, break-even $1,113,665](docs/screenshots/workbench-1280.png)

**Evidence:** ten statutory conditions per company, each scored only on cited public facts.

![Evidence at 1280px: ten conditions for SonderMind with potential concerns and a public financing timeline](docs/screenshots/evidence-1280.png)

**Lots:** two lots in one fund, with the point where the sale order flips.

![Lots at 1280px: lot E first is worth $48,907 more, and the order flips at $1,312,525](docs/screenshots/lots-1280.png)

**Exit memo:** a printable memo that records a committee decision. Nothing is preselected.

![Exit memo at 1280px: sell now nets $809,600 with the committee decision buttons unselected](docs/screenshots/exit-memo-1280.png)

**Method:** scope, formulas, the ten conditions, parameters, guardrails and the golden tests (top of the page shown).

![Method at 1280px: scope and non-goals](docs/screenshots/method-1280.png)

**Workbench on a phone (390px):**

<img src="docs/screenshots/workbench-390.png" alt="Workbench at 390px wide, single column" width="390">

## Run
```
npm test            # 56 engine regression tests
npm run oracle      # independent Python cross-check
npm run serve       # http://localhost:8080
```

## Repo
- `src/core/exitclock-core.js`: the economic engine (dependency-free)
- `tests/`: regression tests and Python oracle
- `docs/PRD_v1.2.md`: product requirements; other research docs alongside
- `docs/screenshots/`: the README images
- `designs/`: UI reference mockups
- `data/companies/`: hand-curated public histories (cited, never inferred)
- `TASKS.md`: build plan

## Contributing
Changes to the engine need a failing test first, and an explanation in the PR. Data changes need a source URL for every field.

## License
MIT
