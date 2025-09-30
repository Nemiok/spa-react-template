import { AppStore } from './AppStore'

// Create store instances
export const appStore = new AppStore()

// Export store classes for testing
export { type IUser } from '@shared/types'
export { AppStore }
