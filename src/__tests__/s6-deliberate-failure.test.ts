import { expect, it } from 'vitest'

// Deliberately failing test: verifies that the required check blocks the merge. Never merged.
it('deliberate failure (required-check verification)', () => {
  expect(1).toBe(2)
})
