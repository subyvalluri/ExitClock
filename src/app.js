const engine = window.ExitClock;

if (!engine || typeof engine.compare !== 'function') {
  throw new Error('ExitClock engine failed to load.');
}

const result = engine.compare({
  P0: 1e6,
  T: 0.5,
  r: 0.15,
  p: 1,
  R: 0,
  PT: 1e6,
  e0: 0,
  eT: 1,
  sale: { basis: 200000 },
});

if (result.status !== 'ok') {
  throw new Error(`ExitClock compare failed: ${(result.errors || []).join('; ')}`);
}

console.log('V0 =', result.V0);
