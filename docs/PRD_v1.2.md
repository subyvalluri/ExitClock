**ExitClock**

Tax-Aware Liquidity Intelligence for Private Markets

Product Requirements Document, version 1.2 (empirical evidence update; scope frozen)

**Date:** November 27, 2026

**Author:** Suby Valluri

**Status:** Draft. The statutory rules engine has NOT been reviewed by an independent qualified tax professional.

**Supersedes:** ExitClock PRD v1.1 (November 27, 2026)

**Purpose:** Fellowship research prototype (Alumni Ventures Venture Fellow Program). Not a validated commercial product.

**Companion:** Alumni Ventures: Underserved Opportunity Research (November 26, 2026)

*Not tax, legal or investment advice. This document specifies software. It contains no confidential Alumni Ventures information, and all financial inputs in examples are synthetic and labelled as such.*

# Contents

[**How to read this document 4**](#how-to-read-this-document)

[**1. Executive summary 5**](#executive-summary)

[**2. Revised product positioning 6**](#revised-product-positioning)

> [2.1 Positioning statement 6](#positioning-statement)
>
> [2.2 The central question 6](#the-central-question)
>
> [2.3 What ExitClock is and is not 6](#what-exitclock-is-and-is-not)
>
> [2.4 Entry point and long-term vision 6](#entry-point-and-long-term-vision)

[**3. Market gap validation: what AV already does 7**](#market-gap-validation-what-av-already-does)

> [3.1 Confirmed from AV's own publications 7](#confirmed-from-avs-own-publications)
>
> [3.2 Where a gap may exist 7](#where-a-gap-may-exist)

[**3A. Empirical evidence (v1.2) 9**](#a.-empirical-evidence-v1.2)

> [3A.1 Academic research: Campello and Junqueira (2026) 9](#a.1-academic-research-campello-and-junqueira-2026)
>
> [3A.2 Documented secondary transactions 10](#a.2-documented-secondary-transactions)
>
> [3A.3 Secondary market: what is and is not ExitClock’s market 11](#a.3-secondary-market-what-is-and-is-not-exitclocks-market)
>
> [3A.4 What AV discloses about its liquidity process 12](#a.4-what-av-discloses-about-its-liquidity-process)
>
> [3A.5 Hypothesis validation matrix 12](#a.5-hypothesis-validation-matrix)

[**4. Competitive intelligence matrix 14**](#competitive-intelligence-matrix)

> [4.1 What the matrix shows 15](#what-the-matrix-shows)

[**5. Statutory rules specification 16**](#statutory-rules-specification)

> [5.1 Sources 16](#sources)
>
> [5.2 Corrections to the v0 rules 16](#corrections-to-the-v0-rules)
>
> [5.3 Conditions and evidence statuses 16](#conditions-and-evidence-statuses)
>
> [5.4 Dates and the holding period 18](#dates-and-the-holding-period)
>
> [5.5 Parameters (versioned config file) 18](#parameters-versioned-config-file)
>
> [5.6 Determinism and the role of models 19](#determinism-and-the-role-of-models)

[**6. Economic decision engine: Cost of Waiting 20**](#economic-decision-engine-cost-of-waiting)

> [6.1 Alternatives compared 20](#alternatives-compared)
>
> [6.2 Notation 20](#notation)
>
> [6.3 Formulas 20](#formulas)
>
> [6.4 Worked example (synthetic) 22](#worked-example-synthetic)
>
> [6.5 Alternative lots: why a fixed order is wrong (synthetic) 23](#alternative-lots-why-a-fixed-order-is-wrong-synthetic)
>
> [6.6 What the engine does not do 24](#what-the-engine-does-not-do)

[**7. Architecture 24**](#architecture)

[**8. Data model 25**](#data-model)

[**9. Functional and non-functional requirements 26**](#functional-and-non-functional-requirements)

> [9.1 Functional (P0 = v0 must-have) 26](#functional-p0-v0-must-have)
>
> [9.2 Non-functional 27](#non-functional)

[**10. MVP scope and exclusions 27**](#mvp-scope-and-exclusions)

> [10.1 Core deliverables for v0 27](#core-deliverables-for-v0)
>
> [10.2 Excluded from v0 28](#excluded-from-v0)

[**11. User experience specification 28**](#user-experience-specification)

> [11.1 Sample exit memorandum outline (synthetic economics) 29](#sample-exit-memorandum-outline-synthetic-economics)

[**12. Golden test cases and boundary conditions 29**](#golden-test-cases-and-boundary-conditions)

[**13. Legal and compliance guardrails 31**](#legal-and-compliance-guardrails)

> [13.1 Risks and controls 31](#risks-and-controls)
>
> [13.2 Technical restrictions (not just disclaimers) 31](#technical-restrictions-not-just-disclaimers)

[**14. Commercial viability assessment 32**](#commercial-viability-assessment)

> [14.1 Expansion 32](#expansion)
>
> [14.2 Commoditised versus defensible 33](#commoditised-versus-defensible)
>
> [14.3 Bottom-up opportunity model (illustrative) 33](#bottom-up-opportunity-model-illustrative)

[**15. Customer discovery plan 34**](#customer-discovery-plan)

> [15.1 Abandon or reposition when 34](#abandon-or-reposition-when)

[**16. Prioritized implementation roadmap 35**](#prioritized-implementation-roadmap)

> [16.1 v0 build sequence (48 hours) 35](#v0-build-sequence-48-hours)

[**Appendix A. Two-page research memorandum (proposed) 36**](#appendix-a.-two-page-research-memorandum-proposed)

[**Appendix B. Fellowship cover-letter paragraph 36**](#appendix-b.-fellowship-cover-letter-paragraph)

[**Appendix C. Change log 38**](#appendix-c.-change-log)

> [C.0 v1.1 to v1.2 (Nov 27, 2026) 38](#c.0-v1.1-to-v1.2-nov-27-2026)
>
> [C.1 v1.0 to v1.1 (Nov 27, 2026) 38](#c.1-v1.0-to-v1.1-nov-27-2026)
>
> [C.2 v0 (Nov 26, 2026) to v1.0 (Nov 27, 2026) 39](#c.2-v0-nov-26-2026-to-v1.0-nov-27-2026)

[**Appendix D. Success criteria 40**](#appendix-d.-success-criteria)

[**Appendix E. Unresolved assumptions and validation requirements 40**](#appendix-e.-unresolved-assumptions-and-validation-requirements)

[**Appendix F. 90-second demonstration script 41**](#appendix-f.-90-second-demonstration-script)

[**Appendix G. Implementation-readiness assessment 43**](#appendix-g.-implementation-readiness-assessment)

[**Sources 43**](#sources-1)

# How to read this document

Every material claim carries one of five labels. The labels govern what the prototype may display (section 13).

| **Label**        | **Meaning**                                                                       | **Example**                                                                   |
|------------------|-----------------------------------------------------------------------------------|-------------------------------------------------------------------------------|
| Fact (primary)   | Stated in a statute, filing or the organisation's own publication, cited with URL | § 1202(d)(1)(B) tests gross assets "immediately after the issuance"           |
| Fact (secondary) | Reported by a reputable third party; not confirmed by the primary source          | A round size reported by a deal database                                      |
| Inference        | Follows from facts, with the reasoning shown; may be wrong                        | A \$100M announced round probably pushed gross assets past \$75M              |
| Assumption       | A value chosen to make a model run; synthetic                                     | Discount rate 15%; liquidity probability 70%                                  |
| Hypothesis       | A claim about demand or behaviour that discovery must test                        | "Liquidity teams quantify the cost of waiting informally, not systematically" |

Absence of public evidence is never treated as evidence that Alumni Ventures (AV) lacks a capability. Where AV's internal practice is unknown, the document says *unknown*.

# 1. Executive summary

> **v1.2 adds empirical evidence without changing scope.** It reviews the NBER study of QSBS and VC exit timing, documented secondary sales, and market data; classifies eleven hypotheses; adds an illustrative opportunity model (base case below break-even); and fixes seven engine issues (Appendix C.0). The academic mechanism runs through GP carry, not LP tax status, which weakens one premise for choosing AV. Scope is frozen.
>
> **v1.1 froze this specification for implementation.** It corrects the eligible-gain limit formula, separates issuance-date from acquisition-date rules, separates fund cash from LP-level value, defines edge-case outputs, and narrows the fellowship MVP. Worked examples are unchanged (Appendix C).
>
> **Recommendation.** Build the v0 demonstration for the fellowship application, framed as an experiment rather than a product. Do not build v1 until AV (or a comparable firm) confirms, in discovery, that discretionary liquidity decisions are frequent and that the cost of waiting is not already quantified. The product thesis is unvalidated.

**What changed from v0.** ExitClock is repositioned from a QSBS eligibility tracker to a decision-support layer for one question: *given a liquidity opportunity today, what are the risk-adjusted, after-tax consequences of selling now versus waiting?* v0 answers it with **probability-weighted after-tax scenario analysis**: user-supplied probabilities, a single discount rate and explicit scenarios. It is not risk-adjusted portfolio optimisation. QSBS is the entry point because it creates the largest, most date-specific tax swings, but the engine is built around time, price, probability and tax together.

**Why the narrow positioning is defensible.** Independent research for this revision found that QSBS tracking itself is already offered:

- Carta tags fund holdings with QSBS attestation and time remaining to the five-year mark for issuers on its platform ([Carta, Aug 12, 2024](https://carta.com/product-updates/qsbs-for-investors/)).

- Quiver, a fund operating system for emerging managers, advertises per-LP, per-class QSBS tracking with era-aware holding clocks ([quiveros.com](https://quiveros.com/)).

- CapGains (QSBS Expert) vets issuers for § 1202 eligibility before investment and during the holding period, for example for the Goodfin QSBS Venture Fund ([PR Newswire via Webull, Jul 14, 2026](https://www.webull.com/news/15225314494063616)).

- Sell-now-versus-wait calculators exist for individual holders: Elm Wealth publishes an expected-utility QSBS analysis and calculator ([Elm Wealth, May 20, 2026](https://elmwealth.com/qsbs/)); Carta and Signed publish QSBS calculators.

**The narrower gap (hypothesis).** No documentation reviewed shows a product that, for a *fund* holding *several acquisition lots* of the same company, combines a live secondary bid, per-lot tax treatment, the probability that a comparable bid will exist later, the residual value if it does not, and a discount rate, and then writes the comparison into an exit memorandum. That is the proposed differentiation. It may be served by internal spreadsheets and tax advisers; discovery must find out.

**Corrections to v0 (detail in Appendix C).** v0 treated a round at or above \$75M as automatically ineligible; the statute says gross assets must "not exceed" the limit, and an announced round size is not statutory gross assets. v0 treated a company that crossed \$50M as permanently disqualified; for stock issued after July 4, 2025 the test is \$75M, and commentators read the amendment as letting such companies issue new QSBS. v0 used a fixed lot-selling order; section 6 shows a synthetic case where that order is wrong. v0 implied AV does not consider QSBS before selling; AV's published exit policy names QSBS as an exception to its distribution schedule.

**The core new feature: Cost of Waiting.** For a synthetic \$1,000,000 bid on shares with a \$200,000 basis that would become fully excludable in six months, selling now nets \$809,600 after federal tax. At a 15% discount rate and certain future liquidity, waiting is worth it unless the price falls more than 13.2%. If the chance of a comparable bid in six months is 60% and an unsold position is worth half the bid, waiting needs the price to *rise* 11.4% to break even. The tool shows these trade-offs; it does not recommend.

**Commercial verdict.** As a standalone company ExitClock faces a small first market (funds with mostly taxable LPs), commoditised QSBS tracking, and professional-liability exposure. A durable position, if any, would come from accumulated lot-level evidence and decision history inside fund-administration workflows. Proceed as a fellowship demonstration; pursue as a company only if the abandonment conditions in section 15 are not met.

# 2. Revised product positioning

## 2.1 Positioning statement

> **ExitClock: Tax-Aware Liquidity Intelligence for Private Markets.** ExitClock helps venture capital firms evaluate the economic trade-offs between selling an investment today, executing a partial exit, or waiting for a potentially more favourable liquidity opportunity.

## 2.2 The central question

*Given a liquidity opportunity today, what are the risk-adjusted, after-tax economic consequences of selling now versus waiting?*

That question is the long-term aim. **v0 performs probability-weighted after-tax scenario analysis**: it weights user-entered price scenarios by a user-entered probability that a buyer exists, adds a residual value for the no-buyer case, and discounts at a single user-chosen rate. It does not model risk aversion, correlations across holdings, or fund-level portfolio effects, and it does not optimise.

The primary outputs are a **break-even future sale price** and the **maximum tolerable valuation decline** while waiting for a tax milestone, with every input labelled as fact, inference or assumption.

## 2.3 What ExitClock is and is not

| **ExitClock is**                                              | **ExitClock is not**                                                   |
|---------------------------------------------------------------|------------------------------------------------------------------------|
| A comparison of feasible alternatives with stated assumptions | A recommendation engine or an investment adviser                       |
| A record of the evidence behind each eligibility condition    | A determination that any stock is or is not QSBS                       |
| An input to an exit memorandum and committee discussion       | A replacement for tax counsel, the exit committee or allocation policy |
| Within-fund lot comparison                                    | An automated cross-fund allocation tool                                |

## 2.4 Entry point and long-term vision

**Entry point (v0 to v1):** QSBS-driven timing decisions on discretionary secondary sales, where the tax swing is large and date-specific. **Long-term (v2):** a unified liquidity decision engine across four intelligence layers.

| **Layer**                | **Contents**                                                                                                   | **Stage**                              |
|--------------------------|----------------------------------------------------------------------------------------------------------------|----------------------------------------|
| 1\. Tax intelligence     | QSBS conditions and evidence, holding periods, exclusion tiers and caps, lot characteristics, other exemptions | v0 (public data), v1 (authorized lots) |
| 2\. Market intelligence  | Secondary bids, comparable transactions, valuation changes, buyer demand, liquidity availability               | v1 (manual bid entry), v2 (data feeds) |
| 3\. Company intelligence | Performance, runway, financing needs, business risk, growth, external exposures                                | v2                                     |
| 4\. Fund intelligence    | Fund age, DPI and TVPI, distribution needs, follow-on reserves, LP tax mix, fund liquidity constraints         | v1 (manual inputs), v2                 |

# 3. Market gap validation: what AV already does

The v0 PRD said "nothing checks \[QSBS\] before the sale." That statement was unsupported and is withdrawn. AV's published materials show QSBS and exit governance are already part of its process. What remains unknown is how much of the analysis below is automated, lot-level and quantified.

## 3.1 Confirmed from AV's own publications

| **Capability**                           | **Evidence**                                                                                                                                                                                                                                                  | **Label**      |
|------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------|
| Formal exit governance                   | Routine Exit Team; Special Situation Exit Committee; sponsoring team writes a memo for any sale into a later round or secondary ([How Do Exits Work?, Sept 28, 2021](https://www.av.vc/blog/how-do-exits-work))                                               | Fact (primary) |
| QSBS considered in distributions         | Distributions are generally quarterly, with exceptions that may apply, such as for QSBS (same page; PDF "AV Policies for Potential Exits")                                                                                                                    | Fact (primary) |
| QSBS information collected at investment | AV says it tries to collect relevant information from companies at investment and will report qualification on K-1s after an acquisition or IPO ([AV QSBS page](https://www.av.vc/blog/qsbs-the-potential-tax-benefit-most-venture-investors-arent-aware-of)) | Fact (primary) |
| Policy on tax-driven investing           | AV says it does not make investment decisions based on QSBS eligibility (same page)                                                                                                                                                                           | Fact (primary) |
| Rollover limitation acknowledged         | For holdings under five years, investors are unlikely to receive information or distributions in time for a 60-day rollover (same page)                                                                                                                       | Fact (primary) |
| Liquidity function being built           | VP, Portfolio (Liquidity & Monitoring): ranked exit pipeline, exit memo process, secondary sourcing, internal valuations for the AV 50 ([Greenhouse posting](https://job-boards.greenhouse.io/alumniventures/jobs/4064417009))                                | Fact (primary) |

## 3.2 Where a gap may exist

| **Possible gap**                                     | **Status**                                                                    | **What would confirm or refute it**                    |
|------------------------------------------------------|-------------------------------------------------------------------------------|--------------------------------------------------------|
| Automated lot-level QSBS evidence                    | Unknown                                                                       | Discovery Q1; a look at the schedule of investments    |
| Tax intelligence integrated into liquidity decisions | Partly confirmed: QSBS is a distribution exception; integration depth unknown | Discovery Q2, Q4                                       |
| Sell-now versus wait comparison                      | Unknown                                                                       | Discovery Q5: ask for the last exit memo's tax section |
| Economic comparison across multiple lots             | Unknown                                                                       | Discovery Q6                                           |
| Quantified opportunity cost of delay                 | Unknown; hypothesis that it is informal                                       | Discovery Q5                                           |
| Analysis written into exit memoranda                 | Memos confirmed; tax content unknown                                          | Discovery Q2                                           |

**Inference.** AV's scale (a portfolio of 1,600+ companies per its 2026 postings) and its many funds make lot-level tracking materially harder than at a single-fund firm. That makes automation plausibly valuable, but it is equally plausible that AV's fund administrator and tax adviser already do it. Neither can be determined from public sources.

# 3A. Empirical evidence (v1.2)

This section records what outside evidence supports, what it does not, and what remains open. It adds evidence; it does not change the product. Each source is cited where used. Evidence quality is rated **High** (primary disclosure, statute or peer-reviewed research), **Medium** (working paper, industry report, reputable journalism) or **Low** (search snippet, secondary summary, unverified).

## 3A.1 Academic research: Campello and Junqueira (2026)

**Reference.** Murillo Campello and Guilherme Junqueira, “Tax Incentives and Venture Capital Risk-Taking: Evidence from the QSBS Program,” NBER Working Paper No. 35418, July 2026. DOI [10.3386/w35418](https://doi.org/10.3386/w35418). [NBER page](https://www.nber.org/papers/w35418); [full text](https://www.nber.org/system/files/working_papers/w35418/w35418.pdf); [NBER Digest summary, Sept 1, 2026](https://www.nber.org/digest/202609/capital-gains-taxation-and-investor-risk-taking).

> **Access disclosure.** The full text was accessible. This review read roughly the first third of it (pages 1–37, including the bunching analysis, data section and identification strategy). Internet-appendix tables (e.g. Table IA13) and later sections were not read. Figures below are taken only from those pages or from the NBER abstract and Digest; standard errors not shown in the pages read are not reported.

| **Item**              | **What the paper reports**                                                                                                                                                                                                                                                                                                                                                                 | **Where**                                                         |
|-----------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------|
| Research question     | Whether tax subsidies make venture investors take more risk, using variation in QSBS eligibility by industry, investment vintage and holding period                                                                                                                                                                                                                                        | Abstract; NBER page                                               |
| Data                  | PitchBook; entries 2004–2017 followed up to ten years, observations through 2022; 1.1 million investor-firm-year observations; over 158,000 investor-firm pairings; 39,000 investors; 35,000 companies                                                                                                                                                                                     | Section 4, pp. 21–22                                              |
| Identification        | Bunching estimation at the five-year threshold; difference-in-differences for selection (eligible sector × post-2009 entry, with investor×industry, industry×year and other fixed effects); triple differences for outcomes (eligible sector × holding ≥ 5 years × post-2009 entry), standard errors clustered by investor; predicted holding periods to address strategic holding         | Eq. 19, p. 31; Eq. 20, p. 32                                      |
| Timing evidence       | Exit distribution shows no spike at five years before the 2009–2010 reform and a spike after it, for QSBS-eligible sectors (Figure 6). Bunching elasticity for eligible sectors: 2.50 pre-reform, 4.45 post-reform (95% bootstrap CI 3.6–5.3); ineligible sectors 1.72 and 0.79 (Figure 7). Difference-in-bunching excess elasticities 2.0, 3.7 and 2.7 across three comparisons (Table 2) | Section 5.1, pp. 27–30; Fig. 6 p. 28; Fig. 7 p. 29; Table 2 p. 30 |
| Units caveat          | The paper reads 4.45 as a 4.45% increase in investors exiting at five years per percentage point of subsidy, but the introduction and the Digest describe the effect as about 2% per point (the 2.0 difference-in-bunching estimate). ExitClock cites the ~2% figure as the authors’ headline and notes the discrepancy                                                                    | pp. 28–30; Digest                                                 |
| Sample for bunching   | VC and angel investments made 2007–2010, two years either side of the reform                                                                                                                                                                                                                                                                                                               | p\. 27                                                            |
| VC vs other investors | VCs in eligible sectors post-2009: 81% more likely to back pre-commercial startups, nearly twice as likely to back firms with existing debt, 16% less likely to join large syndicates. Angels and corporate investors show no comparable changes                                                                                                                                           | Digest; abstract                                                  |
| Outcomes              | Tax-advantaged VC investments: 71% higher complete-failure rate; exits at more than double the valuation; nearly four times as likely to become unicorns                                                                                                                                                                                                                                   | Digest                                                            |
| Mechanism             | GP carried interest: carry passes through the partnership and keeps QSBS character, so the exclusion raises the GP’s after-tax carry (the paper estimates about 31%). The authors state this effect is independent of LP tax status. Stronger responses for VCs backed by elite-endowment LPs (tax-exempt)                                                                                 | pp. 17–19; p. 6                                                   |
| Limitations stated    | Exit timing is constrained by markets, liquidity and co-investor coordination; possible manipulation of holding periods; reallocation data unavailable; valuations observed only where reported; not peer-reviewed                                                                                                                                                                         | pp. 1, 4, 6, 26, 27, 32                                           |

### What the paper supports, and what it does not

| **Supports**                                                                                               | **Does not establish**                                                                                                               |
|------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------|
| Investors’ exit timing responds to the five-year QSBS threshold (pre-2025 regime, 2007–2010 entry cohorts) | Anything about the July 2025 three-, four- and five-year tiers; the pages read end their timeline with the 2015 PATH Act             |
| VC behaviour differs from angels and corporates under QSBS                                                 | That taxable LPs drive the behaviour. The paper attributes it to GP carry and finds stronger responses with tax-exempt endowment LPs |
| Tax incentives can change holding periods and project selection                                            | That funds delay specific secondary sales, choose between lots, or that waiting raised after-tax value                               |
|                                                                                                            | Anything about secondary sales or partial exits (the paper notes only that secondary purchases cannot be QSBS)                       |

**Consequence for ExitClock.** The thesis that tax milestones influence real exit timing is now empirically supported for the old regime. The v1.1 framing that QSBS matters to AV *mainly because its LPs are taxable* is weakened: the paper’s mechanism is the GP’s carry. ExitClock’s LP-level values remain valid arithmetic, but the business case now rests on both channels, and the GP-carry channel is itself contested in legal commentary ([ABA Tax Lawyer, Spring 2026](https://www.americanbar.org/groups/taxation/resources/tax-lawyer/2026-spring/carried-interest-section-1202-loophole)).

## 3A.2 Documented secondary transactions

### Case A: Alumni Ventures and BlockFi

In AV’s July 23, 2024 Mirror Lake Ventures webinar, Managing Partner David Beazley said BlockFi “returned more than 96x our original investment in realized gains” ([AV transcript](https://www.av.vc/blog/mirrorlake-intro-70224)). He added that it was AV’s smallest investment in Fund One and returned nearly all of the fund’s invested capital when AV exited in the secondary market. **Verified** against the transcript. **Not public:** exit date, price, buyer, proportion sold, and tax treatment. Nothing here shows BlockFi was QSBS, that tax influenced the sale, or that ExitClock would have changed it.

**Relevance.** One discretionary secondary sale of a small position returned nearly a whole fund’s invested capital. At AV’s scale, decisions of this kind can dominate fund outcomes, which is why the timing of such sales is worth analysing carefully. That is an inference about importance, not evidence of a gap.

### Case B: Endeavor Catalyst, 2025

Endeavor Catalyst reported ten portfolio liquidity events in 2025, up from one in 2024: three acquisitions and seven secondary sales, with eight secondary sales closing within 13 months from December 2024 ([2025 Annual Report](https://endeavor.org/2025-endeavor-catalyst-annual-report/)). **Verified.**

| **Company**            | **Sale type**     | **Transaction figure disclosed**                | **Proceeds to Endeavor Catalyst** |
|------------------------|-------------------|-------------------------------------------------|-----------------------------------|
| Bending Spoons (Italy) | Partial secondary | Part of a \$710M round at an \$11B valuation    | Not disclosed                     |
| Contabilizei (Brazil)  | Full secondary    | Part of a \$125M round                          | Not disclosed                     |
| Property Finder (UAE)  | Partial secondary | Part of a \$525M transaction                    | Not disclosed                     |
| Tabby (UAE)            | Partial secondary | Part of a \$160M Series E at a \$3.3B valuation | Not disclosed                     |

**What it shows.** One fund made several secondary decisions in a year, including both partial and full sales, and sold into company financing rounds. The round figures are total transaction sizes, not Endeavor Catalyst’s proceeds. These are non-US companies; nothing implies US QSBS applies.

### Case C: Santa Barbara Venture Partners

The WSJ article could not be accessed (site blocked), and a copy hosted on the firm’s site could not be opened. From search excerpts only: SBVP launched in 2020 with LPs that are mostly small family offices and high-net-worth individuals, and sold shares of portfolio companies to return capital to LPs ([SBVP-hosted WSJ copy](https://santabarbaravp.com/wp-content/uploads/2024/04/Exits-Are-Few-These-Days.-So-One-Fledgling-VC-Firm-Created-Its-Own-WSJ-Portrait2-1.pdf), April 2024 per its file path). A separate article on the firm’s site says it sold stakes in two portfolio companies at high IRRs ([Ventura Capital article](https://santabarbaravp.com/wp-content/uploads/2024/04/Ventura_Capital_Article.pdf)). PitchBook lists an SBVP secondary exit from Spin.AI dated March 11, 2026 ([PitchBook profile](https://pitchbook.com/profiles/investor/465361-66)). **Unverified:** the Bark Technologies sale’s timing, percentage sold, buyer type and number of other events. This is proactive liquidity management for taxable LPs, not demonstrated tax-driven behaviour.

### Further evidence and counterexamples

| **Evidence**                                                                                                                                                                                                                             | **What it shows**                                                                                                    | **Quality**               |
|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------|---------------------------|
| Primary Venture Partners: \$95M secondary strip sale to StepStone, cited by [QSBS Expert](https://www.qsbsexpert.com/wp-content/uploads/2024/03/Sweetening-VC-Secondaries-with-QSBS-1.pdf) from Venture Capital Journal (Feb 1, 2024)    | A VC fund selling portfolio positions for LP liquidity; QSBS Expert argues QSBS should factor into secondary pricing | Medium (secondary report) |
| [Soma Capital](https://www.venturecapitaljournal.com/a-vc-firm-is-hiring-a-secondaries-expert-to-lead-liquidity-strategy/) seeking a “head of liquidity solutions” (VCJ)                                                                 | Venture firms creating dedicated liquidity roles, like AV’s VP Portfolio (Liquidity & Monitoring)                    | Medium                    |
| [Stradley Ronon](https://www.stradley.com/business-vantage-point-blog/qsbs-exits-key-planning-considerations-and-pitfalls-to-avoid): sellers short of five years sometimes agree with buyers to transfer after the holding period is met | Tax-driven timing exists in practice (legal commentary, not data)                                                    | Medium                    |
| [Sapphire Ventures](https://sapphireventures.com/?p=257415): if an offer three years after issuance is best for the company, investors should support it rather than hold out for QSBS; in-kind distribution after IPO can preserve QSBS | Counterexample: a VC prioritising the transaction over the tax benefit; also documents the in-kind tactic            | Medium (firm publication) |
| AV: does not make investment decisions based on QSBS eligibility ([AV QSBS page](https://www.av.vc/blog/qsbs-the-potential-tax-benefit-most-venture-investors-arent-aware-of))                                                           | Counterweight: stated policy limits tax-driven investing; says nothing explicit about sale timing                    | High                      |
| Companyon Ventures: LPs described as wealth managers, family offices and HNW individuals ([Gilion profile](https://vc-mapping.gilion.com/vc-firms/companyon-ventures))                                                                   | Another firm with a taxable LP base. No public Companyon statement on QSBS treatment for LPs was found               | Low                       |
| No documented case found of a VC fund publicly stating it delayed a sale for QSBS, or choosing between lots                                                                                                                              | The most specific product behaviour remains undocumented                                                             | —                         |

## 3A.3 Secondary market: what is and is not ExitClock’s market

ExitClock’s workflow is a **fund selling existing portfolio-company shares at its discretion**. Published market totals mostly measure other things.

| **Category**                                                                                   | **Recent figure**                                                                            | **Source**                                                                                                                                                                                                                                                                                        | **Relevance**                                                                  |
|------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------|
| All private-market secondaries (LP-led and GP-led, all asset classes)                          | \$240B in 2025; H1 2026 \$118B (+15% y/y)                                                    | [Jefferies via The Logic](https://thelogic.co/?p=2125035); [Ropes & Gray citing Jefferies](https://www.ropesgray.com/-/media/files/alerts/2026/09/202609_secondaries_update/20260908_secondaries_update.pdf)                                                                                      | Not addressable: mostly fund interests and buyout                              |
| Venture/growth share of that market                                                            | 12%                                                                                          | [Hamilton Lane](https://www.hamiltonlane.com/en-us/insight/why-ai-is-creating-new-opportunities-in-venture-secondaries)                                                                                                                                                                           | Context only                                                                   |
| US VC direct secondaries (existing startup shares; employees, founders and investors combined) | 2025: \$91.7B midpoint (range \$62.5–120.9B); TTM to Q2 2026: \$107.1B (range \$90.3–123.9B) | [PitchBook 2025 Annual](https://pitchbook.brightspotcdn.com/eb/ed/c06945c346bd85e73347c7817366/2025-annual-us-vc-secondary-market-watch.pdf); [PitchBook Q2 2026](https://pitchbook.brightspotcdn.com/a0/0f/51360d314d5892e70dca12e25c58/q2-2026-us-vc-secondary-market-watch.pdf) (Jul 28, 2026) | Contains ExitClock’s workflow, but VC-fund sales are not broken out            |
| US GP-led venture secondaries (continuation vehicles)                                          | \$14.6B                                                                                      | PitchBook (same)                                                                                                                                                                                                                                                                                  | Adjacent; not the v0 workflow                                                  |
| Company-sponsored tender offers                                                                | NPM executed ~\$15B in 2025 vs ~\$3B in 2023; Carta: 71 tenders, \$3.0B in H1 2026           | [NPM](https://www.nasdaqprivatemarket.com/news/press-releases/nasdaq-private-market-announces-first-ever-employee-tender/); [Carta](https://carta.com/data/newsletter-tender-offer-volume-is-skyrocketing/)                                                                                       | Partly relevant: funds can sell into tenders, but timing is set by the company |
| Venture secondary pricing                                                                      | Average venture secondary priced at 78% of NAV                                               | [NPM Secondary Scene](https://www.nasdaqprivatemarket.com/secondary-scene-npm-annual-private-market-report/)                                                                                                                                                                                      | Supports H7: liquidity has a price                                             |

PitchBook notes that share transfers require company approval ([PitchBook analyst note, Mar 24, 2026](https://pitchbook.brightspotcdn.com/85/d6/27d04b224e81882fe4d8dd67ddc8/q1-2026-pitchbook-analyst-note-when-access-to-vc-becomes-a-liability.pdf)), which limits timing discretion. NVCA and Forge reports were not reviewed for this update. **No source reviewed measures VC-fund discretionary sales alone, so ExitClock’s addressable volume is unknown.**

## 3A.4 What AV discloses about its liquidity process

| **Item**                               | **Public status**                                                                                       |
|----------------------------------------|---------------------------------------------------------------------------------------------------------|
| Annual secondary transaction count     | Not disclosed (unknown)                                                                                 |
| Number of discretionary exit decisions | Not disclosed (unknown)                                                                                 |
| Partial-sale policy                    | Not found; exit governance and sponsoring-team memos are documented                                     |
| Expected exit timing                   | Not found                                                                                               |
| Tax-aware procedures                   | Partly: QSBS information collected at investment; QSBS named as a distribution exception; K-1 reporting |
| Exit decision-support software         | Not disclosed; postings name HubSpot, NetSuite, Vertica and custom software generally                   |
| Fund-administrator responsibilities    | Not disclosed (unknown)                                                                                 |
| Taxable vs tax-exempt LP mix           | Not disclosed; 10,500+ investors reported, split unknown                                                |
| Documented secondary exit              | Yes: BlockFi (Fund One), per the July 23, 2024 webinar                                                  |
| Liquidity leadership                   | Yes: VP, Portfolio (Liquidity & Monitoring) posting                                                     |

ExitClock is therefore positioned as an independently developed research experiment that could complement AV’s existing exit governance. Nothing in the public record suggests AV has overlooked tax considerations.

## 3A.5 Hypothesis validation matrix

Status classes: **Confirmed** (direct evidence for the specific claim), **Empirically supported** (outside data supports a closely related claim), **Analytically demonstrated** (follows from the statute and arithmetic; says nothing about behaviour), **Partially supported** (some evidence, important gaps), **Unvalidated** (no evidence either way), **Contradicted** (evidence points the other way). By rule, no demand hypothesis can be classed Confirmed before customer discovery.

<table>
<colgroup>
<col style="width: 5%" />
<col style="width: 21%" />
<col style="width: 42%" />
<col style="width: 14%" />
<col style="width: 17%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>#</strong></th>
<th><strong>Hypothesis</strong></th>
<th><strong>Evidence for / against</strong></th>
<th><strong>Status (quality)</strong></th>
<th><strong>Next step</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>H1</td>
<td>QSBS holding-period milestones influence when VCs exit</td>
<td><p>For: NBER w35418: five-year exit spike appears only after 2009–10 reform, only in eligible sectors; ~2% more exits at five years per point of subsidy; no effect for angels/corporates</p>
<p>Against: Pre-2025 regime and 2007–10 cohorts only; working paper; units inconsistent in text</p></td>
<td>Empirically supported (Medium–High)</td>
<td>Ask AV (Q4): has a QSBS date ever changed when you sold?</td>
</tr>
<tr class="even">
<td>H2</td>
<td>VC funds make discretionary secondary sales of portfolio shares often enough to matter</td>
<td><p>For: Endeavor Catalyst: 7 secondary sales in 2025; AV BlockFi secondary exit; Primary $95M strip sale; SBVP sales for LP liquidity; new liquidity roles (AV, Soma)</p>
<p>Against: No count for AV; market totals mix employees, founders and funds; many sales are into company-run rounds or tenders</p></td>
<td>Partially supported (Medium)</td>
<td>Ask AV (Q3) for 12-month decision count</td>
</tr>
<tr class="odd">
<td>H3</td>
<td>A single discretionary secondary decision can materially affect fund results</td>
<td><p>For: AV BlockFi: smallest Fund One investment, &gt;96x realised, returned nearly all invested capital</p>
<p>Against: One case; selection of a success; terms unknown</p></td>
<td>Partially supported (High (for the fact))</td>
<td>Ask for distribution of secondary sale sizes</td>
</tr>
<tr class="even">
<td>H4</td>
<td>Bids arrive for positions within about 12 months of a QSBS milestone</td>
<td><p>For: None found</p>
<p>Against: Bids often come via company rounds whose timing the fund does not control</p></td>
<td>Unvalidated (—)</td>
<td>Review past AV secondary decisions vs estimated acquisition dates (proof-of-value)</td>
</tr>
<tr class="odd">
<td>H5</td>
<td>The value of waiting is computable and often smaller than the nominal tax saving once liquidity risk is priced</td>
<td><p>For: Engine and Python oracle: e.g. 13.2% price protection with a certain buyer, −11.4% with p = 60%, R = 50%</p>
<p>Against: Inputs p, R, r are subjective</p></td>
<td>Analytically demonstrated (High (arithmetic))</td>
<td>Show the p-sensitivity table to practitioners</td>
</tr>
<tr class="even">
<td>H6</td>
<td>The 2025 tiers sharply reduce the value of waiting for newer stock</td>
<td><p>For: Engine: 75%→100% tier break-even rise ~0.4%</p>
<p>Against: Depends on cap, state tax and treatment certainty</p></td>
<td>Analytically demonstrated (High (arithmetic); rules unreviewed)</td>
<td>Professional review of G-cases</td>
</tr>
<tr class="odd">
<td>H7</td>
<td>Venture liquidity is uncertain and priced, so “wait” carries real risk</td>
<td><p>For: NPM: venture secondaries ~78% of NAV; PitchBook: transfers need company approval; tender timing set by companies</p>
<p>Against: Discounts vary widely by company quality</p></td>
<td>Empirically supported (Medium–High)</td>
<td>None needed for MVP</td>
</tr>
<tr class="even">
<td>H8</td>
<td>No fixed lot-selling order is optimal</td>
<td><p>For: Synthetic case with flip at $1.31M future value</p>
<p>Against: Fund documents or allocation policy may fix the order</p></td>
<td>Analytically demonstrated (High (arithmetic))</td>
<td>Ask AV (Q6, Q11)</td>
</tr>
<tr class="odd">
<td>H9</td>
<td>QSBS timing matters more to funds with taxable LPs (AV’s base)</td>
<td><p>For: LP-level exclusion is real arithmetic; AV LP base is individual investors</p>
<p>Against: NBER: mechanism is GP carry, independent of LP tax status; stronger effects with tax-exempt endowment LPs</p></td>
<td>Contradicted (as the primary driver) (Medium)</td>
<td>Reframe: value accrues to GP carry and taxable LPs; ask who weighs it</td>
</tr>
<tr class="even">
<td>H10</td>
<td>No published fund-side tool computes cost of waiting across lots and alternatives</td>
<td><p>For: Desk review of Carta, Quiver, CapGains, Elm Wealth, fund admins</p>
<p>Against: Absence of public evidence is weak; admins and tax advisers may do it privately</p></td>
<td>Partially supported (Low–Medium)</td>
<td>Ask AV (Q7) and one fund administrator</td>
</tr>
<tr class="odd">
<td>H11</td>
<td>Liquidity teams would use and pay for this analysis</td>
<td><p>For: Dedicated liquidity hires suggest attention to exits</p>
<p>Against: Sapphire publicly counsels against holding out for QSBS; AV says it does not invest based on QSBS</p></td>
<td>Unvalidated (—)</td>
<td>Discovery interviews; proof-of-value commitment (Q10)</td>
</tr>
</tbody>
</table>

**Adversarial reading.** The three analytically demonstrated hypotheses show the calculation is sound, not that anyone needs it. The only behavioural evidence (H1) is from an older regime and a different decision (when to exit at all, not which secondary to accept). H9, the basis for picking AV, is contradicted as a driver. The case for building therefore rests on H2, H4 and H11, of which H4 and H11 are unvalidated.

# 4. Competitive intelligence matrix

Capabilities below are from each provider's own documentation. Marketing claims are treated as claims about scope, not proof of implementation quality. "Not documented" means the reviewed materials do not mention it, not that the product lacks it.

### Tax and QSBS specialists

| **Capability**                 | **Carta**                   | **CapGains / QSBS Expert** | **Quiver**                  | **Signed**                  | **Elm Wealth**        |
|--------------------------------|-----------------------------|----------------------------|-----------------------------|-----------------------------|-----------------------|
| QSBS eligibility tracking      | Yes (issuer attestation)    | Yes (issuer vetting)       | Yes                         | Partial (calculator inputs) | —                     |
| Holding-period monitoring      | Yes (5-yr tag)              | Yes                        | Yes (era-aware)             | Yes ("QSBS Clock")          | Input                 |
| Lot-level calculation          | Partial (per security)      | —                          | Partial (per LP, per class) | —                           | —                     |
| Secondary transaction analysis | Partial (liquidity product) | —                          | —                           | —                           | —                     |
| Time value of money            | —                           | —                          | —                           | —                           | Yes                   |
| Liquidity probability          | —                           | —                          | —                           | —                           | —                     |
| Valuation sensitivity          | Partial (409A)              | —                          | —                           | —                           | Yes (volatility)      |
| After-tax scenario analysis    | Partial (calculator)        | —                          | —                           | Partial (calculator)        | Yes (individual)      |
| Exit decision support          | —                           | —                          | —                           | —                           | Yes (individual)      |
| Primary user                   | Issuers, funds              | Issuers, funds             | Emerging managers           | Angel investors             | Founders, individuals |

### Portfolio, fund and market platforms

| **Capability**                 | **Standard Metrics** | **Allvue**                | **Chronograph**                 | **Secondary platforms (Caplight, NPM)** | **Fund admins / tax firms** |
|--------------------------------|----------------------|---------------------------|---------------------------------|-----------------------------------------|-----------------------------|
| QSBS eligibility tracking      | —                    | —                         | —                               | —                                       | Yes (service)               |
| Holding-period monitoring      | —                    | —                         | —                               | —                                       | Yes (service)               |
| Lot-level calculation          | —                    | Partial (fund accounting) | —                               | —                                       | Yes (service)               |
| Secondary transaction analysis | —                    | —                         | —                               | Yes (pricing, orders)                   | Partial                     |
| Time value of money            | —                    | —                         | Partial (cash-flow forecasting) | —                                       | Partial                     |
| Liquidity probability          | —                    | —                         | —                               | Partial (order data)                    | —                           |
| Valuation sensitivity          | Partial              | Partial                   | Yes (scenario analysis)         | Yes (price data)                        | Partial                     |
| After-tax scenario analysis    | —                    | —                         | —                               | —                                       | Yes (bespoke)               |
| Exit decision support          | —                    | —                         | Partial                         | —                                       | Yes (bespoke)               |
| Primary user                   | VC/PE GPs            | Fund managers             | GPs and LPs                     | Buyers, sellers                         | Funds, LPs                  |

*Sources: [Carta fund admin QSBS](https://carta.com/product-updates/qsbs-for-investors/); [Carta QSBS attestation](https://carta.com/equity-management/qsbs/); [Carta QSBS calculator](https://carta.com/learn/resources/qsbs-calculator/); [CapGains](https://capgains.com/); [QSBS Expert](https://www.qsbsexpert.com/?p=10832); [Quiver](https://quiveros.com/); [Signed blog](https://signed.com/blog); [Elm Wealth](https://elmwealth.com/qsbs/); [Standard Metrics AI Analyst](https://standardmetrics.io/standard-metrics-launches-ai-analyst/); [Allvue VC](https://www.allvuesystems.com/industries/venture-capital/); [Chronograph GP listing](https://platform.softwareone.com/product/chronograph-for-general-partners/PCP-1491-4669); [Caplight](https://www.caplight.com/products/secondaries); [Nasdaq Private Market](https://www.nasdaqprivatemarket.com/data-intelligence/). Tax-firm capability (e.g. [EisnerAmper](https://www.eisneramper.com/insights/tax/state-tax-treatment-of-qsbs-0926/)) is general knowledge of the service market, not a product review.*

## 4.1 What the matrix shows

- **Commoditised:** QSBS issuer qualification, holding clocks, and single-holder QSBS calculators. Carta, CapGains and Quiver each cover parts; ExitClock should not compete here and should, in v1, ingest their attestations as evidence.

- **Exists for individuals, not funds:** sell-now-versus-wait analysis with time value and risk (Elm Wealth; wealth advisers).

- **Exists as bespoke service:** tax firms model specific exits for clients. ExitClock's competitor is often a spreadsheet plus a CPA engagement, not software.

- **Not found in reviewed documentation:** a fund-side tool that combines a secondary bid, per-lot tax treatment, liquidity probability, residual value and discounting, and exports the result to an exit memo. This is the narrow differentiation. It is small, and it is replicable by Carta or Quiver if demand appears.

**Threat ranking.** Carta (owns issuer attestation and fund administration) \> Quiver (already per-LP QSBS for small managers) \> fund administrators and tax firms (own the relationship) \> CapGains (could add scenario tools) \> secondary platforms (own the bid).

# 5. Statutory rules specification

> **Status: unreviewed.** This specification is built from the statute and law-firm commentary. It has not been reviewed by an independent qualified tax professional. Until it is, the prototype shows evidence and issues only, and no company-specific conclusion stronger than "documented disqualifying condition, pending review".

## 5.1 Sources

- Statute: [26 U.S.C. § 1202](https://www.law.cornell.edu/uscode/text/26/1202) as amended by Pub. L. 119-21 (enacted July 4, 2025), via Cornell LII.

- Commentary: [Orrick](https://www.orrick.com/en/Insights/2025/07/New-Law-Significantly-Expands-QSBS-Benefits); [Gibson Dunn](https://www.gibsondunn.com/wp-content/uploads/2025/07/focus-on-qsbs-provisions-in-the-one-big-beautiful-bill-act.pdf); [Greenberg Traurig](https://gtlaw.com/en/insights/2025/7/qualified-small-business-stock-qsbs-regime-expanded-under-one-big-beautiful-bill-act); [Plante Moran](https://plantemoran.com/explore-our-thinking/insight/2025/07/expanding-the-gain-exclusion-benefit-for-qsbs); [Reed Smith](https://www.reedsmith.com/articles/one-big-beautiful-bill-act/); [EY](https://taxnews.ey.com/news/2025-1407-final-tax-reconciliation-bill-expands-small-business-stock-exclusion-under-irc-section-1202); [Frost Brown Todd on SAFEs and convertible debt](https://frostbrowntodd.com/can-convertible-debt-or-safes-qualify-as-qsbs-for-section-1202-gain-exclusion); [The Tax Adviser](https://www.thetaxadviser.com/issues/2024/apr/qualified-small-business-stock-gray-areas-in-estate-planning/); [Cooley cheat sheet](https://www.cooley.com/-/media/cooley/pdf/qualified-small-business-stock-cheat-sheet.pdf).

- IRS guidance is limited: regulations cover redemptions (Reg. § 1.1202-2) and little else; most qualified-trade questions rest on private letter rulings, which bind only the requester. The engine treats field classification as an issue for counsel, never as a computed result.

## 5.2 Corrections to the v0 rules

| **\#** | **v0 rule**                                     | **Correct treatment**                                                                                                                                                                                                                                                                                                                                                                                                                                     | **Basis**                                    |
|--------|-------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------|
| A      | Round size ≥ limit → ineligible                 | The statute requires aggregate gross assets that "did not exceed" (before) and "do not exceed" (immediately after) the limit. Assets equal to the limit pass. An announced round size is not gross assets: it may include secondary sales, multiple closings or tranches, and excludes cash already held or spent. Aggregate gross assets means cash plus the aggregate adjusted bases of other property, with contributed property at fair market value. | § 1202(d)(1)(A)-(B), (d)(2)                  |
| B      | Crossed \$50M once → all later stock ineligible | For stock *issued* after July 4, 2025 the test is \$75M (indexed for stock issued in calendar years after 2026). The gross-assets test is keyed to the issuance date, not the acquisition date. Commentators read this as letting companies that exceeded \$50M, but never \$75M, issue new QSBS. Stock issued on or before July 4, 2025 keeps the \$50M test.                                                                                            | Orrick; Gibson Dunn; § 1202(d)(1) as amended |
| C      | Announcement date = issue date                  | The holding period runs from the acquisition of *stock*. Announcement, closing, issuance and acquisition can differ. Convertible notes: generally from conversion. SAFEs: unsettled; from purchase only if the SAFE is stock for tax purposes. Options and warrants: from exercise. Stock-for-stock conversions tack (§ 1202(f)).                                                                                                                         | The Tax Adviser; Frost Brown Todd; § 1202(f) |
| D      | All boundaries = anniversary + 1 day            | Pre-regime stock must be held "more than 5 years". Post-regime tiers require holding "at least" 3, 4 or 5 years. The engine shows the statutory boundary separately from any conservative operational buffer.                                                                                                                                                                                                                                             | § 1202(a)                                    |
| E      | Five tests only                                 | Adds original issuance, redemptions, active business, pass-through partner rules, per-issuer caps, rates, NIIT and AMT, each with its own evidence status.                                                                                                                                                                                                                                                                                                | § 1202(b), (c), (e), (g), (h)                |
| F      | No failed test → "likely eligible"              | Lack of evidence is never a pass. There is no "eligible" output in v0.                                                                                                                                                                                                                                                                                                                                                                                    | Design principle                             |

## 5.3 Conditions and evidence statuses

Each condition below is evaluated separately and carries exactly one status:

| **Status**              | **Meaning**                                                                 | **Display rule**                                       |
|-------------------------|-----------------------------------------------------------------------------|--------------------------------------------------------|
| Documented indicator    | A cited fact supports the condition being met                               | May be shown with its source                           |
| Documented disqualifier | A cited fact, combined with the statute, indicates the condition is not met | Shown as "disqualifying condition (pending review)"    |
| Potential concern       | A cited fact raises a question the rule cannot resolve                      | Shown with the question for counsel                    |
| Insufficient evidence   | No cited fact either way                                                    | Default for every condition                            |
| Expert-verified         | A named qualified professional has reviewed this condition for this lot     | Only status that can unlock a summary conclusion (v1+) |

| **ID** | **Condition**                                                                                                                                                                                                                                                                           | **Statute**                   | **What public data can and cannot show**                                                                                                                                                                                                                                                                                |
|--------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| C1     | Domestic C-corporation at issuance and during substantially all of the holding period                                                                                                                                                                                                   | § 1202(c)(1), (c)(2), (d)(1)  | State of incorporation may be public; tax classification is not. Foreign HQ is a concern, not a disqualifier.                                                                                                                                                                                                           |
| C2     | Original issuance to the taxpayer (here, the fund) for money, property or services, directly or via underwriter; secondary purchases do not qualify except transfers under (f) and (h)                                                                                                  | § 1202(c)(1)(B)               | Press may say "primary round"; whether AV bought primary shares is generally not public.                                                                                                                                                                                                                                |
| C3     | Gross assets did not exceed the limit at all times before issuance                                                                                                                                                                                                                      | § 1202(d)(1)(A)               | Cumulative raises are a weak proxy only (cash is spent; basis ≠ value).                                                                                                                                                                                                                                                 |
| C4     | Gross assets do not exceed the limit immediately after issuance, counting amounts received                                                                                                                                                                                              | § 1202(d)(1)(B)               | If primary proceeds of a single closing alone exceed the limit, that is a documented disqualifier for that closing. Announced totals are indicators only.                                                                                                                                                               |
| C5     | Active business: at least 80% of assets by value used in qualified trades for substantially all of the holding period                                                                                                                                                                   | § 1202(c)(2), (e)(1)          | Not observable publicly. Always insufficient evidence in v0.                                                                                                                                                                                                                                                            |
| C6     | Qualified trade or business: not in excluded fields (health, law, engineering, architecture, accounting, actuarial, performing arts, consulting, athletics, financial services, brokerage, banking, insurance, financing, leasing, investing, farming, extraction, hotels, restaurants) | § 1202(e)(3)                  | Company descriptions can raise a concern. Never a computed disqualifier.                                                                                                                                                                                                                                                |
| C7     | No disqualifying redemptions: from the taxpayer or related persons in the 4-year window starting 2 years before issuance; or more than 5% of aggregate stock value in the 2-year window starting 1 year before issuance (de minimis rules in regulations)                               | § 1202(c)(3); Reg. § 1.1202-2 | Not observable publicly. Always insufficient evidence in v0.                                                                                                                                                                                                                                                            |
| C8     | Pass-through: the fund held the stock for the required period; the partner held the fund interest when the fund acquired the stock and at all times after; exclusion limited to the partner's interest at acquisition                                                                   | § 1202(g)(2)-(3)              | Requires LP admission dates. Out of v0 scope; shown as a requirement.                                                                                                                                                                                                                                                   |
| C9     | Holding period met at the sale date                                                                                                                                                                                                                                                     | § 1202(a); § 1223             | Computed from an acquisition date that is itself evidence-rated (section 5.4).                                                                                                                                                                                                                                          |
| C10    | Per-issuer cap: greater of the dollar limit (\$10M pre; \$15M post, indexed after 2026) or 10× aggregate adjusted basis of the issuer's stock sold that year, per taxpayer, reduced by prior exclusions                                                                                 | § 1202(b)                     | A per-LP limit. v1.2 verified: prior-year eligible gain from the same issuer reduces the dollar limit; for the \$15M limit, prior gain on that issuer's stock of any acquisition date counts (§ 1202(b)(4)(B)); limit is zero after it has been exceeded. Helper computes K from prior gain and basis sold; unreviewed. |

## 5.4 Dates and the holding period

| **Date**          | **Definition**                                                                                                                 | **Source in v0** | **Used for**                                        |
|-------------------|--------------------------------------------------------------------------------------------------------------------------------|------------------|-----------------------------------------------------|
| Announcement date | Public press date of a financing                                                                                               | Press release    | Indicator only; never a clock input without a label |
| Closing date      | Date a closing of the round completes; a round may have several                                                                | Rarely public    | Bounds the issuance date                            |
| Issuance date     | Date the corporation issues the stock                                                                                          | Not public       | Gross-assets test timing                            |
| Acquisition date  | Date the fund acquires the stock (normally the issuance date for primary purchases)                                            | Not public       | Holding-period start                                |
| LP admission date | Date the LP became a partner of the fund                                                                                       | Not public       | § 1202(g) partner requirement                       |
| Tacked periods    | Conversion of QSBS into other stock (§ 1202(f)); gift, death, partnership distribution to partner (§ 1202(h)); § 1045 rollover | Not public       | Extend the holding period                           |

**Holding-period convention (to be confirmed by counsel).** Federal practice generally excludes the acquisition date and includes the disposition date when counting holding periods (§ 1223 practice; Rev. Rul. 66-7). The engine computes two dates per milestone and labels them differently:

- **Statutory boundary (needs review):** pre-regime, the first day on which the stock has been held more than five years; post-regime, the first day on which it has been held at least three, four or five years.

- **Operational buffer (convention, not law):** a user-set number of days after the statutory boundary (default 7) for scheduling sales, because acquisition dates in v0 are uncertain.

**Instrument rules.** Convertible notes: holding period generally starts on conversion to stock. SAFEs: if a SAFE is stock for federal tax purposes, the period may start at purchase; if not, at conversion. Commentators describe this as unresolved, so the engine shows both dates and marks the earlier one "contested". Options and warrants: from exercise. Preferred converted into common of the same corporation: tacks under § 1202(f).

## 5.5 Parameters (versioned config file)

Two different dates select the rules. The **issuance date** of the stock selects the gross-assets limit. The **acquisition date** (with any tacked holding period) selects the exclusion schedule and the per-issuer limit. For a primary purchase the two are normally the same day; they diverge for converted stock (§ 1202(f)) and transferred stock (§ 1202(h)). Commentary is not uniform: some sources describe all the amendments as applying to stock *issued* after July 4, 2025 ([Plante Moran](https://plantemoran.com/explore-our-thinking/insight/2025/07/expanding-the-gain-exclusion-benefit-for-qsbs); [BDO](https://www.bdo.com/insights/tax/tracking-federal-tax-legislative-proposals-2025)), others describe the tiers and the \$15M limit as applying to stock *acquired* after that date ([Foley](https://www.foley.com/insights/publications/2025/07/one-big-beautiful-bill-updates-to-qualified-small-business-stock-rules-under-sect/); [Mayer Brown](https://www.mayerbrown.com/en/insights/publications/2025/07/one-big-beautiful-bill-act-introduces-significant-domestic-and-international-tax-changes)). The config keys each rule to its own date field, and the engine flags any lot whose two dates fall on opposite sides of July 4, 2025 as "regime: needs review".

| **Rule**                                                         | **Keyed to**                               | **On or before Jul 4, 2025**                                                                                                                                                                                                                   | **After Jul 4, 2025**                                                                       |
|------------------------------------------------------------------|--------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------|
| Gross-assets limit (C3, C4)                                      | Issuance date                              | \$50,000,000 (pass if not exceeded)                                                                                                                                                                                                            | \$75,000,000 (pass if not exceeded); indexed for stock issued in calendar years after 2026  |
| Exclusion schedule (C9)                                          | Acquisition date, including tacked periods | 100% if held more than 5 years (stock acquired after Sept 27, 2010); 0% otherwise                                                                                                                                                              | 50% at ≥ 3 years; 75% at ≥ 4 years; 100% at ≥ 5 years                                       |
| Eligible-gain limit K (C10)                                      | Acquisition date                           | Greater of \$10M (less prior exclusions) or 10× basis of stock disposed in the year                                                                                                                                                            | Greater of \$15M (less prior exclusions; indexed for taxable years after 2026) or 10× basis |
| Rate on gain not covered by § 1202                               | Sale date                                  | 20% + 3.8% NIIT                                                                                                                                                                                                                                | 20% + 3.8% NIIT                                                                             |
| Rate on non-excluded part of eligible gain ("section 1202 gain") | Sale date                                  | n/a for 100% stock                                                                                                                                                                                                                             | Up to 28% (§ 1(h)(4), (h)(7)) + 3.8% NIIT                                                   |
| AMT preference                                                   | Acquisition date                           | None for 100% stock; 7% preference for pre-2010 partial exclusions                                                                                                                                                                             | None on 50% / 75% exclusions (Plante Moran)                                                 |
| State                                                            | Sale date; state of residence              | Out of MVP; rate input. Non-conforming include CA, PA, MS, AL; IL, OR, ME and VT decoupled in 2026; NJ conforms from 2026                                                                                                                      | Same                                                                                        |
| § 1045 rollover                                                  | —                                          | Out of MVP; shown as an option (held \> 6 months; reinvest within 60 days)                                                                                                                                                                     | Same                                                                                        |
| Conversion of pre-amendment QSBS                                 | Original acquisition                       | Converted stock keeps the old regime; commentators say pre-amendment QSBS cannot be converted into post-amendment QSBS ([FBT Gibbons](https://fbtgibbons.com/one-big-beautiful-bill-act-doubles-down-on-qsbs-benefits-for-startup-investors/)) | —                                                                                           |

*Rates are maximum federal rates and are assumptions per LP; individual LPs may be in lower brackets or not subject to NIIT.*

## 5.6 Determinism and the role of models

- All calculations are deterministic functions of (validated evidence, config version, scenario inputs). Same inputs, same outputs, replayable from the audit log.

- Models may extract candidate facts with quoted source spans and flag possible C6 concerns. They may not set any status above "potential concern", compute dates, or write conclusions.

- Every rule change requires a config version bump, a changelog entry and a passing golden-test run; v1 also requires reviewer sign-off.

# 6. Economic decision engine: Cost of Waiting

> **Everything in this section's examples is synthetic.** The inputs are illustrative and describe no real company, fund or offer. Deterministic calculations (tax arithmetic, discounting, break-even algebra) are separated from uncertain assumptions (future price, probability of a bid, discount rate, residual value).

## 6.1 Alternatives compared

1.  **Sell now** at the current offer.

2.  **Delayed sale** at a future date (e.g. after a QSBS milestone), at an uncertain price, if a buyer exists.

3.  **Partial sale** now, remainder later.

4.  **Sell an alternative lot** of the same company within the same fund.

5.  **Retain** with no planned sale; value held as residual.

## 6.2 Notation

| **Symbol**         | **Meaning**                                                                          | **Type**                                                    |
|--------------------|--------------------------------------------------------------------------------------|-------------------------------------------------------------|
| P₀                 | Current offer for the lot (gross)                                                    | Input (fact if a real bid; synthetic in v0)                 |
| B                  | Adjusted cost basis of the lot                                                       | Fact (v1) / synthetic (v0)                                  |
| c, F               | Proportional transaction cost; fixed cost                                            | Assumption                                                  |
| e₀, e_T            | Exclusion fraction now and at date T (0, 0.5, 0.75 or 1), from the rules engine      | Deterministic given evidence; uncertain if evidence is weak |
| ρ_lt, ρ_28, ρ_n, s | Long-term rate (20%); section 1202 gain rate (28%); NIIT (3.8%); state rate          | Parameter / assumption (maximum rates)                      |
| K                  | Remaining eligible-gain limit under § 1202(b) for this LP and issuer in the tax year | Unknown in v0; optional; binding-cap results unreviewed     |
| E, κ, ω            | Fund expenses or reserves withheld; deal carry rate on gain; LP's share of the lot   | Assumption (v0 default E = 0, κ = 0, ω = 100%)              |
| T                  | Years until the delayed sale                                                         | Input                                                       |
| r                  | Annual discount rate (fund's opportunity cost or hurdle)                             | Assumption                                                  |
| p                  | Probability a comparable buyer exists at T                                           | Assumption                                                  |
| P_T                | Price at T; entered as scenarios or a distribution                                   | Assumption                                                  |
| R                  | After-tax value at T of the retained position if no buyer appears                    | Assumption; never zero by default                           |

## 6.3 Formulas

**Three values are kept apart.** Fund-level transaction proceeds and distributable fund cash are pre-tax amounts the fund actually handles. LP-level after-tax value is a *hypothetical* figure for an assumed individual LP. Tax is computed on the gain allocated to the LP (which is taxable whether or not cash is distributed), never deducted from fund cash.

> Fund transaction proceeds N(P) = P·(1 − c) − F
>
> Fund gain G_f = max(0, N − B)
>
> Distributable fund cash D(P) = N − E − κ·G_f
>
> LP cash C_LP = ω·D
>
> LP allocated gain G = ω·(1 − κ)·G_f
>
> Eligible gain (§ 1202(b)) G_e = min(G, K) if e \> 0; 0 if e = 0
>
> Excluded gain (§ 1202(a)) X = e·G_e (percentage applied AFTER the limit)
>
> Section 1202 gain (§1(h)(7)) G_28 = (1 − e)·G_e if 0 \< e \< 1; else 0
>
> Gain outside § 1202 G_lt = G − X − G_28 (includes any gain above K)
>
> Federal tax Tax = ρ_lt·G_lt + ρ_28·G_28 + ρ_n·(G − X)
>
> State tax S = s·G (non-conforming) or s·(G − X) (conforming)
>
> LP after-tax value A(P,e) = C_LP − Tax − S
>
> Sell now V₀ = A(P₀, e₀)
>
> Wait V_W = \[ p·Σ_i q_i·A(P_T,i, e_T) + (1 − p)·R \] / (1 + r)^T
>
> (P_T,i and q_i are conditional on a buyer existing; Σ q_i = 1)
>
> Cost of waiting CoW = V₀ − V_W (\> 0: waiting gives up value)
>
> Break-even price P∗ solves p·A(P∗, e_T) + (1 − p)·R = V₀·(1 + r)^T
>
> closed form only if e_T = 1, K not binding, F = E = κ = s = 0, ω = 1:
>
> P∗ = \[ V₀·(1 + r)^T − (1 − p)·R \] / \[ p·(1 − c) \]
>
> otherwise bisection on P ≥ 0 (A is strictly increasing in P)
>
> Max tolerable decline d∗ = 1 − P∗/P₀ (negative: the price must rise)

**Verification.** § 1202(b) limits the *eligible gain* taken into account for an issuer; the § 1202(a) percentage then applies to that limited amount, so X = e × min(G, K). The non-excluded part of eligible gain is "section 1202 gain" taxed at up to 28% ([26 U.S.C. § 1(h)(4), (h)(7)](https://www.law.cornell.edu/uscode/text/26/1)); gain above the limit is ordinary long-term gain. v1.0 wrote X = min(e·G, K), which understates tax whenever the limit binds under a partial exclusion. With K = ∞ the two agree, so every worked example in 6.4–6.5 is unchanged.

**Uncertain treatment (v1.2).** Whether a lot qualifies may be unknown today and at T. The user may enter treatment branches, e.g. e = 1 with probability 0.5 and e = 0 with probability 0.5, separately for today (e₀) and for T (e_T). V0 and the future value A(P) become probability-weighted sums over branches; branch probabilities must sum to 1 and are always shown as user assumptions. Unknown eligibility (G27) still shows labelled endpoints rather than a single number.

**Binding limits are deferred.** K is a per-LP, per-issuer, per-year amount that depends on prior exclusions and on 10× the basis of stock disposed that year. v0 accepts K only in the hypothetical LP view, marks any result where G \> K as "cap binding: unreviewed", and keeps such results out of headline break-even figures until a tax professional has reviewed the calculation.

### Partial sales

The linear form V(f) = f·V₀ + (1 − f)·V_W holds only when every cost is proportional (F = 0), the limit K does not bind in either leg, and the rates are flat. v0 does not rely on it: each fraction f ∈ {0, 25%, 50%, 75%, 100%} (plus any user value) is evaluated independently, with basis, proceeds, fixed costs and the eligible-gain limit computed per leg. A minimum-cash need L marks fractions whose cash now is below L as infeasible. The linear form is kept only as a regression check for the proportional case.

### Edge cases: required outputs

| **Condition**                                                                                           | **Required output**                                                                                                                                                          |
|---------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| p = 0                                                                                                   | V_W = R / (1 + r)^T. Break-even "not applicable: no buyer assumed". Show V₀ against discounted R.                                                                            |
| (1 − p)·R ≥ V₀·(1 + r)^T                                                                                | "Waiting is at least as good at any non-negative future price (driven by R)". P∗ shown as \$0, d∗ as 100%. No negative prices are reported.                                  |
| Break-even beyond search range (e.g. p tiny, R small)                                                   | "Break-even exists but exceeds the configured maximum price" (a solution always exists for p \> 0, because after-tax value rises without limit in price). Never extrapolate. |
| P∗ below basis (loss region)                                                                            | Report P∗ with flag "value of capital loss not modelled".                                                                                                                    |
| Eligibility unknown (any condition at insufficient evidence)                                            | Run and show both e_T = 0 and the statutory e_T side by side, labelled. Never pick one.                                                                                      |
| Eligible-gain limit binds                                                                               | Compute; label "cap binding: unreviewed"; exclude from headline.                                                                                                             |
| Minimum cash L above full-sale distributable fund cash                                                  | "Infeasible: shortfall \$X". No partial-sale ranking.                                                                                                                        |
| T = 0                                                                                                   | Computed without discounting. Not assumed identical: future price, costs or QSBS treatment may differ from today.                                                            |
| G ≤ 0                                                                                                   | No tax; exclusion has no value; label "no gain".                                                                                                                             |
| Invalid inputs: p ∉ \[0, 1\], r ≤ −100%, R missing or negative, scenario probabilities not summing to 1 | Block the calculation and list the errors. R is never defaulted to zero.                                                                                                     |
| e_T \< e₀ (eligibility lost by T)                                                                       | Allowed; computed normally; flagged.                                                                                                                                         |
| Lots in different funds, or fund ownership unknown                                                      | Shown separately; never ranked (allocation decision, or ownership unproven).                                                                                                 |
| Liquidity need L                                                                                        | Tested against distributable fund cash (proceeds less expenses and carry), not LP cash or LP value.                                                                          |
| QSBS treatment uncertain                                                                                | User assigns probabilities to treatment branches for today and for T (e.g. 100% vs 0%); values are probability-weighted and flagged.                                         |

**Future prices are conditional.** Every P_T scenario describes the price *if a buyer is available* at T. The no-buyer state is represented only by R. Users enter the two separately.

## 6.4 Worked example (synthetic)

A fund receives a hypothetical \$1,000,000 secondary offer for a lot with a \$200,000 basis. The lot is pre-regime stock assumed eligible in every other respect, and reaches the five-year mark in six months. Federal only; no transaction costs; cap not binding. Values are for a hypothetical individual LP with 100% look-through (ω = 100%, no fund expenses or carry), so fund proceeds, distributable cash and LP cash coincide and only tax differs.

| **Quantity**                                              | **Calculation**                     | **Result**  |
|-----------------------------------------------------------|-------------------------------------|-------------|
| Gain now                                                  | 1,000,000 − 200,000                 | \$800,000   |
| Tax now (no exclusion yet)                                | 23.8% × 800,000                     | \$190,400   |
| LP after-tax value now, V₀                                | 1,000,000 − 190,400                 | \$809,600   |
| After-tax at T if sold at \$1,000,000 with full exclusion | No federal tax                      | \$1,000,000 |
| Present value of that at r = 15%, T = 0.5                 | 1,000,000 / 1.15^0.5                | \$932,505   |
| Required future after-tax value                           | 809,600 × 1.15^0.5                  | \$868,199   |
| Break-even price P∗ (p = 100%)                            | Equals required value (no tax at T) | \$868,199   |
| Maximum tolerable decline                                 | 1 − 868,199 / 1,000,000             | 13.2%       |

### Sensitivity to discount rate (p = 100%)

| **Discount rate r** | **Break-even price** | **Max tolerable decline** |
|---------------------|----------------------|---------------------------|
| 10%                 | \$849,116            | 15.1%                     |
| 15%                 | \$868,199            | 13.2%                     |
| 20%                 | \$886,872            | 11.3%                     |

### Sensitivity to liquidity probability and residual value (r = 15%)

R is the after-tax value at T of the position if no comparable buyer appears, expressed as a share of today's offer. It is an assumption, never zero by default.

| **Probability of a buyer at T (p)** | **R = 50% of offer: break-even price** | **Tolerance** | **R = 80% of offer: break-even price** | **Tolerance** |
|-------------------------------------|----------------------------------------|---------------|----------------------------------------|---------------|
| 100%                                | \$868,199                              | 13.2% decline | \$868,199                              | 13.2% decline |
| 80%                                 | \$960,249                              | 4.0% decline  | \$885,249                              | 11.5% decline |
| 60%                                 | \$1,113,665                            | needs +11.4%  | \$913,665                              | 8.6% decline  |
| 40%                                 | \$1,420,498                            | needs +42.0%  | \$970,498                              | 3.0% decline  |

**Reading the tables.** The tax benefit buys about 13% of downside protection when the future sale is certain. That protection disappears quickly once liquidity is uncertain and an unsold position is worth much less than today's bid. Waiting becomes economically disadvantageous whenever p·E\[A(P_T)\] + (1 − p)·R \< V₀·(1 + r)^T; in this example that happens at p = 60% and R = 50% unless the price is expected to rise more than 11.4%. With 3% transaction costs on both sales, the break-even price at p = 100% is \$869,778 (13.0% tolerance): costs that apply either way barely move the answer.

### Post-regime contrast (synthetic)

If the same lot were post-regime stock moving from the 75% tier to 100%, tax now would be 25% × 31.8% × 800,000 = \$63,600, so V₀ = \$936,400. The break-even price at r = 15%, p = 100% would be \$1,004,177, a required *increase* of 0.4%. The tiered regime sharply reduces the value of waiting near the four- and five-year marks. Under the old cliff it was large.

## 6.5 Alternative lots: why a fixed order is wrong (synthetic)

One fund holds two lots of the same company, each worth \$1,000,000 today. Lot E is past its five-year mark and assumed fully excludable; basis \$300,000. Lot N is not QSBS; basis \$400,000. The fund needs about \$1,000,000 now. Both lots will eventually be sold at the same future value V_H in three years; r = 15%; the per-issuer cap is assumed not binding.

| **Future value V_H** | **Sell N now, keep E (v0 rule)** | **Sell E now, keep N** | **Better choice**       |
|----------------------|----------------------------------|------------------------|-------------------------|
| \$1,000,000          | \$1,514,716                      | \$1,563,623            | Sell E now (+\$48,907)  |
| \$1,312,525          | Equal                            | Equal                  | Break-even              |
| \$3,000,000          | \$2,829,749                      | \$2,565,678            | Sell N now (+\$264,071) |

*Values are present values of today's proceeds plus the discounted after-tax value of the retained lot.* Selling the eligible lot first defers the ineligible lot's tax. Selling the ineligible lot first preserves the exclusion for future appreciation. Which wins depends on expected appreciation, the discount rate, whether the cap will bind, and the risk that the retained eligible lot later fails the active-business requirement. The engine therefore compares feasible alternatives under stated constraints:

- Same-fund lots only. Cross-fund comparisons are shown as separate, side-by-side cases with an allocation warning and never ranked.

- Inputs considered: basis, price, tax treatment, holding periods, future eligibility, cap (if supplied), fund ownership, LP tax mix (v1), transfer restrictions (ROFR, consent), allocation policy, fiduciary constraints, and liquidity requirements.

- Every comparison states which assumptions drive the result and the break-even value at which the ranking flips.

## 6.6 What the engine does not do

- Recommend a transaction or a price.

- Estimate a company's future value. P_T scenarios are user inputs.

- Treat a missing buyer as a total loss (R is required).

- Present synthetic inputs as portfolio facts. Every synthetic value carries a visible "synthetic" tag in the interface and in exports.

# 7. Architecture

<img src="media/5413be7f3a279bccf9b46c7a11603b2f98a217c8.png" title="Architecture" style="width:6.25in;height:5.375in" alt="Seven-layer ExitClock architecture" />

*Figure 1. Seven separated layers. Models sit only in layer 2; statuses come only from layer 4; numbers only from layer 5; layer 6 cannot render a claim that layers 3 to 5 do not support.*

| **Layer**                    | **Responsibility**                                         | **v0 implementation**                                                                                                                                       | **Key constraint**                              |
|------------------------------|------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------|
| 1\. Source ingestion         | Fetch and store sources                                    | Manual URL list; saved PDF snapshot; SHA-256 hash; retrieval date                                                                                           | No login-gated or paid-database content         |
| 2\. Evidence extraction      | Propose candidate facts with quoted spans                  | Deferred. v0 facts are entered by hand with source and quoted span. The adapter interface is specified (one function, provider registry) but not built.     | Output is a proposal, never a fact              |
| 3\. Evidence validation      | Human accepts, edits or rejects each candidate             | Author validates each hand-entered fact; validator and date recorded in the facts file                                                                      | Unvalidated candidates are invisible downstream |
| 4\. Statutory rules engine   | Per-condition evidence statuses; dates; exclusion fraction | Pure functions in the shared JavaScript core; versioned JSON config under git                                                                               | No "eligible" output; deterministic             |
| 5\. Economic scenario engine | Alternatives, break-even, sensitivities                    | Same shared JavaScript core used by the browser page and the offline memo builder; regression tests in Node; independent Python oracle checks golden values | Synthetic inputs tagged end to end              |
| 6\. Presentation             | Static page and exit-memo export                           | Single static HTML page loading the core and data files; memo rendered offline by the same core                                                             | Gated renderer (section 13.2)                   |
| 7\. Audit and provenance     | Log every fact, call, rule version, override               | Git history plus a build manifest (file hashes, rules and core versions)                                                                                    | Any output replayable                           |

**v0 builds a reduced form of this architecture.** Layers 2 and 3 are manual, storage is versioned JSON files, and there is no server. The seven-layer separation, the model-agnostic adapter and the guardrails are preserved for v1 and v2 so nothing in v0 has to be rewritten.

**One calculation implementation.** All financial arithmetic lives in one dependency-free JavaScript module (\`exitclock-core.js\`). The browser page and the offline memo builder load the same file, so on-screen and exported numbers cannot diverge. A separately written Python oracle recomputes the golden values in CI as an independent check.

**Model-agnostic adapter (v1).** The extraction layer exposes one interface and a provider registry. The rules and scenario engines import nothing from it. Switching providers changes one config line and triggers a re-validation of affected candidates. Prompts, model IDs and responses are logged.

# 8. Data model

In v0 these tables are versioned JSON files in the repository (no database). The same schema maps to Postgres in v1; the \`candidates\` table is unused until extraction is built. A *financing round* is a company event. A *lot* is a specific holding by a specific fund. The schema keeps them apart: AV's participation in a round does not tell us which fund holds which lot.

| **Table**              | **Key fields**                                                                                                                                                                                                                                   | **Notes**                                                            |
|------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------|
| sources                | source_id, url, title, publisher, published_date, retrieved_at, snapshot_path, sha256, source_type (statute, primary, secondary)                                                                                                                 | Immutable once saved                                                 |
| candidates             | candidate_id, source_id, field, value, quoted_span, model_provider, model_id, prompt_version, created_at                                                                                                                                         | Layer 2 output                                                       |
| evidence               | evidence_id, candidate_id, entity_type, entity_id, field, value, label (fact-primary, fact-secondary, inference, assumption), validated_by, validated_at, note                                                                                   | Only validated facts                                                 |
| companies              | company_id, name, hq_country, incorporation_state, description_evidence_id                                                                                                                                                                       | Every attribute points to evidence                                   |
| financings             | financing_id, company_id, name, announced_date, announced_total, primary_amount (nullable), secondary_amount (nullable), closings (list), lead, av_participation_evidence_id                                                                     | Announced total ≠ primary proceeds                                   |
| lots                   | lot_id, financing_id, fund (nullable), instrument (preferred, common, SAFE, note, warrant), acquisition_date (nullable), acquisition_date_basis (announced, closing, issuance, document), cost_basis (nullable), shares (nullable), is_synthetic | v0 lots are "disclosed participation" placeholders unless documented |
| condition_assessments  | lot_id, condition_id (C1–C10), status, evidence_ids, reason, open_question, rules_version, reviewer (nullable)                                                                                                                                   | One row per condition per lot                                        |
| milestones             | lot_id, kind (cliff, tier50, tier75, tier100), statutory_date, buffer_date, date_confidence, contested (bool)                                                                                                                                    | Two dates per milestone                                              |
| scenarios              | scenario_id, lot_ids, P0, c, F, r, T, p, price_scenarios, R, s, K, liquidity_need, max_price, e0_branches \[{e, prob}\], eT_branches \[{e, prob}\], is_synthetic, author, created_at                                                             | All assumptions in one row                                           |
| issuances (v1.2)       | issuance_id, lot_id, issuance_date (nullable), issuance_date_basis, gross_assets_evidence, conversion_or_exchange_of (nullable)                                                                                                                  | Gross-assets test keys to issuance date                              |
| holding (v1.2)         | lot_id, acquisition_date, tacked_from_lot_id (nullable), tacking_reason (conversion, gift, partnership distribution), holding_start_used                                                                                                         | Tacked periods explicit, never inferred                              |
| fund_terms (v1.2)      | fund, expenses_on_sale, carry_rate, carry_basis (deal or whole-fund), omega_lp_share, ownership_status (known, unknown)                                                                                                                          | Unknown ownership blocks lot ranking                                 |
| tax_assumptions (v1.2) | scenario_id, ltcg_rate, sec1202_rate, niit_rate, state_rate, state_conforms, prior_eligible_gain_same_issuer, basis_disposed_this_year, source                                                                                                   | Every rate user-visible; defaults labelled                           |
| scenario_results       | scenario_id, alternative, V0, V_W, CoW, P_star, d_star, drivers, rules_version, engine_version                                                                                                                                                   | Deterministic output                                                 |
| audit_log              | event_id, ts, actor, action, object, before, after, reason                                                                                                                                                                                       | Append-only                                                          |

# 9. Functional and non-functional requirements

## 9.1 Functional (P0 = v0 must-have)

| **ID** | **Requirement**                                                                                                                                                                                                                | **Pri**       | **Acceptance**                                      |
|--------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------|-----------------------------------------------------|
| FR-1   | Register a source with snapshot and hash; reject facts without a source                                                                                                                                                        | P0            | Fact import without source_id fails                 |
| FR-2   | Extract candidates through the model adapter with quoted spans                                                                                                                                                                 | Deferred (v1) | v0: facts entered by hand with quoted span          |
| FR-3   | Every fact carries validator and date; unvalidated facts never reach layers 4–6                                                                                                                                                | P0            | Test: fact without validator absent from page build |
| FR-4   | Model financings and lots separately; lots may have null fund, date and basis                                                                                                                                                  | P0            | Schema tests                                        |
| FR-5   | Evaluate C1–C10 per lot with one status each; default insufficient evidence                                                                                                                                                    | P0            | Golden cases G1–G12                                 |
| FR-6   | Select the gross-assets limit by issuance date and the exclusion schedule and eligible-gain limit by acquisition date (with tacking); flag lots whose two dates straddle July 4, 2025 and lots whose date basis is "announced" | P0            | G1a–G1c, G2                                         |
| FR-7   | Compute statutory and buffer milestone dates; mark contested dates (SAFEs)                                                                                                                                                     | P0            | G7, G8                                              |
| FR-8   | Scenario engine: sell now, wait, partial sales (each fraction evaluated independently), alternative lot, retain                                                                                                                | P0            | Reproduces section 6 tables to the dollar           |
| FR-9   | Break-even price and tolerable decline, closed form and numeric                                                                                                                                                                | P0            | Numeric and closed form agree within \$1            |
| FR-10  | Sensitivity grids for r, p, R and P_T                                                                                                                                                                                          | P0            | Grids match section 6                               |
| FR-11  | Synthetic tag propagates to every output that uses a synthetic input                                                                                                                                                           | P0            | Export test                                         |
| FR-12  | Cross-fund guard: no ranking across funds; warning banner                                                                                                                                                                      | P0            | UI test                                             |
| FR-13  | Exit-memo export with evidence table, assumptions, scenarios, open questions                                                                                                                                                   | P0            | Sample memo generated (section 11)                  |
| FR-14  | Methodology page generated from the config and this spec                                                                                                                                                                       | P0            | Shows rules version and review status               |
| FR-14a | Report fund proceeds, distributable fund cash and hypothetical LP after-tax value as separate fields; tax applied only to LP allocated gain                                                                                    | P0            | G21                                                 |
| FR-14b | Produce the required outputs for every edge case in section 6.3                                                                                                                                                                | P0            | G17–G24                                             |
| FR-14c | Eligible-gain limit: X = e·min(G, K); binding results tagged unreviewed and kept out of headlines                                                                                                                              | P0            | G18–G20                                             |
| FR-15  | Import third-party attestations (Carta, CapGains) as evidence                                                                                                                                                                  | P1 (v1)       | —                                                   |
| FR-16  | Per-LP cap and admission-date evaluation                                                                                                                                                                                       | P2 (v1)       | —                                                   |
| FR-17  | Live secondary-price feeds                                                                                                                                                                                                     | P2 (v2)       | —                                                   |

## 9.2 Non-functional

| **Area**        | **Requirement**                                                                                                                                                                                             |
|-----------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Reproducibility | Same inputs + versions → byte-identical outputs; build manifest records versions and hashes                                                                                                                 |
| Accuracy        | 100% of golden cases pass before any build is shared                                                                                                                                                        |
| Consistency     | Browser and offline outputs come from the same \`exitclock-core.js\` file (hash recorded in the build manifest); CI fails if the Python oracle disagrees with the core on any golden value by more than \$1 |
| Performance     | Static page loads in \< 2 s on mobile; scenario recompute \< 200 ms in browser                                                                                                                              |
| Security (v0)   | No confidential data; no secrets in repo; static hosting; unlisted link                                                                                                                                     |
| Security (v1)   | SSO, role-based access, encryption at rest and in transit, tenant isolation, SOC 2 roadmap, data-processing agreement                                                                                       |
| Auditability    | Append-only log; every displayed status links to evidence and rules version                                                                                                                                 |
| Portability     | Model provider swappable without code change to layers 4–6 (v1)                                                                                                                                             |
| Operations      | No servers in v0; one build command                                                                                                                                                                         |

# 10. MVP scope and exclusions

## 10.1 Core deliverables for v0

The fellowship prototype is six things, in priority order. Anything else is deferred.

1.  **Cost-of-waiting calculator:** sell now versus wait, with fund proceeds, distributable cash and hypothetical LP value shown separately.

2.  **Break-even analysis:** P∗ and d∗, with every edge-case output in section 6.3.

3.  **Sensitivity analysis:** tables for r, and for p × R; conditional price scenarios.

4.  **Alternative-lot comparison:** two lots in one fund, with the flip point.

5.  **Five carefully sourced company histories:** financings and placeholder lots with per-condition evidence statuses and estimated milestone timelines.

6.  **One sample exit memo:** synthetic economics around a real public evidence table; plus a methodology page with the unreviewed-rules banner.

### The five histories

| **Company** | **Public AV disclosure**                                | **Source quality**                                         | **Why include**                          |
|-------------|---------------------------------------------------------|------------------------------------------------------------|------------------------------------------|
| SonderMind  | Seed 2018 (\$2.5M); Series C 2021 (\$150M); funds named | AV primary                                                 | Large later round; health-field question |
| Wasabi      | Seed (\$2M); Series C 2021 (\$112M); funds named        | AV primary                                                 | Large later round                        |
| Burrow      | Seed 2017 (\$4.3M); Series C 2021 (\$25M)               | AV primary                                                 | Two lots under the old regime            |
| TRM Labs    | Series A Jun 2021 (\$14M); Series C Feb 2026 (\$70M)    | Secondary for AV participation; company primary for rounds | Lots in both regimes                     |
| Bluesky     | Series A Oct 2024 (\$15M); Series B Mar 2026 (\$100M)   | Secondary                                                  | Lots in both regimes                     |

*Alternates if a history cannot be sourced well: Tilled, Openprise, YASSIR (AV primary disclosures). Sources: [AV seed-portfolio disclosures, Sept 18, 2023](https://www.av.vc/blog/testimonials-from-our-seed-stage-portfolio-companies); [AV follow-on disclosures, Dec 9, 2021](https://www.av.vc/blog/how-we-secure-follow-on-investments-in-high-growth-seed-startups); [TRM Labs](https://www.trmlabs.com/resources/blog/series-b-expansion-led-by-thoma-bravo); [Massinvestor AV list](https://www.massinvestordatabase.com/Alumni+Ventures+Group/investmentfirm.php); [DefiLlama](https://defillama.com/raises/alumni-ventures). Each disclosure becomes a financing plus an undetermined lot; fund, closing and basis remain null.*

### Deferred from v0

- Automated evidence extraction and the multi-model adapter (specified, not built).

- Database infrastructure (JSON files instead).

- Enterprise integrations: fund admin ledgers, attestation imports, secondary-price feeds.

- Sensitivity heatmaps (tables suffice).

## 10.2 Excluded from v0

- Any AV internal record, LP data, side letter, or claim about AV's internal systems.

- Per-LP caps, LP admission dates, state tax beyond a rate input, § 1045 execution, AMT beyond the parameter table.

- Live market data, company performance models, fund-level liquidity planning (v1/v2).

- Any "eligible" conclusion; any ranking across funds; any recommendation.

- The 150-lot target from the first draft. Evidence quality over count.

# 11. User experience specification

| **Screen**         | **Purpose**              | **Contents**                                                                                                                                       | **Guards**                                                  |
|--------------------|--------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------|
| Overview           | Frame the experiment     | One-paragraph thesis; what is real (public evidence) and what is synthetic (economics); review status                                              | Review banner always visible until signed off               |
| Company evidence   | Show research quality    | Financing timeline; lots as placeholders; C1–C10 grid with status chips; source links; open questions for counsel                                  | No overall eligibility label                                |
| Scenario workbench | The core feature         | Inputs (each tagged fact / assumption / synthetic); alternatives side by side; CoW, P∗, d∗; sensitivity tables for p × R and r (heatmaps deferred) | "Synthetic" watermark when any input is synthetic           |
| Lot comparison     | Within-fund alternatives | Two or more lots; present-value comparison across V_H; flip point; drivers                                                                         | Cross-fund lots shown as separate cases, never ranked       |
| Exit memo          | Workflow output          | Exportable memo: decision context, evidence table, scenarios, assumptions, open issues, sign-off blocks                                            | Memo header states analysis is decision support, not advice |
| Methodology        | Transparency             | Rules spec, parameters, config version, change log, reviewer record, known limits                                                                  | —                                                           |

## 11.1 Sample exit memorandum outline (synthetic economics)

1.  **Decision requested:** accept or decline a hypothetical bid of \$1,000,000 for Lot X (synthetic), or defer.

2.  **Evidence summary:** condition grid for the lot, with statuses and sources; open questions for counsel (e.g. C5, C7 insufficient evidence).

3.  **Timeline:** acquisition-date basis; statutory boundary and buffer date for the next milestone.

4.  **Alternatives:** sell now, wait six months, sell 50% now, sell alternative lot, retain; V₀, V_W, CoW for each.

5.  **Break-even:** P∗ and d∗ with the sensitivity grid.

6.  **Constraints:** allocation policy, transfer restrictions, fund liquidity needs, fiduciary considerations; cross-fund implications flagged for the committee.

7.  **Assumptions and limits:** every synthetic or assumed input listed; rules version; review status.

8.  **Sign-off:** sponsoring team, exit committee, tax counsel (blank in the demonstration).

# 12. Golden test cases and boundary conditions

G1–G10 test the statute and dates (synthetic facts unless named). G11–G27 test the economic engine; G11–G16 are the unchanged v1.0 values and G17–G27 are new in v1.1. Every engine case is an automated regression test against \`exitclock-core.js\`, and the cap and break-even cases are recomputed by the independent Python oracle. Expected outputs are the *specification's reading* of the statute and must be confirmed by the reviewer before the rules are treated as reviewed.

| **\#**         | **Case**                               | **Input**                                                                                 | **Expected**                                                                                                |
|----------------|----------------------------------------|-------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------|
| G1a            | Gross-assets limit by issuance date    | Stock issued Jul 4, 2025 vs Jul 5, 2025                                                   | \$50M test vs \$75M test                                                                                    |
| G1b            | Exclusion schedule by acquisition date | Primary purchase acquired Jul 4, 2025 vs Jul 5, 2025                                      | More-than-5-year cliff vs 3/4/5-year tiers; \$10M vs \$15M dollar limit                                     |
| G1c            | Dates straddle the amendment           | Preferred acquired 2023, converted under § 1202(f) into common issued Aug 2025            | Exclusion schedule from 2023 acquisition (old regime); lot flagged "regime: needs review"                   |
| G2             | Threshold equality                     | Post-regime; documented gross assets exactly \$75,000,000 immediately after issuance      | C4 = documented indicator (not exceeded)                                                                    |
| G3             | Threshold exceeded                     | Post-regime; documented gross assets \$75,000,001 after issuance                          | C4 = documented disqualifier                                                                                |
| G4             | Announced round only                   | Announced round \$100M; no primary/closing detail                                         | C4 = potential concern (not a disqualifier)                                                                 |
| G5             | Historic \$50M crossing                | Stock issued after Jul 4, 2025; company documented above \$50M in 2022, never above \$75M | C3 = documented indicator for the new issuance; old-regime lots unaffected                                  |
| G6             | Secondary acquisition                  | Fund bought shares from an existing holder                                                | C2 = documented disqualifier (no (f)/(h) exception)                                                         |
| G7             | SAFE                                   | SAFE purchased Mar 1, 2021; converted Jun 1, 2022                                         | Two candidate start dates; earlier marked contested                                                         |
| G8             | Convertible note                       | Note Jan 2021; converted Jan 2023                                                         | Holding period from conversion                                                                              |
| G9             | Pre-regime cliff                       | Acquired Dec 6, 2021 (documented)                                                         | Statutory boundary = first day held more than 5 years; buffer date shown separately; 0% before              |
| G10            | Missing evidence                       | Lot with no facts beyond announcement                                                     | All C1–C10 insufficient evidence; no summary label rendered                                                 |
| G11            | Sell now                               | P₀ \$1,000,000; B \$200,000; e₀ 0                                                         | V₀ = \$809,600                                                                                              |
| G12            | Break-even                             | r 15%, T 0.5, p 100%, e_T 1                                                               | P∗ = \$868,199; d∗ = 13.2%                                                                                  |
| G13            | Liquidity risk                         | p 60%, R \$500,000                                                                        | P∗ = \$1,113,665; d∗ = −11.4%                                                                               |
| G14            | Costs                                  | c 3%                                                                                      | V₀ = \$786,740; P∗ = \$869,778                                                                              |
| G15            | Post-regime tier                       | e₀ 0.75 → e_T 1                                                                           | V₀ = \$936,400; P∗ = \$1,004,177                                                                            |
| G16            | Lot flip                               | Section 6.5 inputs                                                                        | Flip at V_H = \$1,312,525                                                                                   |
| G17            | Limit binds, 100% tier                 | G \$800,000; e 1; K \$500,000                                                             | X = \$500,000; tax \$71,400 (23.8% of \$300,000)                                                            |
| G18            | Limit binds, 75% tier                  | G \$800,000; e 0.75; K \$500,000                                                          | X = \$375,000; section 1202 gain \$125,000 at 28%; \$300,000 at 20%; NIIT on \$425,000; tax \$111,150       |
| G19            | Limit binds, 50% tier                  | G \$800,000; e 0.5; K \$500,000                                                           | X = \$250,000; tax \$150,900                                                                                |
| G20            | Binding-limit display                  | Any case with G \> K                                                                      | Result tagged "cap binding: unreviewed"; not used in headline P∗                                            |
| G21            | Fund vs LP values                      | P \$1,000,000; B \$200,000; E \$10,000; κ 20%; ω 50%; e 0                                 | Proceeds \$1,000,000; distributable \$830,000; LP cash \$415,000; LP gain \$320,000; LP after-tax \$338,840 |
| G22            | No buyer                               | p 0; R \$500,000; r 15%; T 0.5                                                            | V_W = \$466,252; break-even "not applicable"                                                                |
| G23            | Residual dominates                     | p 50%; R \$2,000,000                                                                      | "Waiting at least as good at any price"; P∗ \$0; no negative price                                          |
| G24            | Infeasible cash need                   | L \$2,000,000                                                                             | "Infeasible: shortfall \$1,000,000"                                                                         |
| G25            | Invalid input                          | R missing; or p = 1.2; or scenario probabilities sum to 0.5                               | Calculation blocked with error list                                                                         |
| G26            | Partial sale with fixed cost           | F \$20,000 per sale; f 50%; p 60%; R \$500,000                                            | Evaluated independently; value below the linear interpolation                                               |
| G27            | Unknown eligibility                    | Any condition at insufficient evidence                                                    | Two labelled results (e_T = 0 and statutory e_T); none selected                                             |
| E6 / E6b       | T = 0                                  | Base case with T = 0; then P_T = \$900K                                                   | V0 \$809,600, VW \$1,000,000, P∗ \$809,600; then VW \$900,000 (not “identical”)                             |
| V1             | Liquidity vs fund cash                 | L = \$900K; basis \$200K; expenses \$10K; carry 20%; ω 50%                                | Infeasible; shortfall \$70,000 against distributable \$830,000                                              |
| V2             | Unknown fund                           | One lot with fund = null                                                                  | Blocked, not ranked                                                                                         |
| V3 / V4        | Uncertain treatment                    | e_T 50% at 1, 50% at 0; then e₀ 50/50                                                     | P∗ \$958,455; V0 \$904,800                                                                                  |
| V5             | Bad branch probabilities               | Probabilities sum to 0.4                                                                  | Invalid                                                                                                     |
| V6 / V6b / V6c | Range vs nonexistence                  | p = 0.4, R = \$500K, max price \$1.1M; same with default range; p = 0                     | Outside range; P∗ \$1,420,498; undefined (no buyer)                                                         |
| V7–V9          | § 1202(b) limit                        | Post, prior \$4M, basis \$200K; pre, prior \$9.5M, basis \$100K; post, prior \$20M        | K \$11M; \$1M (10× basis wins); \$0                                                                         |

**Also tested:** G ≤ 0 (no tax); K = 0 (no exclusion); T = 0 ("no waiting period"); break-even in the loss region (flagged); conditional price scenarios (expectation taken only over the buyer state); non-conforming state rate on full gain; synthetic tag on every derived output; browser and Node runs of the core give identical results.

# 13. Legal and compliance guardrails

## 13.1 Risks and controls

| **Risk**                                                                                        | **Control**                                                                                                                                             |
|-------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------|
| Unauthorized practice of law / tax advice                                                       | No conclusions on eligibility; evidence and questions only; "not advice" in every export; v1 sold to firms with counsel in the loop, not to individuals |
| Investment advice                                                                               | Compares alternatives; never recommends; no buy-side screens or tax-attractiveness rankings                                                             |
| Fiduciary duties and cross-fund conflicts                                                       | Within-fund comparisons only; cross-fund cases flagged for the allocation policy and committee; no automated allocation                                 |
| Confidentiality and data security                                                               | v0 public data only; v1 under NDA and DPA, SSO, encryption, access logs                                                                                 |
| Named-company reputational risk                                                                 | Statuses describe a fund's lot from public facts, not a company's compliance; neutral wording; unlisted link; no "ineligible" label for companies       |
| Misleading eligibility claims (relevant to AV given its 2022 SEC order on marketing statements) | No eligibility summaries; nothing in the prototype suitable for LP marketing                                                                            |
| Model-generated errors                                                                          | Models only propose; humans validate; deterministic rules decide; all model calls logged                                                                |
| Human expert review                                                                             | Reviewer sign-off recorded per rules version; absent sign-off, banner and restricted statuses                                                           |
| Auditability                                                                                    | Replayable outputs; append-only log                                                                                                                     |

## 13.2 Technical restrictions (not just disclaimers)

1.  **Closed vocabulary.** The renderer accepts status values only from the five-value enum. Free text from models cannot reach a status field.

2.  **Evidence gate.** A status other than "insufficient evidence" fails the build unless it cites at least one validated evidence row.

3.  **No summary label.** v0 has no code path that renders an overall eligibility conclusion. In v1, a summary renders only if every condition is "expert-verified".

4.  **Review gate.** If \`rules_config.reviewed_by\` is empty, the build injects the unreviewed banner on every page and export, and downgrades any "documented disqualifier" display to "documented disqualifying condition (pending review)".

5.  **Synthetic propagation.** Any output derived from an input with \`is_synthetic = true\` carries the tag; the export fails if a tag is missing.

6.  **Cross-fund block.** The comparison component refuses to rank alternatives whose lots belong to different funds.

7.  **Model isolation.** Layers 4–6 have no network access to model APIs at build time; the dependency check fails if they import the adapter.

# 14. Commercial viability assessment

> **Bottom line.** ExitClock is a good fellowship demonstration and an unproven company. Demand is not validated. The first market is narrow, core QSBS features are commoditised, and liability is real. A business exists only if discovery shows frequent discretionary liquidity decisions with no systematic cost-of-waiting analysis, and if the product can live inside fund-administration workflows.

| **Question**             | **Assessment**                                                                                                                                                                                                  | **Label**        |
|--------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------|
| Primary economic buyer   | CFO or COO of a venture platform with a mostly taxable LP base; user is the head of liquidity / exit committee                                                                                                  | Hypothesis       |
| Frequency of decisions   | Unknown. Depends on discretionary secondaries per year. AV's new liquidity role suggests rising volume                                                                                                          | Unknown          |
| Willingness to pay       | Unknown. Value per decision can be large (23.8% of eligible gain), but decisions may be few                                                                                                                     | Unknown          |
| Existing budgets         | Fund administration and tax advisory budgets already exist. Comparable software price points: Quiver lists \$500–\$2,000/month flat; Allvue is listed by a third-party directory with a \$50,000 starting price | Fact (secondary) |
| Integration requirements | Lot ledger from fund admin (Carta, Allvue, others); attestations (Carta, CapGains); secondary bids (Caplight, NPM); exit-memo templates                                                                         | Inference        |
| Adoption barriers        | Security review; tax-counsel sign-off; reluctance to formalise tax-timing analysis that could be discoverable; small team bandwidth                                                                             | Inference        |
| Professional liability   | Errors could cost LPs real money; needs E&O insurance, contractual limits and counsel-in-the-loop design                                                                                                        | Inference        |
| Customer acquisition     | Founder-led sales to platforms with individual LPs; partnerships with fund admins and tax firms as channel                                                                                                      | Hypothesis       |
| Pricing models           | Per-fund subscription; per-decision analysis fee; white-label to fund admins or tax firms                                                                                                                       | Hypothesis       |

## 14.1 Expansion

| **Segment**         | **Fit**                                     | **Why**                                                                                               |
|---------------------|---------------------------------------------|-------------------------------------------------------------------------------------------------------|
| Growth equity       | Weak for QSBS; moderate for cost of waiting | Issuers usually exceed \$75M gross assets; holding-period and liquidity-timing analysis still applies |
| Private equity      | Moderate (hypothesis)                       | Timing questions around carried-interest holding periods and exits; not researched in this review     |
| Family offices      | Strong (hypothesis)                         | Taxable, direct holdings, many lots, frequent secondary decisions                                     |
| Secondary investors | Moderate                                    | Buyer-side: understanding a seller's tax-driven reservation price improves bid strategy               |
| Individual holders  | Crowded                                     | Wealth advisers, Elm Wealth, Carta, Secfi already serve this                                          |

## 14.2 Commoditised versus defensible

| **Commoditised (do not compete)** | **Potentially defensible (if built)**                                                          |
|-----------------------------------|------------------------------------------------------------------------------------------------|
| QSBS rules calculators            | Lot-level evidence files accumulated across many issuers and funds                             |
| Holding-period clocks             | Historical decision records: what was decided, at what price, with what result                 |
| Issuer attestation                | Integration into fund-admin ledgers and exit-memo workflows                                    |
| Generic portfolio dashboards      | Calibrated liquidity probabilities from observed bid and fill history (needs proprietary data) |

**Moat assessment.** None of these is a moat on day one. Decision-outcome history and bid/fill data could become one, but only with many customers, which the narrow first market makes hard. A fund administrator adding this as a feature is the most likely competitive outcome.

## 14.3 Bottom-up opportunity model (illustrative)

> **Every input below is an assumption, not data.** The model shows which inputs decide whether ExitClock is worth having for one platform. It is not a forecast and does not describe AV.

Annual value to one platform = N × q × a × m × τ × G × v, where N is discretionary secondary decisions per year; q the share involving QSBS-eligible lots within 12 months of a milestone; a the share where timing or lot choice is actually discretionary; m the share where the analysis changes the decision; τ the share of gain borne by taxable holders (LPs and GP carry); G the average gain at stake per decision; v the after-tax improvement when the decision changes, as a share of G. Cost C is the annual cost of using the tool, including tax review. Break-even decision volume N∗ = C / (q·a·m·τ·G·v).

| **Input**                   | **Low** | **Base** | **High**  |
|-----------------------------|---------|----------|-----------|
| N decisions per year        | 5       | 15       | 40        |
| q near a milestone          | 20%     | 35%      | 50%       |
| a timing discretionary      | 10%     | 25%      | 40%       |
| m analysis changes decision | 10%     | 20%      | 30%       |
| τ taxable share             | 50%     | 70%      | 85%       |
| G gain per decision         | \$0.5M  | \$2M     | \$5M      |
| v improvement when changed  | 2%      | 5%       | 8%        |
| C annual cost               | \$25K   | \$50K    | \$100K    |
| Affected decisions per year | 0.01    | 0.26     | 2.4       |
| Annual value                | \$50    | \$18,375 | \$816,000 |
| Value ÷ cost                | 0.00    | 0.37     | 8.2       |
| Break-even N∗               | 2,500   | 41       | 5         |

**Reading.** Under the base assumptions ExitClock does not pay for itself at one platform: value is about a third of cost, and it would need about 41 discretionary decisions a year. It is clearly worth having only if several of q, a and m are at the high end. Because the inputs multiply, a modest shortfall in any two makes the product uneconomic.

**When the product is unattractive:** most exits are M&A or IPOs the fund does not time; secondary sales happen only in company-run rounds or tenders; the fund administrator or tax adviser already runs this analysis; allocation policy fixes which lots are sold; the relevant holders are mostly tax-exempt; or holdings are mainly post-2025 stock, where the 75%→100% step is worth little. The model also omits GP-carry effects at the firm level, which could raise value, and the risk of a wrong tax answer, which could lower it.

# 15. Customer discovery plan

**Who:** AV liquidity lead, finance/tax lead, an exit-committee member, an investment partner; then two or three comparable platforms and one fund administrator. **How:** 30-minute interviews, past-behaviour questions, no pitch until the end. **Output:** a one-page evidence log per interview.

| **\#** | **Question**                                                                                           | **What it validates**       |
|--------|--------------------------------------------------------------------------------------------------------|-----------------------------|
| 1      | Where is QSBS status recorded today, and at what level: company, security, round, fund lot?            | Lot-level tracking          |
| 2      | In the last exit memo for a secondary sale, what did the tax section say, and who wrote it?            | Tax integrated into memos   |
| 3      | How many discretionary secondary sales or tenders did AV decide on in the last 12 months?              | Frequency                   |
| 4      | Has a holding-period or QSBS date ever changed when or whether you sold? What happened?                | Tax influence on decisions  |
| 5      | When you consider waiting for a better date or price, how do you size the risk of waiting?             | Cost of waiting quantified? |
| 6      | When a fund holds several rounds of one company, do you compare which shares to sell before executing? | Multi-lot comparison        |
| 7      | Which systems, administrators or advisers produce this analysis today?                                 | Incumbent solution          |
| 8      | What information, if you had it at decision time, would most change an exit decision?                  | Unmet need                  |
| 9      | Who would sponsor a tool like this, and whose budget would pay?                                        | Buyer                       |
| 10     | Would you run a limited proof-of-value on two past decisions, using your own data under NDA?           | Commitment                  |
| 11     | How are liquidity opportunities allocated across funds that hold the same company?                     | Cross-fund constraint       |
| 12     | What would compliance require before this analysis appears in a memo?                                  | Adoption barrier            |

## 15.1 Abandon or reposition when

- **Abandon** if discretionary liquidity decisions are rare (e.g. fewer than five a year at the target customer) and no comparable firm reports more.

- **Abandon** if the fund administrator or tax adviser already provides lot-level, sell-versus-wait analysis before trades.

- **Reposition to a feature** (partner with a fund administrator) if the need is real but buyers will not purchase standalone software.

- **Reposition to family offices** if VC platforms decline but direct taxable holders show the need.

- **Narrow to cost-of-waiting without QSBS** if tax-driven timing is barred by policy but price-and-probability analysis is wanted.

- **Stop the fellowship framing** from implying any gap if AV describes an existing process that covers it; present the work as an independent analysis exercise.

# 16. Prioritized implementation roadmap

| **Stage**                                            | **Goal**                                                                         | **Scope**                                                                                                                                                                                    | **Gate to next stage**                                                                    |
|------------------------------------------------------|----------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------|
| Prototype v0 (fellowship demonstration, 24–48 hours) | Show statutory care, economic reasoning, evidence quality and clear presentation | The six core deliverables in section 10.1; nothing else                                                                                                                                      | Discovery Q1–Q10 answered; at least one firm agrees to a proof-of-value                   |
| Pilot v1 (institutional validation)                  | Test on authorized real data under professional tax review                       | Actual acquisition records; documented eligibility evidence and attestations; fund-specific constraints; real transaction scenarios on past decisions; audit trails; SSO and access controls | Analysis changed, or would have changed, at least one real decision; buyer names a budget |
| Product v2 (liquidity intelligence platform)         | Unified liquidity decision engine                                                | Secondary market intelligence; portfolio monitoring; fund-level liquidity planning; scenario modelling; exit workflow integrations; decision analytics; institutional knowledge              | Repeatable sales beyond the pilot customer                                                |

## 16.1 v0 build sequence (48 hours)

1.  **Hours 0–8:** \`exitclock-core.js\` and its regression suite (G11–G27) passing; Python oracle agreeing.

2.  **Hours 8–16:** single static page: calculator, break-even, sensitivity tables, lot comparison, all with synthetic tags and edge-case outputs.

3.  **Hours 16–26:** five company histories: sources saved, facts hand-entered with quotes, C1–C10 statuses, milestone timelines (G1–G10 checked by hand).

4.  **Hours 26–32:** sample exit memo rendered offline by the same core; methodology page with the unreviewed banner.

5.  **Hours 32–40:** two-page memo (Appendix A); cover-letter paragraph (Appendix B) edited to match what was completed; rehearse the 90-second demo (Appendix F).

6.  **Hours 40–48:** buffer; check that no claim exceeds the evidence; send rules and golden cases to a reviewer if one is available.

If the build overruns, cut in this order: visual polish, the lot comparison's chart (keep its table), alternates. Keep five histories. Never cut evidence links, review banner or synthetic tags.

# Appendix A. Two-page research memorandum (proposed)

**To:** Alumni Ventures investment and liquidity teams **From:** Suby Valluri **Re:** Should the cost of waiting for a QSBS milestone have its own number in the exit memo? **Status:** Independent analysis of public information; synthetic economics; not tax advice; rules unreviewed.

### The evidence chain

1.  **Tax milestones change real exit timing.** After the 2009–10 QSBS reforms, VC exits in eligible sectors began to bunch at exactly five years; ineligible sectors and angels did not. Each point of subsidy is associated with about 2% more exits at the five-year mark (Campello and Junqueira, 2026). This is the old regime and a working paper.

2.  **Funds make discretionary secondary decisions.** Endeavor Catalyst reported seven secondary sales in 2025, some partial, some full. Primary Venture Partners sold a \$95M strip to StepStone. Venture firms, AV included, now hire for liquidity roles.

3.  **One such decision can move a fund.** AV has said its BlockFi stake, its smallest Fund One investment, returned more than 96x in realised gains and nearly all of the fund’s invested capital when sold in the secondary market. Nothing public says BlockFi was QSBS or that tax affected that sale.

4.  **Liquidity is uncertain and priced.** Venture secondaries have averaged about 78% of NAV, and transfers need company approval. Waiting for a tax date is a bet that a buyer will still be there.

5.  **The trade has a computable break-even.** On synthetic numbers, a \$1M bid six months from full exclusion: waiting wins only if the price falls less than 13.2% with a certain buyer. With a 60% chance of a buyer and an unsold stake worth half today’s bid, the price must rise 11.4%.

6.  **The 2025 tiers change the answer.** For newer stock moving from 75% to 100% exclusion, the break-even rise is about 0.4%. In one portfolio, old and new stock call for different reasoning, and no fixed lot order is right.

7.  **What I do not know.** How many discretionary sales AV makes, how many are near a milestone, whether timing is discretionary when they are, and whether its memos or administrator already size this. The academic mechanism also runs through GP carry rather than LP tax status, which weakens the case that AV’s taxable LP base is the reason it matters. On illustrative assumptions, the tool only pays for itself if such decisions are frequent.

### Proposed next step

A 30-minute conversation on point 7, and, if useful, a proof-of-value on one or two past decisions using AV’s data under its controls, reviewed by tax counsel. If the answers are “rare” or “already done”, the right outcome is to stop.

### Reference

Campello, M. and Junqueira, G. (2026). “Tax Incentives and Venture Capital Risk-Taking: Evidence from the QSBS Program.” NBER Working Paper No. 35418. [doi:10.3386/w35418](https://doi.org/10.3386/w35418). Other sources: AV Mirror Lake webinar transcript (Jul 23, 2024); Endeavor Catalyst 2025 Annual Report; NPM Secondary Scene; PitchBook VC Secondary Market Watch (Q2 2026); 26 U.S.C. § 1202. Full list in the Sources section.

# Appendix B. Fellowship cover-letter paragraph

*Use only the version that matches what is actually complete at submission.*

### Version 1: prototype built, not yet reviewed

> Over the past week I studied how Alumni Ventures manages exits, from its published exit policies to its new liquidity role, and tested one question: when a secondary bid arrives for shares close to a QSBS milestone, what does waiting actually cost? I built a small public-data prototype, ExitClock, that compares selling now with waiting, partial sales and alternative lots, and computes the break-even price at which waiting stops making sense. It uses real public facts on a handful of AV portfolio companies and clearly labelled synthetic financial assumptions. It has not yet been reviewed by a tax professional or validated with users, and I would value the team's view on whether it addresses a real decision. \[link\]

### Version 2: specification and analysis only

> Over the past week I studied how Alumni Ventures manages exits and wrote a product specification and short research memo on one question: when a secondary bid arrives for shares close to a QSBS milestone, what does waiting actually cost? On synthetic numbers, the tax benefit buys about 13% of price protection when a future buyer is certain, and much less when liquidity is uncertain. I have not validated this with practitioners or a tax professional, and I would value the team's view on whether it addresses a real decision. \[link\]

# Appendix C. Change log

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

## C.1 v1.0 to v1.1 (Nov 27, 2026)

| **\#** | **Change**                                                                                                                                                                                                                                                         | **Where**                          |
|--------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------|
| 1      | Eligible-gain limit corrected: X = e·min(G, K); non-excluded eligible gain taxed as section 1202 gain (up to 28%); gain above K taxed at 20%. Verified against § 1202(b) and § 1(h)(4), (h)(7). Binding-limit results tagged unreviewed and kept out of headlines. | 6.2, 6.3; G17–G20                  |
| 2      | Gross-assets limit keyed to issuance date; exclusion schedule and dollar limit keyed to acquisition date with tacking; straddling lots flagged. Commentary divergence recorded.                                                                                    | 5.2, 5.5; FR-6; G1a–G1c, G5        |
| 3      | Partial sales evaluated per fraction; linear form kept only as a check for the proportional case.                                                                                                                                                                  | 6.3; FR-8; G26                     |
| 4      | Fund proceeds, distributable fund cash and hypothetical LP after-tax value separated; tax applies to LP allocated gain only.                                                                                                                                       | 6.3; FR-14a; G21                   |
| 5      | v0 described as probability-weighted after-tax scenario analysis, not risk-adjusted optimisation.                                                                                                                                                                  | 1, 2.2                             |
| 6      | Required outputs defined for p = 0, residual-dominated cases, no finite break-even, loss region, unknown eligibility, binding limits, infeasible cash needs, T = 0, invalid inputs. Future prices stated as conditional on a buyer.                                | 6.3; FR-14b; G22–G27               |
| 7      | Companion research report reconciled with the corrected methodology (round sizes as indicators; TRM Labs 2026 lot a potential concern; AV exit policy acknowledged).                                                                                               | Research report, sections 1, 9, 10 |
| 8      | Fellowship MVP narrowed to six core deliverables and five histories; extraction, multi-model adapter, database and integrations deferred.                                                                                                                          | 7, 8, 10, 16                       |
| 9      | One shared JavaScript calculation core for browser and offline use; independent Python oracle in CI.                                                                                                                                                               | 7, 9.2                             |
| 10     | Architecture, model-agnostic design and guardrails unchanged.                                                                                                                                                                                                      | 7, 13                              |
| 11     | Static, hyperlinked table of contents; fewer forced page breaks; author set to Suby Valluri.                                                                                                                                                                       | Front matter                       |
| 12     | 90-second demonstration script added.                                                                                                                                                                                                                              | Appendix F                         |
| 13     | Title page states the document specifies a fellowship research prototype, not a validated commercial product.                                                                                                                                                      | Title page                         |

Worked examples in 6.4 and 6.5 are unchanged; every v1.0 number is reproduced by the regression suite (G11–G16).

## C.2 v0 (Nov 26, 2026) to v1.0 (Nov 27, 2026)

| **Area**                  | **v0**                                                                | **v1.0**                                                                                                         | **Reason**                              |
|---------------------------|-----------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------|-----------------------------------------|
| Positioning               | QSBS tax-aware liquidity triage                                       | Tax-aware liquidity intelligence; cost-of-waiting engine is the core                                             | QSBS tracking is commoditised           |
| AV characterisation       | "Nothing checks it before the sale"                                   | Withdrawn; AV exit policy and QSBS practices documented; internal capability unknown                             | Unsupported claim                       |
| Gross-assets test         | Round ≥ limit → ineligible                                            | Not exceeding the limit passes; announced totals are indicators; primary proceeds and closings separated         | Statutory text "did/do not exceed"      |
| Historic threshold        | Crossed \$50M → later stock ineligible                                | \$75M test for post-Jul 4, 2025 stock                                                                            | Statute as amended; Orrick, Gibson Dunn |
| TRM Labs case             | Series C "ineligible: history"                                        | Potential concern only; prior raises do not establish gross assets above \$75M                                   | Corrected threshold logic               |
| Dates                     | Announcement = issue; +1-day boundaries                               | Five date types; statutory boundary vs operational buffer; instrument rules (SAFEs, notes, options, conversions) | Accuracy                                |
| Conditions                | Five tests                                                            | C1–C10 with per-condition evidence statuses                                                                      | Completeness                            |
| Classification            | "Likely eligible" if no test failed                                   | Five evidence statuses; no eligibility output                                                                    | Missing evidence ≠ pass                 |
| Lot ordering              | Fixed hierarchy                                                       | Constrained scenario comparison with flip points                                                                 | Counterexample in section 6.5           |
| Economics                 | Per-\$1 tax comparison                                                | Full scenario engine: discounting, liquidity probability, residual value, costs, break-even, tolerable decline   | Core differentiation                    |
| Dataset                   | ≥ 150 lots                                                            | 5–10 carefully sourced histories                                                                                 | Evidence quality                        |
| Architecture              | 5 components, Claude-specific                                         | 7 layers; model-agnostic adapter; audit layer                                                                    | Separation of concerns                  |
| Guardrails                | Disclaimers and wording rules                                         | Technical restrictions: closed vocabulary, evidence and review gates, synthetic propagation, cross-fund block    | Disclaimers alone insufficient          |
| Metrics                   | Lots covered, load time                                               | Evidence, accuracy, decision-impact and buyer-interest metrics                                                   | Avoid vanity metrics                    |
| Companion research report | "7 of 47 rounds too large for QSBS"; TRM Series C "very likely fails" | Restated in v1.1 (see C.1, item 7)                                                                               | Consistency with corrected rules        |

# Appendix D. Success criteria

| **Metric**                                            | **v0 target**                                                                          | **v1 target**                                                         |
|-------------------------------------------------------|----------------------------------------------------------------------------------------|-----------------------------------------------------------------------|
| Material claims supported by primary sources          | ≥ 90%; 100% cited                                                                      | 100% primary or attested                                              |
| Independently reviewed statutory calculations correct | Golden cases G1–G10 reviewed if a reviewer is available; otherwise labelled unreviewed | ≥ 98% on a 100-lot audit                                              |
| Missing information treated correctly                 | 100% of null facts show insufficient evidence (automated test)                         | 100%                                                                  |
| Time to compare liquidity alternatives                | \< 5 minutes from bid entry to memo export                                             | \< 15 minutes with real data                                          |
| Break-even accuracy                                   | Matches hand calculation and the Python oracle to \$1 (G11–G27)                        | Same, plus reviewer sign-off                                          |
| Actionable findings                                   | ≥ 2 findings a reviewer calls new or useful                                            | ≥ 1 per pilot decision                                                |
| Sample exit memo quality                              | Reviewed by one practitioner, if available                                             | Used in a real committee                                              |
| Expert review feedback                                | Logged verbatim if obtained                                                            | Signed-off rules version                                              |
| Buyer interest                                        | One request for a follow-up conversation                                               | Named budget owner and pilot agreement                                |
| Decision impact                                       | —                                                                                      | Evidence the analysis changed, or would have changed, a real decision |

# Appendix E. Unresolved assumptions and validation requirements

| **\#** | **Assumption or open question**                                                                                                                                              | **How to resolve**              | **Blocks**                          |
|--------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------|-------------------------------------|
| 1      | Holding-period day-count convention for "more than 5 years" and "at least 3/4/5 years"                                                                                       | Tax counsel                     | v1                                  |
| 2      | Treatment of SAFEs as stock for the holding period                                                                                                                           | Counsel; issuer documents       | Affected lots                       |
| 3      | Whether AV funds acquire primary shares in each disclosed round, and in which closing                                                                                        | AV records (v1)                 | v1                                  |
| 4      | Share of AV capital held by taxable individuals vs IRAs and entities                                                                                                         | Discovery Q / AV data           | Value estimate                      |
| 5      | Frequency and size of discretionary liquidity decisions                                                                                                                      | Discovery Q3                    | Go/no-go                            |
| 6      | Whether lot-level QSBS and sell-vs-wait analysis already exist internally                                                                                                    | Discovery Q1, Q2, Q5, Q7        | Go/no-go                            |
| 7      | Appropriate discount rate and risk treatment for a fund                                                                                                                      | Discovery; finance team         | Scenario defaults                   |
| 8      | How to estimate liquidity probability without proprietary bid data                                                                                                           | Pilot data; secondary platforms | v2                                  |
| 9      | Per-LP caps and admission dates under § 1202(g)                                                                                                                              | Fund admin data                 | v1                                  |
| 10     | State conformity changes (rapidly moving in 2026)                                                                                                                            | Quarterly review of state law   | Optional state module               |
| 11     | Allocation-policy constraints on which fund may sell                                                                                                                         | AV compliance                   | Lot comparison scope                |
| 12     | Professional-liability structure and insurance                                                                                                                               | Counsel; broker                 | Commercial launch                   |
| 13     | Qualified-trade classification for health-tech and fintech issuers                                                                                                           | Counsel; PLR research           | C6 statuses                         |
| 14     | Whether Carta, Quiver or CapGains plan scenario features                                                                                                                     | Competitive monitoring          | Positioning                         |
| 15     | Whether the July 2025 tiers and \$15M limit key to issuance or acquisition date for converted or transferred stock (commentary differs)                                      | Tax counsel                     | Straddling lots                     |
| 16     | Binding eligible-gain limit calculations, including prior-year exclusions and the 10× basis alternative                                                                      | Tax counsel                     | Headline use of capped results      |
| 17     | LP-level treatment of fund expenses and carried-interest allocations of gain (v0 assumes expenses are not deductible against the gain and carry gain is allocated to the GP) | Tax counsel; fund documents     | LP value figures                    |
| 18     | Whether the GP-carry channel identified by Campello and Junqueira (2026) operates under the 2025 tiers, and how much weight GPs give it versus LP value                      | Discovery; literature           | Business case (H9)                  |
| 19     | Who sets treatment-branch probabilities, and whether practitioners can estimate p and R credibly                                                                             | Discovery                       | Use of probability-weighted outputs |
| 20     | Bark Technologies sale details reported for SBVP (timing, share sold, buyer)                                                                                                 | WSJ article access              | Case C                              |

# Appendix F. 90-second demonstration script

*For a screen recording or a live walk-through. All money figures are synthetic; company facts are public.*

| **Time**  | **On screen**                                                 | **Say**                                                                                                                                                                                                                                                                                   |
|-----------|---------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 0:00–0:12 | Quote card: AV’s BlockFi secondary exit (source link visible) | "AV has said its smallest Fund One investment, BlockFi, returned nearly all of the fund’s invested capital when it was sold in the secondary market. Secondary decisions can be that large. I don’t know anything about the tax side of that sale, and I’m not suggesting there was one." |
| 0:12–0:22 | Figure: NBER bunching at five years, pre vs post 2009         | "Research on the QSBS reforms finds VC exits started bunching at exactly five years once the exemption grew. So tax dates do change when funds sell."                                                                                                                                     |
| 0:22–0:30 | Banner: “Prototype · synthetic numbers · rules unreviewed”    | "This prototype asks one question: when a bid arrives near a QSBS date, what does waiting cost? Every dollar figure from here is synthetic."                                                                                                                                              |
| 0:30–0:50 | Calculator: \$1M bid, \$200K basis, six months to five years  | "Selling now leaves \$809,600 after federal tax. If a buyer is certain, waiting wins only if the price falls less than 13.2%."                                                                                                                                                            |
| 0:50–1:10 | p sensitivity table; move p from 100% to 60%                  | "But buyers aren’t certain. At a 60% chance of a buyer, with an unsold stake worth half today’s bid, the price has to rise 11.4% just to break even. Under the 2025 tiers, for newer stock, the same wait is worth almost nothing."                                                       |
| 1:10–1:20 | Exported exit-memo paragraph                                  | "It writes this into an exit memo as a number with its assumptions shown."                                                                                                                                                                                                                |
| 1:20–1:30 | Closing slide with one question                               | "My question: in the last year, how many secondary decisions involved shares close to a QSBS date, and how was the cost of waiting sized?"                                                                                                                                                |

Lot comparison and company histories are available in the prototype but are left out of the 90 seconds to keep one message.

# Appendix G. Implementation-readiness assessment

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

# Sources

Accessed November 26–27, 2026. Law-firm and vendor materials are cited for what they state; vendor pages are claims about scope.

- [Campello, M. & Junqueira, G. (2026), Tax Incentives and Venture Capital Risk-Taking: Evidence from the QSBS Program, NBER WP 35418, doi:10.3386/w35418](https://doi.org/10.3386/w35418)

- [NBER Digest, Capital Gains Taxation and Investor Risk-Taking (Sep 1, 2026)](https://www.nber.org/digest/202609/capital-gains-taxation-and-investor-risk-taking)

- [Alumni Ventures, Mirror Lake Ventures webinar transcript (Jul 23, 2024)](https://www.av.vc/blog/mirrorlake-intro-70224)

- [Endeavor Catalyst 2025 Annual Report](https://endeavor.org/2025-endeavor-catalyst-annual-report/)

- [SBVP-hosted WSJ article copy (could not be opened; cited as unverified)](https://santabarbaravp.com/wp-content/uploads/2024/04/Exits-Are-Few-These-Days.-So-One-Fledgling-VC-Firm-Created-Its-Own-WSJ-Portrait2-1.pdf)

- [PitchBook investor profile, Santa Barbara Venture Partners](https://pitchbook.com/profiles/investor/465361-66)

- [QSBS Expert, Sweetening VC Secondaries with QSBS](https://www.qsbsexpert.com/wp-content/uploads/2024/03/Sweetening-VC-Secondaries-with-QSBS-1.pdf)

- [Venture Capital Journal, VC firm hiring a secondaries expert (Soma Capital)](https://www.venturecapitaljournal.com/a-vc-firm-is-hiring-a-secondaries-expert-to-lead-liquidity-strategy/)

- [Stradley Ronon, QSBS Exits: Key Planning Considerations](https://www.stradley.com/business-vantage-point-blog/qsbs-exits-key-planning-considerations-and-pitfalls-to-avoid)

- [Sapphire Ventures on QSBS](https://sapphireventures.com/?p=257415)

- [ABA Tax Lawyer, Carried Interest and the Section 1202 Loophole (Spring 2026)](https://www.americanbar.org/groups/taxation/resources/tax-lawyer/2026-spring/carried-interest-section-1202-loophole)

- [PitchBook 2025 Annual US VC Secondary Market Watch](https://pitchbook.brightspotcdn.com/eb/ed/c06945c346bd85e73347c7817366/2025-annual-us-vc-secondary-market-watch.pdf)

- [PitchBook Q2 2026 US VC Secondary Market Watch](https://pitchbook.brightspotcdn.com/a0/0f/51360d314d5892e70dca12e25c58/q2-2026-us-vc-secondary-market-watch.pdf)

- [Ropes & Gray secondaries update (Sep 2026), citing Jefferies](https://www.ropesgray.com/-/media/files/alerts/2026/09/202609_secondaries_update/20260908_secondaries_update.pdf)

- [Hamilton Lane, venture secondaries](https://www.hamiltonlane.com/en-us/insight/why-ai-is-creating-new-opportunities-in-venture-secondaries)

- [Carta, tender offer volume](https://carta.com/data/newsletter-tender-offer-volume-is-skyrocketing/)

- [NPM Secondary Scene annual report](https://www.nasdaqprivatemarket.com/secondary-scene-npm-annual-private-market-report/)

- [26 U.S.C. § 1202 (Cornell LII)](https://www.law.cornell.edu/uscode/text/26/1202)

- [Orrick, New Law Significantly Expands QSBS Benefits (Jul 2025)](https://www.orrick.com/en/Insights/2025/07/New-Law-Significantly-Expands-QSBS-Benefits)

- [Gibson Dunn, Focus on QSBS Provisions in the OBBBA (Jul 2025)](https://www.gibsondunn.com/wp-content/uploads/2025/07/focus-on-qsbs-provisions-in-the-one-big-beautiful-bill-act.pdf)

- [Greenberg Traurig, QSBS Regime Expanded (Jul 2025)](https://gtlaw.com/en/insights/2025/7/qualified-small-business-stock-qsbs-regime-expanded-under-one-big-beautiful-bill-act)

- [Plante Moran, Expanding the gain exclusion benefit for QSBS (Jul 2025)](https://plantemoran.com/explore-our-thinking/insight/2025/07/expanding-the-gain-exclusion-benefit-for-qsbs)

- [Reed Smith, One Big Beautiful Bill Act](https://www.reedsmith.com/articles/one-big-beautiful-bill-act/)

- [EY Tax News (Jul 9, 2025)](https://taxnews.ey.com/news/2025-1407-final-tax-reconciliation-bill-expands-small-business-stock-exclusion-under-irc-section-1202)

- [Davis Wright Tremaine, QSBS upgrades (Jul 2025)](https://www.dwt.com/blogs/startup-law-blog/2025/07/qsbs-big-beautiful-bill-tax-code-upgrades)

- [Frost Brown Todd, Convertible debt and SAFEs as QSBS](https://frostbrowntodd.com/can-convertible-debt-or-safes-qualify-as-qsbs-for-section-1202-gain-exclusion)

- [The Tax Adviser, QSBS gray areas (Apr 2024)](https://www.thetaxadviser.com/issues/2024/apr/qualified-small-business-stock-gray-areas-in-estate-planning/)

- [Cooley, QSBS cheat sheet](https://www.cooley.com/-/media/cooley/pdf/qualified-small-business-stock-cheat-sheet.pdf)

- [Kilpatrick Townsend, Illinois decoupling (Aug 2026)](https://ktslaw.com/en/insights/alert/2026/8/{370DA7E0-CD3A-476F-97BB-DD346AED70B3}?pdf=1)

- [EisnerAmper, State tax treatment of QSBS](https://www.eisneramper.com/insights/tax/state-tax-treatment-of-qsbs-0926/)

- [Plante Moran, Illinois pulls the plug on Section 1202 (Jul 2026)](https://plantemoran.com/explore-our-thinking/insight/2026/07/illinois-pulls-the-plug-on-section-1202)

- [AV, How Do Exits Work? (Sept 28, 2021)](https://www.av.vc/blog/how-do-exits-work)

- [AV, QSBS page](https://www.av.vc/blog/qsbs-the-potential-tax-benefit-most-venture-investors-arent-aware-of)

- [AV, VP Portfolio (Liquidity & Monitoring) posting](https://job-boards.greenhouse.io/alumniventures/jobs/4064417009)

- [AV, seed-portfolio disclosures (Sept 18, 2023)](https://www.av.vc/blog/testimonials-from-our-seed-stage-portfolio-companies)

- [AV, follow-on disclosures (Dec 9, 2021)](https://www.av.vc/blog/how-we-secure-follow-on-investments-in-high-growth-seed-startups)

- [SEC press release 2022-34 (Mar 4, 2022)](https://www.sec.gov/news/press-release/2022-34)

- [Carta, QSBS for fund admin customers (Aug 12, 2024)](https://carta.com/product-updates/qsbs-for-investors/)

- [Carta, QSBS attestation](https://carta.com/equity-management/qsbs/)

- [Carta, QSBS calculator](https://carta.com/learn/resources/qsbs-calculator/)

- [CapGains](https://capgains.com/)

- [QSBS Expert, Capital Connect eligibility](https://www.qsbsexpert.com/?p=10832)

- [Goodfin QSBS Venture Fund release (Jul 14, 2026)](https://www.webull.com/news/15225314494063616)

- [Quiver](https://quiveros.com/)

- [Signed blog](https://signed.com/blog)

- [Elm Wealth, QSBS](https://elmwealth.com/qsbs/)

- [Advisor Perspectives, When a \$10M tax break isn't worth the wait (Jul 27, 2026)](https://www.advisorperspectives.com/articles/2026/07/27/when-10-million-tax-break-isnt-worth-wait)

- [Standard Metrics, AI Analyst (Jan 26, 2026)](https://standardmetrics.io/standard-metrics-launches-ai-analyst/)

- [Allvue, venture capital](https://www.allvuesystems.com/industries/venture-capital/)

- [Allvue profile, Software Advice (pricing listing)](https://www.softwareadvice.com/investment-management/allvue-profile)

- [Chronograph GP listing](https://platform.softwareone.com/product/chronograph-for-general-partners/PCP-1491-4669)

- [Caplight secondaries](https://www.caplight.com/products/secondaries)

- [Nasdaq Private Market data](https://www.nasdaqprivatemarket.com/data-intelligence/)

- [TRM Labs Series B expansion (Nov 9, 2022)](https://www.trmlabs.com/resources/blog/series-b-expansion-led-by-thoma-bravo)

- [Massinvestor, AV rounds](https://www.massinvestordatabase.com/Alumni+Ventures+Group/investmentfirm.php)

- [DefiLlama, AV raises](https://defillama.com/raises/alumni-ventures)
