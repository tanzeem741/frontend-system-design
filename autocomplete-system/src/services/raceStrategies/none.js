/** BASELINE: trust arrival order. This is the bug from Part 1. */
export function createNoneStrategy() {
  return {
    name: 'none',
    begin: (key) => ({ key }),
    canRender: () => true,
    canWrite: () => true,
    invalidate: () => {},
  };
}
