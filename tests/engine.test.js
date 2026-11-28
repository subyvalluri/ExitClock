const X = require('../src/core/exitclock-core.js'); let n = 0, fail = 0;
const eq = (name, got, want, tol = 0.5) => { n++; const ok = typeof want === 'string' ? got === want : Math.abs(got - want) <= tol; if (!ok) { fail++; console.log('FAIL', name, got, want); } };
const base = { basis: 200000 };
const ex = (o) => ({ P0: 1e6, T: 0.5, r: 0.15, p: 1, R: 0, PT: 1e6, e0: 0, eT: 1, sale: { ...base }, ...o });
// G11-G16 (unchanged v1.0 values)
let c = X.compare(ex({})); eq('G11 V0', c.V0, 809600); eq('G12 P*', c.breakEven.Pstar, 868199, 1); eq('G12 d*', c.breakEven.dstar, 0.1318, 0.0001);
eq('r10 P*', X.compare(ex({ r: 0.10 })).breakEven.Pstar, 849116, 1); eq('r20 P*', X.compare(ex({ r: 0.20 })).breakEven.Pstar, 886872, 1);
eq('G13 P*', X.compare(ex({ p: 0.6, R: 500000 })).breakEven.Pstar, 1113665, 1);
eq('p80 R50', X.compare(ex({ p: 0.8, R: 500000 })).breakEven.Pstar, 960249, 1); eq('p40 R80', X.compare(ex({ p: 0.4, R: 800000 })).breakEven.Pstar, 970498, 1);
c = X.compare(ex({ sale: { ...base, c: 0.03 } })); eq('G14 V0', c.V0, 786740); eq('G14 P*', c.breakEven.Pstar, 869778, 1);
c = X.compare(ex({ e0: 0.75 })); eq('G15 V0', c.V0, 936400); eq('G15 P*', c.breakEven.Pstar, 1004177, 1);
let l = X.lotChoice({ r: 0.15, H: 3, P0: 1e6, VH: 1e6, lotA: { fund: 'F1', basis: 400000, e: 0 }, lotB: { fund: 'F1', basis: 300000, e: 1 } });
eq('G16 diff@1M', l.diff, 48907, 1);
l = X.lotChoice({ r: 0.15, H: 3, P0: 1e6, VH: 3e6, lotA: { fund: 'F1', basis: 400000, e: 0 }, lotB: { fund: 'F1', basis: 300000, e: 1 } }); eq('G16 diff@3M', l.diff, -264071, 1);
l = X.lotChoice({ r: 0.15, H: 3, P0: 1e6, VH: 1312525, lotA: { fund: 'F1', basis: 400000, e: 0 }, lotB: { fund: 'F1', basis: 300000, e: 1 } }); eq('G16 flip', l.diff, 0, 1);
eq('G16 cross-fund blocked', X.lotChoice({ r: .15, H: 3, P0: 1, VH: 1, lotA: { fund: 'F1', basis: 0, e: 0 }, lotB: { fund: 'F2', basis: 0, e: 1 } }).status, 'blocked');
// New v1.1: cap formula X = e*min(G,K)
eq('C1 e=1 K=500k', X.federalTax(800000, 1, 500000).tax, 71400);
eq('C2 e=.75 K=500k', X.federalTax(800000, 0.75, 500000).tax, 111150);
eq('C3 e=.5 K=500k', X.federalTax(800000, 0.5, 500000).tax, 150900);
eq('C4 e=.75 K=inf', X.federalTax(800000, 0.75).tax, 63600);
eq('C5 e=.5 K=inf', X.federalTax(800000, 0.5).tax, 127200);
eq('C6 e=0 K=500k (cap irrelevant)', X.federalTax(800000, 0, 500000).tax, 190400);
eq('C7 G<=0', X.federalTax(-5, 1, 10).tax, 0);
eq('C8 K=0', X.federalTax(800000, 1, 0).tax, 190400);
// Fund vs LP layers
let sv = X.saleValues(1e6, { basis: 200000, e: 0, carry: 0.2, E: 10000, omega: 0.5 });
eq('L1 proceeds', sv.proceeds, 1e6); eq('L2 distributable', sv.distributable, 1e6 - 10000 - 160000); eq('L3 lpCash', sv.lpCash, 415000);
eq('L4 lpGain', sv.lpGain, 320000); eq('L5 lpAfterTax', sv.lpAfterTax, 415000 - 0.238 * 320000);
// Edge cases
eq('E1 p=0 kind', X.compare(ex({ p: 0, R: 500000 })).breakEven.kind, 'undefined-no-buyer');
eq('E1 p=0 VW', X.compare(ex({ p: 0, R: 500000 })).VW, 500000 / Math.sqrt(1.15));
eq('E2 any-price', X.compare(ex({ p: 0.5, R: 2e6 })).breakEven.kind, 'any-price');
eq('E3 R missing', X.compare(ex({ R: null })).status, 'invalid');
eq('E4 p>1', X.compare(ex({ p: 1.2 })).status, 'invalid');
eq('E5 probs', X.compare(ex({ scenarios: [{ price: 1e6, prob: 0.5 }] })).status, 'invalid');
c = X.compare(ex({ T: 0 })); eq('E6 T=0 VW not equal to V0', c.VW, 1e6); eq('E6 T=0 V0', c.V0, 809600); eq('E6 T=0 P*', c.breakEven.Pstar, 809600, 1);
eq('E6b T=0 lower future price', X.compare(ex({ T: 0, PT: 900000 })).VW, 900000);
let ps = X.partialSales(ex({ L: 2e6 })); eq('E7 infeasible', ps.status, 'infeasible'); eq('E7 shortfall', ps.shortfall, 1e6);
// v1.2: liquidity constraint against distributable FUND cash
ps = X.partialSales(ex({ L: 900000, sale: { basis: 200000, E: 10000, carry: 0.2, omega: 0.5 } }));
eq('V1 infeasible vs distributable', ps.status, 'infeasible'); eq('V1 shortfall', ps.shortfall, 70000);
// v1.2: unknown ownership blocks ranking
eq('V2 unknown fund blocked', X.lotChoice({ r: .15, H: 3, P0: 1, VH: 1, lotA: { fund: null, basis: 0, e: 0 }, lotB: { fund: 'F1', basis: 0, e: 1 } }).status, 'blocked');
// v1.2: uncertain future treatment
c = X.compare(ex({ eT: [{ e: 1, prob: 0.5 }, { e: 0, prob: 0.5 }] })); eq('V3 uncertain eT P*', c.breakEven.Pstar, 958455, 2);
c = X.compare(ex({ e0: [{ e: 0, prob: 0.5 }, { e: 1, prob: 0.5 }] })); eq('V4 uncertain e0 V0', c.V0, 904800);
eq('V5 bad branch probs', X.compare(ex({ eT: [{ e: 1, prob: 0.4 }] })).status, 'invalid');
// v1.2: outside search range vs nonexistent
eq('V6 outside range', X.compare(ex({ p: 0.4, R: 500000, maxPrice: 1.1e6 })).breakEven.kind, 'outside-range');
eq('V6b in range', X.compare(ex({ p: 0.4, R: 500000 })).breakEven.Pstar, 1420498, 1);
eq('V6c nonexistent (p=0)', X.compare(ex({ p: 0, R: 1 })).breakEven.kind, 'undefined-no-buyer');
// v1.2: §1202(b) limit
eq('V7 post prior 4M', X.eligibleGainLimit({ regime: 'post', priorEligibleGain: 4e6, basisDisposedThisYear: 2e5 }).K, 11e6);
eq('V8 pre 10x wins', X.eligibleGainLimit({ regime: 'pre', priorEligibleGain: 9.5e6, basisDisposedThisYear: 1e5 }).K, 1e6);
eq('V9 dollar exhausted', X.eligibleGainLimit({ regime: 'post', priorEligibleGain: 20e6, basisDisposedThisYear: 0 }).K, 0);
// Partial sale: independent evaluation equals linear formula only in proportional case
ps = X.partialSales(ex({ p: 0.6, R: 500000 })); const V0 = 809600, VW = (0.6 * 1e6 + 0.4 * 500000) / Math.sqrt(1.15);
eq('P1 f=.5 linear case', ps.rows[2].value, 0.5 * V0 + 0.5 * VW, 1);
ps = X.partialSales(ex({ p: 0.6, R: 500000, sale: { ...base, F: 20000 } }));
const lin = 0.5 * ps.rows[4].value + 0.5 * ps.rows[0].value; eq('P2 fixed cost breaks linearity (diff ~ +F/2-ish)', ps.rows[2].value < lin ? 1 : 0, 1, 0);
// Scenario expectation conditional on buyer
c = X.compare(ex({ p: 0.8, R: 500000, scenarios: [{ price: 800000, prob: 0.5 }, { price: 1200000, prob: 0.5 }] }));
eq('S1 VW', c.VW, (0.8 * 1e6 + 0.2 * 500000) / Math.sqrt(1.15), 1);
console.log(`${n - fail}/${n} passed`); process.exit(fail ? 1 : 0);
