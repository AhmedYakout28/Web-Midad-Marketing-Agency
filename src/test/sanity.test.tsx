import { describe, it, expect } from 'vitest'

describe('sanity', () => {
  it('vitest + jsdom wiring works', () => {
    expect(1 + 1).toBe(2)
    expect(document.createElement('div')).toBeInstanceOf(HTMLElement)
  })
})
