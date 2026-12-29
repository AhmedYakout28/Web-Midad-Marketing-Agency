import '@testing-library/jest-dom/vitest'

// jsdom does not implement IntersectionObserver, which framer-motion needs for
// `whileInView` scroll reveals. A no-op stub keeps components testable; the
// reveal never triggers in jsdom, but content stays in the DOM either way.
class IntersectionObserverStub implements IntersectionObserver {
  readonly root: Element | Document | null = null
  readonly rootMargin: string = ''
  readonly thresholds: ReadonlyArray<number> = []
  disconnect(): void {}
  observe(): void {}
  takeRecords(): IntersectionObserverEntry[] {
    return []
  }
  unobserve(): void {}
}

if (!('IntersectionObserver' in globalThis)) {
  Object.defineProperty(globalThis, 'IntersectionObserver', {
    writable: true,
    configurable: true,
    value: IntersectionObserverStub,
  })
}