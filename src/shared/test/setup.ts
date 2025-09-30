import '@testing-library/jest-dom'
import { vi } from 'vitest'

// Make vi globally available
Object.defineProperty(globalThis, 'vi', {
  value: vi,
  writable: true,
})

// Global test setup
// Add any global test configuration here
