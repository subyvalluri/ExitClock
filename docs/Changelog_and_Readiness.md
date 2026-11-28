**ExitClock: Change Log v1.1 → v1.2 and Implementation-Readiness Assessment**

ExitClock companion to PRD v1.2 · Suby Valluri · November 27, 2026 · Independent analysis of public information; not tax, legal or investment advice

## C.0 v1.1 to v1.2 (Nov 27, 2026)

| **\#** | **Change**                                                                                                                                                                                                                   | **Where**                      |
|--------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------|
| 1      | Added empirical evidence: NBER w35418 (data, identification, bunching, mechanism, limits), AV/BlockFi, Endeavor Catalyst, SBVP (unverified details flagged), further evidence and counterexamples, secondary-market taxonomy | 3A.1–3A.3                      |
| 2      | Added AV disclosure inventory and complementary-experiment framing                                                                                                                                                           | 3A.4                           |
| 3      | Added hypothesis validation matrix H1–H11; H9 (taxable LPs) now classed Contradicted as primary driver                                                                                                                       | 3A.5; separate matrix document |
| 4      | Added bottom-up opportunity model; base case below break-even                                                                                                                                                                | 14.3                           |
| 5      | T = 0 no longer returned as “identical”: values computed without discounting, because prices, costs and treatment may differ                                                                                                 | 6.6; engine; E6, E6b           |
| 6      | Lot ranking blocked when fund ownership is unknown, not only when funds differ                                                                                                                                               | 6.6; FR-12; V2                 |
| 7      | Liquidity need tested against distributable fund cash, not LP cash or value                                                                                                                                                  | 6.3; engine; V1                |
| 8      | Uncertain QSBS treatment now and at T: probability-weighted branches for e₀ and e_T                                                                                                                                          | 6.2; engine; V3–V5             |
| 9      | Break-even outcomes distinguish no solution (p = 0) from a solution outside the configured search range                                                                                                                      | 6.6; engine; V6–V6c            |
| 10     | § 1202(b) limit verified: prior-year eligible gain from the same issuer reduces the dollar limit; for the \$15M limit, prior gain on stock of any acquisition date counts; helper added, unreviewed                          | 5.3 C10; engine; V7–V9         |
| 11     | Data model: issuance dates, tacked holding periods, fund expenses, carry, LP ownership, tax-rate assumptions, treatment probabilities                                                                                        | 8                              |
| 12     | Fixed reference to “section 19” (now Appendix C); removed heatmaps from MVP UI (deferred)                                                                                                                                    | 1; 11                          |
| 13     | Memo rewritten as a seven-step evidence chain with formal NBER reference; demo reopened with BlockFi, one academic finding and one synthetic example                                                                         | Appendix A; F                  |
| 14     | Added implementation-readiness assessment; bibliography extended with DOIs                                                                                                                                                   | Appendix G; Sources            |
| —      | Unchanged: positioning, MVP scope, architecture, worked examples, professional tax-review requirement. Scope frozen.                                                                                                         |                                |

## Implementation-readiness assessment

| **Area**        | **State**                                                                                       | **Ready?**                     | **Blocking item**                                                     |
|-----------------|-------------------------------------------------------------------------------------------------|--------------------------------|-----------------------------------------------------------------------|
| Economic engine | Dependency-free JS core; 56 regression tests; independent Python oracle agrees                  | Yes, for synthetic use         | None for MVP                                                          |
| Statutory rules | C1–C10 specified, § 1202(b) re-verified against the statute; no professional review             | Prototype only                 | Tax-counsel review before any real-data use or capped-result headline |
| Data            | Five curated histories planned from public sources; schema extended                             | Yes                            | Hand entry and quote capture (hours 16–26)                            |
| UI              | Static page: calculator, break-even, p/R tables, lot comparison, memo export; heatmaps deferred | Yes                            | None                                                                  |
| Evidence base   | One academic study (old regime), three case studies, market data; SBVP details unverified       | Sufficient for a research memo | Not sufficient for demand claims                                      |
| Demand          | No interviews; H4 and H11 unvalidated; base-case economics below break-even                     | No                             | Customer discovery (section 15)                                       |
| Legal           | Not advice; unreviewed banners; synthetic tags; no AV data used                                 | Yes, for a public prototype    | Counsel before commercial use                                         |

**Verdict.** Ready to build the 48-hour fellowship prototype exactly as scoped in section 10. Not ready for real-data use, for any claim that the problem exists at AV, or for commercial work. The evidence added in v1.2 strengthens the claim that tax dates affect exits and weakens the claim that AV’s taxable LPs make it especially relevant. The next decision should follow discovery, not more specification. **Scope is frozen at v1.2.**
