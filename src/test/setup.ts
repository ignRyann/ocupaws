import '@testing-library/jest-dom'
import { vi } from 'vitest'

// jsdom doesn't implement IntersectionObserver — provide a no-op mock
const mockIntersectionObserver = vi.fn(() => ({
  observe:    vi.fn(),
  disconnect: vi.fn(),
  unobserve:  vi.fn(),
}))

Object.defineProperty(window, 'IntersectionObserver', {
  writable: true,
  configurable: true,
  value: mockIntersectionObserver,
})

// jsdom doesn't implement matchMedia either — report no media queries matching
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  configurable: true,
  value: vi.fn((query: string) => ({
    matches:             false,
    media:               query,
    onchange:            null,
    addEventListener:    vi.fn(),
    removeEventListener: vi.fn(),
    addListener:         vi.fn(),
    removeListener:      vi.fn(),
    dispatchEvent:       vi.fn(),
  })),
})

// ...or ResizeObserver, which Lenis and Motion's useScroll rely on
class MockResizeObserver {
  observe()    {}
  unobserve()  {}
  disconnect() {}
}

Object.defineProperty(window, 'ResizeObserver', {
  writable: true,
  configurable: true,
  value: MockResizeObserver,
})
