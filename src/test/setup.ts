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
