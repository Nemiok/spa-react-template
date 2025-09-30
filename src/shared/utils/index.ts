// Type-safe utility functions

/**
 * Delays execution for the specified number of milliseconds
 */
export const delay = (ms: number): Promise<void> =>
  new Promise(resolve => setTimeout(resolve, ms))

/**
 * Formats a date to a readable string
 */
export const formatDate = (date: Date): string =>
  new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)

/**
 * Capitalizes the first letter of a string
 */
export const capitalize = (str: string): string =>
  str.charAt(0).toUpperCase() + str.slice(1)

/**
 * Checks if a value is not null or undefined
 */
export const isDefined = <T>(value: T | null | undefined): value is T =>
  value !== null && value !== undefined
