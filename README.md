# ExitClock

**When a bid arrives for venture shares near a QSBS holding-period date, what does waiting cost?**

ExitClock is an open-source research prototype. It compares selling now with waiting for a 26 U.S.C. § 1202 milestone, including the risk that the buyer disappears, and shows the break-even price.

> **Not tax, legal or investment advice.** All dollar figures are synthetic. The statutory rules have not been reviewed by a tax professional. ExitClock does not determine whether any stock is QSBS and does not recommend a sale, hold or price. Not affiliated with or endorsed by any venture firm.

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
- `designs/`: UI reference mockups
- `data/companies/`: hand-curated public histories (cited, never inferred)
- `TASKS.md`: build plan

## Contributing
Changes to the engine need a failing test first, and an explanation in the PR. Data changes need a source URL for every field.

## License
MIT
