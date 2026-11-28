// ExitClock economic core v1.2 — one implementation shared by the browser page and the offline (Node) memo builder.
// Pure functions, no I/O. All money in USD. Rates are maximum federal rates (assumptions), editable.
'use strict';

const DEFAULT_RATES = { ltcg: 0.20, sec1202: 0.28, niit: 0.038 };

// Federal tax on gain G for a hypothetical individual LP.
// e: applicable exclusion fraction (0, 0.5, 0.75, 1). K: eligible-gain limit under §1202(b) (Infinity if not evaluated).
// §1202(b) limits eligible gain; the percentage in §1202(a) applies to that limited amount: X = e * min(G, K).
// §1(h)(7): "section 1202 gain" = gain that would be excluded but for the percentage limitation, minus gain excluded
//   = (1 - e) * min(G, K) for 0 < e < 1, taxed at up to 28% (§1(h)(4)). Gain above K is ordinary long-term gain (20%).
// e = 0 means §1202 does not apply (holding period not met): all gain at 20%.
function federalTax(G, e, K = Infinity, rates = DEFAULT_RATES) {
  if (!(e >= 0 && e <= 1)) throw new Error('e must be in [0,1]');
  if (G <= 0) return { eligible: 0, excluded: 0, gain28: 0, gainOrdinary: 0, niitBase: 0, tax: 0, capBinding: false };
  const Kc = Math.max(0, K);
  const eligible = e > 0 ? Math.min(G, Kc) : 0;
  const excluded = e * eligible;
  const gain28 = (e > 0 && e < 1) ? (1 - e) * eligible : 0;
  const gainOrdinary = G - excluded - gain28;
  const niitBase = G - excluded;
  const tax = rates.ltcg * gainOrdinary + rates.sec1202 * gain28 + rates.niit * niitBase;
  return { eligible, excluded, gain28, gainOrdinary, niitBase, tax, capBinding: e > 0 && G > Kc };
}

// Fund-level and LP-level values of selling a lot at gross price P.
// s: { basis, c (proportional cost), F (fixed cost), E (fund expenses/reserves withheld), carry (deal carry rate on gain),
//      omega (LP share of the lot), e, K (LP's remaining eligible-gain limit), stateRate, stateConforms, rates }
function saleValues(P, s) {
  const c = s.c || 0, F = s.F || 0, E = s.E || 0, carry = s.carry || 0, omega = s.omega == null ? 1 : s.omega;
  const proceeds = P * (1 - c) - F;                         // fund-level transaction proceeds
  const fundGain = Math.max(0, proceeds - s.basis);
  const carryAmt = carry * fundGain;
  const distributable = proceeds - E - carryAmt;            // distributable fund cash (pre-LP-tax)
  const lpCash = omega * distributable;
  const lpGain = omega * (fundGain - carryAmt);             // gain allocated to the LP on the K-1 (carry gain goes to GP)
  const fed = federalTax(lpGain, s.e, s.K == null ? Infinity : s.K, s.rates || DEFAULT_RATES);
  const stateBase = s.stateConforms ? lpGain - fed.excluded : lpGain;
  const stateTax = (s.stateRate || 0) * Math.max(0, stateBase);
  const lpAfterTax = lpCash - fed.tax - stateTax;           // hypothetical LP-level after-tax value
  return { proceeds, distributable, lpCash, lpGain, fed, stateTax, lpAfterTax, lossRegion: proceeds < s.basis };
}

// QSBS treatment may be uncertain: e is a number or a list [{ e, prob }] (probabilities are user assumptions, sum to 1).
const branches = e => Array.isArray(e) ? e : [{ e, prob: 1 }];
function expectedLpValue(P, sale, e) {
  return branches(e).reduce((a, b) => a + b.prob * saleValues(P, { ...sale, e: b.e }).lpAfterTax, 0);
}
function validateBranches(e, name, errs) {
  const bs = branches(e), tot = bs.reduce((a, b) => a + b.prob, 0);
  if (bs.some(b => !(b.e >= 0 && b.e <= 1))) errs.push(name + ': exclusion fractions must be in [0,1]');
  if (Math.abs(tot - 1) > 1e-9) errs.push(name + ': treatment probabilities must sum to 1');
}

// §1202(b) eligible-gain limit for one LP, one issuer, one taxable year. UNREVIEWED: requires professional tax review.
// Dollar limit: $10M (stock acquired on/before Jul 4, 2025) or $15M (after), reduced by eligible gain from the same issuer
// taken into account in prior years (for the $15M limit, prior gain on stock of any acquisition date counts, §1202(b)(4)(B)(i)).
// Alternative: 10 x aggregate adjusted basis of the issuer's QSBS disposed of in the year. Limit = greater of the two.
function eligibleGainLimit({ regime, priorEligibleGain = 0, basisDisposedThisYear = 0, dollarLimit }) {
  const base = dollarLimit != null ? dollarLimit : (regime === 'post' ? 15e6 : 10e6);
  const dollar = Math.max(0, base - priorEligibleGain);
  return { K: Math.max(dollar, 10 * basisDisposedThisYear), dollar, tenX: 10 * basisDisposedThisYear, reviewed: false,
    flags: ['unreviewed: §1202(b) limit', 'same-year sales of pre- and post-amendment stock of one issuer need review'] };
}

function validate(x) {
  const errs = [];
  if (!(x.P0 > 0)) errs.push('P0 must be > 0');
  if (!(x.T >= 0)) errs.push('T must be >= 0');
  if (!(x.r > -1)) errs.push('r must be > -100%');
  if (!(x.p >= 0 && x.p <= 1)) errs.push('p must be in [0,1]');
  if (x.R == null) errs.push('R (value if no buyer) is required; it is never assumed to be zero');
  else if (x.R < 0) errs.push('R must be >= 0 in v0');
  const sc = x.scenarios || [{ price: x.PT, prob: 1 }];
  const tot = sc.reduce((a, b) => a + b.prob, 0);
  if (Math.abs(tot - 1) > 1e-9) errs.push('scenario probabilities (conditional on a buyer) must sum to 1');
  if (x.L != null && x.L < 0) errs.push('L must be >= 0');
  validateBranches(x.e0, 'e0', errs); validateBranches(x.eT, 'eT', errs);
  return errs;
}

// Sell-now vs wait. Future price scenarios are CONDITIONAL on a buyer being available (probability p).
// R = LP-level after-tax value at T of the retained position if no buyer appears (user assumption).
function compare(x) {
  const errs = validate(x);
  if (errs.length) return { status: 'invalid', errors: errs };
  const base = x.sale;
  const now = saleValues(x.P0, { ...base, e: branches(x.e0)[0].e });
  const disc = Math.pow(1 + x.r, x.T);
  const scen = x.scenarios || [{ price: x.PT, prob: 1 }];
  const condFuture = scen.reduce((a, s) => a + s.prob * expectedLpValue(s.price, base, x.eT), 0);
  const VW = (x.p * condFuture + (1 - x.p) * x.R) / disc;
  const V0 = expectedLpValue(x.P0, base, x.e0);
  const out = { status: 'ok', V0, VW, costOfWaiting: V0 - VW, fundProceedsNow: now.proceeds, distributableNow: now.distributable,
    flags: [] };
  if (now.fed.capBinding) out.flags.push('cap binding now: unreviewed');
  if (Array.isArray(x.e0) || Array.isArray(x.eT)) out.flags.push('QSBS treatment uncertain: probability-weighted over user-assigned branches');
  if (x.T === 0) out.flags.push('T = 0: no discounting; outcomes still differ if prices, costs or treatment differ');
  out.breakEven = breakEven(x, V0, disc);
  return out;
}

// Break-even future price P* (conditional on a buyer): p*A(P*) + (1-p)*R = V0*(1+r)^T. Bisection; A is increasing in P.
function breakEven(x, V0, disc) {
  const target = V0 * disc;
  if (x.p === 0) return { kind: 'undefined-no-buyer', note: 'p = 0: no future price applies; compare V0 with R/(1+r)^T' };
  const need = (target - (1 - x.p) * x.R) / x.p;           // required conditional after-tax value at T
  const A = P => expectedLpValue(P, x.sale, x.eT);
  if (A(0) >= need) return { kind: 'any-price', note: 'Residual value alone makes waiting at least as good at any non-negative price', Pstar: 0, dstar: 1 };
  // A is continuous, strictly increasing and unbounded in P (marginal after-tax proceeds > 0), so for p > 0 a solution always exists.
  const maxP = x.maxPrice != null ? x.maxPrice : 1000 * x.P0;   // configured search range
  if (A(maxP) < need) return { kind: 'outside-range', note: 'Break-even exists but exceeds the configured search range', maxPrice: maxP };
  let lo = 0, hi = Math.min(Math.max(1, x.P0), maxP);
  while (A(hi) < need) hi = Math.min(hi * 2, maxP);
  for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (A(mid) < need) lo = mid; else hi = mid; }
  const Pstar = hi, v = saleValues(Pstar, { ...x.sale, e: branches(x.eT)[0].e });
  const flags = [];
  if (v.lossRegion) flags.push('break-even in loss region: value of capital loss not modelled');
  if (v.fed.capBinding) flags.push('cap binding at break-even: unreviewed');
  return { kind: 'price', Pstar, dstar: 1 - Pstar / x.P0, flags };
}

// Partial sale: each fraction evaluated independently (fixed costs, caps and liquidity need make V(f) non-linear in general).
function partialSales(x, fractions = [0, 0.25, 0.5, 0.75, 1]) {
  const errs = validate(x); if (errs.length) return { status: 'invalid', errors: errs };
  const disc = Math.pow(1 + x.r, x.T), scen = x.scenarios || [{ price: x.PT, prob: 1 }];
  const fullNowCash = saleValues(x.P0, { ...x.sale, e: branches(x.e0)[0].e }).distributable;   // fund-level cash
  const rows = fractions.map(f => {
    const rest = { ...x.sale, basis: x.sale.basis * (1 - f) }, part = { ...x.sale, basis: x.sale.basis * f };
    const nowCash = f === 0 ? 0 : saleValues(x.P0 * f, { ...part, e: branches(x.e0)[0].e }).distributable;
    const nowValue = f === 0 ? 0 : expectedLpValue(x.P0 * f, part, x.e0);
    const fut = f === 1 ? 0 : scen.reduce((a, s) => a + s.prob * expectedLpValue(s.price * (1 - f), rest, x.eT), 0);
    const value = nowValue + (f === 1 ? 0 : (x.p * fut + (1 - x.p) * x.R * (1 - f)) / disc);
    const feasible = x.L == null || nowCash >= x.L;               // L tested against distributable FUND cash
    return { f, distributableNow: nowCash, value, feasible };
  });
  const infeasible = x.L != null && fullNowCash < x.L;
  return { status: infeasible ? 'infeasible' : 'ok', shortfall: infeasible ? x.L - fullNowCash : 0, rows };
}

// Two lots in the SAME fund. Returns PV of each choice; never called for lots in different funds.
function lotChoice(o) {
  if (o.lotA.fund == null || o.lotB.fund == null) return { status: 'blocked', note: 'Fund ownership unknown: lots not ranked' };
  if (o.lotA.fund !== o.lotB.fund) return { status: 'blocked', note: 'Lots in different funds: allocation decision, not ranked' };
  const d = 1 / Math.pow(1 + o.r, o.H);
  const v = (lot, P) => saleValues(P, { basis: lot.basis, e: lot.e, K: lot.K }).lpAfterTax;
  const sellA = v(o.lotA, o.P0) + v(o.lotB, o.VH) * d;
  const sellB = v(o.lotB, o.P0) + v(o.lotA, o.VH) * d;
  return { status: 'ok', sellAFirst: sellA, sellBFirst: sellB, diff: sellB - sellA };
}

const API = { DEFAULT_RATES, federalTax, saleValues, compare, breakEven, partialSales, lotChoice, validate, eligibleGainLimit, expectedLpValue };
if (typeof module !== "undefined" && module.exports) module.exports = API; else globalThis.ExitClock = API;
