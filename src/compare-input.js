export function ex(overrides = {}) {
  return {
    P0: 1e6,
    T: 0.5,
    r: 0.15,
    p: 1,
    R: 0,
    PT: 1e6,
    e0: 0,
    eT: 1,
    sale: { basis: 200000 },
    ...overrides,
  };
}
